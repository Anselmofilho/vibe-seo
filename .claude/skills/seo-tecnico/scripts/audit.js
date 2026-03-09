#!/usr/bin/env node

/**
 * vibe-seo - Lighthouse Audit Script
 *
 * Runs a Lighthouse audit on a URL and returns structured results.
 *
 * Usage:
 *   node audit.js <URL> [--output=json|summary] [--save=filename]
 *
 * Examples:
 *   node audit.js https://example.com
 *   node audit.js http://localhost:4321 --output=summary
 *   node audit.js https://example.com --save=audit-results.json
 */

import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'fs';
import path from 'path';

// Cores ANSI para output no terminal
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  dim: '\x1b[2m',
  bold: '\x1b[1m'
};

function getScoreColor(score) {
  if (score >= 90) return colors.green;
  if (score >= 50) return colors.yellow;
  return colors.red;
}

function formatScore(score) {
  const numScore = Math.round(score * 100);
  const color = getScoreColor(numScore);
  return `${color}${numScore}${colors.reset}`;
}

async function runAudit(url, options = {}) {
  const { output = 'json', save } = options;

  // Usa stderr para mensagens de status (não polui JSON no stdout)
  console.error(`${colors.cyan}🔍 Iniciando auditoria Lighthouse para: ${url}${colors.reset}\n`);

  let chrome;
  let exitCode = 0;

  try {
    // Lança o Chrome
    chrome = await chromeLauncher.launch({
      chromeFlags: ['--headless', '--disable-gpu', '--no-sandbox']
    });

    // Roda o Lighthouse
    const result = await lighthouse(url, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo', 'pwa']
    });

    const { lhr } = result;

    // Extrai scores (com acesso seguro para categorias opcionais)
    const scores = {
      performance: Math.round((lhr.categories.performance?.score || 0) * 100),
      accessibility: Math.round((lhr.categories.accessibility?.score || 0) * 100),
      bestPractices: Math.round((lhr.categories['best-practices']?.score || 0) * 100),
      seo: Math.round((lhr.categories.seo?.score || 0) * 100),
      pwa: Math.round((lhr.categories.pwa?.score || 0) * 100)
    };

    // Extrai auditorias com falha e detalhes
    const issues = {
      critical: [],
      serious: [],
      moderate: [],
      minor: []
    };

    // Processa todas as auditorias
    for (const [auditId, audit] of Object.entries(lhr.audits)) {
      if (audit.score !== null && audit.score < 1) {
        const issue = {
          id: auditId,
          title: audit.title,
          description: audit.description,
          score: audit.score,
          displayValue: audit.displayValue || null,
          category: getAuditCategory(auditId, lhr.categories)
        };

        // Adiciona detalhes se disponíveis
        if (audit.details) {
          if (audit.details.items && audit.details.items.length > 0) {
            issue.items = audit.details.items.slice(0, 5).map(item => ({
              ...item,
              // Simplifica objetos grandes
              node: item.node ? { selector: item.node.selector, snippet: item.node.snippet } : undefined
            }));
          }
        }

        // Categoriza por severidade
        if (audit.score === 0) {
          issues.critical.push(issue);
        } else if (audit.score < 0.5) {
          issues.serious.push(issue);
        } else if (audit.score < 0.9) {
          issues.moderate.push(issue);
        } else {
          issues.minor.push(issue);
        }
      }
    }

    // Extrai Core Web Vitals
    const webVitals = {
      FCP: lhr.audits['first-contentful-paint']?.numericValue,
      LCP: lhr.audits['largest-contentful-paint']?.numericValue,
      TBT: lhr.audits['total-blocking-time']?.numericValue,
      CLS: lhr.audits['cumulative-layout-shift']?.numericValue,
      SI: lhr.audits['speed-index']?.numericValue
    };

    // Constrói objeto de resultado
    const auditResult = {
      url,
      fetchTime: lhr.fetchTime,
      scores,
      webVitals,
      issues,
      summary: {
        totalIssues: issues.critical.length + issues.serious.length + issues.moderate.length + issues.minor.length,
        critical: issues.critical.length,
        serious: issues.serious.length,
        moderate: issues.moderate.length,
        minor: issues.minor.length
      }
    };

    // Output baseado no formato
    if (output === 'summary') {
      printSummary(auditResult);
    } else {
      // JSON output - imprime no stdout para Claude parsear
      console.log(JSON.stringify(auditResult, null, 2));
    }

    // Salva em arquivo se solicitado
    if (save) {
      const savePath = path.resolve(save);
      fs.writeFileSync(savePath, JSON.stringify(auditResult, null, 2));
      console.error(`\n${colors.green}✅ Resultados salvos em: ${savePath}${colors.reset}`);
    }

    return auditResult;

  } catch (error) {
    console.error(`${colors.red}❌ Auditoria falhou: ${error.message}${colors.reset}`);
    exitCode = 1;
  } finally {
    if (chrome) {
      await chrome.kill();
    }
  }

  if (exitCode !== 0) {
    process.exit(exitCode);
  }
}

