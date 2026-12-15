"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Loader2, Upload, Sun, Search } from "lucide-react";
import { CheckoutBrick, type CheckoutResult } from "./pagamentos/CheckoutBrick";
import { ThreeDsChallenge } from "./pagamentos/ThreeDsChallenge";
import { PendingPayment } from "./pagamentos/PendingPayment";
import { cepDigits, fetchAddressByCep, formatCep } from "@/lib/cep";
import { maskCpfCnpj, maskPhone } from "@/utils/masks";

/**
 * Popup de solicitação de projeto de MICROGERAÇÃO. Abre a partir da tabela de
 * preços (botão "Enviar"), já recebendo a potência e o preço calculados.
 * Coleta dados do cliente + técnicos + documentos e envia para
 * /api/solicitar-projeto, que repassa ao sistema LeadForge (espaço Ultratech).
 *
 * Depois do envio, o projeto já foi criado (mesmo sem pagamento) — mostramos
 * um passo de checkout pra finalizar (ou o cliente pode pagar depois; o
 * projeto segue com pagamento pendente). Ao concluir (pago, recusado ou
 * pulado), redireciona pra página /obrigado — não fica só num estado interno
 * do popup, vira uma URL própria (bom pra fechar o funil/analytics).
 */

type ObrigadoStatus = "aprovado" | "recusado" | "pendente";

function statusFromPayment(r: { status?: string } | null): ObrigadoStatus {
  if (r?.status === "approved") return "aprovado";
  if (r?.status === "rejected") return "recusado";
  return "pendente";
}

interface ProjectRequestPopupProps {
  isOpen: boolean;
  onClose: () => void;
  /** Potência calculada na tabela de preços (kWp). */
  power?: number;
  /** Preço final calculado (R$). */
  price?: number;
  /** Código do cupom aplicado, se houver. */
  coupon?: string;
}

// Distribuidoras principais de RS/SC/SP — as siglas batem EXATAMENTE com o
// config do LeadForge (src/lib/projetos/config.ts) para o projeto cair na
// concessionária certa. "OUTRA" deixa o cliente digitar.
const CONCESSIONARIAS: { uf: string; sigla: string; nome: string }[] = [
  { uf: "RS", sigla: "RGE", nome: "RGE / RGE Sul" },
  { uf: "RS", sigla: "CEEE_EQ", nome: "CEEE Equatorial" },
  { uf: "SC", sigla: "CELESC", nome: "CELESC" },
  { uf: "SP", sigla: "CPFL_PAULISTA", nome: "CPFL Paulista" },
  { uf: "SP", sigla: "CPFL_PIRATININGA", nome: "CPFL Piratininga" },
  { uf: "SP", sigla: "CPFL_SANTA_CRUZ", nome: "CPFL Santa Cruz" },
  { uf: "SP", sigla: "EDP_SP", nome: "EDP São Paulo" },
  { uf: "SP", sigla: "ENEL_SP", nome: "Enel São Paulo" },
  { uf: "SP", sigla: "ENERGISA_SS", nome: "Energisa Sul-Sudeste" },
  { uf: "SP", sigla: "NEOENERGIA_ELEKTRO", nome: "Neoenergia Elektro" },
];

const inputCls =
  "w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500";
const labelCls = "block text-sm font-medium text-gray-700 mb-1";

