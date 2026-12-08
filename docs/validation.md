# Auditoria final do portfólio

Data: 8 de dezembro de 2026. Domínio auditado: **https://kau.one**. Versão funcional: `2d91c263f4f79ea780f0aedeb7d15fbade08d719`, publicada na main e confirmada no domínio pelo asset `index-D-46Qntp.js`. Este relatório substitui os resultados preliminares locais. Atualizações posteriores somente de documentação não alteram a aplicação auditada.

Evidência resumida e legível por máquina: [audit-evidence-2026-12-08.json](audit-evidence-2026-12-08.json). Layout aprovado preservado; não houve redesign ou mudança de arquitetura nesta auditoria.

## GitHub Actions: execução real

[Workflow Portfolio quality — execução 48010611772](https://github.com/KauamCosta/KauamCosta/actions/runs/48010611772), disparada por push na main, SHA `2d91c263f4f79ea780f0aedeb7d15fbade08d719`.

- Resultado: **completed / success**.
- Início: 07:26:13 UTC; conclusão registrada às 07:28:27 UTC.
- Ambiente configurado: ubuntu-latest, Node.js 22 e pnpm 10.32.1.
- Instalação com lockfile, lint, typecheck, build, instalação dos três navegadores, Playwright e upload de artefatos: todos success, confirmados pela API de jobs.
- Logs reais: **90 passed (1.2m), 2 skipped**. Os dois skips são capturas redundantes em Firefox e WebKit; nenhum teste funcional foi ignorado.
- Artefato `portfolio-quality-evidence`, ID `16145985293`, 7.849.487 bytes, disponível e não expirado na consulta. Retenção configurada: 14 dias. Disponível na página do workflow acima.

A execução anterior [48010162754](https://github.com/KauamCosta/KauamCosta/actions/runs/48010162754), SHA `88c9077`, também concluiu com sucesso e 90 testes aprovados. A antiga declaração de que o CI remoto não havia executado foi removida.

## Validações locais e no domínio publicado

| Ambiente | Resultado final | Duração | Falhas | Flaky |
| --- | --- | --- | --- | --- |
| Local, build de produção | 90 passed, 2 skipped | 38,3 s | 0 | 0 |
| Produção, https://kau.one | 90 passed, 2 skipped | 44,1 s | 0 | 0 |
| GitHub Actions, Linux/Node 22 | 90 passed, 2 skipped | 1,2 min na suíte | 0 | 0 |

Local: Windows, Node.js 26.14.0, pnpm 10.32.1, Playwright 1.65.2. Lint, typecheck e build foram executados novamente após as correções e passaram. `git diff --check` passou.

A mesma suíte executa em Chromium, Firefox, WebKit e mobile Chromium com perfil iPhone 13. O domínio foi configurado por PLAYWRIGHT_BASE_URL; nenhum servidor local foi usado na rodada de produção. Os testes cobrem:

- Página, conteúdo profissional, cargos e contexto das métricas.
- PT/EN por acesso direto e atualização da página, troca e persistência do idioma, preferência do navegador e fallback em inglês.
- Temas claro/escuro, persistência e controles com armazenamento bloqueado.
- Navegação por teclado, links de seção, abertura de estudos de caso e conteúdo PT sem JavaScript.
- Responsividade em 360, 768 e 1440 px, sem overflow horizontal nos cenários executados.
- Downloads reais PT/EN: resposta 200, MIME application/pdf, assinatura %PDF-, evento de download do navegador, nome de arquivo e SHA-256 idêntico ao PDF aprovado.
- Contato autorizado, imagem local do LinkedIn e status atualizado do Personal AI Agent.
- Metadados localizados, canonical, hreflang, JSON-LD e arquivos de descoberta.
- Console: nenhuma ocorrência de pageerror ou console.error nas páginas monitoradas pela fixture. Nenhuma falha de hidratação observada na suíte.

## SEO e recursos em produção

| Recurso | Resultado observado |
| --- | --- |
| / | 200, inglês estático, canonical /en; preferência de idioma aplicada no cliente |
| /pt | 200, HTML pt-BR e conteúdo português presentes na resposta |
| /en | 200, HTML en e conteúdo inglês presentes na resposta |
| /pt/ e /en/ | Resolução para a URL sem barra final, conteúdo correto, resposta final 200 |
| robots.txt | 200, text/plain, Allow: / e referência correta ao sitemap |
| sitemap.xml | 200, application/xml, URLs raiz, /pt e /en |
| Canonical | https://kau.one/pt e https://kau.one/en conforme o idioma |
| Hreflang | pt, en e x-default recíprocos; x-default aponta à raiz |
| Open Graph | Título, descrição, locale, URL e imagem por idioma confirmados |
| Twitter Cards | summary_large_image e conteúdo localizado presentes |
| JSON-LD | ProfilePage com mainEntity Person e sameAs LinkedIn/GitHub |
| og-pt.png e og-en.png | 200, MIME image/png e assinatura PNG válida |
| Foto profissional WebP | 200, 7.972 bytes, correspondendo ao arquivo local |

Hospedagem identificada pelos headers: Netlify. HTML e recursos consultados retornaram `public,max-age=0,must-revalidate`; nenhuma mudança de cache ou configuração da hospedagem foi necessária para corrigir rotas.

## Currículos definitivos e contato

Os documentos de 08/12/2026 foram confirmados explicitamente pelo proprietário. O arquivo PT mais recente, originalmente com sufixo (1), foi copiado para o nome público esperado. O conteúdo dos PDFs não foi alterado. As duas páginas de cada idioma foram extraídas e renderizadas para revisão; não foram encontrados placeholders, texto fora da página ou campos pessoais não autorizados como telefone/endereço residencial.

| Arquivo em produção | HTTP/MIME | Bytes | SHA-256 verificado |
| --- | --- | --- | --- |
| /resumes/Kauam_Costa_Curriculo_PT.pdf | 200 / application/pdf | 66.936 | 9ce380e4b6c6463c6490a0005359b761d2ac8da65d850833a23128a23aa1a196 |
| /resumes/Kauam_Costa_Resume_EN.pdf | 200 / application/pdf | 65.214 | 19594bb4ef38934ac29d7f207cfdfa7c668b387a6031d240bd830a6c807dcd5c |

O botão principal escolhe o PDF do idioma ativo e ambos os idiomas permanecem disponíveis. Todos os quatro projetos de navegador validaram os downloads reais.

E-mail autorizado: `kauamcosta9@gmail.com`, publicado como link mailto. A imagem foi obtida do perfil público LinkedIn `br.linkedin.com/in/kauamcosta/en` e armazenada em `public/images/kauam-professional.webp`, sem depender da URL temporária do LinkedIn. Fonte disponível: 200 × 200 px, sem ampliação artificial.

README: inglês como apresentação principal e português em bloco expansível. Documentação técnica permanece em docs/portfolio.md.

## Conteúdo do Personal AI Agent

O texto antigo “sem bot em produção” foi substituído por **piloto privado implantado / deployed private pilot**. A revisão consultou registros locais de implantação e homologação de novembro de 2026, posteriores ao README desatualizado do projeto: Telegram, painel administrativo e lembretes tiveram aceite registrado.

A integração Ollama existe no código, mas inferência real depende da configuração do piloto e não foi revalidada nesta auditoria. Não houve acesso ou alteração da infraestrutura privada do agente, nem publicação de endereços internos, identificadores operacionais ou credenciais. Essa descrição não afirma disponibilidade pública ou uma checagem de saúde do piloto em tempo real.

## Acessibilidade

axe-core executado com tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22a e wcag22aa: **zero violações** nos cenários PT/EN, claro/escuro, em Chromium, Firefox, WebKit e mobile, com estudo de caso aberto.

A inspeção detalhada do Lighthouse revelou incompatibilidade entre texto visível e nome acessível na logo e no seletor de idioma, apesar da nota 100. Os aria-labels foram corrigidos para incluir Kauam Costa e PT/EN. A suíte foi ampliada para incluir as regras A das versões 2.1/2.2, e os checks foram repetidos. No Lighthouse final, label-content-name-mismatch passou (score 1).

Esses testes não certificam conformidade WCAG integral. Leitor de tela, zoom avançado, controle por voz e dispositivos físicos continuam recomendados para revisão manual.

## Lighthouse em produção

Lighthouse 13.7.0, HeadlessChrome 159, Windows. URL: **https://kau.one/en**, versão final com rótulos corrigidos. Medições de laboratório, uma execução por perfil, com throttling simulado; não são métricas de campo ou percentis CrUX.

| Perfil | Performance | Acessibilidade | Boas práticas | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile | 99 | 100 | 100 | 100 | 1,8 s | 1,8 s | 0 ms | 0,023 |
| Desktop | 100 | 100 | 100 | 100 | 0,5 s | 0,5 s | 0 ms | 0,011 |

Horários UTC: mobile 07:27:08; desktop 07:27:16. Mobile: 412 × 823, DPR 1,75, RTT 150 ms, throughput 1.638,4 Kbps, CPU 4×. Desktop: 1350 × 940, DPR 1, RTT 40 ms, throughput 10.240 Kbps, CPU 1×.

Os relatórios HTML e JSON completos estão em artifacts/production/lighthouse-mobile e lighthouse-desktop. Executados no mesmo computador usado pela suíte; concorrência e variações de rede/cache podem afetar resultados. INP de campo não foi coletado. Não foi feita captura DevTools dedicada; a evidência de performance é a execução Lighthouse.

## Links e evidências

Os nove destinos únicos de certificados e publicações responderam HTTP 200. HTTP 200 em Google Drive não prova que todos os visitantes tenham permissão de download. LinkedIn pode exigir autenticação; o perfil público regional foi acessível durante a coleta da foto. Os links internos apontam a IDs existentes e os links externos usam HTTPS e noreferrer.

Artefatos locais, não versionados:

- playwright-report/index.html e artifacts/local-playwright-results.json: rodada local final.
- artifacts/production/playwright-report/index.html e playwright-results.json: rodada final no domínio.
- artifacts/production/chromium-dark.png, chromium-light.png, mobile-dark.png e mobile-light.png: screenshots completos reais de produção.
- artifacts/production/lighthouse-mobile.html/.json e lighthouse-desktop.html/.json: relatórios completos.
- artifacts/external-links.json: respostas dos certificados/publicações.
- artifacts/resume-review/: revisão visual dos PDFs; cópia da fonte da foto em artifacts/linkedin-profile-source.jpg.

Os resultados resumidos, hashes, horários e referências de CI são versionados em audit-evidence-2026-12-08.json. Relatórios HTML do Playwright e evidências da execução Linux também estão no artefato do GitHub Actions.

## Pendências e melhorias opcionais

Não restam pendências bloqueantes dos itens solicitados. Recomendações:

1. Fornecer o original da foto do LinkedIn em resolução maior para melhorar a nitidez no desktop. A imagem atual é a mesma do perfil público, limitada a 200 × 200 px.
2. Realizar revisão manual com leitor de tela/controle por voz e medir Core Web Vitals em tráfego real. Os resultados automatizados não substituem essas verificações.
3. Se houver interesse em otimizar além dos 99/100 atuais, avaliar fontes locais: o Lighthouse estimou 790 ms de oportunidade em render blocking no mobile e 250 ms no desktop. São estimativas, não ganhos medidos. O JavaScript não utilizado apontou economia temporal de 0 ms; não foi feita refatoração por esse alerta.
4. Screenshots sanitizados e links públicos de estudos de caso continuam opcionais. Nenhum dado privado foi usado para preencher esses campos.

Não foi alterada a configuração de branch protection. O CI está executando e aprovou a versão funcional; exigir seu sucesso antes de novos pushes/merges depende da política de proteção do repositório.

## Ajuste posterior: currículo, estabilidade bilíngue e foto

Após revisão visual do proprietário, o download foi consolidado em um controle de tamanho estável: botão com ícone/PDF e seletor PT/EN. O idioma do arquivo pode ser escolhido independentemente; trocar o idioma do site redefine o seletor para o idioma correspondente. Os links duplicados foram removidos da Hero e do Contato.

A Hero reserva o espaço da maior tradução por meio de sobreposição em CSS Grid, sem altura fixa, recorte ou redução da tipografia. Testes nos quatro projetos de navegador confirmam diferença máxima de 1 px na altura da Hero, posição da foto e posição/largura do controle de currículo entre PT/EN, em 360, 768 e 1440 px.

A imagem pública do LinkedIn de 200 × 200 px foi substituída pela cópia local anterior de 460 × 460 px após constatação de perda de nitidez. O caminho público permanece /images/kauam-professional.webp; o arquivo foi restaurado sem ampliação artificial.

Validação local após o ajuste: lint, typecheck e build aprovados; **98 testes passaram, 2 capturas redundantes ignoradas**, em 47,8 s. Inclui axe nos dois temas e idiomas, downloads e seleção independente do PDF, além da nova verificação geométrica de estabilidade. Os relatórios Lighthouse e a auditoria de 90 testes acima são evidências históricas da versão 2d91c26 e não foram atribuídos a este ajuste visual.

Verificação pós-publicação deste ajuste em https://kau.one: os oito cenários de estabilidade bilíngue e seleção independente do PDF passaram nos quatro projetos de navegador. O navegador também confirmou a foto com largura natural de 460 px e os novos assets publicados.

## Refinamento da hierarquia e menu próprio

A Hero passou a ter apenas projetos e currículo. Contato foi mantido na navegação principal; LinkedIn/GitHub ficam em Contato como links discretos. O select nativo e o rótulo PDF foram removidos. O botão de download usa o idioma do site; sua seta abre um menu próprio com downloads diretos em português e inglês, navegação por setas/Home/End, Escape e fechamento ao sair/clicar fora.

Lint, typecheck e build aprovados; **98 testes locais passaram e 2 capturas redundantes foram ignoradas**, em 45,7 s. O axe foi executado com o menu aberto nos dois temas/idiomas. O teste de estabilidade da Hero permanece aprovado em 360, 768 e 1440 px. A foto de 460 × 460 px foi preservada.
