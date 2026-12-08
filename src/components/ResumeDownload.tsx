import { identity } from '../data/portfolio';
import type { Language } from '../data/profileData';

export function ResumeDownload({ language }: { language: Language }) {
  const available = (['pt', 'en'] as const).filter(lang => identity.resumes[lang]);
  if (!available.length) return <p className="resume-note">{language === 'pt' ? 'Currículos em português e inglês em atualização.' : 'Portuguese and English résumés are being updated.'}</p>;
  const primary = identity.resumes[language];
  return <div className="resume-download">
    {primary && <a className="button button-secondary" href={primary} download>{language === 'pt' ? 'Baixar currículo' : 'Download CV'}</a>}
    {available.map(lang => <a key={lang} href={identity.resumes[lang]!} download hrefLang={lang}>{lang === 'pt' ? 'Currículo em português' : 'English résumé'}</a>)}
  </div>;
}
