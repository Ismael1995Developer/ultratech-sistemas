import { describe, expect, it } from "vitest";
import { nextStepAfterSubmit } from "./checkout-redirect";

describe("próximo passo do popup depois do envio", () => {
  it("com checkoutUrl: vai para o checkout da LeadForge, com o valor só para exibir", () => {
    expect(
      nextStepAfterSubmit({
        ok: true,
        projectId: "p",
        valorDevido: 499,
        checkoutUrl: "https://leadforge.exemplo.test/checkout/ultratech/t",
      })
    ).toEqual({
      kind: "checkout",
      url: "https://leadforge.exemplo.test/checkout/ultratech/t",
      valor: 499,
    });
  });

  it.each([
    ["sem checkoutUrl (LeadForge antiga)", { ok: true, projectId: "p", valorDevido: 499 }],
    ["checkoutUrl null (sob consulta)", { ok: true, valorDevido: null, checkoutUrl: null }],
    ["checkoutUrl javascript:", { ok: true, checkoutUrl: "javascript:alert(1)" }],
    ["checkoutUrl http fora de loopback", { ok: true, checkoutUrl: "http://exemplo.test/x" }],
    ["host parecido com loopback", { ok: true, checkoutUrl: "http://localhost.evil.test/x" }],
    ["resposta vazia", null],
  ])("%s → /obrigado?status=pendente", (_nome, json) => {
    expect(nextStepAfterSubmit(json)).toEqual({
      kind: "obrigado",
      href: "/obrigado?status=pendente",
    });
  });

  it("valor inválido não é exibido, mas o checkout segue", () => {
    const next = nextStepAfterSubmit({
      checkoutUrl: "https://leadforge.exemplo.test/checkout/ultratech/t",
      valorDevido: "abc",
    });
    expect(next).toMatchObject({ kind: "checkout", valor: null });
  });
});
