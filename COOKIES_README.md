# Sistema de Cookies - Ultratech Sistemas

## 📋 Visão Geral

Sistema completo de gerenciamento de cookies sem dependências externas, utilizando apenas funcionalidades nativas do Next.js e React. Totalmente compatível com LGPD e GDPR.

## 🏗️ Arquitetura

### Componentes Principais

1. **CookieBanner** (`src/components/CookieBanner.tsx`)
   - Banner principal de consentimento
   - Opções: Aceitar Todos, Rejeitar Todos, Personalizar
   - Configurações detalhadas inline

2. **CookieScriptManager** (`src/components/CookieScriptManager.tsx`)
   - Gerencia carregamento de scripts baseado no consentimento
   - Suporte para Google Analytics, AdSense, Facebook Pixel
   - Carregamento condicional

3. **CookieSettings** (`src/components/CookieSettings.tsx`)
   - Página dedicada para configurações avançadas
   - Interface detalhada para cada tipo de cookie
   - Gerenciamento completo de preferências

4. **useCookies** (`src/hooks/useCookies.ts`)
   - Hook personalizado para gerenciar cookies
   - Funções utilitárias para verificar consentimento
   - Estado reativo de preferências

5. **cookies.ts** (`src/lib/cookies.ts`)
   - Utilitários para servidor e cliente
   - Funções para ler/escrever cookies
   - Verificação de consentimento

## 🍪 Tipos de Cookies

### 1. Cookies Necessários

- **Sempre ativos** - não podem ser desabilitados
- Incluem: sessão, segurança, preferências básicas
- Baseados em: `necessary: true`

### 2. Cookies de Analytics

- **Opcionais** - requer consentimento
- Incluem: Google Analytics, métricas de uso
- Baseados em: `analytics: true`

### 3. Cookies de Marketing

- **Opcionais** - requer consentimento
- Incluem: Google AdSense, Facebook Pixel, remarketing
- Baseados em: `marketing: true`

### 4. Cookies de Preferências

- **Opcionais** - requer consentimento
- Incluem: tema, idioma, configurações personalizadas
- Baseados em: `preferences: true`

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` com:

```env
# Google Analytics ID
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Facebook Pixel ID
NEXT_PUBLIC_FB_PIXEL_ID=1234567890123456

# Google AdSense Client ID
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-2168289191342379
```

### Integração no Layout

```tsx
// src/app/layout.tsx
import CookieBanner from "../components/CookieBanner";
import CookieScriptManager from "../components/CookieScriptManager";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <CookieScriptManager>
          {children}
          <CookieBanner />
        </CookieScriptManager>
      </body>
    </html>
  );
}
```

## 📱 Funcionalidades

### Banner de Cookies

- ✅ Aparece automaticamente para novos usuários
- ✅ Não aparece novamente após consentimento
- ✅ Opções rápidas: Aceitar/Rejeitar todos
- ✅ Configurações detalhadas inline
- ✅ Links para política de privacidade
- ✅ Design responsivo e acessível

### Gerenciamento de Scripts

- ✅ Carregamento condicional baseado em consentimento
- ✅ Suporte para Google Analytics
- ✅ Suporte para Google AdSense
- ✅ Suporte para Facebook Pixel
- ✅ Configurações de privacidade (anonymize_ip, etc.)

### Página de Configurações

- ✅ Interface detalhada para cada tipo de cookie
- ✅ Descrições claras do que cada cookie faz
- ✅ Controles visuais (toggles)
- ✅ Salvamento de preferências
- ✅ Opções de aceitar/rejeitar em massa

## 🔒 Conformidade Legal

### LGPD (Lei Geral de Proteção de Dados)

- ✅ Consentimento explícito e granular
- ✅ Opção de retirar consentimento
- ✅ Informações claras sobre uso de dados
- ✅ Cookies necessários vs opcionais

### GDPR (General Data Protection Regulation)

- ✅ Consentimento antes do processamento
- ✅ Base legal clara para cada tipo de cookie
- ✅ Direito ao esquecimento
- ✅ Portabilidade de dados

## 🚀 Uso

### Verificar Consentimento

```tsx
import { useCookies } from "../hooks/useCookies";

function MyComponent() {
  const { canUseAnalytics, canUseMarketing } = useCookies();

  if (canUseAnalytics()) {
    // Carregar analytics
  }

  if (canUseMarketing()) {
    // Carregar scripts de marketing
  }
}
```

### No Servidor

```tsx
import { hasAnalyticsConsent } from "../lib/cookies";

export default function Page() {
  const analyticsEnabled = hasAnalyticsConsent();

  return <div>{analyticsEnabled && <AnalyticsScript />}</div>;
}
```

## 🎨 Personalização

### Cores e Tema

- Suporte completo a tema escuro
- Cores personalizáveis via Tailwind CSS
- Ícones do Lucide React

### Textos

- Todos os textos podem ser personalizados
- Suporte a múltiplos idiomas
- Mensagens de confirmação customizáveis

## 📊 Estrutura de Dados

### Cookie de Consentimento

```json
{
  "necessary": true,
  "analytics": false,
  "marketing": false,
  "preferences": false,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🔄 Fluxo de Funcionamento

1. **Primeira visita**: Banner aparece automaticamente
2. **Usuário escolhe**: Aceitar/Rejeitar/Personalizar
3. **Cookie salvo**: Preferências armazenadas por 1 ano
4. **Scripts carregados**: Baseado no consentimento
5. **Visitas futuras**: Banner não aparece mais
6. **Configurações**: Sempre acessíveis via `/configuracoes-cookies`

## 🛠️ Manutenção

### Limpeza de Cookies

```javascript
// Limpar todos os cookies de consentimento
document.cookie = "cookie-consent=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;";
```

### Debug

- Console logs para verificar carregamento de scripts
- Verificação de cookies no DevTools
- Estado de consentimento visível no hook

## 📈 Métricas

O sistema permite rastrear:

- Taxa de aceitação de cookies
- Tipos de consentimento mais comuns
- Tempo até decisão do usuário
- Efetividade das configurações personalizadas

## 🔧 Troubleshooting

### Problemas Comuns

1. **Banner não aparece**: Verificar se cookie-consent existe
2. **Scripts não carregam**: Verificar IDs nas variáveis de ambiente
3. **Configurações não salvam**: Verificar permissões de cookies
4. **Tema não aplica**: Verificar classes CSS do Tailwind

### Debug

```javascript
// Verificar consentimento atual
console.log(document.cookie);

// Forçar reset (para desenvolvimento)
localStorage.removeItem("cookie-consent");
document.cookie = "cookie-consent=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;";
```

## 📝 Changelog

### v1.0.0

- ✅ Sistema completo de cookies implementado
- ✅ Conformidade LGPD e GDPR
- ✅ Banner responsivo e acessível
- ✅ Gerenciamento condicional de scripts
- ✅ Página de configurações dedicada
- ✅ Hook personalizado para cookies
- ✅ Utilitários para servidor e cliente
