import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { chromium } from '@playwright/test';
import { launch } from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';

const target = process.env.AUDIT_URL || 'http://127.0.0.1:4173/en';
const directory = process.env.AUDIT_OUTPUT_DIR || 'artifacts';
await mkdir(directory, { recursive: true });
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless', '--no-sandbox'] });
try {
  for (const device of ['mobile', 'desktop'] as const) {
    const result = await lighthouse(target, {
      port: chrome.port, output: ['html', 'json'], onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    }, device === 'desktop' ? desktopConfig : undefined);
    if (!result) throw new Error('Lighthouse did not return a report');
    const reports = result.report as string[];
    await writeFile(`${directory}/lighthouse-${device}.html`, reports[0]);
    await writeFile(`${directory}/lighthouse-${device}.json`, reports[1]);
    console.log(device, JSON.stringify(Object.fromEntries(Object.entries(result.lhr.categories).map(([key, value]) => [key, value.score]))));
  }
} finally { await chrome.kill(); }
