/**
 * POST /api/solicitar-servico — recebe o formulário genérico de solicitação
 * de orçamento (Termografia, Aterramento, SPDA, Laudos, Projetos Elétricos
 * Industriais etc. — ServiceRequestPopup) e repassa servidor-a-servidor pro
 * sistema LeadForge (espaço Ultratech), que cria o lead como Project. Sem
 * upload de arquivo, sem preço/checkout — JSON puro, mesmo padrão de
 * /api/assinar-plano.
 *
 * O segredo compartilhado (LEADFORGE_INTAKE_SECRET) e a URL de destino
 * (LEADFORGE_INTAKE_URL) ficam SÓ no servidor. Sem as duas envs, responde
 * 503 (integração desligada).
 */

import { NextRequest, NextResponse } from "next/server";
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
        error: "Solicitação indisponível no momento. Fale conosco pelo WhatsApp.",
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

    const res = await fetch(`${publicBase(target)}/servicos-ultratech`, {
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
        { error: data?.error || "Não foi possível enviar a solicitação." },
        { status: res.status }
      );
    }

    lastByIp.set(ip, Date.now());
    return NextResponse.json({ ok: true, projectId: data?.projectId });
  } catch (err) {
    console.error("[solicitar-servico] Falha ao encaminhar:", err);
    return NextResponse.json(
      { error: "Erro ao enviar a solicitação. Tente novamente em instantes." },
      { status: 502 }
    );
  }
}
