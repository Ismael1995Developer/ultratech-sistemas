import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configurações de otimização de imagem
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 dias
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // Configurações de compressão
  compress: true,

  // Headers serão configurados no .htaccess para Apache

  // Configurações de redirecionamento
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/sobre",
        destination: "/#sobre",
        permanent: true,
      },
      {
        source: "/servicos",
        destination: "/#servicos",
        permanent: true,
      },
      {
        source: "/beneficios",
        destination: "/#beneficios",
        permanent: true,
      },
      {
        source: "/projetos",
        destination: "/#projetos",
        permanent: true,
      },
      {
        source: "/cursos",
        destination: "/#cursos",
        permanent: true,
      },
      {
        source: "/planos",
        destination: "/#planos",
        permanent: true,
      },
      {
        source: "/contato",
        destination: "/#formulario",
        permanent: true,
      },
      {
        source: "/formulario",
        destination: "/#formulario",
        permanent: true,
      },
    ];
  },

  // Configurações de rewrites para URLs amigáveis
  async rewrites() {
    return [
      {
        source: "/energia-solar",
        destination: "/#servicos",
      },
      {
        source: "/engenharia-eletrica",
        destination: "/#servicos",
      },
      {
        source: "/projetos-fotovoltaicos",
        destination: "/#servicos",
      },
      {
        source: "/homologacao-aneel",
        destination: "/#servicos",
      },
      {
        source: "/art-engenharia",
        destination: "/#servicos",
      },
      {
        source: "/consultoria-tecnica",
        destination: "/#servicos",
      },
      {
        source: "/instaladores-energia-solar",
        destination: "/#servicos",
      },
      {
        source: "/integradores-energia-solar",
        destination: "/#servicos",
      },
      {
        source: "/caxias-do-sul",
        destination: "/#sobre",
      },
      {
        source: "/rio-grande-do-sul",
        destination: "/#sobre",
      },
    ];
  },

  // Configurações de experimental features
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["lucide-react"],
  },

  // Configurações de webpack para otimização
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },

  // Configurações de output para Apache/Hostinger
  output: "export",
  distDir: "dist",
  trailingSlash: true,
  skipTrailingSlashRedirect: true,

  // Configurações de poweredByHeader
  poweredByHeader: false,

  // Configurações de generateEtags
  generateEtags: true,

  // Configurações de env
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
};

export default nextConfig;
