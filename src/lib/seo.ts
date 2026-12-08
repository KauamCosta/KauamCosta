import { hero, identity } from '../data/portfolio';
import type { Language } from '../data/profileData';

export function metadata(language: Language) {
  const title = `Kauam Costa | ${hero[language].headline}`;
  const description = hero[language].description;
  const url = identity.origin ? `${identity.origin}/${language}` : undefined;
  const image = identity.origin ? `${identity.origin}/og-${language}.png` : `/og-${language}.png`;
  const person = {
    '@type': 'Person', '@id': `${identity.origin ?? ''}/#person`, name: identity.name,
    jobTitle: hero[language].headline, sameAs: [identity.linkedin, identity.github],
    knowsAbout: ['Quality Engineering', 'Test Automation', 'Playwright', 'Robot Framework', 'TypeScript', 'Python'],
    address: { '@type': 'PostalAddress', addressLocality: 'Curitiba', addressRegion: 'Paraná', addressCountry: 'BR' },
  };
  return { title, description, url, image,
    jsonLd: { '@context': 'https://schema.org', '@type': 'ProfilePage', ...(url ? { url } : {}), inLanguage: language, mainEntity: person },
  };
}

export function applyMetadata(language: Language) {
  const data = metadata(language);
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.title = data.title;
  const entries: [string, string][] = [
    ['meta[name="description"]', data.description], ['meta[property="og:title"]', data.title],
    ['meta[property="og:description"]', data.description], ['meta[property="og:locale"]', language === 'pt' ? 'pt_BR' : 'en_US'],
    ['meta[property="og:image"]', data.image], ['meta[name="twitter:title"]', data.title],
    ['meta[name="twitter:description"]', data.description], ['meta[name="twitter:image"]', data.image],
  ];
  entries.forEach(([selector, content]) => document.querySelector(selector)?.setAttribute('content', content));
  if (data.url) {
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', data.url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', data.url);
  }
  const script = document.getElementById('profile-jsonld');
  if (script) script.textContent = JSON.stringify(data.jsonLd);
}
