/**
 * Próximo passo do popup (projeto ou plano) depois que a solicitação foi
 * aceita. O pagamento acontece no checkout da LeadForge: com `checkoutUrl`
 * (já validado no servidor da Ultratech), o popup mostra o resumo e leva o
 * navegador para lá; sem ele (sob consulta, sem valor, LeadForge antiga), vai
 * direto para `/obrigado?status=pendente`.
 */

export type NextStep =
  | { kind: "checkout"; url: string; valor: number | null }
  | { kind: "obrigado"; href: "/obrigado?status=pendente" };

export const OBRIGADO_PENDENTE = "/obrigado?status=pendente" as const;

/**
 * Defesa extra no navegador: só https (o servidor já validou a origem da
 * LeadForge); http só em loopback, para desenvolvimento.
 */
function isNavigable(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol === "https:") return true;
    return u.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname);
  } catch {
    return false;
  }
}

export function nextStepAfterSubmit(json: unknown): NextStep {
  const data = (json && typeof json === "object" ? json : {}) as Record<string, unknown>;
  const url = typeof data.checkoutUrl === "string" ? data.checkoutUrl : "";
  if (!url || !isNavigable(url)) {
    return { kind: "obrigado", href: OBRIGADO_PENDENTE };
  }
  const valor = Number(data.valorDevido);
  return {
    kind: "checkout",
    url,
    valor: Number.isFinite(valor) && valor > 0 ? valor : null,
  };
}
