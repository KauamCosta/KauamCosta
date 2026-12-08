import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { chromium } from '@playwright/test';
import { launch } from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';

await mkdir('artifacts', { recursive: true });
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless', '--no-sandbox'] });
try {
  for (const device of ['mobile', 'desktop'] as const) {
    const result = await lighthouse('http://127.0.0.1:4173/en', {
      port: chrome.port, output: ['html', 'json'], onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    }, device === 'desktop' ? desktopConfig : undefined);
    if (!result) throw new Error('Lighthouse did not return a report');
    const reports = result.report as string[];
    await writeFile(`artifacts/lighthouse-${device}.html`, reports[0]);
    await writeFile(`artifacts/lighthouse-${device}.json`, reports[1]);
    console.log(device, JSON.stringify(Object.fromEntries(Object.entries(result.lhr.categories).map(([key, value]) => [key, value.score]))));
  }
} finally { await chrome.kill(); }
