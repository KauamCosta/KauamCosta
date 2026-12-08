import { useEffect, useState } from "react";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import BrandLogo from "./BrandLogo";
import { translations, type Experience, type Language } from "../data/profileData";

import { identity, hero, metrics, summaries, expertise, professionalExperience } from '../data/portfolio';
import { caseStudies } from '../data/caseStudies';
import { applyMetadata } from '../lib/seo';
import { ResumeDownload } from './ResumeDownload';
import { ProjectCaseStudy } from './ProjectCaseStudy';

const sectionIds = { about: "sobre", experience: "experiencia", projects: "projetos", education: "formacao", certifications: "certificacoes", publications: "publicacoes" };
const ExternalArrow = () => <span aria-hidden="true">↗</span>;

const ExperienceItem = ({ job, language, isCurrent }: { job: Experience; language: Language; isCurrent: boolean }) => {
  const [intro, ...details] = job.description.split('\n\n');

  return (
    <article className="timeline-item">
      <div className="timeline-marker" aria-hidden="true" />
      <div className="experience-card">
        <div className="experience-heading">
          <div>
            <div className="experience-company-row">
              <p className="eyebrow">{job.company}</p>
              {isCurrent && <span className="current-badge"><span aria-hidden="true" />{language === "pt" ? "Atual" : "Current"}</span>}
            </div>
            <h3>{job.role}</h3>
          </div>
          <time>{job.period}</time>
        </div>
        <div className="job-meta"><span>{job.type}</span><span>{job.location}</span></div>
        <p className="job-description">{intro}</p>
        {details.length > 0 && <details className="experience-details"><summary>{language === 'pt' ? 'Contribuições e contexto técnico' : 'Contributions and technical context'}<span className="sr-only">: {job.company}</span></summary>{details.map(paragraph => <p key={paragraph} className="job-description">{paragraph}</p>)}</details>}
      </div>
    </article>
  );
};

