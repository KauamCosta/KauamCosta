import { translations, type Language } from './profileData';

export const identity = {
  name: 'Kauam da Silva Costa',
  linkedin: 'https://www.linkedin.com/in/kauamcosta/',
  github: 'https://github.com/KauamCosta',
  email: 'kauamcosta9@gmail.com',
  // Production origin confirmed by the portfolio owner.
  origin: (import.meta.env?.VITE_SITE_URL || 'https://kau.one').replace(/\/$/, ''),
  portrait: typeof __PORTRAIT_PATH__ === 'undefined' ? '/images/kauam-profile.webp' : __PORTRAIT_PATH__,
  portraitFallback: 'https://github.com/KauamCosta.png',
  resumes: typeof __RESUME_PATHS__ === 'undefined' ? { pt: null, en: null } : __RESUME_PATHS__,
};

export function qaYears(now = new Date()) {
  return now.getUTCFullYear() - 2019 - (now.getUTCMonth() < 8 ? 1 : 0);
}

type Localized = Record<Language, string>;
export interface CareerMetric { id: string; value: string; company: string; label: Localized; context: Localized }
export const metrics: CareerMetric[] = [
  { id: 'qa', value: `${qaYears()}+`, company: 'QA · 09/2019', label: { pt: 'anos em QA', en: 'years in QA' }, context: { pt: 'Experiência em qualidade de software desde setembro de 2019.', en: 'Software quality experience since September 2019.' } },
  { id: 'coverage', value: '100%', company: 'ePharma', label: { pt: 'cobertura no escopo dos portais', en: 'coverage within the portal scope' }, context: { pt: 'Participação na estratégia que atingiu cobertura automatizada de frontend e API no escopo dos portais da ePharma.', en: 'Contributed to the strategy that achieved automated frontend and API coverage within the scope of ePharma’s portals.' } },
  { id: 'clients', value: '3', company: 'Prime Control', label: { pt: 'clientes com iniciativas de automação', en: 'client automation initiatives' }, context: { pt: 'Participação na implantação de processos de automação de testes em três clientes.', en: 'Helped establish test automation processes for three clients.' } },
  { id: 'teams', value: '2', company: 'MJV', label: { pt: 'células sob responsabilidade de QA', en: 'teams supported as sole QA' }, context: { pt: 'Único profissional de QA em duas células, responsável pelo planejamento, estratégia, execução e acompanhamento da qualidade.', en: 'Sole QA professional across two teams, responsible for planning, strategy, execution, and quality follow-up.' } },
  { id: 'branches', value: '27', company: 'Toni Toys', label: { pt: 'filiais em quatro estados', en: 'retail branches across four states' }, context: { pt: 'Suporte tecnológico remoto e presencial para filiais no Paraná, Santa Catarina, São Paulo e Mato Grosso do Sul.', en: 'Remote and on-site technology support for branches in Paraná, Santa Catarina, São Paulo, and Mato Grosso do Sul.' } },
];

export const hero = {
  pt: { category: 'ENGENHARIA DE SOFTWARE & AUTOMAÇÃO DE TESTES', title: 'Desenvolvo software confiável, não apenas testes automatizados.', headline: translations.pt.profile.headline, description: `Profissional de automação de testes e desenvolvimento de software com mais de ${qaYears()} anos de experiência em qualidade, automação e integrações complexas nos setores de saúde, finanças, seguros e telecomunicações.` },
  en: { category: 'SOFTWARE ENGINEERING & QUALITY AUTOMATION', title: 'I build reliable software, not just automated tests.', headline: translations.en.profile.headline, description: `QA Automation Engineer and Software Developer with ${qaYears()}+ years of experience in software quality, test automation, and complex system integrations across healthcare, financial services, insurance, and telecommunications.` },
};

export const summaries: Record<Language, string[]> = {
  pt: translations.pt.profile.summary.split('\n\n'),
  en: translations.en.profile.summary.split('\n\n'),
};

export function professionalExperience(language: Language) {
  return translations[language].profile.experience;
}

export const expertise: { category: string; skills: string[]; evidence: Localized }[] = [
  { category: 'Quality Engineering', skills: ['Playwright', 'Robot Framework', 'Appium', 'Test Automation', 'API Testing', 'E2E Testing', 'BDD / Gherkin', 'Test Architecture', 'Regression Testing'], evidence: { pt: 'MJV · ePharma · Prime Control · CSRC Store', en: 'MJV · ePharma · Prime Control · CSRC Store' } },
  { category: 'Software Engineering', skills: ['TypeScript', 'JavaScript', 'Python', 'Go', 'Lua', 'React'], evidence: { pt: 'Projetos próprios: FuelTech Game Bridge · BeamRP · DocHub', en: 'Own projects: FuelTech Game Bridge · BeamRP · DocHub' } },
  { category: 'Backend Engineering', skills: ['Node.js', 'Bun', 'Elysia', 'REST APIs', 'Integrations'], evidence: { pt: 'Projetos próprios: DocHub · CSRC Store · Bolsa Radar', en: 'Own projects: DocHub · CSRC Store · Bolsa Radar' } },
  { category: 'AI Engineering', skills: ['AI Agents', 'LLM Integrations', 'Tool Integration', 'Guardrails', 'Workflow Automation', 'Human-in-the-loop'], evidence: { pt: 'Projeto próprio: Personal AI Agent', en: 'Own project: Personal AI Agent' } },
  { category: 'DevOps', skills: ['Docker', 'Azure DevOps', 'Jenkins', 'CI/CD'], evidence: { pt: 'ePharma · Prime Control · projetos próprios', en: 'ePharma · Prime Control · own projects' } },
  { category: 'Databases', skills: ['PostgreSQL', 'Oracle', 'MySQL', 'SQL Server', 'Redis'], evidence: { pt: 'ePharma · Prime Control · Synechat · DocHub', en: 'ePharma · Prime Control · Synechat · DocHub' } },
];
