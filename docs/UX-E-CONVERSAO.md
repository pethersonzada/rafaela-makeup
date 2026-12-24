# UX e conversão

## Problema
A página atual acumula nove seções, seis serviços, nove FAQs e CTAs repetidos. A galeria inicialmente não permitia ampliar fotos nem escolher uma ocasião. A implementação da issue #6 adiciona filtros, ampliação e CTA contextual; a hipótese de melhora ainda precisa de teste com visitantes. Isso aumenta a leitura e dificulta a decisão no celular. Hipótese a validar com testes, não conclusão quantitativa.

## Jornada-alvo
1. Chegada por busca ou compartilhamento: identificar “maquiagem profissional em Bezerros, PE”, ver foto real e CTA em até uma dobra.
2. Explorar: escolher entre ocasiões reais, visualizar fotos em detalhe e compreender o tipo de serviço.
3. Confiar: conhecer a profissional, verificar depoimentos autênticos autorizados e informações de atendimento.
4. Solicitar: selecionar serviço e, opcionalmente, data/local; abrir WhatsApp com texto útil.
5. Fechar: atendimento humano confirma disponibilidade, preço e condições. O site não declara reserva automática.

## Arquitetura de informação proposta
Hero (proposta + foto + CTA) → trabalhos reais com filtro → 3–4 categorias comerciais validadas → apresentação curta → como pedir orçamento (3 passos) → depoimentos verificados se existirem → 4–5 FAQs → CTA final. Reduzir duplicações sem esconder informações relevantes.

## Hipóteses testáveis
- H1: CTA “Consultar minha data” gera mais conversas qualificadas que “Quero agendar meu horário”.
- H2: galeria com filtros melhora descoberta de trabalhos relevantes.
- H3: menor densidade textual reduz abandono antes do contato.
- H4: mensagem pré-preenchida com ocasião e data melhora qualidade do primeiro contato.

## Teste de tarefa
Com 5 participantes que não conhecem a profissional: “Você tem uma formatura no próximo mês. Descubra se ela atende e inicie um pedido de orçamento.” Registrar conclusão, tempo, dificuldades, cliques errados e compreensão do serviço. Testar celular 360/375px e teclado.

## Prioridade
P0: clareza, legibilidade, veracidade e contato (#2–#5). P1: galeria, microinterações, provas sociais, testes, métricas (#6–#15).
