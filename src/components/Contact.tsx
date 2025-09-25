"use client";

import { useState } from "react";
import { CheckCircle, Mail, Phone, MapPin, XCircle } from "lucide-react";

interface ContactProps {
  onOpenPricePopup: () => void;
}

export default function Contact({ onOpenPricePopup }: ContactProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const formData = new FormData(e.currentTarget);
      const data = {
        empresa: formData.get("empresa"),
        telefone: formData.get("telefone"),
        responsavel: formData.get("responsavel"),
        cargo: formData.get("cargo"),
        email: formData.get("email"),
        cpfCnpj: formData.get("CPF"),
        cidade: formData.get("cidade"),
        estado: formData.get("estado"),
        tipoCliente: formData.get("tipoCliente"),
        tipoServico: formData.get("tipoServico"),
        potencia: formData.get("potencia"),
        concessionaria: formData.get("concessionaria"),
        descricaoProjeto: formData.get("descricaoProjeto"),
        lgpd: formData.get("lgpd") === "on",
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitMessage({ type: "success", text: result.message });
        // Limpa o formulário
        e.currentTarget.reset();
      } else {
        setSubmitMessage({ type: "error", text: result.error || "Erro ao enviar solicitação" });
      }
    } catch (error) {
      console.error("Erro ao enviar formulário:", error);
      setSubmitMessage({ type: "error", text: "Erro de conexão. Tente novamente." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* CTA Section */}
      <section id="cta" className="py-20 bg-blue-600 text-white text-center relative">
        <h2 className="text-3xl font-bold">
          Pronto para otimizar seus projetos com engenharia especializada?
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-lg">
          Conte com nossa consultoria técnica, ART, homologação e soluções sob medida para aumentar
          a eficiência e segurança dos seus projetos de energia solar e elétrica.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onOpenPricePopup}
            className="bg-orange-600 text-white px-6 py-3 rounded-lg shadow
             hover:bg-orange-700 font-semibold
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-orange-500 focus-visible:ring-offset-2 transition cursor-pointer"
          >
            Para Integradores
          </button>
          <button
            onClick={onOpenPricePopup}
            className="bg-green-600 text-white px-6 py-3 rounded-lg shadow
              hover:bg-green-700 font-semibold
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-green-500 focus-visible:ring-offset-2 transition cursor-pointer"
          >
            Para Empresas
          </button>
        </div>
      </section>

      {/* Form Section */}
      <section id="formulario" className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Solicite sua Consultoria</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Preencha o formulário e nossa equipe técnica entrará em contato para entender suas
          necessidades.
        </p>

        <div className="mt-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Formulário B2B / Integradores */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              Formulário de Contato - Ultratech Sistemas
            </h3>

            <form onSubmit={handleFormSubmit} className="grid gap-6 text-left">
              {/* Linha 1 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da Empresa / Integrador *
                  </label>
                  <input
                    id="empresa"
                    type="text"
                    name="empresa"
                    placeholder="Digite o nome da empresa ou integrador"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="telefone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Telefone *
                  </label>
                  <input
                    id="telefone"
                    type="tel"
                    name="telefone"
                    placeholder="(XX) XXXXX-XXXX"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
              </div>

              {/* Linha 2 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="responsavel"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Nome do Responsável Técnico *
                  </label>
                  <input
                    id="responsavel"
                    type="text"
                    name="responsavel"
                    placeholder="Digite o nome do responsável técnico"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="cargo" className="block text-sm font-medium text-gray-700 mb-2">
                    Cargo / Função do Responsável *
                  </label>
                  <input
                    id="cargo"
                    type="text"
                    name="cargo"
                    placeholder="Ex: Instalador, Proprietário, diretor, etc."
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
              </div>
              {/* Linha 3 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail de Contato *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="seu@email.com"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                    onInvalid={(e) =>
                      e.currentTarget.setCustomValidity("Por favor, insira um e-mail válido.")
                    }
                    onInput={(e) => e.currentTarget.setCustomValidity("")}
                  />
                </div>
                <div>
                  <label
                    htmlFor="cpf-cnpj"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    CPF ou CNPJ *
                  </label>
                  <input
                    id="cpf-cnpj"
                    type="text"
                    name="CPF"
                    placeholder="000.000.000-00 ou 00.000.000/0000-00"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
              </div>

              {/* Linha 4 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cidade" className="block text-sm font-medium text-gray-700 mb-2">
                    Cidade *
                  </label>
                  <input
                    id="cidade"
                    type="text"
                    name="cidade"
                    placeholder="Ex: Caxias do Sul"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="estado" className="block text-sm font-medium text-gray-700 mb-2">
                    Estado *
                  </label>
                  <select
                    id="estado"
                    name="estado"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                    defaultValue=""
                    aria-describedby="estado-help"
                  >
                    <option value="" disabled>
                      Selecione o estado
                    </option>
                    <option value="AC">Acre (AC)</option>
                    <option value="AL">Alagoas (AL)</option>
                    <option value="AP">Amapá (AP)</option>
                    <option value="AM">Amazonas (AM)</option>
                    <option value="BA">Bahia (BA)</option>
                    <option value="CE">Ceará (CE)</option>
                    <option value="DF">Distrito Federal (DF)</option>
                    <option value="ES">Espírito Santo (ES)</option>
                    <option value="GO">Goiás (GO)</option>
                    <option value="MA">Maranhão (MA)</option>
                    <option value="MT">Mato Grosso (MT)</option>
                    <option value="MS">Mato Grosso do Sul (MS)</option>
                    <option value="MG">Minas Gerais (MG)</option>
                    <option value="PA">Pará (PA)</option>
                    <option value="PB">Paraíba (PB)</option>
                    <option value="PR">Paraná (PR)</option>
                    <option value="PE">Pernambuco (PE)</option>
                    <option value="PI">Piauí (PI)</option>
                    <option value="RJ">Rio de Janeiro (RJ)</option>
                    <option value="RN">Rio Grande do Norte (RN)</option>
                    <option value="RS">Rio Grande do Sul (RS)</option>
                    <option value="RO">Rondônia (RO)</option>
                    <option value="RR">Roraima (RR)</option>
                    <option value="SC">Santa Catarina (SC)</option>
                    <option value="SP">São Paulo (SP)</option>
                    <option value="SE">Sergipe (SE)</option>
                    <option value="TO">Tocantins (TO)</option>
                  </select>
                  <p id="estado-help" className="mt-1 text-xs text-gray-500">
                    Selecione o estado onde está localizado o projeto
                  </p>
                </div>
              </div>

              {/* Linha 5 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="tipoCliente"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Tipo de Cliente *
                  </label>
                  <select
                    id="tipoCliente"
                    name="tipoCliente"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                    defaultValue=""
                    aria-describedby="tipoCliente-help"
                  >
                    <option value="" disabled>
                      Selecione o tipo de cliente
                    </option>
                    <option value="empresa">Empresa</option>
                    <option value="integrador">Integrador</option>
                    <option value="integrador">Instalador</option>
                  </select>
                  <p id="tipoCliente-help" className="mt-1 text-xs text-gray-500">
                    Selecione se você representa uma empresa ou é um integrador/instalador
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="tipoServico"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Tipo de Serviço Necessário *
                  </label>
                  <select
                    id="tipoServico"
                    name="tipoServico"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                    defaultValue=""
                    aria-describedby="tipoServico-help"
                  >
                    <option value="" disabled>
                      Selecione o serviço necessário
                    </option>
                    <option value="projeto-art">Projeto fotovoltaico com ART</option>
                    <option value="homologacao">Homologação junto à concessionária</option>
                    <option value="consultoria">Consultoria técnica em engenharia elétrica</option>
                    <option value="outro">Outro</option>
                  </select>
                  <p id="tipoServico-help" className="mt-1 text-xs text-gray-500">
                    Escolha o tipo de serviço que você precisa
                  </p>
                </div>
              </div>

              {/* Linha 6 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="potencia"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Potência Estimada do Sistema (kWp)
                  </label>
                  <input
                    id="potencia"
                    type="number"
                    name="potencia"
                    inputMode="decimal"
                    step="0.1"
                    min="0"
                    placeholder="Ex: 10.5"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    aria-describedby="potencia-help"
                  />
                  <p id="potencia-help" className="mt-1 text-xs text-gray-500">
                    Informe a potência estimada em quilowatts pico (opcional)
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="concessionaria"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Concessionária de Energia
                  </label>
                  <input
                    id="concessionaria"
                    type="text"
                    name="concessionaria"
                    placeholder="Ex: RGE, CEEE, CPFL"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    aria-describedby="concessionaria-help"
                  />
                  <p id="concessionaria-help" className="mt-1 text-xs text-gray-500">
                    Informe a concessionária de energia da região (opcional)
                  </p>
                </div>
              </div>

              {/* Linha 7 */}
              <div>
                <label
                  htmlFor="descricaoProjeto"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Descrição do Projeto *
                </label>
                <textarea
                  id="descricaoProjeto"
                  name="descricaoProjeto"
                  placeholder="Descreva os detalhes técnicos e necessidades específicas do seu projeto..."
                  className="p-3 border rounded h-28 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full resize-vertical"
                  required
                  aria-describedby="descricaoProjeto-help"
                />
                <p id="descricaoProjeto-help" className="mt-1 text-xs text-gray-500">
                  Forneça o máximo de detalhes sobre seu projeto para melhor atendimento
                </p>
              </div>

              {/* Linha 8 */}
              <div>
                <label htmlFor="anexos" className="block text-sm font-medium text-gray-800">
                  Anexos
                </label>
                <input
                  id="anexos"
                  name="anexos"
                  type="file"
                  accept=".pdf,.dwg,.doc,.docx"
                  className="mt-1 p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  aria-describedby="anexos-help"
                  multiple
                />
                <p id="anexos-help" className="mt-1 text-sm text-muted-fg">
                  Formatos permitidos: PDF, DWG, DOC, DOCX.
                </p>
              </div>

              {/* Consentimento LGPD */}
              <label htmlFor="lgpd" className="inline-flex items-start gap-2">
                <input
                  id="lgpd"
                  name="lgpd"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 rounded bg-white border border-black
             dark:border-white accent-blue-600
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                />

                <span className="text-gray-600">
                  Autorizo a Ultratech Sistemas a utilizar meus dados para contato e elaboração de
                  proposta. Li e aceito a{" "}
                  <a
                    href="/politica-privacidade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 underline"
                  >
                    Política de Privacidade
                  </a>
                  .
                </span>
              </label>

              {/* Mensagem de Feedback */}
              {submitMessage && (
                <div
                  className={`p-4 rounded-lg ${
                    submitMessage.type === "success"
                      ? "bg-green-50 border border-green-200 text-green-800"
                      : "bg-red-50 border border-red-200 text-red-800"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {submitMessage.type === "success" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                    <span className="font-medium">{submitMessage.text}</span>
                  </div>
                </div>
              )}

              {/* Botão */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-6 py-3 rounded-lg font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition ${
                  isSubmitting
                    ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                    : "bg-blue-700 text-white hover:bg-blue-800"
                }`}
              >
                {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
              </button>
            </form>
          </div>

          {/* WhatsApp e Contato Direto */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Contato Direto</h3>

            <div className="space-y-6">
              <div className="text-center">
                <div className="text-5xl mb-4">📱</div>
                <h4 className="font-semibold text-green-700 mb-2">WhatsApp</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Fale diretamente com nossa equipe técnica
                </p>
                <a
                  href="https://wa.me/5554999961487?text=Olá! Gostaria de solicitar uma consultoria técnica para projeto de energia solar."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold cursor-pointer"
                >
                  Conversar no WhatsApp
                </a>
              </div>

              <div className="border-t pt-6">
                <h4 className="font-semibold text-blue-600 mb-4">Informações de Contato</h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span>(54) 99961-4879</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span>ultratechsistemas@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span>Caxias do Sul - RS</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-semibold text-blue-800 mb-2">⚡ Resposta Rápida</h5>
                <p className="text-sm text-blue-700">
                  Nossa equipe responde em até 30 minutos durante o horário comercial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
