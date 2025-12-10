# Ultratech Sistemas – Website Comercial

<p align="center">
  <img src="./src/app/favicon.icon.ico" alt="Ultratech Sistemas" width="180" />
</p>

## 📖 Descrição do projeto

Site institucional da **Ultratech Sistemas** com foco em conversão (solicitar orçamento) e venda recorrente de projetos **Fast Track** (até 7,5 kW), com página de **Planos** (Ultra, Power e UltraPower), portfólio técnico e contatos.

**Principais objetivos:**

- Apresentar **serviços** (projetos, homologação, consultoria);
- Vender **assinaturas** (3 planos) e **projetos avulsos**;
- **Gerar leads** (formulário/WhatsApp com tracking);
- Cumprir **SEO técnico + LGPD**;
- Desempenho e acessibilidade (Next/Tailwind).

## 🚀 Produção

**Domínio principal:** `https://www.ultratechsistemas.com.br` (Vercel)

### DNS & Deploy

1. Aponte o domínio na Vercel (Project → Settings → Domains).
2. Certifique canonical e redirects (www → raiz ou vice-versa).
3. Configure as **ENV** (abaixo) antes do build.

## 📂 Estrutura de Pastas (sugerida – App Router)

```bash
ultratech-site/
├─ app/
│  ├─ layout.tsx               # metadados globais + GTM/Analytics
│  ├─ page.tsx                 # Home
│  ├─ planos/page.tsx          # Tabela Ultra/Power/UltraPower + CTA
│  ├─ servicos/page.tsx        # Descritivo dos serviços
│  ├─ portfolio/page.tsx       # Cases e entregáveis
│  ├─ contato/page.tsx         # Form + WhatsApp
│  ├─ politicas/privacidade/page.tsx
│  ├─ politicas/termos/page.tsx
│  ├─ robots.ts                # robots.txt
│  ├─ sitemap.ts               # sitemap.xml
│  └─ api/lead/route.ts        # (opcional) endpoint para leads
├─ components/                 # Header, Footer, CTA, Cards, PricingTable
├─ lib/
│  ├─ seo.ts                   # next-seo helpers (se usar)
│  └─ schema.ts                # JSON-LD builders
├─ public/
│  ├─ ultratech-logo.png
│  ├─ og-ultratech.jpg
│  ├─ favicon.ico
│  └─ icons/*                  # favicons/pwa se desejar
├─ styles/                     # globals.css
├─ data/
│  ├─ planos.ts                # preços/benefícios centralizados
│  └─ servicos.ts
├─ tailwind.config.ts
├─ next.config.js
├─ tsconfig.json
└─ package.json
```

## 🔧 Dependências (ajuste para Next 15.x, coerente com seu build)

```json
{
  "name": "ultratech-sistemas",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "15.5.3",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "next-seo": "6.5.0",
    "lucide-react": "0.462.0"
  },
  "devDependencies": {
    "typescript": "5.6.2",
    "@types/node": "22.7.5",
    "@types/react": "18.3.5",
    "tailwindcss": "3.4.14",
    "postcss": "8.4.47",
    "autoprefixer": "10.4.20",
    "eslint": "9.12.0",
    "eslint-config-next": "15.5.3",
    "prettier": "3.3.3"
  }
}
```

> **Nota:** No Next 15, `cookies()` e `headers()` são **assíncronos**. Use `await cookies()` (você já recebeu esse ajuste).

## 🔐 Variáveis de Ambiente (.env)

```env
NEXT_PUBLIC_SITE_URL=https://www.ultratechsistemas.com.br
NEXT_PUBLIC_WHATSAPP=5554992143922
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_GOOGLE_ANALYTICS=G-XXXXXXXXXX
NEXT_PUBLIC_FACEBOOK_PIXEL=XXXXXXXXXXXXXXX
```

## 🧠 Metadados (Next 15 – `app/layout.tsx`)

```tsx
// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ultratechsistemas.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Ultratech Sistemas – Projetos Fotovoltaicos & Homologação",
    template: "%s | Ultratech Sistemas",
  },
  description:
    "Projetos fotovoltaicos Fast Track (até 7,5 kW), homologação junto à concessionária e engenharia para micro e minigeração. Planos Ultra, Power e UltraPower com SLA garantido.",
  keywords: [
    "projeto fotovoltaico",
    "energia solar",
    "homologação",
    "microgeração",
    "minigeração",
    "engenharia elétrica",
    "Ultratech Sistemas",
  ],
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: "website",
    url: baseUrl,
    title: "Ultratech Sistemas – Projetos Fotovoltaicos & Homologação",
    description:
      "Escalabilidade e previsibilidade com nossos planos mensais de projetos: Ultra, Power e UltraPower.",
    images: [{ url: "/og-ultratech.jpg", width: 1200, height: 630, alt: "Ultratech Sistemas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ultratech Sistemas",
    description: "Projetos fotovoltaicos e homologação com SLA. Planos Ultra, Power e UltraPower.",
    images: ["/og-ultratech.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
```

## 🤖 Robots e Sitemap

```ts
// app/robots.ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL!;
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`,
  };
}
```

```ts
// app/sitemap.ts
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL!;
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/planos`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/servicos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/portfolio`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contato`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/politicas/privacidade`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/politicas/termos`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
```

