/**
 * Token do checkout (Feature-069.3 do LeadForge). O valor a cobrar é
 * calculado pelo LeadForge na intake (`valorDevido`); este servidor assina
 * `{tipo, referência, valor}` e o navegador só carrega o token até
 * `/api/pagamentos/criar`, que cobra o valor DO TOKEN — nunca um `amount`
 * vindo do navegador.
 *
 * Sem estado e sem variável nova: a chave HMAC é derivada (HKDF) do
 * `LEADFORGE_INTAKE_SECRET`, que já existe neste servidor. Sem o segredo,
 * nenhum token é emitido nem aceito (falha fechada).
 */

import crypto from "node:crypto";

export type CheckoutKind = "projeto" | "plano";

export interface CheckoutClaims {
  kind: CheckoutKind;
  /** projectId (projeto) ou clientId (plano) no LeadForge. */
  reference: string;
  /** Valor em reais, com centavos. */
  amount: number;
  /** Expiração (epoch ms). */
  exp: number;
}

/** O checkout acontece logo após a solicitação; 6 h cobre quem volta depois. */
const TTL_MS = 6 * 60 * 60 * 1000;

function signingKey(): Buffer | null {
  const secret = process.env.LEADFORGE_INTAKE_SECRET;
  if (!secret) return null;
  return Buffer.from(
    crypto.hkdfSync("sha256", secret, "ultratech-checkout", "checkout-token-v1", 32)
  );
}

function hmac(key: Buffer, payload: string): string {
  return crypto.createHmac("sha256", key).update(payload).digest("base64url");
}

/** Assina o valor devido. Sem segredo ou com dados inválidos → null. */
export function signCheckoutToken(
  input: { kind: CheckoutKind; reference: string; amount: number },
  now: number = Date.now()
): string | null {
  const key = signingKey();
  if (!key) return null;
  if (!input.reference || !Number.isFinite(input.amount) || input.amount <= 0) {
    return null;
  }
  const claims: CheckoutClaims = {
    kind: input.kind,
    reference: input.reference,
    // Centavos inteiros no token: sem resíduo de ponto flutuante.
    amount: Math.round(input.amount * 100) / 100,
    exp: now + TTL_MS,
  };
  const payload = Buffer.from(JSON.stringify(claims)).toString("base64url");
  return `${payload}.${hmac(key, payload)}`;
}

/** Confere assinatura, formato e validade. Qualquer falha → null. */
export function verifyCheckoutToken(
  token: string | null | undefined,
  now: number = Date.now()
): CheckoutClaims | null {
  const key = signingKey();
  if (!key || !token) return null;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined) return null;

  const expected = Buffer.from(hmac(key, payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) {
    return null;
  }

  let claims: CheckoutClaims;
  try {
    claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (
    (claims.kind !== "projeto" && claims.kind !== "plano") ||
    typeof claims.reference !== "string" ||
    !claims.reference ||
    typeof claims.amount !== "number" ||
    !(claims.amount > 0) ||
    typeof claims.exp !== "number" ||
    claims.exp < now
  ) {
    return null;
  }
  return claims;
}
