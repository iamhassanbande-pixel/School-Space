#!/usr/bin/env node
// Convertit une fiche Markdown en PDF A4 noir et blanc (même mise en page pour toutes les matières).
//
// Usage :
//   node outils/fiche_pdf.js <fiche.md> <sortie.pdf> "<Matière>" "<Devoir n°N>" ["<Libellé du pied de page>"]
//
// Le libellé du pied de page vaut « Fiche de consolidation » par défaut ; pour un sujet d'évaluation,
// passer par exemple « Évaluation — Sujet ».
//
// Exemples :
//   node outils/fiche_pdf.js anglais/fiche_anglais_temps-pronoms-consigne_2026-11-30.md \
//        anglais/devoir_1_fiche.pdf "Anglais" "Devoir n°1"
//   node outils/fiche_pdf.js anglais/evaluation_anglais_devoir_1_sujet.md \
//        anglais/devoir_1_evaluation_sujet.pdf "Anglais" "Devoir n°1" "Évaluation — Sujet"
//
// Prérequis : pandoc et Playwright (Chromium) installés. Le style est dans outils/fiche.css.

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [, , src, out, matiere = '', devoir = '', libelle = 'Fiche de consolidation'] = process.argv;
if (!src || !out) {
  console.error('Usage : node outils/fiche_pdf.js <fiche.md> <sortie.pdf> "<Matière>" "<Devoir n°N>" ["<Libellé du pied de page>"]');
  process.exit(1);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const body = execFileSync(
  'pandoc',
  ['-f', 'gfm+hard_line_breaks', '-t', 'html5', '--no-highlight', '--wrap=none', src],
  { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 }
);
const css = fs.readFileSync(path.join(__dirname, 'fiche.css'), 'utf8');
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

const label = esc([matiere, devoir, libelle].filter(Boolean).join(' — '));
const footer =
  `<div style="font-family:'Liberation Sans',Arial,sans-serif;font-size:8.5px;color:#000;width:100%;` +
  `padding:0 18mm;display:flex;justify-content:space-between;">` +
  `<span>${label}</span><span>Page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => {
    document.querySelectorAll('h2').forEach((h) => {
      if (/Exercices d.entra|Corrig/i.test(h.textContent)) h.classList.add('nouvelle-page');
    });
  });
  await page.evaluate(() => {
    document.querySelectorAll('table').forEach((t) => {
      if (t.rows.length <= 12) t.classList.add('garde');
    });
  });
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  await page.pdf({
    path: out,
    format: 'A4',
    printBackground: false,
    margin: { top: '16mm', bottom: '19mm', left: '18mm', right: '18mm' },
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: footer,
  });
  await browser.close();
  console.log('PDF écrit :', out);
})();