export default function ProjectRequestPopup({
  isOpen,
  onClose,
  power,
  price,
  coupon,
}: ProjectRequestPopupProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState<"form" | "payment">("form");
  const [error, setError] = useState<string | null>(null);
  const [projectId, setProjectId] = useState<string | null>(null);
  // Valor e token vêm do servidor (calculados no LeadForge); `price` da
  // calculadora é só a estimativa exibida antes do envio.
  const [valorDevido, setValorDevido] = useState<number | null>(null);
  const [checkoutToken, setCheckoutToken] = useState<string | null>(null);
  const [payerEmail, setPayerEmail] = useState<string>("");
  const [paymentResult, setPaymentResult] = useState<CheckoutResult | null>(null);
  const [cepSearching, setCepSearching] = useState(false);
  const [cepNotFound, setCepNotFound] = useState(false);
  const cepInputRef = useRef<HTMLInputElement>(null);
  const enderecoRef = useRef<HTMLInputElement>(null);
  const bairroRef = useRef<HTMLInputElement>(null);
  const cidadeRef = useRef<HTMLInputElement>(null);
  const ufRef = useRef<HTMLSelectElement>(null);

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
    if (addr.state && ufRef.current) {
      const hasOption = Array.from(ufRef.current.options).some((o) => o.value === addr.state);
      ufRef.current.value = hasOption ? addr.state : "";
    }
  };

  const goToObrigado = (status: ObrigadoStatus) => {
    router.push(`/obrigado?status=${status}`);
  };

  const handleClose = () => {
    setStep("form");
    setError(null);
    setProjectId(null);
    setValorDevido(null);
    setCheckoutToken(null);
    setPayerEmail("");
    setPaymentResult(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formEl = e.currentTarget;
    const fd = new FormData(formEl);

    // Consentimento LGPD obrigatório.
    if (!fd.get("lgpd")) {
      setError("É necessário autorizar o uso dos dados para contato.");
      return;
    }
    fd.delete("lgpd");

    // Dados comerciais vindos da tabela de preços.
    if (power) fd.set("potenciaKwp", String(fd.get("potenciaKwp") || power));
    if (price) fd.set("precoEstimado", price.toFixed(2));
    if (coupon) fd.set("cupom", coupon);

    setSubmitting(true);
    try {
      const res = await fetch("/api/solicitar-projeto", {
        method: "POST",
        body: fd,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.error || "Não foi possível enviar a solicitação.");
      }
      // O projeto já foi criado (com pagamento pendente) — pra qualquer
      // desfecho do checkout a seguir. Sem projectId (ex.: integração de
      // pagamento desligada), pula direto pra confirmação.
      setPayerEmail(String(fd.get("email") || ""));
      if (json?.projectId && json?.checkoutToken && Number(json?.valorDevido) > 0) {
        setProjectId(json.projectId);
        setValorDevido(Number(json.valorDevido));
        setCheckoutToken(json.checkoutToken);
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
              <Sun className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Solicitar projeto de microgeração</h3>
              <p className="text-xs text-gray-500">
                Preencha os dados e nossa engenharia inicia sua homologação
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

        {step === "payment" && projectId && checkoutToken ? (
          <div className="p-6 space-y-5">
            <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <p className="text-sm text-gray-700">
                Solicitação recebida! Pra finalizar, você pode pagar o projeto agora — ou pagar
                depois, sem problema: sua solicitação já está garantida.
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm text-gray-600">Valor do projeto</span>
                <span className="text-xl font-bold text-orange-700">
                  R$ {(valorDevido ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {paymentResult?.threeDs?.url && paymentResult.externalId ? (
              <ThreeDsChallenge
                url={paymentResult.threeDs.url}
                paymentId={paymentResult.externalId}
                onResolved={(r) => goToObrigado(statusFromPayment(r))}
                onTimeout={() => goToObrigado("pendente")}
              />
            ) : paymentResult?.status === "pending" && paymentResult.externalId ? (
              <PendingPayment
                qrCodeBase64={paymentResult.pix?.qrCodeBase64}
                qrCode={paymentResult.pix?.qrCode}
                paymentId={paymentResult.externalId}
                onConfirmed={(r) => goToObrigado(statusFromPayment(r))}
              />
            ) : (
              <CheckoutBrick
                amount={valorDevido ?? 0}
                description={`Projeto de microgeração${power ? ` — ${power} kWp` : ""}`}
                checkoutToken={checkoutToken}
                payerEmail={payerEmail}
                onResult={(r) => {
                  if (r.threeDs?.url) {
                    setPaymentResult(r);
                  } else if (r.status === "pending" && r.externalId) {
                    setPaymentResult(r);
                  } else {
                    goToObrigado(statusFromPayment(r));
                  }
                }}
              />
            )}

            <button
              type="button"
              onClick={() => goToObrigado("pendente")}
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

            {/* Dados do cliente */}
            <section>
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-3">
                Seus dados
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="nome">
                    Nome completo *
                  </label>
                  <input id="nome" name="nome" required className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="personType">
                    Tipo
                  </label>
                  <select id="personType" name="personType" className={inputCls}>
                    <option value="PF">Pessoa Física</option>
                    <option value="CNPJ">Pessoa Jurídica (CNPJ)</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="documento">
                    CPF / CNPJ *
                  </label>
                  <input
                    id="documento"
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
                  <label className={labelCls} htmlFor="whatsapp">
                    WhatsApp *
                  </label>
                  <input
                    id="whatsapp"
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
                  <label className={labelCls} htmlFor="email">
                    E-mail *
                  </label>
                  <input id="email" name="email" type="email" required className={inputCls} />
                </div>
              </div>
            </section>

            {/* Local da instalação */}
            <section>
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-3">
                Local da instalação
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls} htmlFor="cep">
                    CEP *
                  </label>
                  <div className="relative">
                    <input
                      id="cep"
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
                  <label className={labelCls} htmlFor="cidade">
                    Cidade
                  </label>
                  <input id="cidade" name="cidade" ref={cidadeRef} className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="endereco">
                    Endereço
                  </label>
                  <input id="endereco" name="endereco" ref={enderecoRef} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="numero">
                    Número
                  </label>
                  <input id="numero" name="numero" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="bairro">
                    Bairro
                  </label>
                  <input id="bairro" name="bairro" ref={bairroRef} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="uf">
                    Estado (UF)
                  </label>
                  <select id="uf" name="uf" defaultValue="RS" ref={ufRef} className={inputCls}>
                    <option value="RS">RS</option>
                    <option value="SC">SC</option>
                    <option value="SP">SP</option>
                    <option value="">Outro</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="concessionaria">
                    Concessionária
                  </label>
                  <select id="concessionaria" name="concessionaria" className={inputCls}>
                    <option value="">Selecione...</option>
                    {CONCESSIONARIAS.map((c) => (
                      <option key={c.sigla} value={c.sigla}>
                        {c.nome} ({c.uf})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="uc">
                    Nº da Unidade Consumidora (UC)
                  </label>
                  <input
                    id="uc"
                    name="uc"
                    placeholder="Está na sua conta de energia"
                    className={inputCls}
                  />
                </div>
              </div>
            </section>

            {/* Dados técnicos */}
            <section>
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-3">
                Dados técnicos do sistema
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls} htmlFor="potenciaKwp">
                    Potência do sistema (kWp)
                  </label>
                  <input
                    id="potenciaKwp"
                    name="potenciaKwp"
                    type="number"
                    step="0.01"
                    defaultValue={power || ""}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls} htmlFor="classe">
                    Classe de ligação
                  </label>
                  <select id="classe" name="classe" className={inputCls}>
                    <option value="">Selecione...</option>
                    <option value="mono">Monofásico</option>
                    <option value="bi">Bifásico</option>
                    <option value="tri">Trifásico</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="qtdModulos">
                    Qtd. de módulos
                  </label>
                  <input id="qtdModulos" name="qtdModulos" type="number" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="modeloModulo">
                    Modelo do módulo
                  </label>
                  <input id="modeloModulo" name="modeloModulo" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="potenciaInversor">
                    Potência do inversor (kW)
                  </label>
                  <input
                    id="potenciaInversor"
                    name="potenciaInversor"
                    type="number"
                    step="0.01"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls} htmlFor="modeloInversor">
                    Modelo do inversor
                  </label>
                  <input id="modeloInversor" name="modeloInversor" className={inputCls} />
                </div>
              </div>
            </section>

            {/* Documentos */}
            <section>
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-1">
                Documentos (opcional)
              </h4>
              <p className="text-xs text-gray-500 mb-3">
                Se já tiver em mãos, anexe agora para adiantar. Aceita imagem ou PDF (até 15 MB
                cada).
              </p>
              <div className="space-y-3">
                {[
                  { name: "doc_conta_energia", label: "Conta de energia" },
                  { name: "doc_foto_padrao", label: "Foto do padrão de entrada" },
                  { name: "doc_cliente", label: "CPF/CNH do titular" },
                ].map((f) => (
                  <div key={f.name} className="flex items-center gap-3">
                    <Upload className="w-4 h-4 text-gray-400 shrink-0" />
                    <label className="text-sm text-gray-600 w-52 shrink-0" htmlFor={f.name}>
                      {f.label}
                    </label>
                    <input
                      id={f.name}
                      name={f.name}
                      type="file"
                      accept="image/*,application/pdf"
                      className="text-sm text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-orange-50 file:px-3 file:py-1.5 file:text-orange-700 file:font-medium hover:file:bg-orange-100"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Observações + LGPD */}
            <section className="space-y-4">
              <div>
                <label className={labelCls} htmlFor="observacoes">
                  Observações
                </label>
                <textarea
                  id="observacoes"
                  name="observacoes"
                  rows={2}
                  className={`${inputCls} resize-none`}
                  placeholder="Algo que a gente precise saber sobre o projeto?"
                />
              </div>
              <label className="flex items-start gap-2 text-sm text-gray-600">
                <input type="checkbox" name="lgpd" className="mt-0.5 h-4 w-4 accent-orange-600" />
                <span>
                  Autorizo o uso dos meus dados para contato comercial e elaboração do projeto,
                  conforme a{" "}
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
            </section>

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
                {submitting ? "Enviando..." : "Enviar solicitação"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
