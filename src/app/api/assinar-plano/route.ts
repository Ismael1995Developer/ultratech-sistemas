/**
 * POST /api/assinar-plano — recebe o formulário de assinatura de plano
 * (Ultra/Power/UltraPower, popup da seção "Planos") e repassa servidor-a-
 * servidor pro sistema LeadForge (espaço Ultratech), que cria o Cliente. Sem
 * upload de arquivo aqui (diferente de /api/solicitar-projeto) — JSON puro.
 *
 * O segredo compartilhado (LEADFORGE_INTAKE_SECRET) e a URL de destino
 * (LEADFORGE_INTAKE_URL) ficam SÓ no servidor. Sem as duas envs, responde
 * 503 (integração desligada).
 */

import { NextRequest, NextResponse } from "next/server";
import { signCheckoutToken } from "@/lib/pagamentos/checkout-token";
import { publicBase } from "@/lib/pagamentos/forward-to-leadforge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Rate limit simples por IP (mesmo padrão de /api/solicitar-projeto).
const lastByIp = new Map<string, number>();
const RATE_MS = 20_000;

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  const target = process.env.LEADFORGE_INTAKE_URL;
  const secret = process.env.LEADFORGE_INTAKE_SECRET;
  if (!target || !secret) {
    return NextResponse.json(
      {
        error: "Assinatura de plano indisponível no momento. Fale conosco pelo WhatsApp.",
      },
      { status: 503 }
    );
  }

  const ip = clientIp(req);
  if (Date.now() - (lastByIp.get(ip) ?? 0) < RATE_MS) {
    return NextResponse.json(
      { error: "Aguarde alguns segundos antes de enviar novamente." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));

    const res = await fetch(`${publicBase(target)}/planos-ultratech`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-intake-secret": secret,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error || "Não foi possível enviar a assinatura." },
        { status: res.status }
      );
    }

    lastByIp.set(ip, Date.now());

    // O valor do plano vem do LeadForge (calculado lá), nunca do navegador.
    const clientId = typeof data?.clientId === "string" ? data.clientId : null;
    const valorDevido = Number(data?.valorDevido);
    const checkoutToken =
      clientId && valorDevido > 0
        ? signCheckoutToken({ kind: "plano", reference: clientId, amount: valorDevido })
        : null;

    return NextResponse.json({
      ok: true,
      clientId,
      valorDevido: checkoutToken ? valorDevido : null,
      checkoutToken,
    });
  } catch (err) {
    console.error("[assinar-plano] Falha ao encaminhar:", err);
    return NextResponse.json(
      { error: "Erro ao enviar a assinatura. Tente novamente em instantes." },
      { status: 502 }
    );
  }
}
