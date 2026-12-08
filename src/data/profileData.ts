export type Language = "pt" | "en";

export interface Education {
  degree: string;
  school: string;
  period: string;
  activities: string;
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  link: string;
}

export interface Publication {
  title: string;
  publisher: string;
  date: string;
  description: string;
  link: string;
}

export interface TechnicalProject {
  name: string;
  scope: string;
  description: string;
  stack: string[];
}

export interface Translation {
  about: string;
  skills: string;
  experience: string;
  projects: string;
  education: string;
  certifications: string;
  issuedOn: string;
  publications: string;
  seeMore: string;
  seeLess: string;
  fullTime: string;
  remote: string;
  profile: {
    firstName: string;
    lastName: string;
    headline: string;
    location: string;
    industry: string;
    github: string;
    summary: string;
    experience: Experience[];
    projects: TechnicalProject[];
    education: Education[];
    certifications: Certification[];
    publications: Publication[];
  };
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  headline: string;
  summary: string;
  location: string;
  industry: string;
  github: string;
  experience: Experience[];
  projects: TechnicalProject[];
  education: Education[];
  certifications: Certification[];
  publications: Publication[];
}

export const translations = {
  "pt": {
    "about": "Sobre",
    "skills": "Habilidades",
    "experience": "Experiência Profissional",
    "projects": "Projetos Técnicos",
    "education": "Formação Acadêmica",
    "certifications": "Certificações",
    "publications": "Publicações",
    "seeMore": "Ver mais",
    "seeLess": "Ver menos",
    "issuedOn": "Certificação emitida em",
    "fullTime": "Tempo integral",
    "remote": "Remota",
    "profile": {
      "firstName": "Kauam",
      "lastName": "da Silva Costa",
      "headline": "Analista de QA Sênior | SDET | Automação de Testes | Playwright & Robot Framework | TypeScript & Python",
      "location": "Curitiba, Paraná, Brasil",
      "industry": "IT Services and IT Consulting",
      "github": "KauamCosta",
      "summary": "Atuo em QA desde setembro de 2019, conectando automação Web, Mobile e API à estratégia de qualidade. Construo frameworks reutilizáveis com Robot Framework e trabalho com Playwright e Appium para validar jornadas e regras de negócio.\n\nNa ePharma, participei da estratégia de cobertura automatizada de frontend e API no escopo dos portais. Na Prime Control, contribuí para implantar automação em três clientes. Na MJV, assumi a qualidade de duas células.\n\nEm Open Finance e Open Insurance, valido integrações e jornadas entre instituições, com análise de logs, evidências e rastreabilidade. Testabilidade, integração e confiabilidade orientam minhas decisões.\n\nNos projetos próprios, desenvolvo aplicações full-stack, plataformas SaaS e agentes de IA. Essa prática amplia minha atuação em arquitetura, isolamento de dados, permissões e automação de fluxos, além da experiência profissional em QA.",
      "experience": [
        {
          "company": "MJV Technology & Innovation",
          "role": "Analista de garantia da qualidade de software",
          "period": "jul de 2024 — atualmente",
          "location": "Remota",
          "type": "Tempo integral",
          "description": "Assumi a qualidade de duas células como único QA, definindo planejamento, estratégia, execução e acompanhamento das entregas.\n\nEstruturei cenários em Gherkin para a migração dos portais médicos da Novamed e evoluí uma arquitetura reutilizável com Robot Framework, cobrindo testes funcionais, E2E, integração, regressão, acessibilidade e cross-browser.\n\nValidei integrações entre instituições no Open Finance e jornadas E2E no Open Insurance, analisando logs e evidências para apoiar a investigação de falhas.\n\nOrganizei indicadores, relatórios e rastreabilidade de resultados e defeitos; executei testes mobile nas jornadas do banco next."
        },
        {
          "company": "epharma PBM phygital",
          "role": "Analista de teste de automação pleno",
          "period": "set de 2022 - mai de 2024",
          "location": "Curitiba, Paraná, Brasil",
          "type": "Tempo integral",
          "description": "Participei da elaboração da estratégia que atingiu 100% de cobertura automatizada de frontend e API no escopo dos portais.\n\nConstruí frameworks reutilizáveis com Robot Framework e implementei automação mobile com Appium, ampliando a validação multiplataforma.\n\nIntegrei testes ao Azure DevOps para apoiar a identificação antecipada de defeitos e validei APIs, regras de negócio e persistência com consultas SQL."
        },
        {
          "company": "Prime Control",
          "role": "Analista de testes",
          "period": "set de 2019 - ago de 2022",
          "location": "Curitiba, Paraná, Brasil",
          "type": "Tempo integral",
          "description": "Contribuí para implantar processos de automação em três clientes, colaborando com arquitetos e desenvolvedores na definição de soluções.\n\nCriei e executei testes Web, Desktop e API em projetos de Telefônica/Vivo, O Boticário, WERT Solutions e ePharma.\n\nInvestiguei causas de defeitos e validei dados em Oracle, SQL Server, MySQL e PostgreSQL, mantendo evidências em ferramentas de gestão de testes e apoiando a integração com Jenkins."
        },
        {
          "company": "Toni Toys",
          "role": "Auxiliar de TI",
          "period": "mar de 2019 - set de 2019",
          "location": "Curitiba e Região, Brasil",
          "type": "Tempo integral",
          "description": "Prestei suporte tecnológico a 27 filiais em quatro estados, atendendo infraestrutura, ERP e periféricos fiscais.\n\nInvestiguei inconsistências no Firebird e extraí dados para relatórios operacionais da central."
        },
        {
          "company": "Prefeitura Municipal de Pinhais",
          "role": "Estagiário",
          "period": "jun de 2018 - mar de 2019",
          "location": "Pinhais, Paraná, Brasil",
          "type": "Estágio",
          "description": "Desenvolvi uma ferramenta que identificava o sistema operacional e automatizava a instalação de softwares padrão para simplificar a preparação das máquinas.\n\nRealizei manutenção de computadores e organizei os ativos de informática."
        },
        {
          "company": "Secretaria de Estado de Segurança Pública e Administração Penitenciária do Paraná",
          "role": "Estagiário",
          "period": "jul de 2016 - dez de 2016",
          "location": "Curitiba, Paraná, Brasil",
          "type": "Estágio",
          "description": "Organizei processos administrativos, documentos e planilhas de controle para apoiar o fluxo de informações entre departamentos."
        }
      ],
      "projects": [
        {
          "name": "Bolsa Radar",
          "scope": "Análise de mercado e simulação de carteiras",
          "description": "Plataforma com cotações de ativos brasileiros e americanos, gráficos históricos, indicadores de volatilidade e simulações Long/Short. Inclui carteiras por conta e gestão de planos de acesso.",
          "stack": [
            "TypeScript",
            "React",
            "Bun",
            "Elysia",
            "PostgreSQL",
            "Prisma",
            "Better Auth"
          ]
        },
        {
          "name": "Oficina ERP",
          "scope": "SaaS para oficinas automotivas",
          "description": "Sistema em desenvolvimento com cadastro de clientes e veículos, fluxo básico de ordens de serviço e interface responsiva com PWA. Inclui controle de acesso por perfis e unidades, autenticação multifator e auditoria.",
          "stack": [
            "TypeScript",
            "React",
            "Node.js",
            "PostgreSQL",
            "PWA",
            "Playwright"
          ]
        },
        {
          "name": "KMS Estoque",
          "scope": "Estoque e produção",
          "description": "Aplicação para controlar materiais e produtos, com categorias e variações configuráveis. O consumo vinculado desconta insumos na produção; inclui ferramentas para estampas DTF e armazenamento de artes.",
          "stack": [
            "TypeScript",
            "Next.js",
            "React",
            "PostgreSQL",
            "Vercel Blob"
          ]
        },
        {
          "name": "kau games",
          "scope": "Jogos sociais multiplayer",
          "description": "Biblioteca de jogos sociais para partidas presenciais e online, incluindo Infiltrado, Não Pode, Só no Hum e Nem a Pato. Utiliza salas com convites e comunicação entre participantes via PeerJS/WebRTC.",
          "stack": [
            "JavaScript",
            "PeerJS",
            "WebRTC",
            "Docker",
            "Nginx"
          ]
        },
        {
          "name": "CSRC Store",
          "scope": "E-commerce de produtos físicos",
          "description": "Loja da Capivara Street Racing Curitiba, com vitrine de produtos, variações de tamanho, pré-venda e área do comprador. Reúne catálogo, estoque e pedidos em uma aplicação dedicada ao comércio da marca.",
          "stack": [
            "TypeScript",
            "React",
            "Bun",
            "Elysia",
            "PostgreSQL",
            "Drizzle",
            "Playwright"
          ]
        },
        {
          "name": "Trackmed",
          "scope": "Gestão de clínicas e atendimento",
          "description": "Plataforma em desenvolvimento para reunir pacientes, profissionais, agenda e documentos clínicos. Cada clínica tem acesso aos próprios dados, com permissões específicas para administração e equipe médica.",
          "stack": [
            "TypeScript",
            "React",
            "Tailwind CSS",
            "Bun",
            "Elysia",
            "PostgreSQL",
            "Prisma"
          ]
        },
        {
          "name": "FuelTech Game Bridge",
          "scope": "Protótipo Windows · Telemetria de jogos",
          "description": "Ponte entre a telemetria do Forza Horizon 6 e a interface Project CARS do FuelTech FTManager. Converte dados como rotação, velocidade, marcha e pedais para exibição em um painel de bancada, sem conexão com atuadores do veículo.",
          "stack": [
            "Go",
            "UDP",
            "Memória compartilhada",
            "Windows",
            "Testes unitários"
          ]
        },
        {
          "name": "CSRC",
          "scope": "SaaS multi-organização",
          "description": "Plataforma para organizar eventos de automobilismo, com gestão de inscrições, ingressos e dados geográficos. Reúne uma aplicação web e serviços que conectam participantes e organizadores.",
          "stack": [
            "TypeScript",
            "React",
            "API REST",
            "PostgreSQL/PostGIS",
            "Docker"
          ]
        },
        {
          "name": "Synechat",
          "scope": "Comunicação em tempo real",
          "description": "Aplicação web e desktop para comunidades, mensagens, voz e compartilhamento de mídia, construída em uma arquitetura TypeScript distribuída.",
          "stack": [
            "TypeScript",
            "React",
            "Electron",
            "PostgreSQL",
            "Redis"
          ]
        },
        {
          "name": "BeamRP",
          "scope": "Plataforma multiplayer",
          "description": "Ecossistema de role-play que integra regras de jogo, dados de missões e uma interface web executada dentro do simulador.",
          "stack": [
            "Lua",
            "TypeScript",
            "React",
            "Vite",
            "Integrações"
          ]
        }
      ],
      "education": [
        {
          "school": "UNINTER Centro Universitário Internacional",
          "degree": "Bacharelado em Engenharia de Computação",
          "period": "2017 - 2021",
          "activities": "PBL - Análise de aplicativos de batimentos cardíacos, Sensor de estacionamento"
        },
        {
          "school": "SENAI",
          "degree": "Técnico em informática",
          "period": "2015 - 2016",
          "activities": "Programação e manutenção de computadores — geral"
        }
      ],
      "certifications": [
        {
          "name": "ISO 14001:2015",
          "issuer": "Universidade ePharma",
          "date": "set de 2022",
          "link": "https://drive.google.com/file/d/1xnu9ZxF4FMfdzzto8wOl4EY98dH3cuuQ/view"
        },
        {
          "name": "Guia ATDD, BDD, TDD",
          "issuer": "Prime Control",
          "date": "dez de 2021",
          "link": "https://drive.google.com/file/d/1WbAJIEKY0jgt4ouUoO7Nd06pVWYogYI8/view"
        },
        {
          "name": "Automação de Testes com Robot Framework Avançada",
          "issuer": "Udemy",
          "date": "nov de 2021",
          "link": "https://udemy-certificate.s3.amazonaws.com/image/UC-f04e8296-5719-49c3-a8b2-1ccd604e2b06.jpg"
        },
        {
          "name": "Programação em Python do básico ao avançado",
          "issuer": "Geek University",
          "date": "jul de 2021",
          "link": "https://udemy-certificate.s3.amazonaws.com/image/UC-30483cdb-f347-49e9-8d1c-d5634cfc56f0.jpg?v=1625581534000"
        },
        {
          "name": "Automação de Testes com Robot Framework Básica",
          "issuer": "Udemy",
          "date": "out de 2020",
          "link": "https://udemy-certificate.s3.amazonaws.com/image/UC-fe2e76d3-e664-4bbb-8ec7-8a351d0eefbd.jpg?v=1602263659000"
        },
        {
          "name": "Jogo da memória para auxílio a pessoas com dificuldade de memória ou Alzheimer",
          "issuer": "CONTECC 2019",
          "date": "jul de 2019",
          "link": "https://www.confea.org.br/midias/uploads-imce/Contecc2019/El%C3%A9trica/JOGO%20DA%20MEMORIA%20PARA%20AUXILIO%20DAS%20PESSOAS%20COM%20DIFICULDADE%20DE%20MEMORIA%20OU%20MAL%20DE%20ALZHEIMER.pdf"
        },
        {
          "name": "Estudo piloto da medição da frequência cardíaca por meio de aplicativos em smartphones",
          "issuer": "SEB - Simpósio de Engenharia Biomédica",
          "date": "ago de 2018",
          "link": "https://drive.google.com/file/d/1zKoDsSA9Cz609lFLcmY2U1iOApY7GVEy/view"
        }
      ],
      "publications": [
        {
          "title": "Engenharia Multidisciplinar Vol. 2",
          "publisher": "Editora Pascal",
          "date": "10 de set de 2020",
          "description": "Participação no Capítulo 12 do livro, apresentando um compilado de projetos de diferentes engenharias.",
          "link": "https://editorapascal.com.br/2020/09/10/livro-engenharia-multidisciplinar-vol-02/"
        },
        {
          "title": "Jogo da memória para auxílio a pessoas com dificuldade de memória ou Alzheimer",
          "publisher": "CONTECC 2019",
          "date": "2 de jul de 2019",
          "description": "Este artigo apresenta um trabalho desenvolvido como projeto de aprendizagem baseada em problemas (PBL – Problem Based Learning) no quarto período do curso presencial de Engenharia da Computação da UNINTER. Consiste na prototipagem de um dispositivo baseado no jogo Genius, que testa as capacidades cognitivas do jogador e pode auxiliar no tratamento de disfunções de memória ou Alzheimer. O sistema foi desenvolvido com a plataforma Arduino e reproduz a operação do jogo Genius, com modificações que incluem um novo projeto mecânico e um display para exibição de mensagens. Os resultados dos testes indicam a possibilidade de uso do protótipo em exercícios de memorização.",
          "link": "https://drive.google.com/file/d/0B4urygqFd5wKZzFObzYzbjVsMlpBby1ERWlGTFNDaW1sZ0lZ/view?resourcekey=0-lqXpDjMlvgX8_2Bx7lEGLA"
        }
      ]
    }
  },
  "en": {
    "about": "About",
    "skills": "Skills",
    "experience": "Professional Experience",
    "projects": "Technical Projects",
    "education": "Education",
    "certifications": "Certifications",
    "publications": "Publications",
    "seeMore": "See more",
    "seeLess": "See less",
    "issuedOn": "Issued on",
    "fullTime": "Full-time",
    "remote": "Remote",
    "profile": {
      "firstName": "Kauam",
      "lastName": "da Silva Costa",
      "headline": "Senior QA Automation Engineer | SDET | Playwright & Robot Framework | TypeScript & Python",
      "location": "Curitiba, Parana, Brazil",
      "industry": "IT Services and IT Consulting",
      "github": "KauamCosta",
      "summary": "I have worked in QA since September 2019, connecting Web, Mobile, and API automation with quality strategy. I build reusable Robot Framework architectures and use Playwright and Appium to validate user journeys and business rules.\n\nAt ePharma, I contributed to automated frontend and API coverage within the portal scope. At Prime Control, I helped introduce automation at three clients. At MJV, I took responsibility for quality across two teams.\n\nIn Open Finance and Open Insurance, I validate cross-institution integrations and end-to-end journeys using logs, evidence, and traceable results. Testability, integration, and reliability guide my decisions.\n\nIn my own projects, I develop full-stack applications, SaaS platforms, and AI agents. This hands-on work extends my engineering practice into architecture, data isolation, permissions, and workflow automation alongside my professional QA experience.",
      "experience": [
        {
          "company": "MJV Technology & Innovation",
          "role": "Software Quality Assurance Analyst",
          "period": "Jul 2024 - Present",
          "location": "Remote",
          "type": "Full-time",
          "description": "Owned quality across two teams as the sole QA professional, defining test planning, strategy, execution, and delivery follow-up.\n\nDesigned Gherkin scenarios for the Novamed medical portal migration and evolved a reusable Robot Framework architecture for functional, E2E, integration, regression, accessibility, and cross-browser testing.\n\nValidated cross-institution Open Finance integrations and Open Insurance E2E journeys, using logs and evidence to support defect investigation.\n\nMaintained quality indicators, reports, and traceable test and defect records; tested mobile journeys for banco next."
        },
        {
          "company": "epharma PBM phygital",
          "role": "Mid-level Test Automation Analyst",
          "period": "Sep 2022 - May 2024",
          "location": "Curitiba, Parana, Brazil",
          "type": "Full-time",
          "description": "Contributed to the strategy that achieved 100% automated frontend and API coverage within the portal scope.\n\nBuilt reusable Robot Framework test frameworks and implemented Appium mobile automation to extend validation across platforms.\n\nIntegrated tests with Azure DevOps to support early defect detection, and validated APIs, business rules, and persistence using SQL queries."
        },
        {
          "company": "Prime Control",
          "role": "Test Analyst",
          "period": "Sep 2019 - Aug 2022",
          "location": "Curitiba, Parana, Brazil",
          "type": "Full-time",
          "description": "Helped establish automation processes at three clients, working with architects and developers on technical solutions.\n\nDesigned and executed Web, Desktop, and API tests on projects for Telefônica/Vivo, O Boticário, WERT Solutions, and ePharma.\n\nInvestigated root causes and validated data in Oracle, SQL Server, MySQL, and PostgreSQL, maintaining test evidence and supporting Jenkins integration."
        },
        {
          "company": "Toni Toys",
          "role": "IT Assistant",
          "period": "Mar 2019 - Sep 2019",
          "location": "Curitiba and Region, Brazil",
          "type": "Full-time",
          "description": "Provided technology support for 27 retail branches across four states, covering infrastructure, ERP, and fiscal peripherals.\n\nInvestigated Firebird data inconsistencies and extracted information for head-office operational reports."
        },
        {
          "company": "Municipality of Pinhais",
          "role": "Intern",
          "period": "Jun 2018 - Mar 2019",
          "location": "Pinhais, Parana, Brazil",
          "type": "Internship",
          "description": "Built a tool that detected the operating system and automated standard software installation to simplify workstation preparation.\n\nMaintained computers and organized IT assets."
        },
        {
          "company": "SESP-PR (State Secretariat for Public Safety and Penitentiary Administration)",
          "role": "Intern",
          "period": "Jul 2016 - Dec 2016",
          "location": "Curitiba, Parana, Brazil",
          "type": "Internship",
          "description": "Organized administrative processes, documents, and tracking spreadsheets to support information flow between departments."
        }
      ],
      "projects": [
        {
          "name": "Bolsa Radar",
          "scope": "Market analysis and portfolio simulation",
          "description": "Platform with Brazilian and US asset quotes, historical charts, volatility indicators, and Long/Short simulations. Includes account-based portfolios and access plan management.",
          "stack": [
            "TypeScript",
            "React",
            "Bun",
            "Elysia",
            "PostgreSQL",
            "Prisma",
            "Better Auth"
          ]
        },
        {
          "name": "Oficina ERP",
          "scope": "SaaS for automotive workshops",
          "description": "System in development with customer and vehicle records, a basic service order workflow, and a responsive PWA interface. Includes role and branch access controls, multifactor authentication, and auditing.",
          "stack": [
            "TypeScript",
            "React",
            "Node.js",
            "PostgreSQL",
            "PWA",
            "Playwright"
          ]
        },
        {
          "name": "KMS Estoque",
          "scope": "Inventory and production",
          "description": "Application for managing materials and products with configurable categories and variants. Linked consumption deducts materials during production; includes DTF print tools and artwork storage.",
          "stack": [
            "TypeScript",
            "Next.js",
            "React",
            "PostgreSQL",
            "Vercel Blob"
          ]
        },
        {
          "name": "kau games",
          "scope": "Multiplayer party games",
          "description": "Library of social games for local and online play, including Infiltrado, Não Pode, Só no Hum, and Nem a Pato. Uses invitation-based rooms and peer communication through PeerJS/WebRTC.",
          "stack": [
            "JavaScript",
            "PeerJS",
            "WebRTC",
            "Docker",
            "Nginx"
          ]
        },
        {
          "name": "CSRC Store",
          "scope": "Physical product e-commerce",
          "description": "Store for Capivara Street Racing Curitiba, featuring a product storefront, size variants, pre-orders, and a customer area. Brings catalog, inventory, and orders together in an application dedicated to the brand's commerce.",
          "stack": [
            "TypeScript",
            "React",
            "Bun",
            "Elysia",
            "PostgreSQL",
            "Drizzle",
            "Playwright"
          ]
        },
        {
          "name": "Trackmed",
          "scope": "Clinic and patient care management",
          "description": "Platform in development bringing patients, practitioners, scheduling, and clinical documents together. Each clinic accesses its own data, with specific permissions for administrators and medical staff.",
          "stack": [
            "TypeScript",
            "React",
            "Tailwind CSS",
            "Bun",
            "Elysia",
            "PostgreSQL",
            "Prisma"
          ]
        },
        {
          "name": "FuelTech Game Bridge",
          "scope": "Windows prototype · Game telemetry",
          "description": "Bridge between Forza Horizon 6 telemetry and the FuelTech FTManager Project CARS interface. Converts RPM, speed, gear, and pedal data for a standalone bench dashboard disconnected from vehicle actuators.",
          "stack": [
            "Go",
            "UDP",
            "Shared memory",
            "Windows",
            "Unit tests"
          ]
        },
        {
          "name": "CSRC",
          "scope": "Multi-organization SaaS",
          "description": "Platform for organizing motorsport events, with registration, tickets, and geographic data management. Combines a web application and services connecting participants with organizers.",
          "stack": [
            "TypeScript",
            "React",
            "REST API",
            "PostgreSQL/PostGIS",
            "Docker"
          ]
        },
        {
          "name": "Synechat",
          "scope": "Real-time communication",
          "description": "Web and desktop community platform for messaging, voice, and media sharing, built on a distributed TypeScript architecture.",
          "stack": [
            "TypeScript",
            "React",
            "Electron",
            "PostgreSQL",
            "Redis"
          ]
        },
        {
          "name": "BeamRP",
          "scope": "Multiplayer platform",
          "description": "Role-play ecosystem integrating game rules, mission data, and a web interface running inside the simulator.",
          "stack": [
            "Lua",
            "TypeScript",
            "React",
            "Vite",
            "Integrations"
          ]
        }
      ],
      "education": [
        {
          "school": "UNINTER Centro Universitário Internacional",
          "degree": "Bachelor's Degree in Computer Engineering",
          "period": "2017 - 2021",
          "activities": "PBL - Analysis of heart rate applications, Parking sensor"
        },
        {
          "school": "SENAI",
          "degree": "IT Technician",
          "period": "2015 - 2016",
          "activities": "Programming and Computer Maintenance - General"
        }
      ],
      "certifications": [
        {
          "name": "ISO 14001:2015",
          "issuer": "Universidade ePharma",
          "date": "Sep 2022",
          "link": "https://drive.google.com/file/d/1xnu9ZxF4FMfdzzto8wOl4EY98dH3cuuQ/view"
        },
        {
          "name": "ATDD, BDD, TDD Guide",
          "issuer": "Prime Control",
          "date": "Dec 2021",
          "link": "https://drive.google.com/file/d/1WbAJIEKY0jgt4ouUoO7Nd06pVWYogYI8/view"
        },
        {
          "name": "Advanced Test Automation with Robot Framework",
          "issuer": "Udemy",
          "date": "Nov 2021",
          "link": "https://udemy-certificate.s3.amazonaws.com/image/UC-f04e8296-5719-49c3-a8b2-1ccd604e2b06.jpg"
        },
        {
          "name": "Python Programming from Basic to Advanced",
          "issuer": "Geek University",
          "date": "Jul 2021",
          "link": "https://udemy-certificate.s3.amazonaws.com/image/UC-30483cdb-f347-49e9-8d1c-d5634cfc56f0.jpg?v=1625581534000"
        },
        {
          "name": "Basic Test Automation with Robot Framework",
          "issuer": "Udemy",
          "date": "Oct 2020",
          "link": "https://udemy-certificate.s3.amazonaws.com/image/UC-fe2e76d3-e664-4bbb-8ec7-8a351d0eefbd.jpg?v=1602263659000"
        },
        {
          "name": "Memory Game to Aid People with Memory Difficulties or Alzheimer's",
          "issuer": "CONTECC 2019",
          "date": "Jul 2019",
          "link": "https://www.confea.org.br/midias/uploads-imce/Contecc2019/El%C3%A9trica/JOGO%20DA%20MEMORIA%20PARA%20AUXILIO%20DAS%20PESSOAS%20COM%20DIFICULDADE%20DE%20MEMORIA%20OU%20MAL%20DE%20ALZHEIMER.pdf"
        },
        {
          "name": "Pilot Study of Heart Rate Measurement Through Smartphone Applications",
          "issuer": "SEB - Biomedical Engineering Symposium",
          "date": "Aug 2018",
          "link": "https://drive.google.com/file/d/1zKoDsSA9Cz609lFLcmY2U1iOApY7GVEy/view"
        }
      ],
      "publications": [
        {
          "title": "Multidisciplinary Engineering Vol. 2",
          "publisher": "Editora Pascal",
          "date": "Sep 10, 2020",
          "description": "Participation in Chapter 12 of the book, presenting a compilation of projects from different engineering fields.",
          "link": "https://editorapascal.com.br/2020/09/10/livro-engenharia-multidisciplinar-vol-02/"
        },
        {
          "title": "Memory Game to Aid People with Memory Difficulties or Alzheimer's",
          "publisher": "CONTECC 2019",
          "date": "Jul 2, 2019",
          "description": "This article presents a project developed as a Problem-Based Learning (PBL) project in the fourth semester of the Computer Engineering course at UNINTER. It consists of prototyping a device based on the Genius game, which tests the player's cognitive abilities, to be used as an aid in treating memory dysfunctions or Alzheimer's. The system developed is based on the Arduino platform and reproduces the operation of the Genius game, with modifications that include a new mechanical design and a display for showing messages. The results present tests of the built prototype indicating the possibility of its use for memorization exercises.",
          "link": "https://drive.google.com/file/d/0B4urygqFd5wKZzFObzYzbjVsMlpBby1ERWlGTFNDaW1sZ0lZ/view?resourcekey=0-lqXpDjMlvgX8_2Bx7lEGLA"
        }
      ]
    }
  }
} satisfies Record<Language, Translation>;
