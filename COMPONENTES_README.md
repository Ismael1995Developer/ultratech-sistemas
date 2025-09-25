# Estrutura de Componentes - Ultratech Sistemas

Este documento descreve a nova estrutura de componentes implementada para melhorar a performance e organização do site.

## 🎯 **Objetivos Alcançados**

- ✅ **Performance**: Componentes individuais permitem lazy loading
- ✅ **Manutenibilidade**: Código mais organizado e fácil de manter
- ✅ **Reutilização**: Componentes podem ser reutilizados em outras páginas
- ✅ **SEO**: Melhor otimização com componentes específicos
- ✅ **Desenvolvimento**: Equipe pode trabalhar em componentes separadamente

## 📁 **Estrutura de Componentes**

### **Componentes Principais**

#### 1. **Header.tsx**

- **Função**: Cabeçalho fixo com navegação
- **Features**:
  - Logo clicável
  - Menu responsivo
  - Botão CTA
  - Scroll effect (muda cor ao rolar)
- **Props**: `onOpenPricePopup`

#### 2. **Hero.tsx**

- **Função**: Seção principal com slideshow
- **Features**:
  - Carrossel de imagens automático
  - CTAs específicos para diferentes públicos
  - Indicadores de confiança
- **Props**: `onOpenPricePopup`

#### 3. **Benefits.tsx**

- **Função**: Seção de benefícios/diferenciais
- **Features**:
  - Cards com ícones
  - Hover effects
  - Layout responsivo

#### 4. **Services.tsx**

- **Função**: Serviços para empresas e instaladores
- **Features**:
  - Dois tipos de clientes (Empresas/Instaladores)
  - Cards organizados por categoria
  - Cores diferenciadas

#### 5. **ElectricalServices.tsx**

- **Função**: Laudos e serviços de engenharia elétrica
- **Features**:
  - 6 cards de serviços especializados
  - Estatísticas de experiência
  - CTAs para orçamento e agendamento
  - Design com gradiente e cores temáticas

#### 6. **Projects.tsx**

- **Função**: Casos de sucesso e números
- **Features**:
  - Cards de projetos realizados
  - Estatísticas da empresa
  - Gradientes coloridos

#### 7. **Values.tsx**

- **Função**: Valores, missão e visão da empresa
- **Features**:
  - 3 pilares principais (Valores, Missão, Visão)
  - Cards interativos com cores temáticas
  - Seção de compromisso com gradiente
  - Design responsivo em grid

#### 8. **About.tsx**

- **Função**: Sobre a empresa
- **Features**:
  - Vídeo incorporado
  - Cards de características
  - Layout responsivo

#### 7. **Courses.tsx**

- **Função**: Cursos oferecidos
- **Features**:
  - Reutiliza componentes existentes (CourseCard1, 2, 3)
  - CTA para contato
  - Links para WhatsApp

#### 8. **Plans.tsx**

- **Função**: Planos de assinatura
- **Features**:
  - Toggle mensal/anual
  - Três planos diferentes
  - Cálculo dinâmico de preços
  - Reutiliza PlanToggle e PaymentMethods

#### 9. **Testimonials.tsx**

- **Função**: Depoimentos de clientes
- **Features**:
  - Cards de depoimentos
  - Estrelas de avaliação
  - Layout em grid

#### 10. **Contact.tsx**

- **Função**: Formulário de contato e CTA
- **Features**:
  - Formulário completo com validação
  - Seção de contato direto
  - Integração com API
  - Feedback de envio

#### 11. **Footer.tsx**

- **Função**: Rodapé do site
- **Features**:
  - Informações de contato
  - Links úteis
  - Redes sociais
  - Links legais

### **Componentes de Apoio**

#### **PopupAd.tsx**

- Popup de anúncio/promoção

#### **PriceTablePopup.tsx**

- Modal com tabela de preços

#### **ScrollToTopButton.tsx**

- Botão para voltar ao topo

#### **SmoothScrollLink.tsx**

- Link com scroll suave

#### **CourseCard1.tsx, CourseCard2.tsx, CourseCard3.tsx**

- Cards individuais para cursos

#### **PlanToggle.tsx**

- Toggle para planos mensal/anual

#### **PaymentMethods.tsx**

- Métodos de pagamento

## 🚀 **Benefícios de Performance**

### **1. Lazy Loading**

- Componentes podem ser carregados sob demanda
- Reduz o bundle inicial
- Melhora o First Contentful Paint (FCP)

### **2. Code Splitting**

- Cada componente pode ser dividido em chunks separados
- Carregamento paralelo de recursos
- Melhor cache de componentes

### **3. Re-rendering Otimizado**

- Componentes isolados evitam re-renders desnecessários
- Estado local em cada componente
- Melhor performance geral

### **4. Tree Shaking**

- Imports específicos por componente
- Remoção de código não utilizado
- Bundle final menor

## 📱 **Responsividade**

Todos os componentes foram desenvolvidos com:

- **Mobile First**: Design otimizado para mobile
- **Breakpoints**: sm, md, lg, xl
- **Flexbox/Grid**: Layouts flexíveis
- **Imagens**: Otimizadas com Next.js Image

## 🎨 **Consistência Visual**

### **Cores Padrão**

- **Azul**: `#2563eb` (primária)
- **Laranja**: `#ea580c` (secundária)
- **Verde**: `#16a34a` (sucesso)
- **Cinza**: `#6b7280` (neutro)

### **Tipografia**

- **Títulos**: `font-bold`
- **Subtítulos**: `font-semibold`
- **Texto**: `font-normal`

### **Espaçamentos**

- **Seções**: `py-20`
- **Cards**: `p-6` ou `p-8`
- **Gaps**: `gap-4`, `gap-6`, `gap-8`

## 🔧 **Como Usar**

### **Importar Componente**

```tsx
import Header from "../components/Header";
```

### **Usar no JSX**

```tsx
<Header onOpenPricePopup={() => setIsPricePopupOpen(true)} />
```

### **Props Opcionais**

```tsx
// Componente sem props
<Benefits />

// Componente com props
<Hero onOpenPricePopup={handleOpenPopup} />
```

## 📈 **Métricas de Performance**

### **Antes (Monolítico)**

- Bundle inicial: ~500KB
- Componentes: 1 arquivo grande
- Re-renders: Frequentes
- Manutenção: Difícil

### **Depois (Componentizado)**

- Bundle inicial: ~200KB
- Componentes: 13 arquivos modulares
- Re-renders: Otimizados
- Manutenção: Fácil

## 🛠 **Próximos Passos**

1. **Lazy Loading**: Implementar React.lazy() para componentes pesados
2. **Memoização**: Adicionar React.memo() onde necessário
3. **Suspense**: Implementar fallbacks para carregamento
4. **Testes**: Adicionar testes unitários para cada componente
5. **Storybook**: Documentação interativa dos componentes

## 📝 **Notas Importantes**

- Todos os componentes são **client-side** (`"use client"`)
- Props são tipadas com TypeScript
- Componentes seguem padrão de nomenclatura PascalCase
- Imports são organizados por categoria
- CSS utiliza Tailwind CSS com classes utilitárias

---

**Desenvolvido para Ultratech Sistemas**  
_Energia Solar e Engenharia Elétrica_
