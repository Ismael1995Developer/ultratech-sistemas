"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Loader2, CreditCard, Search, ArrowRight } from "lucide-react";
import { nextStepAfterSubmit, OBRIGADO_PENDENTE } from "@/lib/checkout-redirect";
import { cepDigits, fetchAddressByCep, formatCep } from "@/lib/cep";
import { maskCpfCnpj, maskPhone } from "@/utils/masks";

/**
 * Popup de assinatura de plano (Ultra/Power/UltraPower — seção "Planos").
 * Abre a partir do botão do plano, já recebendo nome/preço/ciclo calculados.
 * Coleta dados do cliente e envia para /api/assinar-plano, que repassa ao
 * sistema LeadForge (espaço Ultratech) e cria o Cliente. Sem upload de
 * documento. O pagamento acontece no checkout da LeadForge: o popup mostra o
 * resumo e o botão "Ir para o pagamento" leva o navegador para lá (o botão
 * "Voltar" da LeadForge traz o cliente para /obrigado). "Pagar depois" ou
 * resposta sem link → /obrigado?status=pendente.
 */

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
  // Link do checkout e valor vêm do servidor (calculados na LeadForge);
  // `amount` é só a estimativa exibida antes do envio.
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [valorDevido, setValorDevido] = useState<number | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [cepSearching, setCepSearching] = useState(false);
  const [cepNotFound, setCepNotFound] = useState(false);
  const cepInputRef = useRef<HTMLInputElement>(null);
  const enderecoRef = useRef<HTMLInputElement>(null);
  const bairroRef = useRef<HTMLInputElement>(null);
  const cidadeRef = useRef<HTMLInputElement>(null);
  const ufRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleCepSearch = async () => {
    const cep = cepInputRef.current?.value ?? "";
    if (cepDigits(cep).length !== 8) return;
    setCepNotFound(false);
    setCepSearching(true);
    const addr = await fetchAddressByCep(cep);
    setCepSearching(false);
    if (!addr) {
      setCepNotFound(true);
      return;
    }
    if (addr.address && enderecoRef.current) enderecoRef.current.value = addr.address;
    if (addr.neighborhood && bairroRef.current) bairroRef.current.value = addr.neighborhood;
    if (addr.city && cidadeRef.current) cidadeRef.current.value = addr.city;
    if (addr.state && ufRef.current) ufRef.current.value = addr.state;
  };

  const goToObrigadoPendente = () => {
    router.push(OBRIGADO_PENDENTE);
  };

  const goToCheckout = () => {
    if (!checkoutUrl) return;
    setLeaving(true);
    window.location.assign(checkoutUrl);
  };

  const handleClose = () => {
    setStep("form");
    setError(null);
    setCheckoutUrl(null);
    setValorDevido(null);
    setLeaving(false);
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
      const next = nextStepAfterSubmit(json);
      if (next.kind === "checkout") {
        setCheckoutUrl(next.url);
        setValorDevido(next.valor);
        setStep("payment");
      } else {
        router.push(next.href);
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

        {step === "payment" && checkoutUrl ? (
          <div className="p-6 space-y-5">
            <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <p className="text-sm text-gray-700">
                Seus dados foram recebidos! Pra ativar o plano {plan}, finalize o pagamento.
              </p>
              {valorDevido !== null && (
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Plano {plan} ({cycle === "anual" ? "anual" : "mensal"})
                  </span>
                  <span className="text-xl font-bold text-orange-700">
                    {brl.format(valorDevido)}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs text-gray-500">
              O pagamento (cartão, Pix ou boleto) é feito no ambiente seguro da LeadForge Digital,
              parceira da Ultratech Sistemas.
            </p>

            <button
              type="button"
              onClick={goToCheckout}
              disabled={leaving}
              className="w-full inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              {leaving ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Abrindo o pagamento...
                </>
              ) : (
                <>
                  Ir para o pagamento <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={goToObrigadoPendente}
              className="w-full text-center text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Pagar depois
            </button>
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
                    CPF / CNPJ *
                  </label>
                  <input
                    id="plano-documento"
                    name="documento"
                    required
                    inputMode="numeric"
                    maxLength={18}
                    onChange={(e) => {
                      e.target.value = maskCpfCnpj(e.target.value);
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-whatsapp">
                    WhatsApp *
                  </label>
                  <input
                    id="plano-whatsapp"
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
                    CEP *
                  </label>
                  <div className="relative">
                    <input
                      id="plano-cep"
                      name="cep"
                      required
                      inputMode="numeric"
                      placeholder="00000-000"
                      maxLength={9}
                      ref={cepInputRef}
                      onChange={(e) => {
                        e.target.value = formatCep(e.target.value);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleCepSearch();
                        }
                      }}
                      className={`${inputCls} pr-9`}
                    />
                    <button
                      type="button"
                      onClick={handleCepSearch}
                      aria-label="Buscar endereço pelo CEP"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600"
                    >
                      {cepSearching ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Search className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {cepNotFound && (
                    <p className="mt-1 text-xs text-red-600">
                      CEP não encontrado — preencha manualmente.
                    </p>
                  )}
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-cidade">
                    Cidade
                  </label>
                  <input id="plano-cidade" name="cidade" ref={cidadeRef} className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="plano-endereco">
                    Endereço
                  </label>
                  <input
                    id="plano-endereco"
                    name="endereco"
                    ref={enderecoRef}
                    className={inputCls}
                  />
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
                  <input id="plano-bairro" name="bairro" ref={bairroRef} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="plano-uf">
                    Estado (UF)
                  </label>
                  <input id="plano-uf" name="uf" maxLength={2} ref={ufRef} className={inputCls} />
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
