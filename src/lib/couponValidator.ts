// Componente protegido - apenas para acesso via GitHub
// Lista de cupons válidos com percentuais de desconto

export interface CouponData {
  code: string;
  discountPercentage: number;
  description: string;
  isActive: boolean;
}

// Lista de cupons válidos (5% a 10% de desconto)
export const VALID_COUPONS: CouponData[] = [
  {
    code: "ULTRA5",
    discountPercentage: 5,
    description: "Desconto de 5% para clientes Ultratech",
    isActive: true,
  },
  {
    code: "ENERGIA10",
    discountPercentage: 10,
    description: "Desconto de 10% para projetos de energia solar",
    isActive: true,
  },
  {
    code: "FASTTRACK7",
    discountPercentage: 7,
    description: "Desconto de 7% para projetos Fast Track",
    isActive: true,
  },
  {
    code: "PRIMEIRO8",
    discountPercentage: 8,
    description: "Desconto de 8% para novos clientes",
    isActive: true,
  },
  {
    code: "VOLUME6",
    discountPercentage: 6,
    description: "Desconto de 6% para projetos de alto volume",
    isActive: true,
  },
  {
    code: "TECNICO9",
    discountPercentage: 9,
    description: "Desconto de 9% para técnicos parceiros",
    isActive: true,
  },
  {
    code: "PROMO2024",
    discountPercentage: 10,
    description: "Promoção especial 2024 - 10% de desconto",
    isActive: true,
  },
  {
    code: "RENOVACAO5",
    discountPercentage: 5,
    description: "Desconto de 5% para renovações",
    isActive: true,
  },
  {
    code: "INDICACAO8",
    discountPercentage: 8,
    description: "Desconto de 8% por indicação",
    isActive: true,
  },
  {
    code: "FIDELIDADE6",
    discountPercentage: 6,
    description: "Desconto de 6% para clientes fiéis",
    isActive: true,
  },
];

/**
 * Valida um cupom de desconto
 * @param couponCode - Código do cupom a ser validado
 * @returns Objeto com informações do cupom ou null se inválido
 */
export function validateCoupon(couponCode: string): CouponData | null {
  if (!couponCode || typeof couponCode !== "string") {
    return null;
  }

  const normalizedCode = couponCode.trim().toUpperCase();

  const coupon = VALID_COUPONS.find((c) => c.code === normalizedCode && c.isActive);

  return coupon || null;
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
