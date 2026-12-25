# Qualidade e critérios de aceitação

## Comandos atuais
```bash
npm ci
npm run lint
npm run build
npm run typecheck
```
A workflow `.github/workflows/quality.yml` executa auditoria npm, lint, build, typecheck e smoke tests com Playwright, além de enviar screenshots como artefatos. O workflow inspecionado possui `permissions: contents: read` e **não contém `git commit` nem `git push`**. Testes automatizados são permitidos; commits automatizados, proibidos.

## Checklist por mudança
- [ ] Testar 360, 390, 768 e 1440px (CI); acrescentar 375 e 1024px na revisão manual; sem overflow ou elementos cobertos pelo botão flutuante.
- [ ] Navegação por Tab, Shift+Tab, Enter, Space e Escape; foco visível e ordem coerente.
- [ ] Contraste WCAG AA medido; zoom 200%; títulos e labels legíveis.
- [ ] `prefers-reduced-motion` respeitado; sem animação obrigatória para entender conteúdo.
- [ ] Fotos carregam, alt apropriado, dimensões estáveis e sem conteúdo não autorizado.
- [ ] WhatsApp abre com número e mensagem esperados em celular/desktop; Instagram aponta para perfil confirmado.
- [ ] Página inicial 200, robots 200, sitemap 200, rota inexistente 404; metadados Open Graph corretos.
- [ ] Verificar LCP, INP e CLS com ferramentas adequadas; metas de referência: LCP ≤2,5s, INP ≤200ms, CLS ≤0,1 no p75 quando houver amostra real.
- [ ] Nenhuma promessa comercial sem aprovação.
- [ ] Nenhum bot gera commit.

## Regressão da galeria (#6)
O smoke test cobre filtro Todas, Social e Noivas, abertura por teclado, foco inicial, navegação por setas e botões, mensagem de WhatsApp com o título da foto, fechamento por Escape e botão, retorno de foco e ausência de navegação para categorias com uma única foto. Captura o diálogo nas quatro larguras do CI. Validar manualmente leitor de tela, zoom, toque real e desempenho antes da publicação.

## Critério de pronto
Issue vinculada, mudança revisada, testes reproduzíveis, conteúdo aprovado, captura mobile/desktop, impacto de performance medido, plano de rollback e publicação autorizada.

## Auditorias automatizadas (#9 e #13)
O CI gera relatórios axe-core WCAG 2.0/2.1 A/AA em 360 e 1440px, incluindo menu mobile aberto e diálogo do portfólio, e um relatório Lighthouse mobile em ambiente local de produção. Os JSON ficam nos artefatos do workflow. Nesta primeira etapa, violações axe e pontuações Lighthouse são diagnósticas: não há limiar de pontuação nem aprovação automática de conformidade. Registrar a baseline, corrigir violações e só então definir gates de regressão. Falhas de execução continuam falhando o CI. Lighthouse de laboratório não substitui Core Web Vitals de campo nem testes manuais com leitor de tela. O workflow permanece somente leitura, sem commits ou push.

## Resumo de Lighthouse (#13)
O script `scripts/lighthouse-summary.mjs` extrai do JSON Lighthouse as pontuações de desempenho, acessibilidade, boas práticas e SEO, os valores de FCP, LCP, Speed Index, TBT e CLS, além das oito maiores oportunidades estimadas. Imprime os dados no log e grava `reports/lighthouse-summary.json` no artefato do CI. Um relatório incompleto falha o job; nenhuma nota arbitrária é usada como gate antes de estabelecer uma baseline. Os resultados são de laboratório e podem variar entre execuções. O teste de acessibilidade axe-core já bloqueia violações graves nos estados avaliados.

## Baseline de laboratório, 25/12/2026
Fonte: GitHub Actions [execução 51837544856](https://github.com/pethersonzada/rafaela-makeup/actions/runs/51837544856), Lighthouse 13.9.1, página inicial servida em `localhost:3000`, modo mobile. Pontuações: desempenho **100**, acessibilidade **100**, boas práticas **100**, SEO **100**. FCP **761 ms**, LCP **1.511 ms**, Speed Index **761 ms**, TBT **52 ms**, CLS **0**. O relatório não identificou oportunidades com economia estimada positiva. Esses números descrevem uma única execução sintética de CI, não a experiência de usuários reais. O resultado não permite concluir INP, p75 de campo, performance em conexões reais ou conformidade WCAG integral. Manter a issue #13 aberta até obter dados reais de produção e inspecionar JS, fontes e imagens. Não introduzir otimizações sem evidência de gargalo.
