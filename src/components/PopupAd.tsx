"use client";

import { useState, useEffect } from "react";
import { X, ExternalLink, Zap, FileText, TrendingUp } from "lucide-react";

export default function PopupAd() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Verifica se já mostrou o popup nesta sessão
    const hasShownPopup = sessionStorage.getItem("popup-ad-shown");
    if (hasShownPopup) {
      setHasShown(true);
      return;
    }

    // Mostra o popup após 30 segundos de leitura
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 30000); // 30 segundos

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("popup-ad-shown", "true");
    setHasShown(true);
  };

  const handleClickAd = () => {
    // Abre o link em nova aba
    window.open("https://kiwify.app/jhYDLsR?afid=mjnkeIh8", "_blank", "noopener,noreferrer");
    // Marca como mostrado
    handleClose();
  };

  // Não renderiza se já foi mostrado ou se não está visível
  if (hasShown || !isVisible) {
    return null;
  }

  return (
    <>
      {/* Overlay escuro */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300"
        onClick={handleClose}
        onKeyDown={(e) => e.key === "Escape" && handleClose()}
        role="button"
        tabIndex={0}
        aria-label="Fechar popup"
      />

      {/* Popup */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 scale-100">
          {/* Header com botão fechar */}
          <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Contrato Energia Solar
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Visual Law</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              aria-label="Fechar"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Conteúdo */}
          <div className="p-6">
            <div className="text-center mb-6">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Revitalize seu negócio solar! 🚀
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Plataforma completa de gestão integrada para empresas de energia solar
              </p>
            </div>

            {/* Benefícios */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileText className="w-3 h-3 text-green-600 dark:text-green-400" />
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Propostas profissionais</strong> geradas rapidamente
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <TrendingUp className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Dashboard completo</strong> com insights e controle total
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Zap className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Elimine planilhas</strong> do Excel e Word
                </p>
              </div>
            </div>

            {/* Destaque */}
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 p-4 rounded-lg mb-6">
              <p className="text-sm text-gray-800 dark:text-gray-200 text-center font-medium">
                &ldquo;Nunca mais você vai usar as velhas planilhas do Excel ou do Word. Gere a
                partir de agora propostas profissionais de maneira rápida e fácil.&rdquo;
              </p>
            </div>

            {/* Botão CTA */}
            <button
              onClick={handleClickAd}
              className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-5 h-5" />
              Conhecer a Plataforma
            </button>

            {/* Disclaimer */}
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
              Produto independente - não afiliado à Ultratech Sistemas
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
