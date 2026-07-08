/**
 * POST /api/validar-cupom — recebe { code, amount } do navegador (mesma
 * origem) e repassa servidor-a-servidor pro LeadForge, que valida o cupom de
 * verdade (código, validade, limite de uso, gasto mínimo). O segredo
 * compartilhado (LEADFORGE_INTAKE_SECRET) e a URL (LEADFORGE_INTAKE_URL)
 * ficam só no servidor — mesmo padrão de /api/solicitar-projeto.
 *
 * Sem as envs configuradas, responde 503 (integração desligada).
 */

import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Rate limit simples por IP (mesmo padrão de /api/solicitar-projeto).
const lastByIp = new Map<string, number>();
const RATE_MS = 1_000;

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function couponEndpoint(intakeUrl: string): string {
  return intakeUrl.replace(/\/+$/, "") + "/cupom";
}

export async function POST(req: NextRequest) {
  const target = process.env.LEADFORGE_INTAKE_URL;
  const secret = process.env.LEADFORGE_INTAKE_SECRET;
  if (!target || !secret) {
    return NextResponse.json({ ok: false, reason: "unavailable" }, { status: 503 });
  }

  const ip = clientIp(req);
  if (Date.now() - (lastByIp.get(ip) ?? 0) < RATE_MS) {
    return NextResponse.json(
      { error: "Aguarde um instante antes de tentar de novo." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const res = await fetch(couponEndpoint(target), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-intake-secret": secret,
      },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    lastByIp.set(ip, Date.now());
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error("[validar-cupom] Falha ao repassar:", err);
    return NextResponse.json({ error: "Erro ao validar cupom. Tente novamente." }, { status: 502 });
  }
}
