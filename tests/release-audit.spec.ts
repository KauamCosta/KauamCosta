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
