# Operação, publicação e incidentes

## Antes de publicar
Confirmar textos e fotos com a profissional; revisão UX mobile; lint, typecheck, build e smoke; validar links e SEO; revisar impacto em performance; registrar issue e aprovação de release.

## Fluxo de mudança
Issue → análise → implementação autorizada → testes → revisão → publicação autorizada → verificação de domínio e links → acompanhamento. Sem alterações diretas não rastreadas na produção.

## Incidentes
Se WhatsApp falhar, verificar `site.whatsappNumber` e geração de URL. Se imagens falharem, verificar caminhos em `public/` e `content.ts`. Se deploy falhar, consultar logs Vercel e última versão estável; rollback somente após avaliação e autorização pertinente. Registrar incidente em issue.

## Política de Git
- Nenhum workflow, pipeline, agente ou bot pode criar commits ou executar push.
- CI de leitura e testes é permitido, sem escrita no repositório.
- Mensagens futuras: português claro, por exemplo “Melhora a leitura dos serviços no celular”. Sem `feat:`, `fix:`, `docs:`.
- Identidade de autor e committer deve ser verificada antes de qualquer commit manual autorizado.
- Não reescrever histórico nem executar force-push sem autorização específica.
- Verificar a identidade do objeto Git antes de mover a referência da branch; se divergir, interromper a publicação.
