/**
 * Checkout da Ultratech passa a ser o da LeadForge: as rotas de intake repassam
 * o `checkoutUrl` da LeadForge (validado) e não emitem mais token de checkout.
 * A LeadForge é simulada com `fetch` mockado.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST as solicitarProjeto } from "../solicitar-projeto/route";
import { POST as assinarPlano } from "../assinar-plano/route";

const INTAKE = "https://leadforge.exemplo.test/api/public/projetos-solar";
const SECRET = "segredo-de-teste";
const CHECKOUT = "https://leadforge.exemplo.test/checkout/ultratech/abc.def";

let ipSeq = 0;
const fetchMock = vi.fn();

function nextIp() {
  ipSeq += 1;
  return `10.0.0.${ipSeq}`;
}

function leadforgeResponde(body: unknown, status = 200) {
  fetchMock.mockResolvedValueOnce(
    new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json" },
    })
  );
}

function projetoReq() {
  const fd = new FormData();
  fd.append("nome", "Cliente");
  fd.append("email", "cliente@exemplo.test");
  return new NextRequest("http://localhost/api/solicitar-projeto", {
    method: "POST",
    headers: { "x-forwarded-for": nextIp() },
    body: fd,
  });
}

function planoReq() {
  return new NextRequest("http://localhost/api/assinar-plano", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": nextIp() },
    body: JSON.stringify({ nome: "Cliente", plano: "Ultra", ciclo: "mensal" }),
  });
}

beforeEach(() => {
  process.env.LEADFORGE_INTAKE_URL = INTAKE;
  process.env.LEADFORGE_INTAKE_SECRET = SECRET;
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe.each([
  ["solicitar-projeto", solicitarProjeto, projetoReq, "projectId", INTAKE],
  [
    "assinar-plano",
    assinarPlano,
    planoReq,
    "clientId",
    "https://leadforge.exemplo.test/api/public/planos-ultratech",
  ],
] as const)("%s", (_nome, handler, req, idField, destino) => {
  it("checkoutUrl válido da mesma origem é repassado ao navegador", async () => {
    leadforgeResponde({ ok: true, [idField]: "id-1", valorDevido: 499, checkoutUrl: CHECKOUT });
    const res = await handler(req());
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({ ok: true, [idField]: "id-1", valorDevido: 499, checkoutUrl: CHECKOUT });
    expect(json).not.toHaveProperty("checkoutToken");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(destino);
    expect((init.headers as Record<string, string>)["x-intake-secret"]).toBe(SECRET);
  });

  it.each([
    ["outra origem", "https://evil.exemplo.test/checkout/ultratech/abc"],
    ["javascript:", "javascript:alert(1)"],
    ["http fora de loopback", "http://leadforge.exemplo.test/checkout/ultratech/abc"],
    ["malformada", "https://"],
  ])("checkoutUrl %s vira null (e o valor não é exibido)", async (_n, checkoutUrl) => {
    leadforgeResponde({ ok: true, [idField]: "id-1", valorDevido: 499, checkoutUrl });
    const json = await (await handler(req())).json();
    expect(json.checkoutUrl).toBeNull();
    expect(json.valorDevido).toBeNull();
    expect(json).not.toHaveProperty("checkoutToken");
  });

  it("LeadForge antiga, sem checkoutUrl → null, sem erro para o cliente", async () => {
    leadforgeResponde({ ok: true, [idField]: "id-1", valorDevido: 499 });
    const res = await handler(req());
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.checkoutUrl).toBeNull();
    expect(json).not.toHaveProperty("checkoutToken");
  });

  it("o segredo nunca vai para o navegador", async () => {
    leadforgeResponde({ ok: true, [idField]: "id-1", valorDevido: 499, checkoutUrl: CHECKOUT });
    const text = await (await handler(req())).text();
    expect(text).not.toContain(SECRET);
  });

  it("sem as variáveis da LeadForge → 503", async () => {
    delete process.env.LEADFORGE_INTAKE_SECRET;
    const res = await handler(req());
    expect(res.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("Mercado Pago próprio removido", () => {
  const SRC = path.resolve(__dirname, "../../..");

  it("/api/pagamentos/* não existe mais", () => {
    expect(existsSync(path.join(SRC, "app/api/pagamentos"))).toBe(false);
    expect(existsSync(path.join(SRC, "lib/pagamentos"))).toBe(false);
    expect(existsSync(path.join(SRC, "components/pagamentos"))).toBe(false);
  });

  it("nenhum código fala com o Mercado Pago nem emite checkoutToken", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const full = path.join(dir, name);
        if (statSync(full).isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(name) && !name.endsWith(".test.ts")) files.push(full);
      }
    };
    walk(SRC);
    const offenders = files.filter((f) =>
      /mercadopago|checkoutToken|MERCADOPAGO/i.test(readFileSync(f, "utf8"))
    );
    expect(offenders).toEqual([]);

    const pkg = JSON.parse(readFileSync(path.join(SRC, "../package.json"), "utf8"));
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    expect(deps).not.toHaveProperty("mercadopago");
    expect(deps).not.toHaveProperty("@mercadopago/sdk-react");
  });
});
