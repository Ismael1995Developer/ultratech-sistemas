import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configurações de otimização de imagem para exportação estática
  images: {
    unoptimized: true, // Necessário para exportação estática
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

  // Redirecionamentos serão configurados no .htaccess para Apache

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
  assetPrefix: "", // Garantir que não há prefixo de assets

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
