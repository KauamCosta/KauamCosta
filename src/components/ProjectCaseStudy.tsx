import type { CaseStudy } from '../data/caseStudies';
import type { Language } from '../data/profileData';

export function ProjectCaseStudy({ project, language }: { project: CaseStudy; language: Language }) {
  const labels = language === 'pt'
    ? ['Problema', 'Solução', 'Minha contribuição', 'Arquitetura e decisões', 'Desafios de engenharia', 'Qualidade e testes', 'Resultados']
    : ['Problem', 'Solution', 'My contribution', 'Architecture and decisions', 'Engineering challenges', 'Quality and testing', 'Results'];
  const values = [project.problem, project.solution, project.contribution, project.architecture, project.challenges, project.quality, project.result];
  return <article className="project-entry">
    <div className="project-system"><h3>{project.name}</h3><small>{project.category}</small><p className="project-status">{project.status}</p></div>
    <div className="project-body"><p>{project.description}</p>
      <ul className="project-stack">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
      <details><summary>{language === 'pt' ? 'Ver estudo de caso' : 'Read case study'}<span className="sr-only">: {project.name}</span></summary>
        <dl className="case-study">{values.map((value, index) => value && <div key={labels[index]}><dt>{labels[index]}</dt><dd>{value}</dd></div>)}</dl>
        {project.screenshots?.map(screenshot => <img key={screenshot.src} src={screenshot.src} alt={screenshot.alt} loading="lazy" width="960" height="600" />)}
        {project.links?.map(link => <a className="text-button" key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
      </details>
    </div>
  </article>;
}
