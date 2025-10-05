interface CoursePricingProps {
  price: string;
  installmentCount?: number;
  installmentValue?: string;
  originalPrice?: string;
  discountPrice?: string;
  priceValidUntil?: string;
  className?: string;
}

export default function CoursePricing({
  price,
  installmentCount,
  installmentValue,
  originalPrice,
  discountPrice,
  priceValidUntil,
  className = "",
}: CoursePricingProps) {
  const formatPrice = (price: string) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(parseFloat(price));
  };

  const formatInstallment = (count: number, value: string) => {
    return `${count}x de ${formatPrice(value)}`;
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Preço principal */}
      <div className="flex items-baseline gap-2">
        {originalPrice && (
          <span className="text-lg text-gray-500 line-through">{formatPrice(originalPrice)}</span>
        )}
        <span className="text-2xl font-bold text-gray-900">{formatPrice(price)}</span>
        {discountPrice && (
          <span className="text-sm text-green-600 font-medium">
            {formatPrice(discountPrice)} à vista
          </span>
        )}
      </div>

      {/* Parcelamento */}
      {installmentCount && installmentValue && (
        <div className="text-lg text-gray-700">
          <span className="font-medium">
            {formatInstallment(installmentCount, installmentValue)}
          </span>
          {!discountPrice && (
            <span className="text-gray-600 ml-2">ou {formatPrice(price)} à vista</span>
          )}
        </div>
      )}

      {/* Validade da promoção */}
      {priceValidUntil && (
        <div className="text-sm text-orange-600 font-medium">
          Promoção válida até {new Date(priceValidUntil).toLocaleDateString("pt-BR")}
        </div>
      )}
    </div>
  );
}
