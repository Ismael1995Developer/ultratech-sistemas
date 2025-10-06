#!/usr/bin/env node

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

// Cores para output
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

function log(message, color = "reset") {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function execCommand(command, description) {
  log(`\n${colors.cyan}🔄 ${description}...${colors.reset}`);
  try {
    execSync(command, { stdio: "inherit" });
    log(`✅ ${description} concluído!`, "green");
  } catch (error) {
    log(`❌ Erro em: ${description}`, "red");
    log(`Comando: ${command}`, "yellow");
    log(`Erro: ${error.message}`, "red");
    process.exit(1);
  }
}

function checkFileExists(filePath) {
  return fs.existsSync(filePath);
}

function getFileSize(filePath) {
  if (!checkFileExists(filePath)) return 0;
  const stats = fs.statSync(filePath);
  return stats.size;
}

function formatBytes(bytes) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

// Função principal
async function buildOptimized() {
  const startTime = Date.now();

  log(
    `${colors.bright}${colors.magenta}🚀 Iniciando Build Otimizado da Ultratech Sistemas${colors.reset}`
  );
  log(`${colors.blue}================================================${colors.reset}`);

  // 1. Limpeza inicial
  log(`\n${colors.yellow}📁 Etapa 1: Limpeza inicial${colors.reset}`);
  if (checkFileExists(".next")) {
    execCommand("rmdir /s /q .next", "Removendo pasta .next");
  }
  if (checkFileExists("dist")) {
    execCommand("rmdir /s /q dist", "Removendo pasta dist");
  }
  if (checkFileExists("out")) {
    execCommand("rmdir /s /q out", "Removendo pasta out");
  }

  // 2. Instalação de dependências
  log(`\n${colors.yellow}📦 Etapa 2: Verificação de dependências${colors.reset}`);
  execCommand("npm ci --prefer-offline --no-audit", "Instalando dependências");

  // 3. Linting e formatação
  log(`\n${colors.yellow}🔍 Etapa 3: Verificação de código${colors.reset}`);
  execCommand("npm run lint", "Executando ESLint");
  execCommand("npm run format", "Formatando código com Prettier");

  // 4. Build principal
  log(`\n${colors.yellow}🏗️ Etapa 4: Build principal${colors.reset}`);
  execCommand("npm run build", "Executando build do Next.js");

  // 5. Análise do bundle
  log(`\n${colors.yellow}📊 Etapa 5: Análise do bundle${colors.reset}`);

  // Verificar tamanho dos arquivos principais
  const nextDir = ".next";
  if (checkFileExists(nextDir)) {
    const staticDir = path.join(nextDir, "static");
    if (checkFileExists(staticDir)) {
      log(`📁 Analisando arquivos estáticos...`);

      // Analisar chunks JS
      const chunksDir = path.join(staticDir, "chunks");
      if (checkFileExists(chunksDir)) {
        const jsFiles = fs.readdirSync(chunksDir).filter((file) => file.endsWith(".js"));
        let totalJsSize = 0;

        jsFiles.forEach((file) => {
          const filePath = path.join(chunksDir, file);
          const size = getFileSize(filePath);
          totalJsSize += size;
          if (size > 100000) {
            // Arquivos maiores que 100KB
            log(`  ⚠️  ${file}: ${formatBytes(size)}`, "yellow");
          }
        });

        log(`  📦 Total JS: ${formatBytes(totalJsSize)}`, "cyan");
      }
    }
  }

  // 6. Otimizações pós-build
  log(`\n${colors.yellow}⚡ Etapa 6: Otimizações pós-build${colors.reset}`);

  // Verificar se existe pasta dist para otimizações
  if (checkFileExists("dist")) {
    log(`📁 Aplicando otimizações na pasta dist...`);

    // Otimizar imagens (se tiver ferramentas instaladas)
    try {
      execCommand(
        "npx imagemin dist/images/*.{jpg,jpeg,png,webp} --out-dir=dist/images --plugin=webp",
        "Otimizando imagens"
      );
    } catch (error) {
      log(`⚠️  Pulando otimização de imagens (ferramenta não disponível)`, "yellow");
    }
  }

  // 7. Verificação final
  log(`\n${colors.yellow}✅ Etapa 7: Verificação final${colors.reset}`);

  const endTime = Date.now();
  const buildTime = ((endTime - startTime) / 1000).toFixed(2);

  log(`\n${colors.bright}${colors.green}🎉 Build otimizado concluído com sucesso!${colors.reset}`);
  log(`${colors.blue}================================================${colors.reset}`);
  log(`⏱️  Tempo total: ${buildTime}s`);
  log(`📁 Pasta de build: .next/`);
  if (checkFileExists("dist")) {
    log(`📁 Pasta de distribuição: dist/`);
  }

  // Verificar se o build foi bem-sucedido
  if (checkFileExists(".next")) {
    log(`✅ Build principal: OK`, "green");
  } else {
    log(`❌ Build principal: FALHOU`, "red");
    process.exit(1);
  }

  log(`\n${colors.cyan}💡 Próximos passos:${colors.reset}`);
  log(`   • Execute 'npm start' para testar o build`);
  log(`   • Execute 'npm run build:analyze' para análise detalhada`);
  log(`   • Faça deploy para produção`);

  log(`\n${colors.bright}${colors.magenta}🚀 Build otimizado finalizado!${colors.reset}`);
}

// Executar o script
buildOptimized().catch((error) => {
  log(`\n❌ Erro fatal: ${error.message}`, "red");
  process.exit(1);
});
