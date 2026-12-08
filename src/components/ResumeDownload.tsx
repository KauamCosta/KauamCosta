import { useState } from 'react';
import { identity } from '../data/portfolio';
import type { Language } from '../data/profileData';

export function ResumeDownload({ language }: { language: Language }) {
  const available = (['pt', 'en'] as const).filter(lang => identity.resumes[lang]);
  const [resumeLanguage, setResumeLanguage] = useState<Language>(available.includes(language) ? language : available[0] ?? language);
  if (!available.length) return <p className="resume-note">{language === 'pt' ? 'Currículos em português e inglês em atualização.' : 'Portuguese and English résumés are being updated.'}</p>;
  const primary = identity.resumes[resumeLanguage];
  return <div className="resume-download">
    <a className="button resume-link" href={primary!} download hrefLang={resumeLanguage}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" /></svg>
      {language === 'pt' ? 'Baixar currículo' : 'Download CV'}
      <span className="resume-format" aria-hidden="true">PDF</span>
    </a>
    <select className="resume-language" aria-label={language === 'pt' ? 'Idioma do currículo' : 'CV language'} value={resumeLanguage} onChange={event => setResumeLanguage(event.target.value as Language)}>
      {available.map(lang => <option key={lang} value={lang} lang={lang}>{lang.toUpperCase()}</option>)}
    </select>
  </div>;
}
