"use client";

import { useState } from "react";
import { X, Loader2, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { maskPhone } from "@/utils/masks";

/**
 * Formulário genérico de solicitação de orçamento — reaproveitado por todas
 * as páginas de serviço de engenharia elétrica (Termografia, Aterramento,
 * SPDA, Laudos, Projetos Elétricos Industriais etc.). Substitui os botões que
 * antes iam direto pro WhatsApp: aqui os dados viram um lead de verdade no
 * LeadForge (Project no espaço Ultratech), sem preço/checkout — a equipe
 * comercial orça depois de receber o lead.
 *
 * `servicoId` é o id do catálogo em lib/projetos/config.ts (LeadForge) — só
 * decide em qual quadro/fluxo o lead cai lá dentro; o cliente nunca vê esse
 * valor, só o `serviceName` legível.
 */

const WHATSAPP_URL =
  "https://wa.me/5554991492210?text=" +
  encodeURIComponent("Olá! Acabei de enviar uma solicitação pelo site.");

type ClientType = "integrador" | "cliente-final" | "instalador";

interface ServiceRequestPopupProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName: string;
  servicoId: string;
}

const inputCls =
  "w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500";
const labelCls = "block text-sm font-medium text-gray-700 mb-1";

export default function ServiceRequestPopup({
  isOpen,
  onClose,
  serviceName,
  servicoId,
}: ServiceRequestPopupProps) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleClose = () => {
    setDone(false);
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const fd = new FormData(e.currentTarget);

    if (!fd.get("lgpd")) {
      setError("É necessário autorizar o uso dos dados para contato.");
      return;
    }

    const payload = {
      nome: String(fd.get("nome") || ""),
      clientType: (String(fd.get("clientType") || "") || undefined) as ClientType | undefined,
      whatsapp: String(fd.get("whatsapp") || ""),
      email: String(fd.get("email") || ""),
      mensagem: String(fd.get("mensagem") || "") || undefined,
      servico: serviceName,
      servicoId,
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/solicitar-servico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.error || "Não foi possível enviar a solicitação.");
      }
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao enviar.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60"
        onClick={handleClose}
        onKeyDown={(e) => e.key === "Escape" && handleClose()}
        role="button"
        tabIndex={-1}
        aria-label="Fechar"
      />
      <div className="relative bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Solicitar orçamento</h3>
            <p className="text-xs text-gray-500">{serviceName}</p>
          </div>
          <button
            onClick={handleClose}
            aria-label="Fechar"
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {done ? (
          <div className="p-6 text-center">
            <CheckCircle2 className="w-14 h-14 mx-auto mb-4 text-green-500" />
            <h4 className="text-lg font-bold text-gray-900 mb-2">Solicitação recebida!</h4>
            <p className="text-sm text-gray-600 max-w-sm mx-auto">
              Recebemos seus dados e enviamos uma confirmação para o seu e-mail. Nossa equipe vai
              entrar em contato pelo WhatsApp para dar sequência ao orçamento.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Falar pelo WhatsApp
              </a>
              <button
                onClick={handleClose}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
              >
                Fechar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Honeypot anti-bot (escondido) */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div>
              <label className={labelCls} htmlFor="servico-nome">
                Nome completo *
              </label>
              <input id="servico-nome" name="nome" required className={inputCls} />
            </div>

            <div>
              <label className={labelCls} htmlFor="servico-clientType">
                Tipo de cliente
              </label>
              <select id="servico-clientType" name="clientType" className={inputCls}>
                <option value="">Selecione uma opção</option>
                <option value="integrador">Integrador</option>
                <option value="cliente-final">Cliente Final</option>
                <option value="instalador">Instalador</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls} htmlFor="servico-whatsapp">
                  WhatsApp *
                </label>
                <input
                  id="servico-whatsapp"
                  name="whatsapp"
                  required
                  inputMode="numeric"
                  placeholder="(54) 90000-0000"
                  maxLength={15}
                  onChange={(e) => {
                    e.target.value = maskPhone(e.target.value);
                  }}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="servico-email">
                  E-mail *
                </label>
                <input id="servico-email" name="email" type="email" required className={inputCls} />
              </div>
            </div>

            <div>
              <label className={labelCls} htmlFor="servico-mensagem">
                Mensagem (opcional)
              </label>
              <textarea
                id="servico-mensagem"
                name="mensagem"
                rows={3}
                className={`${inputCls} resize-none`}
                placeholder="Descreva brevemente sua necessidade..."
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input type="checkbox" name="lgpd" className="mt-0.5 h-4 w-4 accent-orange-600" />
              <span>
                Autorizo o uso dos meus dados para contato comercial, conforme a{" "}
                <a
                  href="/politica-privacidade"
                  target="_blank"
                  className="text-orange-600 underline"
                >
                  Política de Privacidade
                </a>
                . *
              </span>
            </label>

            {error && (
              <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-2.5 rounded-lg font-semibold disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {submitting ? "Enviando..." : "Enviar solicitação"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
