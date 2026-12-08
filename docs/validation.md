# Validação da reformulação

Data: 8 de dezembro de 2026. Branch local: feat/quality-engineering-portfolio. Build de produção servido pelo Vite Preview em http://127.0.0.1:4173. Windows, Node.js 26.14.0 e pnpm 10.32.1. O CI está configurado para Node.js 22; essa execução remota ainda não ocorreu. Nenhum merge, push ou deploy realizado.

## Resultado dos checks

- Lint: aprovado, sem erros.
- TypeScript: aprovado, aplicação, configuração Vite, Playwright e scripts de auditoria tipados.
- Build: aprovado; HTML estático PT/EN e assets gerados.
- Playwright 1.65.2: 66 aprovados em 32,2 s; duas capturas redundantes ignoradas em Firefox/WebKit. Nenhum teste funcional ignorado.
- Projetos: Chromium, Firefox, WebKit e mobile Chromium com perfil iPhone 13. Viewports adicionais 360, 768 e 1440 px.
- axe-core: zero violações nas regras WCAG 2 A/AA, 2.1 AA e 2.2 AA verificadas, em PT/EN e claro/escuro, nos quatro projetos de navegador. Estudo de caso aberto durante a análise.
- Console: fixture monitora pageerror e console.error em cada teste com página; nenhum erro na rodada aprovada.
- HTML sem JavaScript: PT acessível e estudos de caso expansíveis nos quatro navegadores.
- Links: nove URLs únicas de certificados/publicações responderam HTTP 200. URL Confea corrigida. Links de seções têm destinos existentes. Links externos exigem HTTPS e proteção noreferrer.
- PDFs: indisponíveis, portanto nenhum download é publicado. O teste verifica downloads reais quando os arquivos estiverem presentes.
- Git diff --check: aprovado.

Relatório local: playwright-report/index.html. Traces/screenshots de falha: test-results/. A suíte final não teve falhas. Artefatos não são versionados; o CI publica os relatórios por 14 dias quando executado no GitHub.

## Lighthouse real

Lighthouse 13.7.0, HeadlessChrome 159, Windows. URL auditada: http://127.0.0.1:4173/en. Uma execução final por dispositivo, cache de navegador controlado pelo Lighthouse. Rede/CPU simuladas. Não são métricas de campo ou do domínio de produção.

| Perfil | Performance | Acessibilidade | Boas práticas | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile | 99 | 100 | 100 | 100 | 1,6 s | 1,6 s | 0 ms | 0,024 |
| Desktop | 100 | 100 | 100 | 100 | 0,5 s | 0,5 s | 0 ms | 0,005 |

Mobile: 412 × 823, DPR 1,75; RTT 150 ms, throughput 1.638,4 Kbps e CPU 4×. Desktop: 1350 × 940, DPR 1; RTT 40 ms, throughput 10.240 Kbps e CPU 1×. Relatórios finais em artifacts/lighthouse-mobile.html e artifacts/lighthouse-desktop.html, com JSON correspondente. Horários UTC: 06:06:52 e 06:07:00.

Na revisão, a opção preset da primeira implementação do runner não alterava a configuração da API; foi substituída pela configuração desktop oficial e a execução final confirmou formFactor desktop. Os valores acima vêm somente dos relatórios finais.

## Screenshots

- artifacts/chromium-dark.png e artifacts/chromium-light.png: desktop completo, temas escuro/claro.
- artifacts/mobile-dark.png e artifacts/mobile-light.png: mobile completo, temas escuro/claro.
- Capturas em inglês, motion reduzido, fontes e imagem carregadas, animações desativadas na captura. Arquivos PNG reais.

## Limites e próximos passos

- axe e Lighthouse não comprovam conformidade WCAG integral. Fazer revisão com leitor de tela, zoom, navegação manual e dispositivos reais.
- Fontes permanecem no Google Fonts; hospedagem local pode reduzir dependências de rede e variação de carregamento.
- Resultados dependem de hardware, cache e rede. Validar novamente em homologação e obter Core Web Vitals reais depois do deploy aprovado.
- Workflow configurado, mas não executado remotamente: nenhuma alteração foi enviada ao GitHub. Configurar validate como check obrigatório e vincular o deploy externo a ele antes da promoção.
- Hospedagem deve resolver /pt e /en para seus arquivos estáticos. Não substituir todas as rotas pelo HTML inglês da raiz.
- Conteúdo pendente: PDFs definitivos, foto atualizada, screenshots sanitizados, links públicos e contribuições individuais por projeto. Ver content-evidence.md.
- Evoluções úteis: case studies em páginas próprias quando houver mais evidências, auditoria periódica de links e fontes locais. Não é necessário migrar de framework.
