"use client";

import { CreditCard, Smartphone, Wallet } from "lucide-react";

export default function PaymentMethods() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 text-center">
        Modalidades de Pagamento
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <CreditCard className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-3" />
          <span className="text-base font-medium text-gray-700 dark:text-gray-300">Cartão</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Crédito/Débito</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <Smartphone className="w-8 h-8 text-green-600 dark:text-green-400 mb-3" />
          <span className="text-base font-medium text-gray-700 dark:text-gray-300">PIX</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Instantâneo</span>
        </div>
        <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <Wallet className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-3" />
          <span className="text-base font-medium text-gray-700 dark:text-gray-300">Boleto</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">Bancário</span>
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
        Todas as modalidades disponíveis com segurança garantida
      </p>
    </div>
  );
}
