# Rafaela Makeup & Beauty

Vitrine de maquiagem profissional em Bezerros, PE. O objetivo é apresentar trabalhos reais e transformar visitas em pedidos de orçamento pelo WhatsApp.

[Visitar o site](https://rafaela-makeup.vercel.app) · [Documentação](docs/README.md) · [Acompanhar melhorias](https://github.com/pethersonzada/rafaela-makeup/issues)

## Desenvolvimento

Next.js 16 (App Router), React 19, TypeScript e Tailwind CSS 4. O CI utiliza Node.js 26; use a mesma versão para reproduzir as verificações.

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para validar uma alteração:

```bash
npm run lint
npm run build
npm run typecheck
```

A compilação precisa de acesso às fontes utilizadas por `next/font/google`. O CI também executa auditoria de dependências e testes no Chromium em 360, 390, 768 e 1440px.

## Estrutura e manutenção

- `src/app/`: página inicial, layout, metadados e rotas de indexação.
- `src/components/`: seções comerciais e navegação.
- `src/lib/content.ts`: textos, serviços, perguntas frequentes e galeria.
- `src/config/site.ts`: contatos, domínio e mensagens de WhatsApp.
- `src/styles/theme.css`: tokens de cor e tipografia.
- `public/`: fotos WebP e imagem Open Graph.
- `scripts/smoke.mjs`: verificações de navegador.
- `docs/`: documentação de produto, técnica e operacional.

As fotos são referenciadas por caminhos explícitos, por exemplo `/maquiagem-casamento-civil.webp`. Para adicionar uma imagem, coloque a versão otimizada em `public/`, registre a autorização e preencha o caminho e texto alternativo em `content.ts`.

O WhatsApp recebe uma mensagem predefinida conforme a origem do botão e, nos serviços, o título selecionado. O site não confirma disponibilidade, valores ou reservas automaticamente. Depoimentos aparecem apenas quando há relatos cadastrados; usar somente relatos autorizados.

## Documentação e contribuição

- [Índice de documentação](docs/README.md)
- [Diretrizes de design existentes](DESIGN.md)
- [Qualidade e critérios de aceite](docs/QUALIDADE.md)
- [Contribuição e governança](CONTRIBUTING.md)
- [Operação e incidentes](docs/OPERACAO.md)

As propostas de conversão, galeria interativa e métricas estão documentadas separadamente do estado atual. A Vercel recebe a publicação da branch de produção; valide os links, os dados comerciais e a autorização das fotos antes de publicar alterações.

Commits são manuais, com autoria e committer confirmados e mensagens em português claro. GitHub Actions executa apenas verificações, sem gerar commits. Não reescrever o histórico sem autorização específica.
