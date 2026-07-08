/**
 * GET /api/pagamentos/[id] — consulta o status de um pagamento direto no
 * Mercado Pago (id = id do pedido/order do MP). Sem banco aqui — usado pelo
 * checkout pra fazer polling do Pix e do desafio 3DS. Público (o checkout é
 * público); só expõe campos não-sensíveis.
 */

import { NextRequest, NextResponse } from "next/server";
import { gateway, paymentsConfigured } from "@/lib/pagamentos";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    if (!paymentsConfigured()) {
      return NextResponse.json({ error: "Pagamento indisponível no momento." }, { status: 503 });
    }
    const { id } = await params;
    const result = await gateway.getPayment(id);
    return NextResponse.json({
      payment: {
        externalId: result.externalId,
        status: result.status,
        statusDetail: result.statusDetail,
        method: result.method,
      },
      pix: result.pix ?? null,
      threeDs: result.threeDs ?? null,
    });
  } catch (error) {
    console.error("[pagamentos/[id]] erro:", error);
    return NextResponse.json({ error: "Pagamento não encontrado." }, { status: 404 });
  }
}
