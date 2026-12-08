import { renderToString } from 'react-dom/server';
import UserProfile from './components/UserProfile';
import { metadata } from './lib/seo';
import type { Language } from './data/profileData';

export function render(language: Language) {
  return { html: renderToString(<UserProfile initialLanguage={language} />), metadata: metadata(language) };
}
