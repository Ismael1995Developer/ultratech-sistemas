// app/sitemap.ts
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls = [
    "",
    "servicos/termografia",
    "servicos/laudos-eletricos",
    "servicos/projetos-fotovoltaicos",
    "cursos",
    "cursos/energia-solar-fotovoltaica",
    "cursos/spda-aterramento",
    "planos",
    "politica-de-privacidade",
    "termos-de-uso",
  ];
  const base = "https://ultratechsistemas.com.br/";
  const now = new Date();

  return urls.map((u) => ({
    url: base + u,
    lastModified: now,
    changeFrequency: "weekly",
    priority: u === "" ? 1 : 0.7,
  }));
}
