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
- **Manrope** como família principal para títulos, corpo, navegação, serviços, FAQ, botões e formulários. Corpo 16–18px, line-height 1.5–1.85 conforme contexto.
- **Playfair Display** reservada para assinaturas e pequenos acentos editoriais, não para todos os títulos. H1 fluido e compacto, H2 de peso 650 e tracking negativo moderado.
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

**Status:** tipografia principal Manrope implementada; galeria com composição assimétrica em desktop, serviços em linhas, FAQ em duas colunas, CTA final com alinhamento editorial, rodapé reestruturado. Validar em dispositivos reais antes de considerar a direção de arte homologada.


## Composição editorial
- Alternar módulos com ênfase fotográfica, listas em linhas e blocos de texto, evitando repetir grades de cartões.
- Manter leitura linear no mobile; assimetria somente a partir de breakpoints seguros.
- Evitar molduras e ornamentos sem função; contrastar fotografia, espaço negativo e escala tipográfica.
- A apresentação do trabalho deve preceder explicações longas e preservar acesso rápido ao WhatsApp.
- Toda alteração estrutural exige smoke tests, axe-core e capturas em 360, 390, 768 e 1440 px antes da publicação.
