/**
 * Ponto de entrada do módulo de pagamentos. Exporta o gateway ativo e os
 * tipos/config. Sem `repository.ts` aqui (o Ultratech não tem banco) — quem
 * persiste é o LeadForge, via `forward-to-leadforge.ts`.
 */

import { mercadoPagoGateway } from "./mercadopago";
import type { PaymentGateway } from "./types";

export const gateway: PaymentGateway = mercadoPagoGateway;

export * from "./types";
export { paymentsConfigured, mpPublicKey, mpWebhookSecret } from "./config";
export { verifyMercadoPagoWebhook } from "./mercadopago";
