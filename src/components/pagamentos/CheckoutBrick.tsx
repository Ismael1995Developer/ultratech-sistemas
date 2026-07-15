"use client";

/**
 * Payment Brick do Mercado Pago (Checkout Transparente) — componente
 * reutilizável. Renderiza o formulário embutido (cartão + Pix), tokeniza no
 * navegador com a public key e envia pro backend (/api/pagamentos/criar), que
 * cria o pagamento de fato. Chama onResult com o status normalizado.
 *
 * Props: amount (R$), description, reference?, payerEmail?, space?, onResult.
 */

import { useEffect, useRef, useState } from "react";
import { initMercadoPago, Payment } from "@mercadopago/sdk-react";

export interface CheckoutResult {
  ok: boolean;
  /** id interno (quando há banco) e/ou id do pedido no Mercado Pago. */
  id?: string;
  externalId?: string;
  status?: string;
  statusDetail?: string;
  method?: string;
  pix?: {
    qrCode?: string;
    qrCodeBase64?: string;
    ticketUrl?: string;
  } | null;
  /** Desafio 3DS pendente (cartão) — abrir com <ThreeDsChallenge url=... />. */
  threeDs?: { url: string } | null;
  error?: string;
}

interface CheckoutBrickProps {
  amount: number;
  description: string;
  reference?: string;
  payerEmail?: string;
  space?: string;
  /** Qual fluxo originou o pagamento — decide pra qual endpoint do LeadForge
   *  o backend repassa o resultado depois. Default "projeto". */
  kind?: "projeto" | "plano";
  onResult?: (result: CheckoutResult) => void;
}

const PUBLIC_KEY = process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY ?? "";

// initMercadoPago só pode rodar uma vez por sessão de página.
let mpInitialized = false;

// Formato do formData que o Payment Brick entrega no onSubmit.
interface BrickFormData {
  token?: string;
  issuer_id?: string;
  payment_method_id: string;
  transaction_amount?: number;
  installments?: number;
  payer?: {
    email?: string;
    identification?: { type?: string; number?: string };
  };
}

// paymentType do Brick (camelCase) → type que a API Orders do MP espera.
const PAYMENT_TYPE_MAP: Record<string, string> = {
  creditCard: "credit_card",
  debitCard: "debit_card",
  bank_transfer: "bank_transfer",
  ticket: "ticket",
};

export function CheckoutBrick({
  amount,
  description,
  reference,
  payerEmail,
  space,
  kind,
  onResult,
}: CheckoutBrickProps) {
  const [ready, setReady] = useState(false);
  const [brickError, setBrickError] = useState(false);
  const [brickKey, setBrickKey] = useState(0);
  // Mantém os props atuais acessíveis dentro do onSubmit sem recriar o Brick.
  const ctx = useRef({ amount, description, reference, space, kind });
  ctx.current = { amount, description, reference, space, kind };

  useEffect(() => {
    if (!mpInitialized && PUBLIC_KEY) {
      initMercadoPago(PUBLIC_KEY, { locale: "pt-BR" });
      mpInitialized = true;
    }
    setReady(true);
  }, []);

  if (!PUBLIC_KEY) {
    return (
      <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-700">
        Pagamento indisponível: chave pública do Mercado Pago não configurada
        (NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY).
      </div>
    );
  }
  if (!ready) return null;

  const handleSubmit = async ({
    paymentType,
    formData,
  }: {
    paymentType: string;
    formData: BrickFormData;
  }) => {
    try {
      const res = await fetch("/api/pagamentos/criar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: ctx.current.amount,
          description: ctx.current.description,
          reference: ctx.current.reference,
          space: ctx.current.space,
          kind: ctx.current.kind,
          token: formData.token,
          paymentMethodId: formData.payment_method_id,
          paymentType: PAYMENT_TYPE_MAP[paymentType] ?? paymentType,
          installments: formData.installments,
          issuerId: formData.issuer_id ? String(formData.issuer_id) : undefined,
          payerEmail: formData.payer?.email || payerEmail,
          payerDocType: formData.payer?.identification?.type,
          payerDocNumber: formData.payer?.identification?.number,
        }),
      });
      const json = (await res.json()) as CheckoutResult;
      if (!res.ok) throw new Error(json?.error || "Falha ao processar pagamento.");
      onResult?.(json);
    } catch (err) {
      onResult?.({
        ok: false,
        error: err instanceof Error ? err.message : "Erro no pagamento.",
      });
      // Rejeita pra o Brick sair do estado de "processando".
      throw err;
    }
  };

  if (brickError) {
    return (
      <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-700 space-y-3">
        <p>
          Não foi possível carregar o formulário de pagamento agora. Pode ser
          algo temporário — tente de novo, ou pague depois pelo link que
          enviaremos.
        </p>
        <button
          type="button"
          onClick={() => {
            setBrickError(false);
            setBrickKey((k) => k + 1);
          }}
          className="font-medium text-red-700 underline hover:text-red-800"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <Payment
      key={brickKey}
      initialization={{
        amount,
        ...(payerEmail ? { payer: { email: payerEmail } } : {}),
      }}
      customization={{
        paymentMethods: {
          creditCard: "all",
          debitCard: "all",
          bankTransfer: "all", // Pix
          maxInstallments: 12,
        },
      }}
      onSubmit={handleSubmit}
      onError={(err: unknown) => {
        // Erro do Brick em si (carregar/inicializar) — NÃO é um resultado de
        // pagamento. Não pode cair no onResult, senão os popups tratam como
        // "pagamento pendente" e pulam direto pra /obrigado silenciosamente,
        // sem o cliente nunca ver o checkout nem saber que algo falhou.
        console.error("[CheckoutBrick] erro do brick:", err);
        setBrickError(true);
      }}
    />
  );
}
