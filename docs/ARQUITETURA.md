# Arquitetura e inventário

## Estado observado
- Next.js 16 com App Router, React 19, TypeScript, Tailwind CSS 4.
- `src/app/page.tsx`: compõe Hero, TrustBar, Services, Portfolio, About, Process, Testimonials, Faq e FinalCta.
- `src/app/layout.tsx`: metadados, fontes Inter/Playfair Display, Header, Footer, WhatsAppFloat.
- `src/lib/content.ts`: textos, serviços, galeria, FAQs, depoimentos; `getServices()` e `getGallery()` usam cache `days`.
- `src/config/site.ts`: nome, localidade, WhatsApp, Instagram, URLs e mensagens por contexto.
- `src/styles/theme.css` e `src/app/globals.css`: tokens, estilos globais, foco e preferência por movimento reduzido.
- `src/app/robots.ts`, `sitemap.ts`, `not-found.tsx`: indexação e 404.
- `src/components/Header.tsx`: componente cliente para estado do menu; componentes restantes predominantemente renderizados no servidor.
- `public/`: fotografias WebP e Open Graph PNG.
- Deploy Vercel; produção em https://rafaela-makeup.vercel.app.

## Fluxo
Visitante → página estática/renderizada → escolhe serviço ou foto → `whatsappLink(context, serviceTitle?)` → `https://wa.me/` com texto pré-preenchido → conversa fora do site. **Não existe agendamento confirmado, CRM, formulário ou backend de leads no código inspecionado.**

## Restrições
Não criar backend, contas, pagamentos ou calendário sem necessidade comercial comprovada. Não registrar nome, telefone, data ou mensagem em analytics. Novas fotos exigem autoria/permissão verificadas. Separar estado atual de propostas em toda documentação.

## Riscos
Dados comerciais e promessas em `content.ts` ainda precisam de validação com a profissional. A galeria é estática e não possui lightbox; depoimentos vazios são omitidos. Links do Instagram dependem da validade do perfil configurado.
