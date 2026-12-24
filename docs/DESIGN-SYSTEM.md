# Design system proposto

## Princípios
A fotografia real é o elemento principal. Interface discreta, legível, local e humana. Clareza de serviço antes de ornamentação. Um CTA primário por região. Evitar linguagem e componentes genéricos de landing pages de IA.

## Tokens atuais
| Uso | Valor atual |
|---|---|
| Fundo | `#f9f5f0` |
| Texto | `#30251f` |
| Superfície | `#f0e8df` |
| Texto secundário | `#75665d` |
| Marca | `#794f45` |
| Marca forte | `#563a33` |
| Destaque | `#a47761` |
| WhatsApp | `#206b51` |

Cores devem passar por medição de contraste com combinações reais, incluindo textos pequenos e fundos de foto. Não declarar conformidade WCAG antes dos testes.

## Tipografia
- **Inter** para corpo, navegação, serviços, FAQ, botões e formulários; corpo proposto 16–18px, line-height 1.5–1.7.
- **Playfair Display** apenas para títulos curtos de caráter editorial, sem itálico excessivo. H1 proposto 36–56px responsivo; H2 28–40px.
- Evitar uppercase com tracking grande em conteúdos essenciais; texto auxiliar não inferior a 14px sem justificativa e teste.
- Limitar comprimento de parágrafos a ~60–75 caracteres por linha em desktop.

## Componentes e estados
- Botão primário: “Consultar disponibilidade”; secundário: “Ver trabalhos”. Estado hover, foco visível, ativo e desabilitado quando aplicável.
- Galeria (implementada na issue #6, homologação pendente): filtros por ocasião, foto ampliável, legenda, Escape para fechar, foco restaurado ao disparador, setas de navegação acessíveis.
- Menu mobile: foco visível, `aria-expanded`, fechamento por Escape e ao navegar; verificar comportamento de foco.
- Formulário opcional de pré-orçamento: serviço, data e local; todos os campos opcionais exceto quando necessários para montar a mensagem; link WhatsApp sempre disponível.
- Feedback: transições curtas e funcionais, sem animações automáticas contínuas; respeitar `prefers-reduced-motion`.

## Critérios anti-AI-slop
Sem depoimentos inventados, números fictícios, fotos sintéticas apresentadas como clientes, ícones decorativos repetidos, carrossel automático, gradientes sem função, glassmorphism ou slogans vagos. Revisão humana da copy antes da publicação.

**Status:** tokens acima observados; a galeria recebeu filtros e ampliação; as demais escalas, componentes interativos e regras são propostas para implementação (issues #3, #6, #7).
