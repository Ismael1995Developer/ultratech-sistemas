"use client";

import { useState, useEffect } from "react";
import { ExternalLink, Clock, Zap } from "lucide-react";

interface CourseCard2Props {
  className?: string;
}

export default function CourseCard2({ className = "" }: CourseCard2Props) {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isExpired, setIsExpired] = useState(false);
  const [currentCourse, setCurrentCourse] = useState<"promo" | "normal" | "expired">("promo");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Aguarda hidratação para evitar problemas de SSR
    if (typeof window === "undefined") return;

    // Verifica se há tempo salvo no localStorage
    const savedTime = localStorage.getItem("course2-timer");
    const savedState = localStorage.getItem("course2-state");

    if (savedTime && savedState) {
      const remainingTime =
        parseInt(savedTime) -
        Math.floor((Date.now() - parseInt(localStorage.getItem("course2-start") || "0")) / 1000);

      if (remainingTime > 0) {
        setTimeLeft(remainingTime);
        setCurrentCourse(savedState as "promo" | "normal" | "expired");
      } else {
        // Tempo expirou
        setCurrentCourse("expired");
        setIsExpired(true);
      }
    } else {
      // Inicia novo timer de 5 minutos para promoção
      setTimeLeft(300); // 5 minutos
      setCurrentCourse("promo");
      localStorage.setItem("course2-start", Date.now().toString());
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0 || isExpired) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;

        if (newTime <= 0) {
          // Tempo da promoção acabou, inicia timer do curso normal
          if (currentCourse === "promo") {
            setCurrentCourse("normal");
            setTimeLeft(600); // 10 minutos para curso normal
            localStorage.setItem("course2-state", "normal");
            localStorage.setItem("course2-start", Date.now().toString());
            return 600;
          } else if (currentCourse === "normal") {
            // Tempo do curso normal acabou
            setCurrentCourse("expired");
            setIsExpired(true);
            localStorage.setItem("course2-state", "expired");
            clearInterval(timer);
            return 0;
          }
        }

        // Salva tempo restante
        localStorage.setItem("course2-timer", newTime.toString());
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, currentCourse, isExpired]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getCourseData = () => {
    switch (currentCourse) {
      case "promo":
        return {
          title: "Como Lucrar com Laudo de Engenharia Elétrica",
          price: "R$ 49,90",
          installment: "7x de R$ 8,16",
          link: "https://go.hotmart.com/A102025721G",
          description:
            "Descubra o potencial de lucro nos laudos técnicos em engenharia elétrica com este e-book envolvente",
          features: [
            "Laudos de inspeção elétrica",
            "Laudos de conformidade de aterramento",
            "Laudos de SPDA (proteção contra raios)",
            "Laudos de conformidade fotovoltaica",
            "Automação residencial e predial",
            "Sistemas de iluminação e controle",
          ],
          bgColor: "from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-800/20",
          titleColor: "text-green-800 dark:text-green-400",
          priceColor: "text-green-600 dark:text-green-400",
          badge: "🔥 PROMOÇÃO LIMITADA",
          badgeColor: "bg-green-500 text-white",
        };
      case "normal":
        return {
          title: "SPDA Instalação e Inspeção",
          price: "R$ 297.00",
          installment: "12x de R$ 32,55",
          link: "https://go.hotmart.com/D102025757I",
          description: "O curso SPDA Instalação e Inspeção foi desenvolvido para engenheiros, técnicos, projetistas, instaladores, inspetores e outros profissionais que desejam se especializar em sistemas de proteção contra descargas atmosféricas (SPDA).",
          features: [
            "SPDA Instalação",
            "SPDA Inspeção",
            "Diagnóstico e reparo",
            "Instalação de sistemas",
            "Inspeção de sistemas",
            "Certificado digital incluso",
          ],
          bgColor: "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20",
          titleColor: "text-blue-800 dark:text-blue-400",
          priceColor: "text-blue-600 dark:text-blue-400",
          badge: "⚡ OFERTA LIMITADA",
          badgeColor: "bg-blue-500 text-white",
        };
      case "normal":
        return {
          title: "Curso 3 em 1 Instalador Solar, Eletricista Predial/Residencial e Gestor de Obras",
          price: "R$ 47,99",
          installment: "Temporariamente fora",
          link: "#",
          description: "Aprenda a instalar sistemas fotovoltaicos, realizar projetos elétricos prediais/residenciais e gerenciar obras com nosso pack completo e personalizado.",
          features: [
            "Volte mais tarde",
            "Instalação de sistemas",
            "Projetos elétricos",
            "Gestão de obras",
            "Contate-nos para mais informações",
          ],
          bgColor: "from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20",
          titleColor: "text-gray-800 dark:text-gray-400",
          priceColor: "text-gray-600 dark:text-gray-400",
          badge: "⏰ OFERTA LIMITADA",
          badgeColor: "bg-gray-500 text-white",
        };
      case "expired":
          return {
            title: "Curso Indisponível",
            price: "R$ --,--",
            installment: "Temporariamente fora",
            link: "#",
            description: "Este curso está temporariamente indisponível",
            features: [
              "Volte mais tarde",
              "Outros cursos disponíveis",
              "Contate-nos para mais informações",
            ],
            bgColor: "from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20",
            titleColor: "text-gray-800 dark:text-gray-400",
            priceColor: "text-gray-600 dark:text-gray-400",
            badge: "⏰ OFERTA ESGOTADA",
            badgeColor: "bg-gray-500 text-white",
          };
    }
  };

  const courseData = getCourseData();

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
      className={`bg-gradient-to-br ${courseData.bgColor} p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ${className} ${
        isExpired ? "opacity-60" : ""
      }`}
    >
      {/* Badge de Promoção */}
      <div
        className={`inline-block ${courseData.badgeColor} text-xs font-bold px-3 py-1 rounded-full mb-4 animate-pulse`}
      >
        {courseData.badge}
      </div>

      {/* Ícone */}
      <div className="text-4xl mb-4">⚡</div>

      {/* Título */}
      <h3 className={`text-xl font-bold ${courseData.titleColor} mb-3`}>{courseData.title}</h3>

      {/* Descrição */}
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{courseData.description}</p>

      {/* Features */}
      <ul className="text-left text-sm text-gray-600 dark:text-gray-300 space-y-2 mb-6">
        {courseData.features.map((feature, index) => (
          <li key={index}>• {feature}</li>
        ))}
      </ul>

      {/* Cronômetro */}
      {!isExpired && (
        <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-orange-300 dark:border-orange-600">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-orange-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Oferta termina em:
            </span>
          </div>
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 text-center">
            {formatTime(timeLeft)}
          </div>
        </div>
      )}

      {/* Preço e Parcelamento */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <span className={`text-2xl font-bold ${courseData.priceColor}`}>{courseData.price}</span>
          <div className="text-sm text-gray-500 dark:text-gray-400">{courseData.installment}</div>
        </div>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {currentCourse === "promo" ? "E-book" : "60h"}
        </span>
      </div>

      {/* Botão CTA */}
      {!isExpired ? (
        <button
          onClick={() => window.open(courseData.link, "_blank", "noopener,noreferrer")}
          className={`w-full ${
            currentCourse === "promo"
              ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
              : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
          } text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 cursor-pointer`}
        >
          <Zap className="w-5 h-5" />
          {currentCourse === "promo" ? "Garantir Promoção" : "Acessar Curso"}
          <ExternalLink className="w-4 h-4" />
        </button>
      ) : (
        <button
          disabled
          className="w-full bg-gray-400 text-gray-600 font-bold py-3 px-6 rounded-lg cursor-not-allowed"
        >
          Oferta Esgotada
        </button>
      )}

      {/* Disclaimer */}
      <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
        Produto independente - não afiliado à Ultratech Sistemas
      </p>
    </div>
  );
}
