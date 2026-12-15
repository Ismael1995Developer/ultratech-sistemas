/**
 * POST /api/contact — formulário de contato da home (seção #contato).
 *
 * Repassa servidor a servidor para a LeadForge (`/api/public/contato-ultratech`),
 * que grava o contato no espaço Ultratech e avisa a equipe e o cliente por
 * e-mail. Mesmo padrão das outras integrações do site: o segredo compartilhado
 * (LEADFORGE_INTAKE_SECRET) e a URL (LEADFORGE_INTAKE_URL) ficam SÓ no
 * servidor; nunca vão para o navegador, para os logs nem para a resposta.
 *
 * Sem as duas envs configuradas, responde 503 (integração desligada).
 */

import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { publicBase } from "@/lib/leadforge/url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Rate limit simples por IP (mesmo padrão de /api/solicitar-servico).
const lastByIp = new Map<string, number>();
const RATE_MS = 20_000;
const TIMEOUT_MS = 10_000;

const MSG_SUCESSO = "Solicitação enviada com sucesso! Nossa equipe entrará em contato em breve.";
const MSG_INDISPONIVEL = "Formulário indisponível no momento. Fale conosco pelo WhatsApp.";
const MSG_FALHA =
  "Não foi possível enviar agora. Tente novamente em instantes ou fale conosco pelo WhatsApp.";
const MSG_AGUARDE = "Aguarde alguns segundos antes de enviar de novo.";
const MSG_OBRIGATORIOS = "Todos os campos obrigatórios devem ser preenchidos";

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

/**
 * Texto puro, aparado e com teto de tamanho (o escape de HTML agora é
 * responsabilidade de quem monta o e-mail, na LeadForge). Campos de uma linha
 * têm as quebras trocadas por espaço. Qualquer outro tipo vira vazio.
 */
function field(value: unknown, max = 200, multiline = false): string {
  if (typeof value !== "string") return "";
  const text = multiline ? value : value.replace(/[\r\n]+/g, " ");
  return text.trim().slice(0, max);
}

export async function POST(request: NextRequest) {
  const target = process.env.LEADFORGE_INTAKE_URL;
  const secret = process.env.LEADFORGE_INTAKE_SECRET;
  if (!target || !secret) {
    return NextResponse.json({ error: MSG_INDISPONIVEL }, { status: 503 });
  }

  const ip = clientIp(request);
  if (Date.now() - (lastByIp.get(ip) ?? 0) < RATE_MS) {
    return NextResponse.json({ error: MSG_AGUARDE }, { status: 429 });
  }

  const body = await request.json().catch(() => ({}));
  const payload = {
    empresa: field(body.empresa),
    responsavel: field(body.responsavel),
    cargo: field(body.cargo),
    telefone: field(body.telefone, 30),
    email: field(body.email, 160),
    cpfCnpj: field(body.cpfCnpj, 30),
    cidade: field(body.cidade),
    estado: field(body.estado, 40),
    tipoCliente: field(body.tipoCliente),
    tipoServico: field(body.tipoServico),
    potencia: field(body.potencia, 30),
    concessionaria: field(body.concessionaria),
    descricaoProjeto: field(body.descricaoProjeto, 5000, true),
    lgpd: body.lgpd === true,
    // Honeypot anti-bot (campo escondido): a LeadForge descarta se vier preenchido.
    website: field(body.website),
  };

  const obrigatorios = [
    payload.empresa,
    payload.responsavel,
    payload.cargo,
    payload.telefone,
    payload.email,
    payload.cpfCnpj,
    payload.cidade,
    payload.estado,
    payload.tipoCliente,
    payload.tipoServico,
    payload.descricaoProjeto,
  ];
  if (obrigatorios.some((v) => !v) || payload.lgpd !== true) {
    return NextResponse.json({ error: MSG_OBRIGATORIOS }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return NextResponse.json({ error: "Email inválido" }, { status: 400 });
  }

  // Identificador técnico para cruzar o log com a LeadForge (sem dado pessoal).
  const requestId = randomUUID();
  try {
    const res = await fetch(`${publicBase(target)}/contato-ultratech`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-intake-secret": secret,
        "x-request-id": requestId,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (res.ok) {
      lastByIp.set(ip, Date.now());
      return NextResponse.json({ success: true, message: MSG_SUCESSO }, { status: 200 });
    }

    console.error(`[contact] LeadForge respondeu ${res.status} (req ${requestId})`);
    if (res.status === 429) {
      return NextResponse.json({ error: MSG_AGUARDE }, { status: 429 });
    }
    if (res.status === 400) {
      const data = await res.json().catch(() => ({}));
      const message =
        typeof data?.error === "string" && data.error
          ? `${data.error} Confira os campos e tente de novo.`
          : "Dados inválidos. Confira os campos e tente de novo.";
      return NextResponse.json({ error: message }, { status: 400 });
    }
    return NextResponse.json({ error: MSG_FALHA }, { status: 502 });
  } catch (err) {
    // Timeout ou falha de rede. Só o tipo do erro vai para o log.
    const kind = err instanceof Error ? err.name : "erro";
    console.error(`[contact] Falha ao falar com a LeadForge: ${kind} (req ${requestId})`);
    return NextResponse.json({ error: MSG_FALHA }, { status: 502 });
  }
}