## 💳 Página de Planos (preços e bullets centralizados)

```ts
// data/planos.ts
export const planos = [
  {
    nome: "Ultra",
    preco: 690,
    incluso: "2 projetos/mês (≤ 7,5 kW)",
    excedente: "R$ 449 por projeto",
    sla: "Até 5 dias úteis",
    revisoes: "1 por projeto",
    suporte: "Horário comercial",
    destaque: false,
    cta: "Escolher Ultra",
  },
  {
    nome: "Power",
    preco: 1990,
    incluso: "5 projetos/mês (≤ 7,5 kW)",
    excedente: "R$ 399 por projeto",
    sla: "Até 72h úteis",
    revisoes: "2 por projeto",
    suporte: "Prioritário + painel",
    destaque: true,
    cta: "Escolher Power",
  },
  {
    nome: "UltraPower",
    preco: 4990,
    incluso: "12 projetos/mês (≤ 7,5 kW)",
    excedente: "R$ 349 por projeto",
    sla: "24–48h úteis",
    revisoes: "Ilimitadas (mesmo escopo)",
    suporte: "Engenheiro dedicado",
    destaque: false,
    cta: "Escolher UltraPower",
  },
];
```

> Na UI, renderize a tabela (como no seu design) e **links de ação**: “Assinar no Hotmart” (URLs das três ofertas). Abaixo, seção **Projetos acima de 7,5 kW** com tabela por kWp e nota “Subestação e serviços adicionais: preço à parte”.

## 🧾 Schema.org (JSON-LD – Organização + Serviço/Oferta)

```tsx
// lib/schema.ts
export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ultratech Sistemas",
  url: process.env.NEXT_PUBLIC_SITE_URL,
  logo: "/ultratech-logo.png",
  sameAs: ["https://www.instagram.com/ultratechsistemas/"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+55-54-99214-3922",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

export const offerPlansJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Projetos Fotovoltaicos Fast Track (até 7,5 kW)",
  provider: { "@type": "Organization", name: "Ultratech Sistemas" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Planos de Assinatura",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Ultra",
        price: "690",
        priceCurrency: "BRL",
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/planos`,
      },
      {
        "@type": "Offer",
        name: "Power",
        price: "1990",
        priceCurrency: "BRL",
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/planos`,
      },
      {
        "@type": "Offer",
        name: "UltraPower",
        price: "4990",
        priceCurrency: "BRL",
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/planos`,
      },
    ],
  },
};
```

No layout ou na página de **Planos**, injete:

```tsx
{/* Dentro do <body> */}
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerPlansJsonLd) }} />
```

## ⚖️ LGPD e Políticas

**Privacidade (resumo para página):**

- Dados coletados: cadastrais e técnicos necessários à elaboração do projeto.
- Finalidade: **execução de contrato** e atendimento (art. 7º, V e VI, LGPD).
- Compartilhamento: apenas com **parceiros operacionais** (ex.: concessionária) quando necessário.
- **Direitos do titular**: acesso, correção, portabilidade, eliminação – e canal de contato.
- Cookies: banner e preferência do usuário armazenada (use o componente de consentimento; lembre-se do `await cookies()`).

**Termos (pontos-chave):**

- Definição do **escopo** do projeto Fast Track (até 7,5 kW).
- **SLA** inicia após recepção completa dos insumos.
- Revisões conforme plano; alterações substanciais geram **nova ordem**.
- Excedentes e **acima de 7,5 kW**: preços específicos; **subestação** e adicionais à parte.
- Cancelamento da assinatura no Hotmart; reembolso conforme CDC/execução iniciada.

## 📈 Tracking & Ads

No `app/layout.tsx`, adicione GTM/GA apenas se houver consentimento (implemente via tag manager + consent mode, se desejar). Exemplo GTM básico:

```tsx
{
  /* Head (se preferir via next/script no body) */
}
{
  process.env.NEXT_PUBLIC_GTM_ID && (
    <script
      dangerouslySetInnerHTML={{
        __html: `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');
      `,
      }}
    />
  );
}
```

E o `<noscript>` no `<body>` se quiser cobertura.

## 🧪 Qualidade

- **ESLint/Prettier** já configurados; rode `npm run lint` em CI.
- Acessibilidade: uso de semântica HTML e focos visíveis; teste com Lighthouse.
- Imagens com `next/image`; OG 1200×630.

## 💼 Conteúdo das Páginas (resumo)

**Home**
Hero com proposta de valor + CTA “Solicitar orçamento”. Provas (logos, depoimentos), resumo dos planos, processo em passos, FAQs.

**Planos**
Tabela Ultra/Power/UltraPower (preços e bullets do `data/planos.ts`), observação de **acima de 7,5 kW** (tabela kWp) e botão **Assinar no Hotmart** para cada oferta.

**Serviços**
Escopo técnico, entregáveis, concessionárias atendidas, diferenciais (SLA, revisão, documentação).

**Portfólio**
Cards de cases (sem dados sensíveis), prints dos entregáveis.

**Contato**
Form (nome, e-mail, telefone, cidade/UF, potência estimada) + WhatsApp. Política de consentimento.

**Políticas**
Privacidade + Termos (com itens acima).
