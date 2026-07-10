import { faqData } from "../lib/structured-data";
import Reveal from "./Reveal";

/**
 * FAQ visível na home — contrapartida obrigatória do schema FAQPage emitido
 * em StructuredDataScripts (o Google exige que o conteúdo do dado estruturado
 * exista visível na página; schema sem conteúdo arrisca ação manual).
 *
 * Server component com <details>/<summary>: acordeão nativo, acessível e sem
 * nenhum JavaScript no bundle. Também é formato ideal pra GEO/IA Overviews
 * (pergunta e resposta direta, fáceis de extrair).
 */
export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-gray-50" aria-labelledby="faq-title">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal>
          <h2 id="faq-title" className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Tire suas dúvidas sobre homologação, laudos, planos de assinatura e cursos. Não achou a
            resposta?{" "}
            <a
              href="https://wa.me/5554991492210?text=Olá! Tenho uma dúvida sobre os serviços da Ultratech."
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 font-semibold underline hover:text-orange-700"
            >
              Fale com um engenheiro no WhatsApp
            </a>
            .
          </p>
        </Reveal>

        <div className="mt-10 space-y-3">
          {faqData.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 60}>
              <details className="group bg-white rounded-lg border border-gray-200 shadow-sm open:shadow-md transition-shadow">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-orange-600 transition-transform group-open:rotate-45 text-xl leading-none"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
