/**
 * POST /api/pagamentos/criar — cria um pagamento no Mercado Pago (Payment
 * Brick). Sem banco aqui: o resultado é repassado pro LeadForge
 * (forward-to-leadforge), vinculado ao `projectId` (solicitação de projeto)
 * OU ao `clientId` (assinatura de plano), conforme `kind`. Público,
 * rate-limit por IP.
 *
 * Sem MERCADOPAGO_ACCESS_TOKEN configurado, responde 503 (gateway desligado).
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { gateway, paymentsConfigured, type CreatePaymentInput } from "@/lib/pagamentos";
import { verifyCheckoutToken } from "@/lib/pagamentos/checkout-token";
import {
  forwardPaymentToLeadforge,
  forwardPlanPaymentToLeadforge,
} from "@/lib/pagamentos/forward-to-leadforge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  // Valor, referência (projectId/clientId) e tipo vêm SÓ do token assinado
  // por este servidor com o valor calculado no LeadForge (Feature-069.3).
  // `amount`, `reference` e `kind` do navegador são ignorados se vierem.
  checkoutToken: z.string().trim().min(1).max(2000),
  description: z.string().trim().min(1).max(255),
  token: z.string().trim().max(200).optional(),
  paymentMethodId: z.string().trim().min(1).max(60),
  paymentType: z.enum(["credit_card", "debit_card", "bank_transfer", "ticket"]),
  installments: z.number().int().min(1).max(24).optional(),
  payerEmail: z.string().trim().email("E-mail inválido").max(160),
  payerDocType: z.string().trim().max(10).optional(),
  payerDocNumber: z.string().trim().max(30).optional(),
  // Nome + endereço do pagador — obrigatórios pro boleto (ver gateway).
  payerFirstName: z.string().trim().max(120).optional(),
  payerLastName: z.string().trim().max(120).optional(),
  payerAddress: z
    .object({
      zipCode: z.string().trim().max(20).optional(),
      streetName: z.string().trim().max(200).optional(),
      streetNumber: z.string().trim().max(20).optional(),
      neighborhood: z.string().trim().max(120).optional(),
      city: z.string().trim().max(120).optional(),
      state: z.string().trim().max(40).optional(),
    })
    .optional(),
});

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

// Rate limit simples por IP (mesmo padrão de /api/solicitar-projeto).
const lastByIp = new Map<string, number>();
const RATE_MS = 3_000;

export async function POST(req: NextRequest) {
  try {
    if (!paymentsConfigured()) {
      return NextResponse.json({ error: "Pagamento indisponível no momento." }, { status: 503 });
    }

    const ip = clientIp(req);
    if (Date.now() - (lastByIp.get(ip) ?? 0) < RATE_MS) {
      return NextResponse.json(
        { error: "Aguarde alguns segundos antes de tentar de novo." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dados inválidos.", issues: parsed.error.issues },
        { status: 400 }
      );
    }
    const claims = verifyCheckoutToken(parsed.data.checkoutToken);
    if (!claims) {
      return NextResponse.json(
        { error: "Sessão de pagamento inválida ou expirada. Refaça a solicitação." },
        { status: 400 }
      );
    }
    const { checkoutToken: _token, ...dados } = parsed.data;
    void _token;
    const { reference, kind, amount } = claims;
    const input = { ...dados, amount };

    let result;
    try {
      result = await gateway.createPayment({
        ...(input as CreatePaymentInput),
        reference,
      });
    } catch (gatewayErr) {
      // Erro vindo do Mercado Pago (credencial, validação, recusa). Surface a
      // mensagem/status do provedor em vez de um 500 genérico.
      const mp = gatewayErr as {
        status?: number;
        message?: string;
        cause?: Array<{ description?: string }>;
      };
      const detail = mp?.cause?.[0]?.description || mp?.message || "Falha no gateway.";
      console.error("[pagamentos/criar] erro do Mercado Pago:", {
        status: mp?.status,
        detail,
      });
      const status = mp?.status && mp.status >= 400 && mp.status < 500 ? mp.status : 502;
      return NextResponse.json(
        { error: "Não foi possível processar o pagamento.", detail },
        { status }
      );
    }

    lastByIp.set(ip, Date.now());

    // Best-effort: não falha o checkout se o LeadForge estiver fora.
    if (kind === "plano") {
      await forwardPlanPaymentToLeadforge({
        clientId: reference,
        result,
        amount: input.amount,
        payerEmail: input.payerEmail,
      });
    } else {
      await forwardPaymentToLeadforge({
        projectId: reference,
        result,
        amount: input.amount,
        payerEmail: input.payerEmail,
      });
    }

    return NextResponse.json({
      ok: true,
      externalId: result.externalId,
      status: result.status,
      statusDetail: result.statusDetail,
      method: result.method,
      pix: result.pix ?? null,
      boleto: result.boleto ?? null,
      threeDs: result.threeDs ?? null,
    });
  } catch (error) {
    console.error("[pagamentos/criar] erro:", error);
    return NextResponse.json({ error: "Erro ao processar pagamento." }, { status: 500 });
  }
}
