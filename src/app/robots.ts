// app/robots.ts — gerado dinamicamente pelo Next (servido em /robots.txt).
// Os arquivos estáticos public/robots.txt e public/sitemap.xml foram removidos:
// eles tinham precedência sobre estas rotas e ficavam desatualizados.
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/configuracoes-cookies/"],
      },
    ],
    sitemap: "https://ultratechsistemas.com.br/sitemap.xml",
    host: "https://ultratechsistemas.com.br",
  };
}
