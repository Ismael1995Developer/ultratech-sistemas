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
    log(`⚠️  ${description} - ${error.message}`, "yellow");
  }
}

function cleanDirectory(dirPath) {
  if (fs.existsSync(dirPath)) {
    log(`🗑️  Removendo ${dirPath}...`, "yellow");
    try {
      execSync(`rmdir /s /q "${dirPath}"`, { stdio: "inherit" });
      log(`✅ ${dirPath} removido`, "green");
    } catch (error) {
      log(`⚠️  Erro ao remover ${dirPath}: ${error.message}`, "yellow");
    }
  }
}

function optimizeImages() {
  const imagesDir = "public/images";
  if (!fs.existsSync(imagesDir)) {
    log(`⚠️  Pasta de imagens não encontrada: ${imagesDir}`, "yellow");
    return;
  }

  log(`\n${colors.yellow}🖼️ Otimizando imagens...${colors.reset}`);

  // Listar arquivos de imagem
  const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".svg"];
  const files = fs.readdirSync(imagesDir);
  const imageFiles = files.filter((file) =>
    imageExtensions.some((ext) => file.toLowerCase().endsWith(ext))
  );

  if (imageFiles.length === 0) {
    log(`ℹ️  Nenhuma imagem encontrada para otimizar`, "cyan");
    return;
  }

  log(`📁 Encontradas ${imageFiles.length} imagens:`);
  imageFiles.forEach((file) => {
    const filePath = path.join(imagesDir, file);
    const stats = fs.statSync(filePath);
    const sizeKB = (stats.size / 1024).toFixed(2);
    log(`  📄 ${file}: ${sizeKB} KB`);
  });

  // Tentar otimizar com ferramentas externas
  try {
    execCommand(
      "npx imagemin public/images/*.{jpg,jpeg,png} --out-dir=public/images --plugin=webp",
      "Otimizando imagens para WebP"
    );
  } catch (error) {
    log(
      `ℹ️  Para otimização de imagens, instale: npm install -g imagemin-cli imagemin-webp`,
      "cyan"
    );
  }
}

function cleanNodeModules() {
  log(`\n${colors.yellow}🧹 Limpando node_modules...${colors.reset}`);

  if (fs.existsSync("node_modules")) {
    const stats = fs.statSync("node_modules");
    if (stats.isDirectory()) {
      log(`📁 node_modules encontrado, removendo...`, "yellow");
      cleanDirectory("node_modules");
    }
  }

  // Limpar cache do npm
  execCommand("npm cache clean --force", "Limpando cache do npm");
}

function cleanBuildArtifacts() {
  log(`\n${colors.yellow}🧹 Limpando artefatos de build...${colors.reset}`);

  const dirsToClean = [".next", "dist", "out", ".vercel"];
  dirsToClean.forEach((dir) => cleanDirectory(dir));

  // Limpar arquivos temporários
  const tempFiles = ["*.log", "*.tmp", ".DS_Store", "Thumbs.db"];
  tempFiles.forEach((pattern) => {
    try {
      execSync(`del /q "${pattern}" 2>nul`, { stdio: "inherit" });
    } catch (error) {
      // Ignorar erros de arquivos não encontrados
    }
  });
}

function reinstallDependencies() {
  log(`\n${colors.yellow}📦 Reinstalando dependências...${colors.reset}`);

  // Remover package-lock.json se existir
  if (fs.existsSync("package-lock.json")) {
    fs.unlinkSync("package-lock.json");
    log(`🗑️  package-lock.json removido`, "yellow");
  }

  // Instalar dependências
  execCommand("npm install", "Instalando dependências");
}

function main() {
  log(
    `${colors.bright}${colors.magenta}🧹 Limpeza e Otimização - Ultratech Sistemas${colors.reset}`
  );
  log(`${colors.blue}================================================${colors.reset}`);

  const args = process.argv.slice(2);
  const cleanAll = args.includes("--all");
  const cleanNode = args.includes("--node");
  const optimizeImagesFlag = args.includes("--images");

  if (cleanAll || cleanNode) {
    cleanNodeModules();
    cleanBuildArtifacts();
    reinstallDependencies();
  } else {
    cleanBuildArtifacts();
  }

  if (cleanAll || optimizeImagesFlag) {
    optimizeImages();
  }

  log(`\n${colors.bright}${colors.green}🎉 Limpeza e otimização concluída!${colors.reset}`);
  log(`\n${colors.cyan}💡 Comandos disponíveis:${colors.reset}`);
  log(`  • node scripts/clean-and-optimize.js --all (limpeza completa)`);
  log(`  • node scripts/clean-and-optimize.js --images (otimizar imagens)`);
  log(`  • node scripts/clean-and-optimize.js --node (limpar node_modules)`);
}

main();
