import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';

test('professional content and official seniority', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('I build reliable software, not just automated tests.');
  await expect(page.getByText('Kauam da Silva Costa', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Mid-level Test Automation Analyst' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Career highlights' })).toBeVisible();
  await expect(page.getByText('100% automated frontend and API coverage within the portal scope.', { exact: false })).toBeVisible();
});

test('language switch persists on root and keeps localized metadata', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('button', { name: 'Mudar para português' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page).toHaveTitle(/Analista de QA Sênior/);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Desenvolvo software confiável, não apenas testes automatizados.');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await page.goto('/en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('first visit follows browser language with English fallback', async ({ browser, baseURL }) => {
  for (const [locale, expected] of [['pt-BR', 'pt-BR'], ['es-ES', 'en']]) {
    const context = await browser.newContext({ locale });
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.locator('html')).toHaveAttribute('lang', expected);
    await context.close();
  }
});

test('theme selection persists across navigation and reload', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('sections and case studies are navigable', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('link', { name: 'Explore my work' }).click();
  await expect(page).toHaveURL(/#projetos$/);
  const project = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'DocHub', exact: true }) });
  await project.getByText('Read case study').click();
  await expect(project.locator('details')).toHaveAttribute('open', '');
  await expect(project.getByText('Architecture and decisions', { exact: true })).toBeVisible();
  await project.getByText('Read case study').click();
  await expect(project.locator('details')).not.toHaveAttribute('open', '');
  await page.getByRole('link', { name: 'Contact', exact: true }).first().click();
  await expect(page).toHaveURL(/#contato$/);
});

test('external links and unavailable resumes are safe', async ({ page, request }) => {
  await page.goto('/en');
  for (const link of await page.locator('a[target="_blank"]').all()) {
    expect(await link.getAttribute('href')).toMatch(/^https:\/\//);
    expect(await link.getAttribute('rel')).toContain('noreferrer');
  }
  const downloads = page.locator('a[download]');
  if (await downloads.count()) {
    for (const link of await downloads.all()) {
      const response = await request.get((await link.getAttribute('href'))!);
      expect(response.ok()).toBeTruthy();
      expect(response.headers()['content-type']).toContain('application/pdf');
    }
    const event = page.waitForEvent('download');
    await downloads.first().click();
    expect((await event).suggestedFilename()).toMatch(/\.pdf$/);
  } else await expect(page.getByText('Portuguese and English résumés are being updated.').first()).toBeVisible();
});

test('keyboard skip link and project disclosure', async ({ page }) => {
  await page.goto('/en');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#conteudo')).toBeFocused();
  const summary = page.locator('.project-entry summary').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project-entry details').first()).toHaveAttribute('open', '');
});

test('responsive layouts have no horizontal overflow', async ({ page }) => {
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/pt');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('localized SEO and content exist without JavaScript', async ({ request }) => {
  for (const [lang, title] of [['en', 'Senior QA Automation Engineer'], ['pt', 'Analista de QA Sênior']]) {
    const response = await request.get(`/${lang}/`);
    expect(response.ok()).toBeTruthy();
    const html = await response.text();
    expect(html).toContain(title);
    expect(html).toContain('<h1');
    expect(html).toContain('ProfilePage');
    expect(html).toContain('"@type":"Person"');
    expect(html).toContain('application/ld+json');
    expect(html).toContain('property="og:locale"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain(`rel="canonical" href="https://kau.one/${lang}"`);
    expect(html).toContain('hreflang="pt"');
    expect(html).toContain('hreflang="en"');
  }
});

for (const language of ['en', 'pt']) {
  for (const theme of ['dark', 'light']) {
    test(`axe WCAG 2.2 AA ${language} ${theme}`, async ({ page }) => {
      await page.addInitScript(theme => localStorage.setItem('theme-v2', theme), theme);
      await page.goto(`/${language}`);
      await page.locator('.project-entry summary').first().click();
      await page.locator('.hero .resume-trigger').click();
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']).analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

test('desktop and mobile screenshots', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium' && testInfo.project.name !== 'mobile');
  await page.goto('/en');
  await page.evaluate(() => document.fonts.ready);
  const portrait = page.getByRole('img', { name: 'Kauam da Silva Costa' });
  if (await portrait.count()) await portrait.evaluate((img: HTMLImageElement) => img.decode());
  const directory = process.env.PLAYWRIGHT_BASE_URL ? 'artifacts/production' : 'artifacts';
  await page.screenshot({ path: `${directory}/${testInfo.project.name}-dark.png`, fullPage: true, animations: 'disabled' });
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await page.screenshot({ path: `${directory}/${testInfo.project.name}-light.png`, fullPage: true, animations: 'disabled' });
});


test('all section links resolve to real targets', async ({ page }) => {
  await page.goto('/en');
  for (const href of await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute('href')!))) {
    await expect(page.locator(href)).toHaveCount(1);
  }
});

test('preferences remain usable when storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage blocked'); } });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Mudar para português' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await page.getByRole('button', { name: 'Ativar tema claro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('localized content renders with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(new URL('/pt', baseURL).href);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Desenvolvo software confiável, não apenas testes automatizados.');
  const summary = page.locator('.project-entry summary').first();
  await summary.click();
  await expect(page.locator('.project-entry details').first()).toHaveAttribute('open', '');
  await context.close();
});
