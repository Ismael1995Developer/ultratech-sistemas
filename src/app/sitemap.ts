// app/sitemap.ts — gerado dinamicamente pelo Next (servido em /sitemap.xml).
// ATENÇÃO: as URLs aqui precisam bater com as pastas reais de src/app —
// a versão antiga listava rotas inexistentes (404 pro Googlebot).
// O site usa trailingSlash: true (next.config.ts), por isso o "/" no fim.
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://ultratechsistemas.com.br/";
  const now = new Date();

  const urls: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "servicos/", priority: 0.9 },
    { path: "servicos/projetos-fotovoltaicos/", priority: 0.8 },
    { path: "servicos/laudos-engenharia-eletrica/", priority: 0.8 },
    { path: "servicos/spda-aterramento/", priority: 0.8 },
    { path: "servicos/aterramento/", priority: 0.8 },
    { path: "servicos/termografia-eletrica/", priority: 0.8 },
    { path: "servicos/projetos-eletricos-industriais/", priority: 0.8 },
    { path: "cursos/", priority: 0.7 },
    { path: "cursos/vendas-energia-solar/", priority: 0.7 },
    { path: "politica-privacidade/", priority: 0.3 },
    { path: "termos-uso/", priority: 0.3 },
  ];

  return urls.map((u) => ({
    url: base + u.path,
    lastModified: now,
    changeFrequency: u.path === "" ? "weekly" : "monthly",
    priority: u.priority,
  }));
}
