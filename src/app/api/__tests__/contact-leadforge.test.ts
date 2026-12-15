/**
 * Formulário de contato → LeadForge (`/api/public/contato-ultratech`). A
 * LeadForge é simulada com `fetch` mockado; nada sai para a rede.
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "../contact/route";

const INTAKE = "https://leadforge.exemplo.test/api/public/projetos-solar";
const SECRET = "segredo-de-teste-contato";
const fetchMock = vi.fn();
let ipSeq = 0;

function nextIp() {
  ipSeq += 1;
  return `10.1.0.${ipSeq}`;
}

function corpo(extra: Record<string, unknown> = {}) {
  return {
    empresa: "Solar <b>Sul</b> Ltda",
    responsavel: "Maria Souza",
    cargo: "Diretora",
    telefone: "(54) 99999-0000",
    email: "maria@exemplo.test",
    cpfCnpj: "11.222.333/0001-81",
    cidade: "Caxias do Sul",
    estado: "RS",
    tipoCliente: "Integrador",
    tipoServico: "Termografia Elétrica",
    potencia: "75",
    concessionaria: "RGE",
    descricaoProjeto: "Linha 1\nLinha 2 & <i>itálico</i>",
    lgpd: true,
    ...extra,
  };
}

function semCampo(nome: string) {
  const body: Record<string, unknown> = corpo();
  delete body[nome];
  return body;
}

function req(body: unknown, ip = nextIp()) {
  return new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

function leadforgeResponde(status: number, body: unknown = { ok: true }) {
  fetchMock.mockResolvedValueOnce(
    new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json" },
    })
  );
}

beforeEach(() => {
  process.env.LEADFORGE_INTAKE_URL = INTAKE;
  process.env.LEADFORGE_INTAKE_SECRET = SECRET;
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("envio válido", () => {
  it("chama /api/public/contato-ultratech com o segredo e os campos em texto puro", async () => {
    leadforgeResponde(200);
    const res = await POST(req(corpo()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      success: true,
      message: "Solicitação enviada com sucesso! Nossa equipe entrará em contato em breve.",
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://leadforge.exemplo.test/api/public/contato-ultratech");
    expect(init.method).toBe("POST");
    const headers = init.headers as Record<string, string>;
    expect(headers["x-intake-secret"]).toBe(SECRET);
    expect(headers["Content-Type"]).toBe("application/json");
    expect(init.signal).toBeInstanceOf(AbortSignal);

    const enviado = JSON.parse(init.body as string);
    // Texto puro: nada de escape de HTML (quem monta o e-mail escapa).
    expect(enviado.empresa).toBe("Solar <b>Sul</b> Ltda");
    expect(enviado.descricaoProjeto).toBe("Linha 1\nLinha 2 & <i>itálico</i>");
    expect(enviado).toMatchObject({
      responsavel: "Maria Souza",
      cargo: "Diretora",
      telefone: "(54) 99999-0000",
      email: "maria@exemplo.test",
      cpfCnpj: "11.222.333/0001-81",
      cidade: "Caxias do Sul",
      estado: "RS",
      tipoCliente: "Integrador",
      tipoServico: "Termografia Elétrica",
      potencia: "75",
      concessionaria: "RGE",
      lgpd: true,
    });
  });

  it("corta no servidor os limites de tamanho e tira quebra de linha de campo curto", async () => {
    leadforgeResponde(200);
    await POST(
      req(
        corpo({
          telefone: "9".repeat(50),
          cargo: "Diretora\r\nBcc: x",
          descricaoProjeto: "a".repeat(6000),
        })
      )
    );
    const enviado = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(enviado.telefone).toHaveLength(30);
    expect(enviado.cargo).toBe("Diretora Bcc: x");
    expect(enviado.descricaoProjeto).toHaveLength(5000);
  });

  it("repassa o honeypot para a LeadForge descartar", async () => {
    leadforgeResponde(200);
    await POST(req(corpo({ website: "http://spam.exemplo.test" })));
    const enviado = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(enviado.website).toBe("http://spam.exemplo.test");
  });

  it("o segredo nunca aparece na resposta nem no log", async () => {
    leadforgeResponde(500, { error: "x" });
    const res = await POST(req(corpo()));
    expect(await res.text()).not.toContain(SECRET);
    expect(
      JSON.stringify((console.error as unknown as ReturnType<typeof vi.fn>).mock.calls)
    ).not.toContain(SECRET);
  });
});

describe("validação antes de chamar a LeadForge", () => {
  it.each([
    ["campo obrigatório faltando", corpo({ empresa: "" })],
    ["campo obrigatório ausente", semCampo("cargo")],
    ["e-mail inválido", corpo({ email: "nao-e-email" })],
    ["LGPD não aceito", corpo({ lgpd: false })],
    ["LGPD como texto", corpo({ lgpd: "true" })],
  ])("%s → 400 e a LeadForge não é chamada", async (_nome, body) => {
    const res = await POST(req(body));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("limites e falhas", () => {
  it("segundo envio do mesmo IP em menos de 20 s → 429", async () => {
    leadforgeResponde(200);
    const ip = nextIp();
    expect((await POST(req(corpo(), ip))).status).toBe(200);
    const res = await POST(req(corpo(), ip));
    expect(res.status).toBe(429);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("variáveis da LeadForge ausentes → 503 amigável", async () => {
    delete process.env.LEADFORGE_INTAKE_URL;
    const res = await POST(req(corpo()));
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe(
      "Formulário indisponível no momento. Fale conosco pelo WhatsApp."
    );
    process.env.LEADFORGE_INTAKE_URL = INTAKE;
    delete process.env.LEADFORGE_INTAKE_SECRET;
    expect((await POST(req(corpo()))).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  const FALHA =
    "Não foi possível enviar agora. Tente novamente em instantes ou fale conosco pelo WhatsApp.";

  it("LeadForge fora do ar (rede) → 502 amigável", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));
    const res = await POST(req(corpo()));
    expect(res.status).toBe(502);
    expect((await res.json()).error).toBe(FALHA);
  });

  it("timeout → 502 amigável", async () => {
    fetchMock.mockRejectedValueOnce(new DOMException("timeout", "TimeoutError"));
    const res = await POST(req(corpo()));
    expect(res.status).toBe(502);
    expect((await res.json()).error).toBe(FALHA);
  });

  it.each([500, 503, 401])("LeadForge %s → 502 amigável", async (status) => {
    leadforgeResponde(status, { error: "detalhe interno" });
    const res = await POST(req(corpo()));
    expect(res.status).toBe(502);
    const json = await res.json();
    expect(json.error).toBe(FALHA);
    expect(JSON.stringify(json)).not.toContain("detalhe interno");
  });

  it("LeadForge 429 → 429 com mensagem de aguardar", async () => {
    leadforgeResponde(429, { error: "Muitas solicitações." });
    const res = await POST(req(corpo()));
    expect(res.status).toBe(429);
    expect((await res.json()).error).toMatch(/Aguarde/);
  });

  it("LeadForge 400 → 400 com a mensagem de validação", async () => {
    leadforgeResponde(400, { error: "Dados inválidos." });
    const res = await POST(req(corpo()));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toContain("Dados inválidos.");
  });

  it("falha não marca o rate limit: o cliente pode tentar de novo", async () => {
    const ip = nextIp();
    fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));
    expect((await POST(req(corpo(), ip))).status).toBe(502);
    leadforgeResponde(200);
    expect((await POST(req(corpo(), ip))).status).toBe(200);
  });
});

describe("sem e-mail próprio", () => {
  it("nenhum uso de nodemailer nem de EMAIL_USER/EMAIL_PASS no código", () => {
    const SRC = path.resolve(__dirname, "../../..");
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
      /nodemailer|EMAIL_(USER|PASS)/.test(readFileSync(f, "utf8"))
    );
    expect(offenders).toEqual([]);
    const pkg = JSON.parse(readFileSync(path.join(SRC, "../package.json"), "utf8"));
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    expect(deps).not.toHaveProperty("nodemailer");
    expect(deps).not.toHaveProperty("@types/nodemailer");
  });
});
