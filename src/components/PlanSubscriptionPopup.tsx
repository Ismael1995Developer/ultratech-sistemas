"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Loader2, CreditCard } from "lucide-react";
import { CheckoutBrick, type CheckoutResult } from "./pagamentos/CheckoutBrick";
import { ThreeDsChallenge } from "./pagamentos/ThreeDsChallenge";
import { PixPayment } from "./pagamentos/PixPayment";

/**
 * Popup de assinatura de plano (Ultra/Power/UltraPower — seção "Planos").
 * Abre a partir do botão do plano, já recebendo nome/preço/ciclo calculados.
 * Coleta dados do cliente e envia para /api/assinar-plano, que repassa ao
 * sistema LeadForge (espaço Ultratech) e cria o Cliente. Diferente do
 * formulário de projeto: sem upload de documento e sem "pagar depois" — uma
 * assinatura sem pagamento não faz sentido comercialmente, o pagamento é
 * parte do fluxo. Ao concluir, redireciona pra /obrigado (mesma página do
 * fluxo de projeto).
 */

type ObrigadoStatus = "aprovado" | "recusado" | "pendente";

function statusFromPayment(r: { status?: string } | null): ObrigadoStatus {
  if (r?.status === "approved") return "aprovado";
  if (r?.status === "rejected") return "recusado";
  return "pendente";
}

interface PlanSubscriptionPopupProps {
  isOpen: boolean;
  onClose: () => void;
  plan: string; // Ultra | Power | UltraPower
  amount: number;
  cycle: "mensal" | "anual";
}

const inputCls =
  "w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500";
const labelCls = "block text-sm font-medium text-gray-700 mb-1";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default function PlanSubscriptionPopup({
  isOpen,
  onClose,
  plan,
  amount,
  cycle,
}: PlanSubscriptionPopupProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState<"form" | "payment">("form");
  const [error, setError] = useState<string | null>(null);
  const [clientId, setClientId] = useState<string | null>(null);
  const [payerEmail, setPayerEmail] = useState<string>("");
  const [paymentResult, setPaymentResult] = useState<CheckoutResult | null>(null);

  if (!isOpen) return null;

  const goToObrigado = (status: ObrigadoStatus) => {
    router.push(`/obrigado?status=${status}`);
  };

  const handleClose = () => {
    setStep("form");
    setError(null);
    setClientId(null);
    setPayerEmail("");
    setPaymentResult(null);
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
    fd.delete("lgpd");

    const payload = {
      ...Object.fromEntries(fd.entries()),
      plano: plan,
      ciclo: cycle,
      valor: amount,
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/assinar-plano", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.error || "Não foi possível enviar a assinatura.");
      }
      setPayerEmail(String(fd.get("email") || ""));
      if (json?.clientId) {
        setClientId(json.clientId);
        setStep("payment");
      } else {
        goToObrigado("pendente");
      }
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
      <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Assinar plano {plan}</h3>
              <p className="text-xs text-gray-500">
                {brl.format(amount)} / {cycle === "anual" ? "ano" : "mês"}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            aria-label="Fechar"
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {step === "payment" && clientId ? (
          <div className="p-6 space-y-5">
            <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <p className="text-sm text-gray-700">
                Seus dados foram recebidos! Pra ativar o plano {plan}, finalize o pagamento abaixo.
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Plano {plan} ({cycle === "anual" ? "anual" : "mensal"})
                </span>
                <span className="text-xl font-bold text-orange-700">{brl.format(amount)}</span>
              </div>
            </div>

            {paymentResult?.threeDs?.url && paymentResult.externalId ? (
              <ThreeDsChallenge
                url={paymentResult.threeDs.url}
                paymentId={paymentResult.externalId}
                onResolved={(r) => goToObrigado(statusFromPayment(r))}
                onTimeout={() => goToObrigado("pendente")}
              />
            ) : paymentResult?.pix?.qrCodeBase64 && paymentResult.externalId ? (
              <PixPayment
                qrCodeBase64={paymentResult.pix.qrCodeBase64}
                qrCode={paymentResult.pix.qrCode}
                paymentId={paymentResult.externalId}
                onConfirmed={(r) => goToObrigado(statusFromPayment(r))}
              />
            ) : (
              <CheckoutBrick
                amount={amount}
                description={`Assinatura Plano ${plan} (${cycle})`}
                reference={clientId}
                kind="plano"
                payerEmail={payerEmail}
                onResult={(r) => {
                  if (r.threeDs?.url) {
                    setPaymentResult(r);
                  } else if (r.pix?.qrCodeBase64 && r.status === "pending") {
                    setPaymentResult(r);
                  } else {
                    goToObrigado(statusFromPayment(r));
                  }
                }}
              />
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Honeypot anti-bot (escondido) */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <section>
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-3">
                Seus dados
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="plano-nome">
                    Nome completo *
                  </label>
                  <input id="plano-nome" name="nome" required className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-personType">
                    Tipo
                  </label>
                  <select id="plano-personType" name="personType" className={inputCls}>
                    <option value="CNPJ">Pessoa Jurídica (CNPJ)</option>
                    <option value="PF">Pessoa Física</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-documento">
                    CPF / CNPJ
                  </label>
                  <input id="plano-documento" name="documento" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-whatsapp">
                    WhatsApp *
                  </label>
                  <input
                    id="plano-whatsapp"
                    name="whatsapp"
                    required
                    placeholder="(54) 90000-0000"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-email">
                    E-mail *
                  </label>
                  <input id="plano-email" name="email" type="email" required className={inputCls} />
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-3">
                Endereço
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls} htmlFor="plano-cep">
                    CEP
                  </label>
                  <input id="plano-cep" name="cep" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-cidade">
                    Cidade
                  </label>
                  <input id="plano-cidade" name="cidade" className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="plano-endereco">
                    Endereço
                  </label>
                  <input id="plano-endereco" name="endereco" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-numero">
                    Número
                  </label>
                  <input id="plano-numero" name="numero" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-bairro">
                    Bairro
                  </label>
                  <input id="plano-bairro" name="bairro" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-uf">
                    Estado (UF)
                  </label>
                  <input id="plano-uf" name="uf" maxLength={2} className={inputCls} />
                </div>
              </div>
            </section>

            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input type="checkbox" name="lgpd" className="mt-0.5 h-4 w-4 accent-orange-600" />
              <span>
                Autorizo o uso dos meus dados para contato comercial e ativação do plano, conforme a{" "}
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
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? "Enviando..." : "Continuar para pagamento"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
