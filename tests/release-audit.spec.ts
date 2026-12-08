import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test, expect } from './fixtures';

for (const language of ['pt', 'en'] as const) {
  test(`direct entry, refresh and localized metadata ${language}`, async ({ page }) => {
    await page.goto(`/${language}`);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', language === 'pt' ? 'pt-BR' : 'en');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://kau.one/${language}`);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `https://kau.one/${language}`);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', language === 'pt' ? 'pt_BR' : 'en_US');
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title());
    const schema = JSON.parse((await page.locator('#profile-jsonld').textContent())!);
    expect(schema['@type']).toBe('ProfilePage');
    expect(schema.mainEntity['@type']).toBe('Person');
    expect(schema.mainEntity.sameAs).toEqual(expect.arrayContaining(['https://www.linkedin.com/in/kauamcosta/', 'https://github.com/KauamCosta']));
    for (const lang of ['pt', 'en', 'x-default']) {
      await expect(page.locator(`link[hreflang="${lang}"]`)).toHaveAttribute('href', `https://kau.one/${lang === 'x-default' ? '' : lang}`);
    }
  });

  test(`real resume download matches approved PDF ${language}`, async ({ page, request }) => {
    const filename = language === 'pt' ? 'Kauam_Costa_Curriculo_PT.pdf' : 'Kauam_Costa_Resume_EN.pdf';
    const path = `/resumes/${filename}`;
    await page.goto(`/${language}`);
    const primary = page.getByRole('link', { name: language === 'pt' ? 'Baixar currículo' : 'Download CV', exact: true }).first();
    await expect(primary).toHaveAttribute('href', path);
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');
    const bytes = await response.body();
    expect(bytes.subarray(0, 5).toString()).toBe('%PDF-');
    const approved = await readFile(`public${path}`);
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(createHash('sha256').update(approved).digest('hex'));
    const event = page.waitForEvent('download');
    await primary.click();
    const download = await event;
    expect(download.suggestedFilename()).toBe(filename);
    expect(await download.failure()).toBeNull();
  });
}

test('robots, sitemap and social images are real published resources', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(robots.headers()['content-type']).toContain('text/plain');
  expect(await robots.text()).toContain('Sitemap: https://kau.one/sitemap.xml');
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const language of ['pt', 'en']) {
    expect(xml).toContain(`<loc>https://kau.one/${language}</loc>`);
    const image = await request.get(`/og-${language}.png`);
    expect(image.status()).toBe(200);
    expect(image.headers()['content-type']).toContain('image/png');
    expect((await image.body()).subarray(1, 4).toString()).toBe('PNG');
  }
});

test('approved contact, current project status and LinkedIn portrait', async ({ page, request }) => {
  await page.goto('/en');
  await expect(page.getByRole('link', { name: 'kauamcosta9@gmail.com' })).toHaveAttribute('href', 'mailto:kauamcosta9@gmail.com');
  const agent = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Personal AI Agent', exact: true }) });
  await expect(agent).toContainText('Deployed private pilot');
  const portrait = page.getByRole('img', { name: 'Kauam da Silva Costa' });
  await expect(portrait).toHaveAttribute('src', '/images/kauam-professional.webp');
  expect((await request.get('/images/kauam-professional.webp')).status()).toBe(200);
});

test('hero dimensions and resume control stay stable across languages', async ({ page }) => {
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/en');
    await page.evaluate(() => document.fonts.ready);
    const before = await page.locator('.hero').boundingBox();
    const downloadBefore = await page.locator('.hero .resume-download').boundingBox();
    const portraitBefore = await page.locator('.profile-visual').boundingBox();
    await page.getByRole('button', { name: 'PT — Mudar para português' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    const after = await page.locator('.hero').boundingBox();
    const downloadAfter = await page.locator('.hero .resume-download').boundingBox();
    const portraitAfter = await page.locator('.profile-visual').boundingBox();
    expect(Math.abs(before!.height - after!.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(downloadBefore!.width - downloadAfter!.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(downloadBefore!.y - downloadAfter!.y)).toBeLessThanOrEqual(1);
    expect(Math.abs(portraitBefore!.y - portraitAfter!.y)).toBeLessThanOrEqual(1);
  }
});

test('custom resume menu supports download, keyboard and language changes', async ({ page }) => {
  await page.goto('/en');
  const control = page.locator('.hero .resume-download');
  const trigger = control.getByRole('button', { name: 'Other CV languages' });
  await expect(control.locator('select')).toHaveCount(0);
  await trigger.focus();
  await page.keyboard.press('ArrowDown');
  await expect(control.getByRole('menuitem', { name: 'Português', exact: true })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(control.getByRole('menuitem', { name: 'English', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await trigger.click();
  const event = page.waitForEvent('download');
  await control.getByRole('menuitem', { name: 'Português', exact: true }).click();
  expect((await event).suggestedFilename()).toBe('Kauam_Costa_Curriculo_PT.pdf');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(control.getByRole('link', { name: 'Download CV', exact: true })).toHaveAttribute('href', '/resumes/Kauam_Costa_Resume_EN.pdf');
  await trigger.click();
  await page.getByRole('heading', { level: 1 }).click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'PT — Mudar para português' }).click();
  await expect(control.getByRole('link', { name: 'Baixar currículo', exact: true })).toHaveAttribute('href', '/resumes/Kauam_Costa_Curriculo_PT.pdf');
});
