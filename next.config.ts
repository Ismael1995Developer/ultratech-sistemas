import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Servidor mínimo para o Docker (ver docker/Dockerfile): a imagem final leva
  // só o que o runtime usa, não o node_modules completo.
  output: "standalone",

  // Otimização de imagem ATIVA — o site roda como servidor Node no Docker
  // (deploy via Watchtower), não mais como export estático. O Next redimensiona
  // e converte pra WebP/AVIF sob demanda e cacheia em .next/cache/images.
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

  // Configurações de experimental features
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["lucide-react", "framer-motion"],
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

  // Configurações de output para Vercel (ISR habilitado)
  distDir: ".next",
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  assetPrefix: "",

  // Configurações de poweredByHeader
  poweredByHeader: false,

  // Configurações de generateEtags
  generateEtags: true,

  // Configurações de SEO e performance
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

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
    ];
  },
};

export default nextConfig;
