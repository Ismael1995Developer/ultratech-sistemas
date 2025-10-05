"use client";

import { useState } from "react";

interface ContactFormProps {
  serviceName?: string;
  className?: string;
  onClose?: () => void;
}

type ClientType = "integrador" | "cliente-final" | "instalador";

export default function ContactForm({ serviceName, className = "", onClose }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    clientType: "" as ClientType | "",
    phone: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const generateWhatsAppMessage = () => {
    const clientTypeLabels = {
      integrador: "Integrador",
      "cliente-final": "Cliente Final",
      instalador: "Instalador",
    };

    const serviceText = serviceName ? `\n\n*Serviço de interesse:* ${serviceName}` : "";
    const clientTypeText = formData.clientType
      ? `\n*Tipo de cliente:* ${clientTypeLabels[formData.clientType]}`
      : "";

    return `Olá! Gostaria de solicitar informações sobre os serviços da Ultratech Sistemas.

*Dados do contato:*
*Nome:* ${formData.name}
*Telefone:* ${formData.phone}
*Email:* ${formData.email}${clientTypeText}${serviceText}

*Mensagem:* ${formData.message || "Gostaria de mais informações sobre os serviços oferecidos."}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const whatsappMessage = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/5554999961487?text=${encodeURIComponent(whatsappMessage)}`;

    // Abre o WhatsApp
    window.open(whatsappUrl, "_blank");

    // Reset do formulário após um pequeno delay
    setTimeout(() => {
      setFormData({
        name: "",
        clientType: "",
        phone: "",
        email: "",
        message: "",
      });
      setIsSubmitting(false);
      // Fecha o modal se a função onClose estiver disponível
      if (onClose) {
        onClose();
      }
    }, 1000);
  };

  return (
    <div className={`bg-white rounded-xl p-8 shadow-lg ${className}`}>
      {!onClose && (
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Entre em Contato Conosco</h3>
          <p className="text-gray-600">
            Preencha os dados abaixo e será direcionado para o WhatsApp
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Seu nome completo"
            />
          </div>

          <div>
            <label htmlFor="clientType" className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Cliente *
            </label>
            <select
              id="clientType"
              name="clientType"
              value={formData.clientType}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Selecione uma opção</option>
              <option value="integrador">Integrador</option>
              <option value="cliente-final">Cliente Final</option>
              <option value="instalador">Instalador</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Telefone/WhatsApp *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="(54) 99999-9999"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="seu@email.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Mensagem (opcional)
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Descreva brevemente sua necessidade ou dúvida..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Enviando...
            </>
          ) : (
            <>📱 Enviar via WhatsApp</>
          )}
        </button>
      </form>

      <div className="mt-4 text-center text-sm text-gray-500">
        <p>Os dados serão enviados diretamente para nosso WhatsApp</p>
      </div>
    </div>
  );
}
