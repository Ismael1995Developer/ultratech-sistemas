/**
 * Repassa o resultado de um pagamento pro LeadForge, vinculado ao Project
 * criado pela intake de microgeração (mesmas envs de `/api/solicitar-projeto`:
 * `LEADFORGE_INTAKE_URL` aponta pro endpoint de intake — o de pagamento é o
 * mesmo host, sub-rota `/pagamento`). Best-effort: se falhar, loga e segue —
 * não pode derrubar o checkout do cliente.
 */

import type { PaymentResult } from "./types";

export interface ForwardPaymentInput {
  projectId: string;
  result: PaymentResult;
  amount: number;
  payerEmail?: string;
}

function paymentEndpoint(intakeUrl: string): string {
  return intakeUrl.replace(/\/+$/, "") + "/pagamento";
}

export async function forwardPaymentToLeadforge(input: ForwardPaymentInput): Promise<void> {
  const target = process.env.LEADFORGE_INTAKE_URL;
  const secret = process.env.LEADFORGE_INTAKE_SECRET;
  if (!target || !secret) return; // integração desligada — não é erro fatal

  try {
    const res = await fetch(paymentEndpoint(target), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-intake-secret": secret,
      },
      body: JSON.stringify({
        projectId: input.projectId,
        externalId: input.result.externalId,
        status: input.result.status,
        statusDetail: input.result.statusDetail,
        amount: input.amount,
        method: input.result.method,
        payerEmail: input.payerEmail,
        raw: input.result.raw,
      }),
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
