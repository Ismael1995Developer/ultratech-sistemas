/**
 * Repassa o resultado de um pagamento pro LeadForge — vinculado ao Project da
 * intake de microgeração OU ao Client da assinatura de plano, conforme quem
 * chama. `LEADFORGE_INTAKE_URL` aponta pro endpoint de intake de projeto
 * (`/api/public/projetos-solar`); a base comum `/api/public` é derivada dele
 * pra achar o endpoint irmão de planos (`/api/public/planos-ultratech`).
 * Best-effort: se falhar, loga e segue — não pode derrubar o checkout.
 */

import type { PaymentResult } from "./types";

export interface ForwardPaymentInput {
  projectId: string;
  result: PaymentResult;
  amount: number;
  payerEmail?: string;
}

export interface ForwardPlanPaymentInput {
  clientId: string;
  result: PaymentResult;
  amount: number;
  payerEmail?: string;
}

/**
 * `.../api/public/projetos-solar` → `.../api/public` (remove o último
 * segmento). Exportado pra quem monta a URL de outros endpoints irmãos
 * (ex.: /api/assinar-plano usa isso pra achar /api/public/planos-ultratech).
 */
export function publicBase(intakeUrl: string): string {
  return intakeUrl.replace(/\/[^/]+\/?$/, "");
}

async function postToLeadforge(
  url: string,
  secret: string,
  body: Record<string, unknown>
): Promise<void> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-intake-secret": secret,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error(
        "[forward-to-leadforge] resposta não-ok:",
        res.status,
        await res.text().catch(() => "")
      );
    }
  } catch (err) {
    console.error("[forward-to-leadforge] falha ao repassar:", err);
  }
}

export async function forwardPaymentToLeadforge(input: ForwardPaymentInput): Promise<void> {
  const target = process.env.LEADFORGE_INTAKE_URL;
  const secret = process.env.LEADFORGE_INTAKE_SECRET;
  if (!target || !secret) return; // integração desligada — não é erro fatal

  await postToLeadforge(`${target.replace(/\/+$/, "")}/pagamento`, secret, {
    projectId: input.projectId,
    externalId: input.result.externalId,
    status: input.result.status,
    statusDetail: input.result.statusDetail,
    amount: input.amount,
    method: input.result.method,
    payerEmail: input.payerEmail,
    raw: input.result.raw,
  });
}

export async function forwardPlanPaymentToLeadforge(input: ForwardPlanPaymentInput): Promise<void> {
  const target = process.env.LEADFORGE_INTAKE_URL;
  const secret = process.env.LEADFORGE_INTAKE_SECRET;
  if (!target || !secret) return;

  await postToLeadforge(`${publicBase(target)}/planos-ultratech/pagamento`, secret, {
    clientId: input.clientId,
    externalId: input.result.externalId,
    status: input.result.status,
    statusDetail: input.result.statusDetail,
    amount: input.amount,
    method: input.result.method,
    payerEmail: input.payerEmail,
    raw: input.result.raw,
  });
}
