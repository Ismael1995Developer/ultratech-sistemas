/**
 * URLs da integração com a LeadForge (servidor a servidor).
 *
 * `LEADFORGE_INTAKE_URL` aponta para o endpoint de intake de projeto
 * (`https://<leadforge>/api/public/projetos-solar`). Daqui saem a base comum
 * `/api/public` (endpoints irmãos: planos, serviços, contato) e a origem
 * pública da LeadForge, usada para aceitar só o checkout dela.
 */

/**
 * `.../api/public/projetos-solar` → `.../api/public` (remove o último
 * segmento). Usado por quem monta a URL dos endpoints irmãos.
 */
export function publicBase(intakeUrl: string): string {
  return intakeUrl.replace(/\/[^/]+\/?$/, "");
}

const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]"]);

/** Origem (`https://host[:porta]`) da LeadForge, ou `null` se a URL for inválida. */
export function leadforgeOrigin(intakeUrl: string | undefined | null): string | null {
  if (!intakeUrl) return null;
  try {
    return new URL(intakeUrl).origin;
  } catch {
    return null;
  }
}

export type CheckoutUrlRejection =
  | "ausente"
  | "malformada"
  | "protocolo"
  | "credenciais"
  | "outra-origem"
  | "sem-origem-leadforge";

/**
 * Confere o `checkoutUrl` devolvido pela LeadForge antes de mandar o
 * navegador para ele. Só passa URL absoluta, `https:` (ou `http:` em
 * loopback, para desenvolvimento), sem usuário/senha embutidos e da MESMA
 * origem da LeadForge configurada em `LEADFORGE_INTAKE_URL`. Qualquer outra
 * coisa (outra origem, `javascript:`, relativa, malformada) → `null`.
 */
export function validateCheckoutUrl(
  raw: unknown,
  intakeUrl: string | undefined | null
): { url: string | null; rejected?: CheckoutUrlRejection } {
  if (typeof raw !== "string" || raw.trim() === "") {
    return { url: null, rejected: "ausente" };
  }
  const expected = leadforgeOrigin(intakeUrl);
  if (!expected) return { url: null, rejected: "sem-origem-leadforge" };

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return { url: null, rejected: "malformada" };
  }
  const loopbackHttp = url.protocol === "http:" && LOOPBACK.has(url.hostname);
  if (url.protocol !== "https:" && !loopbackHttp) {
    return { url: null, rejected: "protocolo" };
  }
  if (url.username || url.password) {
    return { url: null, rejected: "credenciais" };
  }
  if (url.origin !== expected) {
    return { url: null, rejected: "outra-origem" };
  }
  return { url: url.toString() };
}

/** Atalho: só a URL aceita (ou `null`), registrando no log o MOTIVO da recusa. */
export function safeCheckoutUrl(
  raw: unknown,
  intakeUrl: string | undefined | null,
  logTag = "leadforge"
): string | null {
  const { url, rejected } = validateCheckoutUrl(raw, intakeUrl);
  // "ausente" é o caso normal (sem valor a cobrar ou LeadForge antiga).
  if (!url && rejected && rejected !== "ausente") {
    // Só o motivo: nada da URL, do pedido ou do cliente vai para o log.
    console.warn(`[${logTag}] checkoutUrl recusado: ${rejected}`);
  }
  return url;
}
