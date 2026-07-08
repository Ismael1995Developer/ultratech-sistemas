"use client";

import { useState } from "react";
import { X, Loader2, CheckCircle2, Upload, Sun } from "lucide-react";
import { CheckoutBrick, type CheckoutResult } from "./pagamentos/CheckoutBrick";
import { ThreeDsChallenge } from "./pagamentos/ThreeDsChallenge";

/**
 * Popup de solicitação de projeto de MICROGERAÇÃO. Abre a partir da tabela de
 * preços (botão "Enviar"), já recebendo a potência e o preço calculados.
 * Coleta dados do cliente + técnicos + documentos e envia para
 * /api/solicitar-projeto, que repassa ao sistema LeadForge (espaço Ultratech).
 *
 * Depois do envio, o projeto já foi criado (mesmo sem pagamento) — mostramos
 * um passo de checkout pra finalizar (ou o cliente pode pagar depois; o
 * projeto segue com pagamento pendente).
 */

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
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState<"form" | "payment" | "done">("form");
  const [error, setError] = useState<string | null>(null);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [payerEmail, setPayerEmail] = useState<string>("");
  const [paymentResult, setPaymentResult] = useState<CheckoutResult | null>(null);

  if (!isOpen) return null;

  const reset = () => {
    setStep("form");
    setError(null);
    setProjectId(null);
    setPayerEmail("");
    setPaymentResult(null);
  };

  const handleClose = () => {
    reset();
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
      if (json?.projectId && price && price > 0) {
        setProjectId(json.projectId);
        setStep("payment");
      } else {
        setStep("done");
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

        {step === "done" ? (
          <div className="p-10 text-center">
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-gray-900 mb-2">
              {paymentResult?.ok && paymentResult.status === "approved"
                ? "Pagamento confirmado!"
                : "Solicitação enviada!"}
            </h4>
            <p className="text-gray-600 max-w-md mx-auto">
              {paymentResult?.ok && paymentResult.status === "approved"
                ? "Recebemos seu pagamento e sua solicitação de projeto. Nossa equipe vai entrar em contato pelo WhatsApp para dar sequência à homologação. Obrigado! ☀️"
                : "Recebemos seus dados e enviamos uma confirmação para o seu e-mail. Nossa equipe vai entrar em contato pelo WhatsApp para dar sequência à homologação (o pagamento pode ser feito depois). Obrigado! ☀️"}
            </p>
            <button
              onClick={handleClose}
              className="mt-6 bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-lg font-semibold"
            >
              Fechar
            </button>
          </div>
        ) : step === "payment" && projectId ? (
          <div className="p-6 space-y-5">
            <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <p className="text-sm text-gray-700">
                Solicitação recebida! Pra finalizar, você pode pagar o projeto agora — ou pagar
                depois, sem problema: sua solicitação já está garantida.
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm text-gray-600">Valor do projeto</span>
                <span className="text-xl font-bold text-orange-700">
                  R$ {(price ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {paymentResult?.threeDs?.url && paymentResult.externalId ? (
              <ThreeDsChallenge
                url={paymentResult.threeDs.url}
                paymentId={paymentResult.externalId}
                onResolved={(r) => {
                  setPaymentResult((prev) =>
                    prev ? { ...prev, status: r.status, statusDetail: r.statusDetail } : prev
                  );
                  setStep("done");
                }}
                onTimeout={() => setStep("done")}
              />
            ) : (
              <CheckoutBrick
                amount={price ?? 0}
                description={`Projeto de microgeração${power ? ` — ${power} kWp` : ""}`}
                reference={projectId}
                payerEmail={payerEmail}
                onResult={(r) => {
                  setPaymentResult(r);
                  if (!r.threeDs?.url) setStep("done");
                }}
              />
            )}

            <button
              type="button"
              onClick={() => setStep("done")}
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
                    CPF / CNPJ
                  </label>
                  <input id="documento" name="documento" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="whatsapp">
                    WhatsApp *
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    required
                    placeholder="(54) 90000-0000"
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
                    CEP
                  </label>
                  <input id="cep" name="cep" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="cidade">
                    Cidade
                  </label>
                  <input id="cidade" name="cidade" className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="endereco">
                    Endereço
                  </label>
                  <input id="endereco" name="endereco" className={inputCls} />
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
                  <input id="bairro" name="bairro" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="uf">
                    Estado (UF)
                  </label>
                  <select id="uf" name="uf" defaultValue="RS" className={inputCls}>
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
