"use client";

import React, { useState } from "react";
import ContactForm from "./ContactForm";

interface CTAButtonsProps {
  whatsappMessage: string;
  whatsappNumber?: string;
  contactText?: string;
  className?: string;
  serviceName?: string;
}

export default function CTAButtons({
  whatsappMessage,
  whatsappNumber = "5554999961487",
  contactText = "📧 Entrar em Contato",
  className = "",
  serviceName,
}: CTAButtonsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const baseClasses =
    "px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2";

  const primaryClasses = "bg-green-600 hover:bg-green-700 text-white";
  const secondaryClasses = "bg-white text-blue-600 hover:bg-gray-100";

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className={`flex flex-col sm:flex-row gap-4 justify-center ${className}`}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseClasses} ${primaryClasses}`}
        >
          📱 Solicitar Orçamento
        </a>
        <button onClick={openModal} className={`${baseClasses} ${secondaryClasses}`}>
          {contactText}
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-gray-800">Entre em Contato</h3>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
              <ContactForm serviceName={serviceName} onClose={closeModal} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
