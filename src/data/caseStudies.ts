import { translations, type Language } from './profileData';

export interface CaseStudy {
  name: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  contribution: string;
  architecture: string;
  challenges: string;
  quality: string;
  result?: string;
  status: string;
  stack: readonly string[];
  screenshots?: { src: string; alt: string }[];
  links?: { label: string; href: string }[];
}

// Editorial evidence and limitations are recorded in docs/content-evidence.md.
const details: Record<Language, Record<string, Pick<CaseStudy, 'problem' | 'solution' | 'architecture' | 'challenges' | 'quality' | 'status'>>> = {
  pt: {
    DocHub: { problem: 'Reunir a rotina clínica sem misturar dados de diferentes clínicas.', solution: 'Gestão de pacientes, profissionais, agenda e documentos com permissões por clínica e papel.', architecture: 'Frontend React e API Bun/Elysia, com PostgreSQL e Prisma. Arquivos privados passam por autorização na API.', challenges: 'Isolamento multi-tenant, integridade dos registros e acesso a documentos sensíveis.', quality: 'Testes de API, permissões, documentos e fluxos clínicos; banco temporário isolado para testes.', status: 'Em desenvolvimento' },
    'Personal AI Agent': { problem: 'Automatizar tarefas pessoais com controle sobre usuários, dados e ações do agente.', solution: 'Integração com Telegram, ferramentas autorizadas por operação, auditoria e tarefas persistentes.', architecture: 'TypeScript, Node.js, Fastify, PostgreSQL/Prisma e Redis/BullMQ; criptografia AES-256-GCM e integração implementada com Ollama. O uso de inferência real depende da configuração do piloto.', challenges: 'Isolar usuários, proteger credenciais e exigir revisão humana nas operações sensíveis.', quality: 'Testes automatizados de integração Telegram, identidade, permissões, agendamento e jobs persistentes.', status: 'Piloto privado implantado · em evolução' },
    'CSRC Store': { problem: 'Conectar catálogo, estoque, pedidos e pré-venda de produtos físicos.', solution: 'Aplicação full-stack com variações de produtos e área do comprador.', architecture: 'Monorepo TypeScript, React, Bun/Elysia e PostgreSQL com Drizzle.', challenges: 'Coerência entre disponibilidade de estoque e regras de pedidos e pré-venda.', quality: 'Suíte Playwright para fluxos E2E, além de testes de integração e regras de negócio.', status: 'Projeto próprio · evolução contínua' },
    CSRC: { problem: 'Organizar eventos, inscrições e ingressos entre participantes e organizadores.', solution: 'Plataforma SaaS multi-organização com informações geográficas.', architecture: 'Aplicação Web e API REST, PostgreSQL/PostGIS e Docker.', challenges: 'Separar organizações e conectar regras de eventos, inscrições e ingressos.', quality: 'Validação de regras de negócio e isolamento entre organizações como foco de qualidade; resultados de execução não publicados.', status: 'Projeto próprio · evolução contínua' },
    'Bolsa Radar': { problem: 'Reunir informações financeiras para análise de ativos e simulação de carteiras.', solution: 'Cotações, séries históricas, indicadores e visualização de dados em uma aplicação full-stack.', architecture: 'React, Bun/Elysia, PostgreSQL e Prisma, com lógica de domínio separada.', challenges: 'Consistência dos dados financeiros e das regras de carteiras e indicadores.', quality: 'Testes de domínio e rotinas de validação de API, integração, carteiras e acessibilidade.', status: 'Projeto próprio · evolução contínua' },
    Synechat: { problem: 'Integrar mensagens, voz e mídia em aplicações Web e Desktop.', solution: 'Plataforma de comunicação em tempo real para comunidades.', architecture: 'Arquitetura TypeScript distribuída, React e Electron, com PostgreSQL e Redis.', challenges: 'Sincronização de estado e comportamento consistente entre clientes.', quality: 'Testes no SDK para voz, gateway, HTTP e OAuth; testes de comportamento na aplicação Web.', status: 'Projeto próprio · evolução contínua' },
    'FuelTech Game Bridge': { problem: 'Adaptar telemetria de jogos à interface Project CARS do FTManager.', solution: 'Conversão em tempo real de RPM, velocidade, marcha e pedais para um painel de bancada.', architecture: 'Go com adaptadores de entrada UDP e saída por memória compartilhada no Windows.', challenges: 'Mapear protocolos e unidades sem preencher campos que a origem não fornece.', quality: 'Testes unitários dos pacotes Forza, da codificação Project CARS e da memória compartilhada. Validação física limitada a uma configuração Windows.', status: 'Protótipo Windows · uso em bancada' },
    BeamRP: { problem: 'Conectar regras e eventos de um simulador a uma experiência multiplayer.', solution: 'Integração entre lógica de jogo, missões e interface Web embarcada.', architecture: 'Lua no ecossistema de jogo; TypeScript, React e Vite na interface.', challenges: 'Comunicação entre o runtime do jogo e o estado da interface Web.', quality: 'Integração entre jogo e UI como foco de validação. Não há resultados de testes publicados neste portfólio.', status: 'Projeto colaborativo · em desenvolvimento' },
  },
  en: {
    DocHub: { problem: 'Bring clinic workflows together while keeping each clinic’s data separate.', solution: 'Patient, practitioner, scheduling, and document management with clinic- and role-based permissions.', architecture: 'React frontend and Bun/Elysia API with PostgreSQL and Prisma. Private files require API authorization.', challenges: 'Multi-tenant isolation, record integrity, and access to sensitive documents.', quality: 'API, permission, document, and clinical workflow tests with an isolated temporary test database.', status: 'In development' },
    'Personal AI Agent': { problem: 'Automate personal tasks while retaining control over users, data, and agent actions.', solution: 'Telegram integration, operation-level tool authorization, auditing, and persistent tasks.', architecture: 'TypeScript, Node.js, Fastify, PostgreSQL/Prisma, and Redis/BullMQ; AES-256-GCM encryption and an implemented Ollama integration. Live inference depends on the pilot configuration.', challenges: 'User isolation, credential protection, and human review for sensitive operations.', quality: 'Automated tests for Telegram integration, identity, permissions, scheduling, and persistent jobs.', status: 'Deployed private pilot · ongoing development' },
    'CSRC Store': { problem: 'Connect product catalog, inventory, orders, and pre-orders.', solution: 'Full-stack application with product variants and a customer area.', architecture: 'TypeScript monorepo with React, Bun/Elysia, and PostgreSQL through Drizzle.', challenges: 'Keep inventory availability consistent with order and pre-order rules.', quality: 'Playwright E2E suite alongside integration and business rule tests.', status: 'Own project · ongoing development' },
    CSRC: { problem: 'Manage events, registrations, and tickets for participants and organizers.', solution: 'Multi-organization SaaS platform with geographic information.', architecture: 'Web application and REST API with PostgreSQL/PostGIS and Docker.', challenges: 'Organization boundaries and connected event, registration, and ticket rules.', quality: 'Business rules and organization isolation are quality priorities; execution results are not published.', status: 'Own project · ongoing development' },
    'Bolsa Radar': { problem: 'Bring financial information together for asset analysis and portfolio simulation.', solution: 'Quotes, historical series, indicators, and data visualization in a full-stack application.', architecture: 'React, Bun/Elysia, PostgreSQL, and Prisma with separate domain logic.', challenges: 'Consistency of financial data, portfolio rules, and indicators.', quality: 'Domain tests and validation scripts for APIs, integrations, portfolios, and accessibility.', status: 'Own project · ongoing development' },
    Synechat: { problem: 'Integrate messaging, voice, and media across Web and Desktop clients.', solution: 'Real-time communication platform for communities.', architecture: 'Distributed TypeScript architecture with React, Electron, PostgreSQL, and Redis.', challenges: 'State synchronization and consistent behavior across clients.', quality: 'SDK tests for voice, gateway, HTTP, and OAuth; Web application behavior tests.', status: 'Own project · ongoing development' },
    'FuelTech Game Bridge': { problem: 'Adapt game telemetry to the FTManager Project CARS interface.', solution: 'Real-time conversion of RPM, speed, gear, and pedal data for a bench dashboard.', architecture: 'Go adapters for UDP input and Windows shared-memory output.', challenges: 'Map protocols and units without fabricating fields unavailable at the source.', quality: 'Unit tests for Forza packets, Project CARS encoding, and shared memory. Physical validation is limited to one Windows setup.', status: 'Windows prototype · bench use' },
    BeamRP: { problem: 'Connect simulator rules and events with a multiplayer experience.', solution: 'Integration of game logic, missions, and an embedded Web interface.', architecture: 'Lua in the game ecosystem; TypeScript, React, and Vite in the interface.', challenges: 'Communication between the game runtime and Web interface state.', quality: 'Game-to-UI integration is a validation priority. No test execution results are published in this portfolio.', status: 'Collaborative project · in development' },
  },
};

