import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, XCircle, MessageCircle, ArrowLeft, Sun } from "lucide-react";

export const metadata: Metadata = {
  title: "Solicitação recebida - Ultratech Sistemas",
  description: "Confirmação da solicitação de projeto de microgeração.",
  robots: "noindex, nofollow",
};

const WHATSAPP_URL =
  "https://wa.me/5554991492210?text=" +
  encodeURIComponent("Olá! Acabei de enviar uma solicitação de projeto pelo site.");

type Status = "aprovado" | "recusado" | "pendente";

const CONTENT: Record<
  Status,
  { icon: typeof CheckCircle2; iconCls: string; title: string; message: string }
> = {
  // O status vem da URL (botão "Voltar" do checkout da LeadForge): é só texto
  // de exibição, nunca prova de pagamento. A confirmação de verdade chega por
  // e-mail, depois que a LeadForge recebe a confirmação do banco.
  aprovado: {
    icon: CheckCircle2,
    iconCls: "text-green-500",
    title: "Pagamento recebido!",
    message:
      "Recebemos sua solicitação e o seu pagamento está sendo processado. A confirmação chega no seu e-mail, e nossa equipe vai entrar em contato pelo WhatsApp para dar sequência. Obrigado! ☀️",
  },
  recusado: {
    icon: XCircle,
    iconCls: "text-red-500",
    title: "Solicitação recebida",
    message:
      "Sua solicitação já está registrada, mas não conseguimos confirmar o pagamento agora. Sem problema — nossa equipe vai entrar em contato pelo WhatsApp para alinhar a forma de pagamento e dar sequência.",
  },
  pendente: {
    icon: Clock,
    iconCls: "text-amber-500",
    title: "Solicitação enviada!",
    message:
      "Recebemos seus dados. Nossa equipe vai entrar em contato pelo WhatsApp para dar sequência (o pagamento pode ser feito depois). Obrigado! ☀️",
  },
};

function isStatus(value: unknown): value is Status {
  return value === "aprovado" || value === "recusado" || value === "pendente";
}

export default async function ObrigadoPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status: rawStatus } = await searchParams;
  const status: Status = isStatus(rawStatus) ? rawStatus : "pendente";
  const { icon: Icon, iconCls, title, message } = CONTENT[status];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar ao site
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-16">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-10 text-center">
          <div className="w-14 h-14 mx-auto mb-6 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center">
            <Sun className="w-8 h-8 text-white" />
          </div>
          <Icon className={`w-16 h-16 mx-auto mb-4 ${iconCls}`} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{title}</h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">{message}</p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Falar pelo WhatsApp
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Voltar ao site
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
