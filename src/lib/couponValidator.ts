// Helpers de cálculo de desconto de cupom. A validação do CÓDIGO em si não é
// mais feita aqui (lista fixa) — é real, via /api/validar-cupom, que repassa
// pro sistema LeadForge (aba Comercial → Cupons).

export interface CouponData {
  code: string;
  discountPercentage: number;
  description: string | null;
}

/**
 * Aplica desconto ao valor total
 * @param totalValue - Valor total antes do desconto
 * @param discountPercentage - Percentual de desconto
 * @returns Valor com desconto aplicado
 */
export function applyDiscount(totalValue: number, discountPercentage: number): number {
  if (totalValue <= 0 || discountPercentage <= 0) {
    return totalValue;
  }

  const discountAmount = (totalValue * discountPercentage) / 100;
  return Math.max(0, totalValue - discountAmount);
}

/**
 * Calcula o valor do desconto em reais
 * @param totalValue - Valor total antes do desconto
 * @param discountPercentage - Percentual de desconto
 * @returns Valor do desconto em reais
 */
export function calculateDiscountAmount(totalValue: number, discountPercentage: number): number {
  if (totalValue <= 0 || discountPercentage <= 0) {
    return 0;
  }

  return (totalValue * discountPercentage) / 100;
}
