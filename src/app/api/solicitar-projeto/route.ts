/**
 * POST /api/solicitar-projeto — recebe o formulário de solicitação de projeto
 * de MICROGERAÇÃO (popup da tabela de preços) e repassa servidor-a-servidor
 * para o sistema LeadForge (espaço Ultratech), que cria o Cliente + Projeto,
 * salva os anexos e dispara os e-mails.
 *
 * O segredo compartilhado (LEADFORGE_INTAKE_SECRET) e a URL de destino
 * (LEADFORGE_INTAKE_URL) ficam SÓ no servidor — nunca no navegador. Por isso
 * o navegador fala com esta rota (mesma origem, sem CORS) e ela é quem chama
 * o LeadForge com o header de autenticação.
 *
 * Pagamento: a LeadForge devolve `checkoutUrl` (checkout hospedado dela). Ele
 * só vai ao navegador depois de conferido aqui (https, mesma origem da
 * LeadForge); qualquer outra coisa vira `null` e o site segue para
 * /obrigado?status=pendente.
 *
 * Sem as duas envs configuradas, responde 503 (integração desligada).
 */

import { NextRequest, NextResponse } from "next/server";
import { safeCheckoutUrl } from "@/lib/leadforge/url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_TOTAL_BYTES = 45 * 1024 * 1024; // teto de segurança do envio inteiro

// Rate limit simples por IP (1 envio a cada 20s) — 1ª barreira antes do proxy.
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
        error: "Solicitação de projeto indisponível no momento. Fale conosco pelo WhatsApp.",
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
    const incoming = await req.formData();

    // Reconstrói o FormData (não dá pra reencaminhar o mesmo objeto do request).
    const out = new FormData();
    let totalBytes = 0;
    for (const [key, value] of incoming.entries()) {
      if (value instanceof File) {
        totalBytes += value.size;
        if (totalBytes > MAX_TOTAL_BYTES) {
          return NextResponse.json(
            { error: "Arquivos muito grandes. Reduza o tamanho e tente de novo." },
            { status: 413 }
          );
        }
        out.append(key, value, value.name);
      } else {
        out.append(key, value);
      }
    }

    const res = await fetch(target, {
      method: "POST",
      headers: { "x-intake-secret": secret },
      body: out,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error || "Não foi possível enviar a solicitação." },
        { status: res.status }
      );
    }

    lastByIp.set(ip, Date.now());

    // O pagamento acontece no checkout da LeadForge. O valor é calculado lá;
    // aqui ele só serve para exibir o resumo antes de o navegador sair.
    const projectId = typeof data?.projectId === "string" ? data.projectId : null;
    const checkoutUrl = safeCheckoutUrl(data?.checkoutUrl, target, "solicitar-projeto");
    const valorDevido = Number(data?.valorDevido);

    return NextResponse.json({
      ok: true,
      projectId,
      valorDevido: checkoutUrl && valorDevido > 0 ? valorDevido : null,
      checkoutUrl,
    });
  } catch (err) {
    console.error("[solicitar-projeto] Falha ao encaminhar:", err);
    return NextResponse.json(
      { error: "Erro ao enviar a solicitação. Tente novamente em instantes." },
      { status: 502 }
    );
  }
}
