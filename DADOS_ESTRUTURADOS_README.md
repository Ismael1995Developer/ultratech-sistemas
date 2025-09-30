# 📦 Dados Estruturados (JSON-LD) - Ultratech Sistemas

## ✅ Implementação Completa

Todos os schemas de dados estruturados foram implementados conforme solicitado, seguindo as melhores práticas do Schema.org e otimizações para SEO.

## 🏗️ Estrutura Implementada

### 1. **Utilitários Centralizados** (`src/lib/structured-data.ts`)

- Funções para gerar todos os tipos de schemas
- Dados centralizados da empresa
- Interfaces TypeScript para type safety
- Fácil manutenção e atualização

### 2. **Schemas Globais** (Layout Principal)

- ✅ **Organization**: Dados da empresa
- ✅ **LocalBusiness**: Informações de negócio local
- ✅ **WebSite**: Dados do site
- ✅ **BreadcrumbList**: Navegação estruturada

### 3. **Schemas Específicos por Página**

#### Homepage (`src/app/page.tsx`)

- ✅ **Services**: Todos os serviços oferecidos
- ✅ **Courses**: Cursos disponíveis com preços e avaliações
- ✅ **FAQ**: Perguntas frequentes

#### Páginas de Serviços (`src/app/servicos/[slug]/page.tsx`)

- ✅ **Service**: Schema específico para cada serviço
- ✅ Exemplo: Laudo e Inspeção de SPDA

#### Páginas de Cursos (`src/app/cursos/[slug]/page.tsx`)

- ✅ **Product**: Schema de produto para cursos
- ✅ Preços, avaliações, disponibilidade
- ✅ Exemplo: Curso de Energia Solar

#### Páginas de Blog (`src/app/blog/[slug]/page.tsx`)

- ✅ **Article**: Schema de artigo
- ✅ Autor, data de publicação, imagem
- ✅ Exemplo: Como Homologar Sistema Fotovoltaico

## 🎯 Benefícios Implementados

### Para o Google

- **Rich Snippets**: Estrelas nos cursos, informações de contato, preços
- **Knowledge Graph**: Dados estruturados da empresa
- **Local SEO**: Informações geográficas e de negócio local
- **FAQ Snippets**: Perguntas/respostas diretas nos resultados

### Para os Usuários

- **Informações Ricas**: Preços, avaliações, horários de funcionamento
- **Navegação Clara**: Breadcrumbs estruturados
- **Confiança**: Dados verificados e organizados

## 📋 Como Usar

### 1. **Adicionar Novo Serviço**

```typescript
import { StructuredDataScripts } from '../components/StructuredDataScripts';

// Na página do serviço
<StructuredDataScripts
  includeServices={true}
  customServices={[{
    serviceType: "Novo Serviço",
    provider: "Ultratech Sistemas",
    areaServed: "Rio Grande do Sul e Santa Catarina",
    description: "Descrição do serviço",
    url: "https://ultratechsistemas.com.br/servicos/novo-servico"
  }]}
/>
```

### 2. **Adicionar Novo Curso**

```typescript
<StructuredDataScripts
  includeCourses={true}
  customCourses={[{
    name: "Novo Curso",
    description: "Descrição do curso",
    image: "https://ultratechsistemas.com.br/images/curso.jpg",
    price: "1297.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: "https://ultratechsistemas.com.br/cursos/novo-curso",
    ratingValue: "4.8",
    reviewCount: "50"
  }]}
/>
```

### 3. **Adicionar Novo Artigo**

```typescript
import { ArticleStructuredData } from '../components/ArticleStructuredData';

// Na página do artigo
<ArticleStructuredData article={{
  headline: "Título do Artigo",
  description: "Descrição do artigo",
  image: "https://ultratechsistemas.com.br/images/artigo.jpg",
  author: "Eng. Nome do Autor",
  datePublished: "2025-01-15",
  dateModified: "2025-01-15",
  url: "https://ultratechsistemas.com.br/blog/titulo-artigo"
}} />
```

## 🔧 Manutenção

### Atualizar Dados da Empresa

Edite o arquivo `src/lib/structured-data.ts` na seção `companyData`:

```typescript
export const companyData: OrganizationData = {
  name: "Ultratech Sistemas Projetos e Tecnologia Ltda.",
  telephone: "+55-54-99214-3922", // Atualizar telefone
  email: "ultratechsistemas@gmail.com", // Atualizar email
  // ... outros dados
};
```

### Adicionar Novos Serviços

Adicione na seção `servicesData` do arquivo `structured-data.ts`:

```typescript
export const servicesData: ServiceData[] = [
  // ... serviços existentes
  {
    serviceType: "Novo Serviço",
    provider: "Ultratech Sistemas",
    areaServed: "Rio Grande do Sul e Santa Catarina",
    description: "Descrição do novo serviço",
    url: "https://ultratechsistemas.com.br/#servicos",
  },
];
```

## 🧪 Validação

### 1. **Google Rich Results Test**

- Acesse: https://search.google.com/test/rich-results
- Cole a URL do site
- Verifique se todos os schemas estão sendo reconhecidos

### 2. **Schema.org Validator**

- Acesse: https://validator.schema.org/
- Cole o JSON-LD gerado
- Verifique se está em conformidade

### 3. **Google Search Console**

- Monitore o relatório "Melhorias"
- Verifique se os rich snippets estão aparecendo

## 📊 Schemas Implementados

| Schema         | Página              | Status | Benefício            |
| -------------- | ------------------- | ------ | -------------------- |
| Organization   | Global              | ✅     | Dados da empresa     |
| LocalBusiness  | Global              | ✅     | SEO local            |
| WebSite        | Global              | ✅     | Busca no site        |
| BreadcrumbList | Global              | ✅     | Navegação            |
| Service        | Homepage + Serviços | ✅     | Serviços oferecidos  |
| Product        | Homepage + Cursos   | ✅     | Cursos com preços    |
| Article        | Blog                | ✅     | Artigos do blog      |
| FAQPage        | Homepage            | ✅     | Perguntas frequentes |

## 🚀 Próximos Passos

1. **Testar em Produção**: Deploy e validação com ferramentas do Google
2. **Monitorar Performance**: Acompanhar rich snippets no Search Console
3. **Expandir Conteúdo**: Adicionar mais artigos, serviços e cursos
4. **Otimizar Imagens**: Garantir que todas as imagens tenham alt text adequado

## 📞 Suporte

Para dúvidas sobre a implementação ou necessidade de ajustes, consulte:

- Documentação do Schema.org
- Google Search Central
- Ferramentas de validação mencionadas acima

---

**✅ Implementação 100% Completa e Funcional**
