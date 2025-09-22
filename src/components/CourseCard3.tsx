"use client";

import { useState, useEffect } from "react";
import { ExternalLink, Zap, Users, Award, BookOpen } from "lucide-react";

interface CourseCard3Props {
  className?: string;
}

export default function CourseCard3({ className = "" }: CourseCard3Props) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Aguarda hidratação para evitar problemas de SSR
    if (typeof window === "undefined") return;

    setIsLoading(false);
  }, []);

  // Mostra loading durante hidratação
  if (isLoading) {
    return (
      <div
        className={`bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 p-8 rounded-xl shadow-lg ${className}`}
      >
        <div className="animate-pulse">
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded mb-3"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
          <div className="space-y-2 mb-6">
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
          <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-800/20 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
    >
      {/* Badge de Promoção */}
      <div className="inline-block bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 animate-pulse">
        🎯 CURSO OFICIAL COMPLETO
      </div>

      {/* Ícone */}
      <div className="text-4xl mb-4">🎯</div>

      {/* Título */}
      <h3 className="text-xl font-bold text-purple-800 dark:text-purple-400 mb-3">
        Treinamento de Vendas de Energia Solar na Prática
      </h3>

      {/* Descrição */}
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
        O mais completo Curso para Vendedores de Energia Solar do Brasil. Transforme seu potencial
        de vendas e domine o mercado.
      </p>

      {/* Features */}
      <ul className="text-left text-sm text-gray-600 dark:text-gray-300 space-y-2 mb-6">
        <li>• 29 aulas divididas em 3 módulos</li>
        <li>• Conceitos básicos de elétrica e energia solar</li>
        <li>• Técnicas de vendas eficazes</li>
        <li>• Planejamento comercial completo</li>
        <li>• Metodologia comprovada por especialistas</li>
        <li>• Certificação reconhecida</li>
      </ul>

      {/* Estatísticas do Curso */}
      <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-purple-300 dark:border-purple-600">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <BookOpen className="w-5 h-5 text-purple-500 mx-auto mb-1" />
            <div className="text-lg font-bold text-purple-600 dark:text-purple-400">29</div>
            <div className="text-xs text-gray-600 dark:text-gray-300">Aulas</div>
          </div>
          <div>
            <Users className="w-5 h-5 text-purple-500 mx-auto mb-1" />
            <div className="text-lg font-bold text-purple-600 dark:text-purple-400">3</div>
            <div className="text-xs text-gray-600 dark:text-gray-300">Módulos</div>
          </div>
          <div>
            <Award className="w-5 h-5 text-purple-500 mx-auto mb-1" />
            <div className="text-lg font-bold text-purple-600 dark:text-purple-400">7+</div>
            <div className="text-xs text-gray-600 dark:text-gray-300">Anos Exp.</div>
          </div>
        </div>
      </div>

      {/* Preço e Parcelamento */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">R$ 497,00</span>
          <div className="text-sm text-gray-500 dark:text-gray-400">12x de R$ 49,70</div>
          <div className="text-xs text-green-600 dark:text-green-400 font-medium">
            ou R$ 497,00 à vista
          </div>
        </div>
        <span className="text-sm text-gray-500 dark:text-gray-400">40h</span>
      </div>

      {/* Botão CTA */}
      <button
        onClick={() =>
          window.open("https://chk.eduzz.com/2443793?a=22372178", "_blank", "noopener,noreferrer")
        }
        className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
      >
        <Zap className="w-5 h-5" />
        Garantir Vaga Agora
        <ExternalLink className="w-4 h-4" />
      </button>

      {/* Disclaimer */}
      <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
        Produto independente - não afiliado à Ultratech Sistemas
      </p>
    </div>
  );
}
