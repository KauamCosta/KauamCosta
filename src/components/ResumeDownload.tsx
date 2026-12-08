import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { identity } from '../data/portfolio';
import type { Language } from '../data/profileData';

const DownloadIcon = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" /></svg>;

export function ResumeDownload({ language }: { language: Language }) {
  const available = (['pt', 'en'] as const).filter(lang => identity.resumes[lang]);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLAnchorElement>('[role="menuitem"]')?.focus();
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  const menuKeys = (event: KeyboardEvent) => {
    const items = [...(root.current?.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]') ?? [])];
    const index = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === 'Escape' || event.key === 'Tab') {
      if (event.key === 'Escape') event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items[next]?.focus();
    }
  };
  if (!available.length) return <p className="resume-note">{language === 'pt' ? 'Currículos em português e inglês em atualização.' : 'Portuguese and English résumés are being updated.'}</p>;
  const primaryLanguage = available.includes(language) ? language : available[0];
  return <div className="resume-download" ref={root} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false); }}>
    <div className="resume-actions">
      <a className="button resume-link" href={identity.resumes[primaryLanguage]!} download hrefLang={primaryLanguage}><DownloadIcon />{language === 'pt' ? 'Baixar currículo' : 'Download CV'}</a>
      <button ref={trigger} type="button" className="resume-trigger" aria-label={language === 'pt' ? 'Outros idiomas do currículo' : 'Other CV languages'} aria-haspopup="menu" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(value => !value)} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setOpen(true); } }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
      </button>
    </div>
    {open && <div id={menuId} className="resume-menu" role="menu" aria-label={language === 'pt' ? 'Baixar em outro idioma' : 'Download in another language'} onKeyDown={menuKeys}>
      {available.map(lang => <a key={lang} role="menuitem" tabIndex={-1} href={identity.resumes[lang]!} download hrefLang={lang} onClick={() => setOpen(false)}><span>{lang === 'pt' ? 'Português' : 'English'}</span><span className="resume-menu-code" aria-hidden="true">{lang.toUpperCase()}</span></a>)}
    </div>}
  </div>;
}