const UserProfile = ({ initialLanguage = 'en' }: { initialLanguage?: Language }) => {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const setLanguage = (next: Language) => {
    setLanguageState(next);
    history.replaceState(null, '', `/${next}${location.hash}`);
    try { localStorage.setItem('language', next); } catch { /* Storage is optional. */ }
  };
  useEffect(() => {
    if (/^\/(pt|en)\/?$/.test(location.pathname)) return;
    let next: Language = navigator.languages?.[0]?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
    try {
      const saved = localStorage.getItem('language');
      if (saved === 'pt' || saved === 'en') next = saved;
    } catch { /* Use browser language when storage is blocked. */ }
    setLanguageState(next);
  }, []);
  useEffect(() => { applyMetadata(language); }, [language]);
  const copy = translations[language];
  const profile = copy.profile;
  const intro = hero[language];
  const alternateIntro = hero[language === 'pt' ? 'en' : 'pt'];
  const navigation = [[language === 'pt' ? 'Conquistas' : 'Highlights', 'conquistas'], [copy.about, sectionIds.about], [copy.experience, sectionIds.experience], [copy.projects, sectionIds.projects], [language === 'pt' ? 'Competências técnicas' : 'Technical expertise', 'competencias'], [copy.education, sectionIds.education], [copy.certifications, sectionIds.certifications], [copy.publications, sectionIds.publications], [language === 'pt' ? 'Contato' : 'Contact', 'contato']];

  return (
    <div className="site-shell">
      <a tabIndex={0} className="skip-link" href="#conteudo">{language === "pt" ? "Pular para o conteúdo" : "Skip to content"}</a>
      <header className="topbar">
        <a className="brand" href="#top" aria-label={language === "pt" ? "Kauam Costa — Ir para o início" : "Kauam Costa — Go to the top"}><BrandLogo /></a>
        <nav aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}>
          {navigation.slice(1, 4).map(([label, id]) => <a key={id} href={`#${id}`}>{id === sectionIds.projects ? (language === "pt" ? "Projetos" : "Projects") : id === sectionIds.experience ? (language === "pt" ? "Experiência" : "Experience") : label}</a>)}
        </nav>
        <div className="toolbar"><LanguageToggle language={language} setLanguage={setLanguage} /><ThemeToggle language={language} /></div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="profile-name">
          <div className="hero-blueprint" aria-hidden="true">QUALITY<br />BUILT IN</div>
          <div className="hero-content">
            <div className="availability stable-copy"><span>{intro.category}</span><span aria-hidden="true" className="stable-copy-reserve" data-copy={alternateIntro.category} /></div>
            <p className="profile-name">{identity.name}</p>
            <h1 id="profile-name" className="stable-copy"><span>{intro.title}</span><span aria-hidden="true" className="stable-copy-reserve" data-copy={alternateIntro.title} /></h1>
            <p className="hero-role stable-copy"><span>{intro.headline}</span><span aria-hidden="true" className="stable-copy-reserve" data-copy={alternateIntro.headline} /></p>
            <p className="hero-intro stable-copy"><span>{intro.description}</span><span aria-hidden="true" className="stable-copy-reserve" data-copy={alternateIntro.description} /></p>
            <dl className="hero-metrics">{metrics.slice(0, 3).map(metric => <div key={metric.id}><dt><span className="stable-copy"><span>{metric.label[language]}</span><span aria-hidden="true" className="stable-copy-reserve" data-copy={metric.label[language === 'pt' ? 'en' : 'pt']} /></span><small>{metric.company}</small></dt><dd>{metric.value}</dd></div>)}</dl>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos"><span className="stable-copy"><span>{language === "pt" ? "Conheça meu trabalho" : "Explore my work"}</span><span aria-hidden="true" className="stable-copy-reserve" data-copy={language === "pt" ? "Explore my work" : "Conheça meu trabalho"} /></span><span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href="https://www.linkedin.com/in/kauamcosta/" target="_blank" rel="noreferrer">LinkedIn <ExternalArrow /></a>
              <a className="button button-secondary" href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer">GitHub <ExternalArrow /></a>
              <a className="button button-secondary" href="#contato">{language === 'pt' ? 'Contato' : 'Contact'}</a>
            </div>
            <ResumeDownload key={language} language={language} />
          </div>
          <aside className="profile-visual" aria-label={language === "pt" ? "Resumo do perfil" : "Profile overview"}>
            {!portraitFailed && <div className="portrait-frame"><img src={identity.portrait ?? identity.portraitFallback} width="460" height="460" fetchPriority="high" onError={() => setPortraitFailed(true)} alt={identity.name} /></div>}
            <div className="profile-stamp"><span className="stamp-label">{language === "pt" ? "Localização" : "Location"}</span><strong>{profile.location}</strong></div>
            <div className="quality-trace" aria-label={language === "pt" ? "Áreas de especialidade" : "Areas of expertise"}>
              <div><span>API</span><strong>{language === "pt" ? "TESTES" : "TESTING"}</strong></div>
              <div><span>MOBILE</span><strong>QA</strong></div>
              <div><span>CI/CD</span><strong>{language === "pt" ? "AUTOMAÇÃO" : "AUTOMATION"}</strong></div>
            </div>
          </aside>
        </section>

        <div id="conteudo" tabIndex={-1} className="content-grid">
          <aside className="side-column"><div className="sticky-panel">
            <p className="section-kicker">{language === "pt" ? "Perfil profissional" : "Professional profile"}</p>
            <h2>{language === "pt" ? "Visão técnica com foco no resultado." : "Technical vision focused on outcomes."}</h2>
            <div className="quick-facts">
              <div><span>{language === "pt" ? "Atuação" : "Focus"}</span><strong>Software & QA</strong></div>
              <div><span>{language === "pt" ? "Localização" : "Location"}</span><strong>Curitiba, PR</strong></div>
              <div><span>{language === "pt" ? "Idiomas" : "Languages"}</span><strong>PT · EN</strong></div>
            </div>
            <nav className="section-nav" aria-label={language === "pt" ? "Seções do perfil" : "Profile sections"}>
              {navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label} <span aria-hidden="true">↓</span></a>)}
            </nav>
          </div></aside>

          <div className="main-column">
            <section id="conquistas" className="content-section">
              <div className="section-heading"><p>{language === 'pt' ? 'Impacto em contexto' : 'Impact in context'}</p><h2>{language === 'pt' ? 'Conquistas profissionais' : 'Career highlights'}</h2></div>
              <div className="achievement-grid">{metrics.slice(1).map(metric => <article key={metric.id}><p className="metric-company">{metric.company}</p><h3><span className="metric-value">{metric.value}</span>{metric.label[language]}</h3><p>{metric.context[language]}</p></article>)}</div>
            </section>
            <section id={sectionIds.about} className="content-section about-section">
              <div className="section-heading"><p>{language === 'pt' ? 'Engenharia orientada à qualidade' : 'Quality-driven engineering'}</p><h2>{copy.about}</h2></div>
              <div className="summary-copy">{summaries[language].map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>

            <section id={sectionIds.experience} className="content-section">
              <div className="section-heading"><p>{language === "pt" ? "Trajetória" : "Career trace"}</p><h2>{copy.experience}</h2></div>
              <div className="timeline">{professionalExperience(language).map((job, index) => <ExperienceItem key={`${job.company}-${job.period}`} job={job} language={language} isCurrent={index === 0} />)}</div>
            </section>

            <section id={sectionIds.projects} className="content-section projects-section">
              <div className="section-heading"><p>{language === "pt" ? "Engenharia aplicada" : "Applied engineering"}</p><h2>{copy.projects}</h2></div>
              <p className="projects-intro">{language === 'pt' ? 'Projetos próprios e colaborativos. Decisões de arquitetura, desafios e práticas de qualidade além da atuação profissional em QA.' : 'Personal and collaborative projects. Architecture decisions, engineering challenges, and quality practices beyond my professional QA work.'}</p>
              <div className="project-ledger">{caseStudies(language).map(project => <ProjectCaseStudy key={project.name} project={project} language={language} />)}</div>
            </section>
            <section id="competencias" className="content-section">
              <div className="section-heading"><p>{language === 'pt' ? 'Competências aplicadas' : 'Applied expertise'}</p><h2>{language === 'pt' ? 'Competências técnicas' : 'Technical expertise'}</h2></div>
              <div className="expertise-grid">{expertise.map(group => <article key={group.category}><h3>{group.category}</h3><p>{group.evidence[language]}</p><ul className="skill-cloud">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div>
            </section>

            <section id={sectionIds.education} className="content-section">
              <div className="section-heading"><p>{language === "pt" ? "Base técnica" : "Technical foundation"}</p><h2>{copy.education}</h2></div>
              <div className="education-grid">{profile.education.map((education) => <article key={education.degree}><time>{education.period}</time><h3>{education.degree}</h3><p className="education-school">{education.school}</p><p>{education.activities}</p></article>)}</div>
            </section>

            <section id={sectionIds.certifications} className="content-section">
              <div className="section-heading"><p>{language === "pt" ? "Credenciais" : "Credentials"}</p><h2>{copy.certifications}</h2></div>
              <div className="link-list">{profile.certifications.map((certification, index) => (
                <a key={certification.name} href={certification.link} target="_blank" rel="noreferrer">
                  <span className="link-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="link-copy"><strong>{certification.name}</strong><small>{certification.issuer} · {copy.issuedOn} {certification.date}</small></span>
                  <ExternalArrow />
                </a>
              ))}</div>
            </section>

            <section id={sectionIds.publications} className="content-section">
              <div className="section-heading"><p>{language === "pt" ? "Pesquisa aplicada" : "Applied research"}</p><h2>{copy.publications}</h2></div>
              <div className="publication-grid">{profile.publications.map((publication) => (
                <a key={publication.title} href={publication.link} target="_blank" rel="noreferrer">
                  <div className="publication-topline"><span>{publication.publisher}</span><ExternalArrow /></div>
                  <h3>{publication.title}</h3><time>{publication.date}</time><p>{publication.description}</p>
                </a>
              ))}</div>
            </section>
            <section id="contato" className="content-section contact-section">
              <div className="section-heading"><p>{language === 'pt' ? 'Vamos conversar' : 'Let’s connect'}</p><h2>{language === 'pt' ? 'Contato' : 'Contact'}</h2></div>
              <p className="projects-intro">{language === 'pt' ? 'Disponível para oportunidades remotas no Brasil e no exterior.' : 'Available for remote opportunities in Brazil and internationally.'}</p>
              <p>Curitiba, Paraná, {language === 'pt' ? 'Brasil' : 'Brazil'} · UTC−3</p>
              <p><a href={`mailto:${identity.email}`}>{identity.email}</a></p>
              <div className="hero-actions"><a className="button button-primary" href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalArrow /></a><a className="button button-secondary" href={identity.github} target="_blank" rel="noreferrer">GitHub <ExternalArrow /></a></div>
              <ResumeDownload key={language} language={language} />
            </section>
          </div>
        </div>
      </main>

      <footer><div><strong>Kauam Costa</strong><span>{language === "pt" ? "Engenharia de Software & Qualidade" : "Software Engineering & Quality"}</span></div><a href="#top">{language === "pt" ? "Voltar ao topo ↑" : "Back to top ↑"}</a></footer>
    </div>
  );
};

export default UserProfile;
