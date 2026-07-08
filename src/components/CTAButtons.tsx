"use client";

import { useState } from "react";
import ServiceRequestPopup from "./ServiceRequestPopup";

interface CTAButtonsProps {
  /** Nome legível do serviço (mostrado no popup e no lead do LeadForge). */
  serviceName: string;
  /** Id do catálogo de serviços do LeadForge (lib/projetos/config.ts). */
  servicoId: string;
  className?: string;
}

/**
 * CTA de "Solicitar Orçamento" — usado em todas as páginas de serviço de
 * engenharia elétrica. Antes ia direto pro WhatsApp (ou abria um "formulário"
 * que só montava uma mensagem de WhatsApp); agora abre o formulário
 * ServiceRequestPopup, que cria um lead de verdade no LeadForge. O único
 * botão que ainda vai pro WhatsApp no site é o WhatsAppFloatButton.
 */
export default function CTAButtons({ serviceName, servicoId, className = "" }: CTAButtonsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const baseClasses =
    "px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer";
  const primaryClasses = "bg-orange-600 hover:bg-orange-700 text-white";

  return (
    <>
      <div className={`flex flex-col sm:flex-row gap-4 justify-center ${className}`}>
        <button onClick={() => setIsOpen(true)} className={`${baseClasses} ${primaryClasses}`}>
          📋 Solicitar Orçamento
        </button>
      </div>

      <ServiceRequestPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        serviceName={serviceName}
        servicoId={servicoId}
      />
    </>
  );
}
