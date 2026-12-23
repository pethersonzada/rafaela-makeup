# DESIGN.md · Rafaela Makeup & Beauty

## Objetivo
Landing page editorial para converter visitantes em conversas de agendamento pelo WhatsApp. Fotografias reais de trabalhos lideram a experiência. Mobile first.

## Linguagem visual
- Elegância acolhedora: café profundo, creme, terracota; sem efeitos ornamentais desnecessários.
- Tipografia: Playfair Display nos títulos; Inter no corpo. Hierarquia e legibilidade acima de ornamentos.
- Grid: largura máxima 7xl; margens de 20px no celular e 32px em telas maiores.
- Ritmo: fotografias amplas, separação generosa entre seções e hierarquia consistente.
- CTA de WhatsApp é a conversão primária; links para portfólio e Instagram são secundários.
- Fotografias sem filtros agressivos; legendas visíveis sobre imagem.

## Tokens
Fonte da verdade: `src/styles/theme.css`. Fundos `--background` e `--surface`; texto `--foreground` e `--muted`; marca `--brand` e `--accent`.

## Acessibilidade e desempenho
- Foco visível; áreas de toque de pelo menos 44px.
- Conteúdo funcional sem hover; reduzir animações com prefers-reduced-motion.
- Imagens com `next/image`, sizes coerentes e foto principal prioritária.
- Verificar 375px, 768px e 1440px antes da publicação.

## Publicação
Desenvolver em branch, executar `npm run lint`, `npm run typecheck` e `npm run build` localmente. Integrar na main em lote para evitar builds redundantes na Vercel.