function getAuditCategory(auditId, categories) {
  for (const [catId, category] of Object.entries(categories)) {
    if (category.auditRefs?.some(ref => ref.id === auditId)) {
      return catId;
    }
  }
  return 'other';
}

function printSummary(result) {
  console.log(`${colors.bold}═══════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.bold}  LIGHTHOUSE AUDIT - vibe-seo${colors.reset}`);
  console.log(`${colors.bold}═══════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.dim}URL: ${result.url}${colors.reset}`);
  console.log(`${colors.dim}Data: ${result.fetchTime}${colors.reset}\n`);

  // Scores
  console.log(`${colors.bold}SCORES${colors.reset}`);
  console.log(`  Performance:    ${formatScore(result.scores.performance / 100)}`);
  console.log(`  Accessibility:  ${formatScore(result.scores.accessibility / 100)}`);
  console.log(`  Best Practices: ${formatScore(result.scores.bestPractices / 100)}`);
  console.log(`  SEO:            ${formatScore(result.scores.seo / 100)}`);
  console.log(`  PWA:            ${formatScore(result.scores.pwa / 100)}`);

  // Web Vitals
  console.log(`\n${colors.bold}CORE WEB VITALS${colors.reset}`);
  if (result.webVitals.FCP) console.log(`  FCP: ${(result.webVitals.FCP / 1000).toFixed(2)}s`);
  if (result.webVitals.LCP) console.log(`  LCP: ${(result.webVitals.LCP / 1000).toFixed(2)}s`);
  if (result.webVitals.TBT) console.log(`  TBT: ${result.webVitals.TBT.toFixed(0)}ms`);
  if (result.webVitals.CLS) console.log(`  CLS: ${result.webVitals.CLS.toFixed(3)}`);

  // Resumo de issues
  console.log(`\n${colors.bold}PROBLEMAS ENCONTRADOS${colors.reset}`);
  console.log(`  ${colors.red}Críticos: ${result.summary.critical}${colors.reset}`);
  console.log(`  ${colors.yellow}Sérios:   ${result.summary.serious}${colors.reset}`);
  console.log(`  ${colors.blue}Moderados: ${result.summary.moderate}${colors.reset}`);
  console.log(`  ${colors.dim}Menores:   ${result.summary.minor}${colors.reset}`);

  // Lista issues críticas e sérias
  if (result.issues.critical.length > 0) {
    console.log(`\n${colors.red}${colors.bold}ISSUES CRÍTICAS${colors.reset}`);
    result.issues.critical.forEach(issue => {
      console.log(`  • ${issue.title}`);
      if (issue.displayValue) console.log(`    ${colors.dim}${issue.displayValue}${colors.reset}`);
    });
  }

  if (result.issues.serious.length > 0) {
    console.log(`\n${colors.yellow}${colors.bold}ISSUES SÉRIAS${colors.reset}`);
    result.issues.serious.forEach(issue => {
      console.log(`  • ${issue.title}`);
      if (issue.displayValue) console.log(`    ${colors.dim}${issue.displayValue}${colors.reset}`);
    });
  }

  console.log(`\n${colors.bold}═══════════════════════════════════════════════════${colors.reset}`);
}

// Parse argumentos de linha de comando
const args = process.argv.slice(2);
const url = args.find(arg => !arg.startsWith('--'));
const outputFlag = args.find(arg => arg.startsWith('--output='));
const saveFlag = args.find(arg => arg.startsWith('--save='));

if (!url) {
  console.log(`
${colors.cyan}vibe-seo - Lighthouse Audit Tool${colors.reset}

${colors.bold}Usage:${colors.reset}
  node audit.js <URL> [options]

${colors.bold}Options:${colors.reset}
  --output=json|summary   Output format (default: json)
  --save=<file>           Save results to file

${colors.bold}Examples:${colors.reset}
  node audit.js https://example.com
  node audit.js http://localhost:4321 --output=summary
  node audit.js https://example.com --save=audit-results.json
`);
  process.exit(0);
}

const options = {
  output: outputFlag ? outputFlag.split('=')[1] : 'json',
  save: saveFlag ? saveFlag.split('=')[1] : null
};

runAudit(url, options);
