# Scripts de Build Otimizado - Ultratech Sistemas

Este diretório contém scripts personalizados para otimização e gerenciamento do build do projeto Next.js.

## 📁 Scripts Disponíveis

### 🚀 `build-optimized.js`

Script principal de build otimizado que executa múltiplas etapas de otimização.

**Comando:**

```bash
npm run build:optimized
```

**Funcionalidades:**

- ✅ Limpeza inicial de pastas de build
- 📦 Verificação e instalação de dependências
- 🔍 Linting e formatação de código
- 🏗️ Build principal do Next.js
- 📊 Análise de tamanho do bundle
- ⚡ Otimizações pós-build
- ✅ Verificação final e relatório

### 📊 `analyze-bundle.js`

Script para análise detalhada do bundle gerado.

**Comando:**

```bash
npm run analyze
```

**Funcionalidades:**

- 📁 Análise da estrutura do build
- 📦 Tamanho dos arquivos estáticos
- 🖥️ Tamanho dos arquivos do servidor
- ⚡ Identificação de arquivos grandes (>100KB)
- 📈 Relatório de performance

### 🧹 `clean-and-optimize.js`

Script para limpeza e otimização do projeto.

**Comandos:**

```bash
# Limpeza básica (apenas artefatos de build)
npm run clean

# Limpeza completa (incluindo node_modules)
npm run clean:all

# Apenas otimização de imagens
npm run clean:images
```

**Funcionalidades:**

- 🗑️ Limpeza de pastas de build (.next, dist, out)
- 📦 Limpeza de node_modules (opcional)
- 🖼️ Otimização de imagens para WebP
- 🧹 Limpeza de arquivos temporários
- 📦 Reinstalação de dependências (opcional)

## 🎯 Scripts do Package.json

### Build

- `npm run build` - Build padrão do Next.js
- `npm run build:optimized` - Build otimizado completo
- `npm run build:analyze` - Build com análise de bundle
- `npm run build:clean` - Limpeza antes do build

### Análise

- `npm run analyze` - Análise detalhada do bundle
- `npm run clean` - Limpeza básica
- `npm run clean:all` - Limpeza completa
- `npm run clean:images` - Otimização de imagens

### Desenvolvimento

- `npm run dev` - Servidor de desenvolvimento
- `npm run start` - Servidor de produção
- `npm run lint` - Verificação de código
- `npm run format` - Formatação de código

## 🔧 Configurações de Otimização

### Next.js Config

O projeto está configurado com:

- ✅ Turbopack habilitado
- 🖼️ Otimização de imagens
- 📦 Compressão gzip
- ⚡ CSS otimizado
- 📦 Otimização de imports

### Webpack

- ✅ Fallbacks para Node.js modules
- 📦 Otimização de pacotes
- 🖼️ Suporte a SVG com segurança

### Headers de Performance

- ✅ Cache otimizado para imagens
- 🔒 Headers de segurança
- 📊 Compressão habilitada

## 📈 Métricas de Performance

### Tamanhos Recomendados

- **JS Chunks**: < 100KB cada
- **CSS**: < 50KB total
- **Imagens**: Otimizadas para WebP
- **Build Total**: < 5MB

### Ferramentas de Análise

- 📊 Bundle Analyzer (quando disponível)
- 📈 Lighthouse CI
- ⚡ Web Vitals

## 🚀 Workflow Recomendado

### Desenvolvimento

```bash
# 1. Limpeza inicial
npm run clean

# 2. Instalação de dependências
npm install

# 3. Desenvolvimento
npm run dev
```

### Build para Produção

```bash
# 1. Build otimizado
npm run build:optimized

# 2. Análise do bundle
npm run analyze

# 3. Teste local
npm run start
```

### Deploy

```bash
# 1. Limpeza completa
npm run clean:all

# 2. Build otimizado
npm run build:optimized

# 3. Deploy para Vercel/GitHub Pages
```

## 🐛 Troubleshooting

### Problemas Comuns

**Build falha:**

```bash
npm run clean:all
npm install
npm run build:optimized
```

**Arquivos muito grandes:**

```bash
npm run analyze
# Verificar arquivos > 100KB
```

**Problemas de cache:**

```bash
npm run clean
npm run build:optimized
```

## 📝 Logs e Relatórios

Os scripts geram logs coloridos com:

- 🔄 Progresso das operações
- ✅ Sucessos
- ⚠️ Avisos
- ❌ Erros
- 📊 Métricas de performance

## 🔄 Atualizações

Para manter os scripts atualizados:

1. Verifique as dependências do Next.js
2. Atualize as configurações de otimização
3. Teste os scripts em ambiente de desenvolvimento
4. Documente novas funcionalidades
