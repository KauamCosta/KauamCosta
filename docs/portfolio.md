# Kauam Costa — Quality Engineering portfolio

Documentação técnica do portfólio em React 19, TypeScript e Vite.

## Validação local

Requer Node.js 22 e pnpm 10.32.1, fixado em packageManager. Se o pnpm global for diferente, use `npx pnpm@10.32.1` no lugar de `pnpm`.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium firefox webkit
pnpm lint
pnpm typecheck
pnpm build
pnpm test
pnpm test:report
```

`pnpm dev` abre o Vite. Para validar HTML estático e SEO, use o build:

```sh
pnpm preview --host 127.0.0.1 --port 4173
# Em outro terminal:
pnpm audit:performance
pnpm audit:links
```

Abra http://127.0.0.1:4173, /pt e /en. Os testes iniciam o preview se a porta estiver livre. Screenshots ficam em artifacts/, relatório HTML em playwright-report/, falhas com screenshots e traces em test-results/.

## Arquitetura e conteúdo

- `src/data/profileData.ts`: conteúdo bilíngue, cargos oficiais, experiência, formação, certificações, publicações e descrições de projetos.
- `src/data/portfolio.ts`: identidade, indicadores tipados, experiência em QA calculada desde setembro de 2019 e competências com contextos de aplicação.
- `src/data/caseStudies.ts`: detalhes tipados de estudos de caso, com resultados, screenshots e links opcionais.
- `UserProfile`: composição da página e idioma. Marca, controles, timeline e identidade visual original reaproveitados.
- `ProjectCaseStudy`: details/summary nativos, funcionais sem JavaScript.
- `ResumeDownload`: arquivo principal pelo idioma e alternativas somente quando disponíveis.
- `entry-server.tsx` e `scripts/prerender.ts`: HTML estático da mesma árvore React. Sem servidor SSR em produção ou mudança de framework.
- `src/lib/seo.ts`: metadados compartilhados no build e na troca de idioma.

O build gera index.html, pt.html, en.html, pt/index.html, en/index.html, robots e sitemap. A raiz tem inglês estático e aplica a preferência salva ou o idioma do navegador após hidratação. URLs explícitas /pt e /en prevalecem; o seletor grava a preferência e atualiza a URL. Idiomas não suportados usam inglês. Storage bloqueado não impede os controles. A chave de tema existente theme-v2 foi preservada.

Domínio confirmado: https://kau.one. VITE_SITE_URL pode substituir a origem em outros ambientes. Canonical, hreflang, Open Graph, Twitter Cards e JSON-LD Person/ProfilePage são localizados. Imagens sociais não exibem resultados fictícios de pipeline. Para regenerar: `pnpm exec tsx scripts/generate-social.ts`.

## Currículos e foto

Adicionar somente arquivos definitivos:

```text
public/resumes/Kauam_Costa_Curriculo_PT.pdf
public/resumes/Kauam_Costa_Resume_EN.pdf
public/images/kauam-professional.webp
```

O Vite detecta os arquivos ao iniciar dev/build. Reinicie o dev ou gere novo build depois de adicioná-los. Sem PDFs, não há links de download. A foto em public/images/kauam-professional.webp usa a cópia anterior de 460 × 460 px, restaurada após a versão pública do LinkedIn de 200 × 200 px apresentar perda de nitidez. Os PDFs definitivos de 08/12/2026 estão incluídos nos caminhos acima. Screenshots de projetos devem ser sanitizados e descritos nos dois idiomas.

## CI e promoção

.github/workflows/quality.yml instala com lockfile e executa lint, TypeScript, build e Playwright/axe em Chromium, Firefox, WebKit e mobile Chromium. Relatórios, traces e screenshots ficam como artefatos por 14 dias. Nenhum workflow de deploy estava versionado neste checkout; o novo workflow não publica nada.

Antes de promover, configure o job validate como check obrigatório na proteção da branch e condicione o deploy externo a esse check. Essas configurações remotas não foram alteradas. O host deve servir arquivos estáticos antes de fallback SPA; por exemplo, Nginx: `try_files $uri $uri/ $uri.html =404`. Validar /pt, /en, assets e metadados em homologação antes de aprovar produção. Hosts que sempre retornam o HTML raiz perdem o SEO localizado.

Consulte docs/content-evidence.md para fontes e pendências e docs/validation.md para resultados reais. axe e Lighthouse não certificam conformidade WCAG integral; recomenda-se revisão manual com leitores de tela e métricas de campo após publicação aprovada.

## Auditoria em produção

A mesma suíte pode executar contra um domínio real, sem iniciar servidor local:

```powershell
$env:PLAYWRIGHT_BASE_URL='https://kau.one'
pnpm test
Remove-Item Env:PLAYWRIGHT_BASE_URL
$env:AUDIT_URL='https://kau.one/en'
$env:AUDIT_OUTPUT_DIR='artifacts/production'
pnpm audit:performance
Remove-Item Env:AUDIT_URL,Env:AUDIT_OUTPUT_DIR
```

Os relatórios remotos ficam separados em artifacts/production. Os testes de download comparam o SHA-256 publicado com os PDFs aprovados no checkout e verificam o evento real de download do navegador. Use apenas o domínio que deseja auditar; a suíte navega, alterna preferências e baixa arquivos públicos, sem enviar formulários de contato.
