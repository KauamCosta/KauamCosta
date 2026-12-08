import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

// Deterministic brand artwork; no pipeline status or unverified results.
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const language of ['pt', 'en']) {
    const role = language === 'pt' ? 'Analista de QA Sênior | SDET' : 'Senior QA Automation Engineer | SDET';
    const thesis = language === 'pt' ? 'Software confiável.<br/>Qualidade desde a arquitetura.' : 'Reliable software.<br/>Quality built into the architecture.';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#08101f"/><rect x="0" width="12" height="630" fill="#6f8cff"/><text x="80" y="90" fill="#9aa9c1" font-family="Arial,sans-serif" font-size="18" letter-spacing="3">SOFTWARE ENGINEERING &amp; QUALITY AUTOMATION</text><text x="80" y="185" fill="#f4f7fc" font-family="Arial,sans-serif" font-size="60" font-weight="700">Kauam da Silva Costa</text><text x="80" y="248" fill="#6f8cff" font-family="Arial,sans-serif" font-size="30">${role.replaceAll('&', '&amp;')}</text>${thesis.split('<br/>').map((line, index) => `<text x="80" y="${350 + index * 55}" fill="#f4f7fc" font-family="Arial,sans-serif" font-size="38">${line}</text>`).join('')}<path d="M80 475H1120" stroke="#263653"/><text x="80" y="535" fill="#9aa9c1" font-family="Arial,sans-serif" font-size="24">Playwright · Robot Framework · TypeScript · Python</text><text x="80" y="590" fill="#6f8cff" font-family="Arial,sans-serif" font-size="20">kau.one</text></svg>`;
    await writeFile(`public/og-${language}.svg`, svg);
    await page.setContent(`<style>body{margin:0}</style>${svg}`);
    await page.screenshot({ path: `public/og-${language}.png` });
  }
} finally { await browser.close(); }