export function caseStudies(language: Language): CaseStudy[] {
  const existing = translations[language].profile.projects;
  const ordered = ['DocHub', 'Personal AI Agent', 'CSRC Store', 'CSRC', 'Bolsa Radar', 'Synechat', 'FuelTech Game Bridge', 'BeamRP', 'Oficina ERP', 'KMS Estoque', 'kau games'];
  return ordered.map((name) => {
    const source = existing.find((project) => project.name === (name === 'DocHub' ? 'Trackmed' : name));
    const detail = details[language][name];
    return {
      name,
      category: source?.scope ?? (language === 'pt' ? 'Agente pessoal de IA' : 'Personal AI agent'),
      description: source?.description ?? (language === 'pt' ? 'Agente pessoal com Telegram, controle de acesso, auditoria e processamento de tarefas persistentes.' : 'Personal agent with Telegram, access control, auditing, and persistent task processing.'),
      stack: source?.stack ?? ['TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'Redis', 'Ollama'],
      contribution: language === 'pt' ? 'Desenvolvimento e integração de software em projeto próprio' + (name === 'BeamRP' ? ' colaborativo.' : '.') : 'Software development and integration in ' + (name === 'BeamRP' ? 'a collaborative personal project.' : 'my own project.'),
      ...(detail ?? {
        problem: source!.scope,
        solution: source!.description,
        architecture: source!.stack.join(' · '),
        challenges: language === 'pt' ? 'Integrar os fluxos de domínio com a interface e a persistência.' : 'Connect domain workflows with the interface and persistence.',
        quality: language === 'pt' ? 'Sem resultados de execução de testes publicados.' : 'No test execution results published.',
        status: language === 'pt' ? 'Projeto próprio · em desenvolvimento' : 'Own project · in development',
      }),
    };
  });
}
