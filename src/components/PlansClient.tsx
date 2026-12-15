"use client";

import { useState } from "react";
import PlanToggle from "./PlanToggle";
import PaymentMethods from "./PaymentMethods";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

interface PlansClientProps {
  onSubscribePlan: (plan: string, amount: number, cycle: "mensal" | "anual") => void;
}

export default function PlansClient({ onSubscribePlan }: PlansClientProps) {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "Ultra",
      description: "Para iniciantes / baixo volume",
      monthlyPrice: "690.00",
      annualPrice: "6900.00",
      features: [
        "2 projetos/mês incluídos (≤ 7,5 kW)",
        "Excedente: R$ 449 cada",
        "SLA: até 5 dias úteis",
        "1 revisão por projeto",
        "Suporte: horário comercial",
      ],
      popular: false,
    },
    {
      name: "Power",
      description: "Para parceiros com fluxo constante",
      monthlyPrice: "1990.00",
      annualPrice: "19900.00",
      features: [
        "5 projetos/mês incluídos (≤ 7,5 kW)",
        "Excedente: R$ 399 cada",
        "SLA: até 72h úteis",
        "2 revisões por projeto",
        "Suporte prioritário + painel",
      ],
      popular: true,
    },
    {
      name: "UltraPower",
      description: "Para alto volume / urgência",
      monthlyPrice: "4990.00",
      annualPrice: "49900.00",
      features: [
        "12 projetos/mês incluídos (≤ 7,5 kW)",
        "Excedente: R$ 349 cada",
        "SLA: 24-48h úteis",
        "Revisões ilimitadas",
        "Engenheiro dedicado",
      ],
      popular: false,
    },
  ];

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
      className="section bg-white dark:bg-gray-900"
      itemScope
      itemType="https://schema.org/Product"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Título e Subtítulo */}
        <Reveal className="section-head">
          <h2 className="section-title dark:text-white">Planos de Projetos</h2>
          <p className="section-lead dark:text-gray-300">
            Escolha o plano ideal para suas necessidades e acelere seus resultados com projetos de
            qualidade garantida
          </p>
        </Reveal>

        {/* Toggle Anual/Mensal */}
        <div className="flex justify-center mb-8 xl:mb-10">
          <PlanToggle onToggle={handlePlanToggle} />
        </div>

        {/* Grid de Planos */}
        <div className="grid md:grid-cols-3 gap-5 xl:gap-6 mb-10 xl:mb-12">
          {plans.map((plan, index) => {
            const priceDisplay = getPriceDisplay(parseFloat(plan.monthlyPrice));
            return (
              <Reveal key={plan.name} delay={index * 100}>
                <TiltCard className="h-full">
                  <div
                    className={`h-full bg-white dark:bg-gray-800 rounded-xl p-6 xl:p-8 shadow-lg relative ${
                      plan.popular
                        ? "ring-2 ring-yellow-500 md:scale-[1.03] animate-glow-pulse"
                        : "ring-1 ring-gray-200 dark:ring-gray-700"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-yellow-500 text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold">
                          Mais Popular
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-6">
                      <h3 className="text-xl xl:text-2xl font-bold text-gray-800 dark:text-white mb-2">
                        {plan.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">{plan.description}</p>
                      <div className="mb-4">
                        <span className="text-3xl xl:text-4xl font-bold text-gray-800 dark:text-white">
                          {priceDisplay.price}
                        </span>
                        <span className="text-gray-600 dark:text-gray-300 ml-2">
                          {priceDisplay.period}
                        </span>
                      </div>
                      {priceDisplay.original && (
                        <div className="text-sm text-gray-500 dark:text-gray-400 line-through mb-1">
                          {priceDisplay.original}/ano
                        </div>
                      )}
                      {priceDisplay.savings && (
                        <div className="text-sm text-green-600 font-medium">
                          {priceDisplay.savings}
                        </div>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() =>
                        onSubscribePlan(
                          plan.name,
                          calculatePrice(parseFloat(plan.monthlyPrice)),
                          isAnnual ? "anual" : "mensal"
                        )
                      }
                      className={`btn-depth group w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-bold ${
                        plan.popular
                          ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                          : "bg-gray-800 hover:bg-gray-900 text-white"
                      }`}
                    >
                      Assinar {plan.name}
                      <svg
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </button>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Métodos de Pagamento */}
        <PaymentMethods />
      </div>
    </section>
  );
}
