"use client";

import { useState } from "react";
import { CheckCircle, Mail, Phone, MapPin, XCircle } from "lucide-react";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

interface ContactClientProps {
  onOpenPricePopup: () => void;
}

export default function ContactClient({ onOpenPricePopup }: ContactClientProps) {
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
        website: formData.get("website"),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setSubmitMessage({
          type: "success",
          text: "Mensagem enviada com sucesso! Entraremos em contato em breve.",
        });
        (e.target as HTMLFormElement).reset();
      } else {
        setSubmitMessage({
          type: "error",
          text: result.error || result.message || "Erro ao enviar mensagem. Tente novamente.",
        });
      }
    } catch {
      setSubmitMessage({
        type: "error",
        text: "Erro de conexão. Verifique sua internet e tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Seção de Contato Principal */}
      <section id="contato" className="section bg-white text-center">
        <div>
          <Reveal className="section-head px-6">
            <h2 className="section-title">Entre em Contato</h2>
            <p className="section-lead">
              Pronto para transformar sua empresa com energia solar? Fale conosco e descubra como
              podemos ajudar
            </p>
          </Reveal>

          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5 xl:gap-6 px-6">
            {/* Telefone */}
            <Reveal>
              <TiltCard className="h-full">
                <div className="flex h-full flex-col items-center p-6 bg-white ring-1 ring-blue-100 rounded-xl">
                  <Phone className="w-9 h-9 text-blue-600 mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">Telefone</h3>
                  <p className="text-gray-600 mb-2">(54) 99149-2210</p>
                  <p className="text-sm text-gray-500">Atendimento de segunda a sexta, 8h às 18h</p>
                </div>
              </TiltCard>
            </Reveal>

            {/* E-mail */}
            <Reveal delay={100}>
              <TiltCard className="h-full">
                <div className="flex h-full flex-col items-center p-6 bg-white ring-1 ring-green-100 rounded-xl">
                  <Mail className="w-9 h-9 text-green-600 mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">E-mail</h3>
                  <p className="text-gray-600 mb-2">ultratechsistemas@gmail.com</p>
                  <p className="text-sm text-gray-500">Respondemos em até 24 horas</p>
                </div>
              </TiltCard>
            </Reveal>

            {/* Endereço */}
            <Reveal delay={200}>
              <TiltCard className="h-full">
                <div className="flex h-full flex-col items-center p-6 bg-white ring-1 ring-orange-100 rounded-xl">
                  <MapPin className="w-9 h-9 text-orange-600 mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">Endereço</h3>
                  <p className="text-gray-600 text-center">
                    Rua Henrique Leonardi, 645
                    <br />
                    Caxias do Sul - RS, 95084-020
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          </div>

          {/* CTA Principal */}
          <div className="mt-8 xl:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-6">
            <button
              onClick={onOpenPricePopup}
              className="btn-depth w-full sm:w-auto bg-orange-600 text-white px-7 py-3.5 rounded-lg text-base font-semibold hover:bg-orange-700 cursor-pointer"
            >
              Solicitar Orçamento
            </button>
            <a
              href="https://wa.me/5554991492210"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-depth w-full sm:w-auto bg-green-600 text-white px-7 py-3.5 rounded-lg text-base font-semibold hover:bg-green-700 text-center"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Seção do Formulário */}
      <section id="formulario" className="section bg-gray-50 text-center px-6">
        <h2 className="section-title">Solicite sua Consultoria</h2>
        <p className="section-lead">
          Preencha o formulário e nossa equipe técnica entrará em contato para entender suas
          necessidades.
        </p>

        <div className="mt-8 xl:mt-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-6 xl:gap-8">
          {/* Formulário B2B / Integradores */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              Formulário de Contato - Ultratech Sistemas
            </h3>

            <form onSubmit={handleFormSubmit} className="grid gap-6 text-left">
              {/* Honeypot anti-bot (escondido) */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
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
                  <label htmlFor="CPF" className="block text-sm font-medium text-gray-700 mb-2">
                    CPF/CNPJ *
                  </label>
                  <input
                    id="CPF"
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
                    placeholder="Digite sua cidade"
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
                  >
                    <option value="">Selecione seu estado</option>
                    <option value="AC">Acre</option>
                    <option value="AL">Alagoas</option>
                    <option value="AP">Amapá</option>
                    <option value="AM">Amazonas</option>
                    <option value="BA">Bahia</option>
                    <option value="CE">Ceará</option>
                    <option value="DF">Distrito Federal</option>
                    <option value="ES">Espírito Santo</option>
                    <option value="GO">Goiás</option>
                    <option value="MA">Maranhão</option>
                    <option value="MT">Mato Grosso</option>
                    <option value="MS">Mato Grosso do Sul</option>
                    <option value="MG">Minas Gerais</option>
                    <option value="PA">Pará</option>
                    <option value="PB">Paraíba</option>
                    <option value="PR">Paraná</option>
                    <option value="PE">Pernambuco</option>
                    <option value="PI">Piauí</option>
                    <option value="RJ">Rio de Janeiro</option>
                    <option value="RN">Rio Grande do Norte</option>
                    <option value="RS">Rio Grande do Sul</option>
                    <option value="RO">Rondônia</option>
                    <option value="RR">Roraima</option>
                    <option value="SC">Santa Catarina</option>
                    <option value="SP">São Paulo</option>
                    <option value="SE">Sergipe</option>
                    <option value="TO">Tocantins</option>
                  </select>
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
                  >
                    <option value="">Selecione o tipo de cliente</option>
                    <option value="Integrador">Integrador</option>
                    <option value="Empresa">Empresa</option>
                    <option value="Residencial">Residencial</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Rural">Rural</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="tipoServico"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Tipo de Serviço *
                  </label>
                  <select
                    id="tipoServico"
                    name="tipoServico"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                    required
                  >
                    <option value="">Selecione o tipo de serviço</option>
                    <option value="Projeto Fotovoltaico">Projeto Fotovoltaico</option>
                    <option value="SPDA e Aterramento">SPDA e Aterramento</option>
                    <option value="Projeto Elétrico Industrial">Projeto Elétrico Industrial</option>
                    <option value="Aterramento e DPS">Aterramento e DPS</option>
                    <option value="Termografia Elétrica">Termografia Elétrica</option>
                    <option value="Laudo de Engenharia Elétrica">
                      Laudo de Engenharia Elétrica
                    </option>
                    <option value="Consultoria Técnica">Consultoria Técnica</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>
              </div>

              {/* Linha 6 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="potencia"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Potência Estimada (kWp)
                  </label>
                  <input
                    id="potencia"
                    type="number"
                    name="potencia"
                    placeholder="Ex: 10.5"
                    step="0.1"
                    min="0"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                  />
                </div>
                <div>
                  <label
                    htmlFor="concessionaria"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Concessionária de Energia
                  </label>
                  <select
                    id="concessionaria"
                    name="concessionaria"
                    className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                  >
                    <option value="">Selecione a concessionária</option>
                    <option value="RGE Sul">RGE Sul</option>
                    <option value="CEEE">CEEE</option>
                    <option value="Celesc">Celesc</option>
                    <option value="Enel">Enel</option>
                    <option value="CPFL">CPFL</option>
                    <option value="Light">Light</option>
                    <option value="Neoenergia">Neoenergia</option>
                    <option value="Energisa">Energisa</option>
                    <option value="Outra">Outra</option>
                  </select>
                </div>
              </div>

              {/* Descrição do Projeto */}
              <div>
                <label
                  htmlFor="descricaoProjeto"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Descrição do Projeto / Necessidades *
                </label>
                <textarea
                  id="descricaoProjeto"
                  name="descricaoProjeto"
                  rows={4}
                  placeholder="Descreva brevemente seu projeto ou necessidades técnicas..."
                  className="p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full resize-none"
                  required
                />
              </div>

              {/* LGPD */}
              <div className="flex items-start">
                <input id="lgpd" type="checkbox" name="lgpd" className="mt-1 mr-3" required />
                <label htmlFor="lgpd" className="text-sm text-gray-600">
                  Concordo com o processamento dos meus dados pessoais conforme a{" "}
                  <a
                    href="/politica-privacidade"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Política de Privacidade
                  </a>{" "}
                  e autorizo o contato para fins comerciais. *
                </label>
              </div>

              {/* Botão de Envio */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
              </button>

              {/* Mensagem de Status */}
              {submitMessage && (
                <div
                  className={`p-4 rounded-lg flex items-center ${
                    submitMessage.type === "success"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {submitMessage.type === "success" ? (
                    <CheckCircle className="w-5 h-5 mr-2" />
                  ) : (
                    <XCircle className="w-5 h-5 mr-2" />
                  )}
                  {submitMessage.text}
                </div>
              )}
            </form>
          </div>

          {/* Informações Adicionais */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              Por que escolher a Ultratech?
            </h3>

            <div className="space-y-4 text-left">
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">CREA Ativo</h4>
                  <p className="text-sm text-gray-600">
                    Engenheiros registrados e habilitados para emitir ART
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Homologação Garantida</h4>
                  <p className="text-sm text-gray-600">
                    Projetos aprovados junto às concessionárias de energia
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Suporte Técnico</h4>
                  <p className="text-sm text-gray-600">
                    Acompanhamento durante todo o processo de homologação
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Agilidade</h4>
                  <p className="text-sm text-gray-600">Projetos entregues em até 5 dias úteis</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Horário de Atendimento</h4>
              <p className="text-sm text-blue-700">
                Segunda a Sexta: 8h às 18h
                <br />
                Sábado: 8h às 12h
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
