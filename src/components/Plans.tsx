"use client";

import { useState } from "react";
import PlanToggle from "./PlanToggle";
import PaymentMethods from "./PaymentMethods";

interface PlansProps {
  onOpenPricePopup: () => void;
}

export default function Plans({ onOpenPricePopup }: PlansProps) {
  const [isAnnual, setIsAnnual] = useState(false);

  const handlePlanToggle = (annual: boolean) => {
    setIsAnnual(annual);
  };

  const calculatePrice = (monthlyPrice: number) => {
    if (isAnnual) {
      const annualPrice = monthlyPrice * 12;
      const discount = annualPrice * 0.1; // 10% desconto
      return Math.round(annualPrice - discount);
    }
    return monthlyPrice;
  };

  const getPriceDisplay = (monthlyPrice: number) => {
    if (isAnnual) {
      const annualPrice = calculatePrice(monthlyPrice);
      return {
        price: `R$ ${annualPrice.toLocaleString("pt-BR")}`,
        period: "/ano",
        original: `R$ ${(monthlyPrice * 12).toLocaleString("pt-BR")}`,
        savings: `Economia de R$ ${Math.round(monthlyPrice * 12 * 0.1).toLocaleString("pt-BR")}`,
      };
    }
    return {
      price: `R$ ${monthlyPrice.toLocaleString("pt-BR")}`,
      period: "/mês",
      original: null,
      savings: null,
    };
  };

  return (
    <section
      id="planos"
      className="py-20 bg-gray-50 dark:bg-gray-900"
      itemScope
      itemType="https://schema.org/Product"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4" itemProp="name">
            Planos de Projetos Ultratech
          </h2>
          <p
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            itemProp="description"
          >
            Escolha o plano ideal para sua empresa e maximize sua produtividade com nossos serviços
            de engenharia especializados.
          </p>
        </div>

        <PlanToggle onToggle={handlePlanToggle} />

        <div className="grid md:grid-cols-3 gap-8">
          {/* Plano Ultra */}
          <div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 relative"
            itemScope
            itemType="https://schema.org/Product"
          >
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2" itemProp="name">
                Ultra
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm" itemProp="description">
                Para iniciantes / baixo volume
              </p>
            </div>

            <div className="text-center mb-8">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {getPriceDisplay(690).price}
              </div>
              <div className="text-gray-600 dark:text-gray-300">{getPriceDisplay(690).period}</div>
              {getPriceDisplay(690).original && (
                <div className="text-sm text-gray-500 dark:text-gray-400 line-through mt-1">
                  {getPriceDisplay(690).original}
                </div>
              )}
              {getPriceDisplay(690).savings && (
                <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-1">
                  {getPriceDisplay(690).savings}
                </div>
              )}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  2 projetos/mês incluídos (≤ 7,5 kW)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Excedente: R$ 449 cada</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">SLA: até 5 dias úteis</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">1 revisão por projeto</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Suporte: horário comercial</span>
              </div>
            </div>

            <a
              href="https://pay.hotmart.com/C102026628E?off=03w33b8a"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center"
            >
              Escolher Ultra
            </a>
          </div>

          {/* Plano Power - Recomendado */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 relative border-2 border-orange-500 transform scale-105">
            {/* Badge Mais Vendido */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                🏆 MAIS VENDIDO
              </div>
            </div>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Power</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Para parceiros com fluxo constante
              </p>
            </div>

            <div className="text-center mb-8">
              <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                {getPriceDisplay(1990).price}
              </div>
              <div className="text-gray-600 dark:text-gray-300">{getPriceDisplay(1990).period}</div>
              {getPriceDisplay(1990).original && (
                <div className="text-sm text-gray-500 dark:text-gray-400 line-through mt-1">
                  {getPriceDisplay(1990).original}
                </div>
              )}
              {getPriceDisplay(1990).savings && (
                <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-1">
                  {getPriceDisplay(1990).savings}
                </div>
              )}
              {!isAnnual && (
                <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                  Economia de ~20%
                </div>
              )}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  5 projetos/mês incluídos (≤ 7,5 kW)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Excedente: R$ 399 cada</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">SLA: até 72h úteis</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">2 revisões por projeto</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  Suporte prioritário + painel
                </span>
              </div>
            </div>

            <a
              href="https://pay.hotmart.com/C102026628E?off=sbg2izyy"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center"
            >
              Escolher Power
            </a>
          </div>

          {/* Plano UltraPower */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 relative">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">UltraPower</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Para alto volume / urgência
              </p>
            </div>

            <div className="text-center mb-8">
              <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                {getPriceDisplay(4990).price}
              </div>
              <div className="text-gray-600 dark:text-gray-300">{getPriceDisplay(4990).period}</div>
              {getPriceDisplay(4990).original && (
                <div className="text-sm text-gray-500 dark:text-gray-400 line-through mt-1">
                  {getPriceDisplay(4990).original}
                </div>
              )}
              {getPriceDisplay(4990).savings && (
                <div className="text-sm text-green-600 dark:text-green-400 font-semibold mt-1">
                  {getPriceDisplay(4990).savings}
                </div>
              )}
              {!isAnnual && (
                <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                  Economia de ~17%
                </div>
              )}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  12 projetos/mês incluídos (≤ 7,5 kW)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Excedente: R$ 349 cada</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">SLA: 24-48h úteis</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Revisões ilimitadas</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full"></div>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Engenheiro dedicado</span>
              </div>
            </div>

            <a
              href="https://pay.hotmart.com/C102026628E?off=zw8w6d2o"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center"
            >
              Escolher UltraPower
            </a>
          </div>
        </div>

        {/* Modalidades de Pagamento */}
        <div className="mt-12">
          <PaymentMethods />
        </div>

        {/* Regras Gerais */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 text-center">
            Regras Gerais dos Planos
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600 dark:text-gray-300">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>
                  <strong>Rollover:</strong> até 50% da franquia acumulável por 30 dias
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>
                  <strong>Sem fidelidade:</strong> cancelamento com aviso de 30 dias
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>
                  <strong>Excedente de potência:</strong> R$ 80/kWp acima de 7,5 kW
                </span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>
                  <strong>ART e homologação:</strong> conforme escopo padrão Ultratech
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>
                  <strong>Anual:</strong> 2 meses grátis (paga 10)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>
                  <strong>Suporte:</strong> WhatsApp, e-mail e painel exclusivo
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-orange-600 p-8 rounded-xl text-white">
            <h3 className="text-2xl font-bold mb-4">Comece Agora com Ultratech</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Escolha seu plano e transforme sua produtividade em projetos de energia solar. Nossa
              equipe de engenheiros especializados está pronta para acelerar seus resultados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onOpenPricePopup}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Solicitar Proposta
              </button>
              <a
                href="https://wa.me/5554999961487?text=Olá! Gostaria de conhecer os planos de projetos da Ultratech Sistemas."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                📱 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Dados estruturados para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Planos de Projetos Ultratech",
            description:
              "Planos de assinatura para projetos de energia solar e engenharia elétrica",
            brand: {
              "@type": "Brand",
              name: "Ultratech Sistemas",
            },
            offers: [
              {
                "@type": "Offer",
                name: "Plano Ultra",
                description: "Para iniciantes / baixo volume",
                price: "690.00",
                priceCurrency: "BRL",
                priceSpecification: {
                  "@type": "RecurringPaymentsPriceSpecification",
                  price: "690.00",
                  priceCurrency: "BRL",
                  billingIncrement: "P1M",
                },
                availability: "https://schema.org/InStock",
                url: "https://ultratechsistemas.com.br/#planos",
              },
              {
                "@type": "Offer",
                name: "Plano Power",
                description: "Para parceiros com fluxo constante",
                price: "1990.00",
                priceCurrency: "BRL",
                priceSpecification: {
                  "@type": "RecurringPaymentsPriceSpecification",
                  price: "1990.00",
                  priceCurrency: "BRL",
                  billingIncrement: "P1M",
                },
                availability: "https://schema.org/InStock",
                url: "https://ultratechsistemas.com.br/#planos",
              },
              {
                "@type": "Offer",
                name: "Plano UltraPower",
                description: "Para alto volume / urgência",
                price: "4990.00",
                priceCurrency: "BRL",
                priceSpecification: {
                  "@type": "RecurringPaymentsPriceSpecification",
                  price: "4990.00",
                  priceCurrency: "BRL",
                  billingIncrement: "P1M",
                },
                availability: "https://schema.org/InStock",
                url: "https://ultratechsistemas.com.br/#planos",
              },
            ],
            category: "Serviços de Engenharia",
            provider: {
              "@type": "Organization",
              name: "Ultratech Sistemas",
              url: "https://ultratechsistemas.com.br",
            },
          }),
        }}
      />
    </section>
  );
}
