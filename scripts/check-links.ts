import { writeFile, mkdir } from 'node:fs/promises';
import { translations } from '../src/data/profileData';

const urls = [...new Set(Object.values(translations).flatMap(copy => [...copy.profile.certifications, ...copy.profile.publications].map(item => item.link)))];
const results = await Promise.all(urls.map(async url => {
  try {
    const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    await response.body?.cancel();
    return { url, status: response.status, ok: response.ok };
  } catch (error) { return { url, ok: false, error: String(error) }; }
}));
await mkdir('artifacts', { recursive: true });
await writeFile('artifacts/external-links.json', JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2));
console.table(results.map(result => ({ ...result, url: result.url.slice(0, 95) })));
// Remote authentication, throttling, or anti-bot responses require human review.
if (results.some(result => !result.ok)) process.exitCode = 1;
