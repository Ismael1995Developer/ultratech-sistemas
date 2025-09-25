import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/_next/",
          "/admin/",
          "/private/",
          "*.json",
          "*.xml",
          "/configuracoes-cookies",
        ],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/_next/", "/admin/", "/private/", "*.json", "*.xml"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/", "/_next/", "/admin/", "/private/", "*.json", "*.xml"],
      },
    ],
    sitemap: "https://ultratechsistemas.com.br/sitemap.xml",
    host: "https://ultratechsistemas.com.br",
  };
}
