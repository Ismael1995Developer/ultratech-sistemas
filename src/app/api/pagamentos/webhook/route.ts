/**
 * POST /api/pagamentos/webhook — notificação do Mercado Pago. NÃO confia no
 * corpo: pega o id do pedido, RE-BUSCA no MP (com nosso access token) e
 * repassa o status atualizado pro LeadForge. Sem banco aqui — o `projectId`
 * vem de volta em `external_reference` (setamos isso na criação, ver
 * lib/pagamentos/mercadopago.ts). Responde 200 sempre (o MP reenvia em erro).
 *
 * Configurar no painel do Mercado Pago apontando para
 * https://ultratechsistemas.com.br/api/pagamentos/webhook (evento: orders).
 */

import { NextRequest, NextResponse } from "next/server";
import {
  gateway,
  paymentsConfigured,
  verifyMercadoPagoWebhook,
  mpWebhookSecret,
} from "@/lib/pagamentos";
import { forwardPaymentToLeadforge } from "@/lib/pagamentos/forward-to-leadforge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RawOrder {
  external_reference?: string;
  total_amount?: string;
}

export async function POST(req: NextRequest) {
  try {
    if (!paymentsConfigured()) {
      return NextResponse.json({ ok: true, skipped: "not_configured" });
    }

    const { searchParams } = new URL(req.url);
    const body = await req.json().catch(() => ({}));

    const dataId =
      searchParams.get("data.id") || searchParams.get("id") || body?.data?.id || body?.id || null;

    // A API Orders manda "type=order".
    const type = searchParams.get("type") || body?.type || body?.topic;
    if (type && !String(type).includes("order")) {
      return NextResponse.json({ ok: true, ignored: type });
    }

    const valid = verifyMercadoPagoWebhook({
      secret: mpWebhookSecret(),
      xSignature: req.headers.get("x-signature"),
      xRequestId: req.headers.get("x-request-id"),
      dataId: dataId ? String(dataId) : null,
    });
    if (!valid) {
      return NextResponse.json({ error: "assinatura inválida" }, { status: 401 });
    }

    if (dataId) {
      const result = await gateway.getPayment(String(dataId));
      const raw = result.raw as RawOrder | undefined;
      const projectId = raw?.external_reference;
      if (projectId) {
        await forwardPaymentToLeadforge({
          projectId,
          result,
          amount: Number(raw?.total_amount ?? 0),
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[pagamentos/webhook] erro:", err);
    return NextResponse.json({ ok: true });
  }
}
