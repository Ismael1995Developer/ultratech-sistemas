"use client";

import { useState } from "react";
import { Calendar, CreditCard, Smartphone, Wallet } from "lucide-react";

interface PlanToggleProps {
  onToggle: (isAnnual: boolean) => void;
}

export default function PlanToggle({ onToggle }: PlanToggleProps) {
  const [isAnnual, setIsAnnual] = useState(false);

  const handleToggle = () => {
    const newValue = !isAnnual;
    setIsAnnual(newValue);
    onToggle(newValue);
  };

  return (
    <div className="flex flex-col items-center gap-6 mb-12">
      {/* Toggle Button */}
      <div className="flex items-center gap-4">
        <span
          className={`text-sm font-medium ${!isAnnual ? "text-orange-600 dark:text-orange-400" : "text-gray-500 dark:text-gray-400"}`}
        >
          Mensal
        </span>
        <button
          onClick={handleToggle}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ${
            isAnnual ? "bg-orange-600" : "bg-gray-300 dark:bg-gray-600"
          }`}
          aria-label="Alternar entre mensal e anual"
        >
          <span
            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
              isAnnual ? "translate-x-7" : "translate-x-1"
            }`}
          />
        </button>
        <span
          className={`text-sm font-medium ${isAnnual ? "text-orange-600 dark:text-orange-400" : "text-gray-500 dark:text-gray-400"}`}
        >
          Anual
        </span>
      </div>

      {/* Desconto Banner */}
      {isAnnual && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span className="font-bold">10% de desconto no pagamento anual!</span>
          </div>
        </div>
      )}
    </div>
  );
}
