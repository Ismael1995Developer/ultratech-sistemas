#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Cores para output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function getFileSize(filePath) {
  if (!fs.existsSync(filePath)) return 0;
  const stats = fs.statSync(filePath);
  return stats.size;
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function analyzeDirectory(dirPath, prefix = '') {
  if (!fs.existsSync(dirPath)) return;
  
  const items = fs.readdirSync(dirPath);
  let totalSize = 0;
  
  items.forEach(item => {
    const itemPath = path.join(dirPath, item);
    const stats = fs.statSync(itemPath);
    
    if (stats.isDirectory()) {
      const dirSize = analyzeDirectory(itemPath, prefix + '  ');
      totalSize += dirSize;
    } else {
      const size = stats.size;
      totalSize += size;
      
      const sizeStr = formatBytes(size);
      const color = size > 100000 ? 'yellow' : size > 50000 ? 'cyan' : 'green';
      
      log(`${prefix}📄 ${item}: ${sizeStr}`, color);
    }
  });
  
  return totalSize;
}

function analyzeBundle() {
  log(`${colors.bright}${colors.magenta}📊 Análise de Bundle - Ultratech Sistemas${colors.reset}`);
  log(`${colors.blue}================================================${colors.reset}`);

  const nextDir = '.next';
  if (!fs.existsSync(nextDir)) {
    log(`❌ Pasta .next não encontrada. Execute 'npm run build' primeiro.`, 'red');
    return;
  }

  log(`\n${colors.yellow}📁 Analisando estrutura do build:${colors.reset}`);
  
  // Analisar pasta static
  const staticDir = path.join(nextDir, 'static');
  if (fs.existsSync(staticDir)) {
    log(`\n${colors.cyan}📦 Arquivos estáticos:${colors.reset}`);
    const staticSize = analyzeDirectory(staticDir);
    log(`\n${colors.bright}Total estático: ${formatBytes(staticSize)}${colors.reset}`);
  }

  // Analisar pasta server
  const serverDir = path.join(nextDir, 'server');
  if (fs.existsSync(serverDir)) {
    log(`\n${colors.cyan}🖥️ Arquivos do servidor:${colors.reset}`);
    const serverSize = analyzeDirectory(serverDir);
    log(`\n${colors.bright}Total servidor: ${formatBytes(serverSize)}${colors.reset}`);
  }

  // Verificar arquivos principais
  log(`\n${colors.yellow}🔍 Arquivos principais:${colors.reset}`);
  
  const mainFiles = [
    path.join(nextDir, 'BUILD_ID'),
    path.join(nextDir, 'package.json'),
    path.join(nextDir, 'prerender-manifest.json'),
    path.join(nextDir, 'routes-manifest.json'),
  ];

  mainFiles.forEach(file => {
    if (fs.existsSync(file)) {
      const size = getFileSize(file);
      const fileName = path.basename(file);
      log(`  📄 ${fileName}: ${formatBytes(size)}`, 'green');
    }
  });

  // Análise de performance
  log(`\n${colors.yellow}⚡ Análise de Performance:${colors.reset}`);
  
  const chunksDir = path.join(nextDir, 'static', 'chunks');
  if (fs.existsSync(chunksDir)) {
    const jsFiles = fs.readdirSync(chunksDir).filter(file => file.endsWith('.js'));
    const largeFiles = jsFiles.filter(file => {
      const filePath = path.join(chunksDir, file);
      return getFileSize(filePath) > 100000; // > 100KB
    });

    if (largeFiles.length > 0) {
      log(`  ⚠️  Arquivos grandes (>100KB):`, 'yellow');
      largeFiles.forEach(file => {
        const filePath = path.join(chunksDir, file);
        const size = getFileSize(filePath);
        log(`    📄 ${file}: ${formatBytes(size)}`, 'yellow');
      });
    } else {
      log(`  ✅ Todos os arquivos JS estão otimizados (<100KB)`, 'green');
    }
  }

  log(`\n${colors.bright}${colors.green}🎉 Análise concluída!${colors.reset}`);
}

analyzeBundle();
