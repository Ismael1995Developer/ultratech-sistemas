import { afterEach, describe, expect, it, vi } from "vitest";
import { leadforgeOrigin, publicBase, safeCheckoutUrl, validateCheckoutUrl } from "./url";

const INTAKE = "https://leadforge.exemplo.test/api/public/projetos-solar";
const CHECKOUT = "https://leadforge.exemplo.test/checkout/ultratech/abc.def";

afterEach(() => vi.restoreAllMocks());

describe("publicBase", () => {
  it("tira o último segmento da URL de intake", () => {
    expect(publicBase(INTAKE)).toBe("https://leadforge.exemplo.test/api/public");
    expect(publicBase(`${INTAKE}/`)).toBe("https://leadforge.exemplo.test/api/public");
  });
});

describe("leadforgeOrigin", () => {
  it("deriva a origem da LeadForge de LEADFORGE_INTAKE_URL", () => {
    expect(leadforgeOrigin(INTAKE)).toBe("https://leadforge.exemplo.test");
    expect(leadforgeOrigin("não é url")).toBeNull();
    expect(leadforgeOrigin(undefined)).toBeNull();
  });
});

describe("checkoutUrl vindo da LeadForge", () => {
  it("aceita URL https da mesma origem da LeadForge", () => {
    expect(validateCheckoutUrl(CHECKOUT, INTAKE)).toEqual({ url: CHECKOUT });
  });

  it("aceita http só em loopback (desenvolvimento)", () => {
    const intake = "http://localhost:3000/api/public/projetos-solar";
    expect(validateCheckoutUrl("http://localhost:3000/checkout/ultratech/t", intake).url).toBe(
      "http://localhost:3000/checkout/ultratech/t"
    );
    const intake127 = "http://127.0.0.1:3000/api/public/projetos-solar";
    expect(validateCheckoutUrl("http://127.0.0.1:3000/x", intake127).url).toBe(
      "http://127.0.0.1:3000/x"
    );
  });

  it.each([
    ["outra origem", "https://evil.exemplo.test/checkout/ultratech/abc", "outra-origem"],
    ["subdomínio parecido", "https://leadforge.exemplo.test.evil.test/x", "outra-origem"],
    ["outra porta", "https://leadforge.exemplo.test:8443/x", "outra-origem"],
    ["javascript:", "javascript:alert(1)", "protocolo"],
    ["data:", "data:text/html,<script>alert(1)</script>", "protocolo"],
    ["http fora de loopback", "http://leadforge.exemplo.test/checkout/ultratech/abc", "protocolo"],
    ["relativa", "/checkout/ultratech/abc", "malformada"],
    ["malformada", "https://", "malformada"],
    ["credenciais na URL", "https://user:senha@leadforge.exemplo.test/x", "credenciais"],
    ["vazia", "", "ausente"],
    ["não-string", 123, "ausente"],
  ])("recusa %s", (_nome, raw, motivo) => {
    expect(validateCheckoutUrl(raw, INTAKE)).toEqual({ url: null, rejected: motivo });
  });

  it("http fora de loopback é recusado mesmo se a intake também for http", () => {
    const intake = "http://leadforge.exemplo.test/api/public/projetos-solar";
    expect(validateCheckoutUrl("http://leadforge.exemplo.test/x", intake).url).toBeNull();
  });

  it("sem LEADFORGE_INTAKE_URL válido, nada passa", () => {
    expect(validateCheckoutUrl(CHECKOUT, undefined).url).toBeNull();
  });

  it("o log da recusa leva só o motivo, nunca a URL", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(safeCheckoutUrl("https://evil.exemplo.test/segredo-na-url", INTAKE, "t")).toBeNull();
    expect(warn).toHaveBeenCalledWith("[t] checkoutUrl recusado: outra-origem");
    expect(JSON.stringify(warn.mock.calls)).not.toContain("segredo-na-url");
  });

  it("checkoutUrl ausente (LeadForge antiga, sem valor) não gera log", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(safeCheckoutUrl(undefined, INTAKE)).toBeNull();
    expect(warn).not.toHaveBeenCalled();
  });
});
