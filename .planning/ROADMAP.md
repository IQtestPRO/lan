# Roadmap: Landerlan Revamp

## Overview

Este roadmap formaliza o brownfield já isolado em `landerlan-revamp`: primeiro consolidamos a experiência premium com GSD e agentes, depois seguimos para hardening de QA e documentação operacional para futuras iterações sem tocar no projeto original.

## Phases

- [x] **Phase 1: Premium refinement** - Formalizar o brownfield, definir contrato de UI e aplicar a rodada principal de refinamento visual/comercial
- [ ] **Phase 2: Commerce QA hardening** - Cobrir navegação, carrinho e checkout com smoke checks e revisão de regressão
- [ ] **Phase 3: Release guardrails** - Documentar manutenção, checklist operacional e próximos passos de crescimento

## Phase Details

### Phase 1: Premium refinement
**Goal**: Entregar a primeira fase brownfield com identidade premium mais forte, mobile commerce melhor resolvido e documentação GSD inicial
**Depends on**: Nothing (first phase)
**Requirements**: [ISO-01, ISO-02, COMM-01, COMM-02, COMM-03, COMM-04, TRUST-01, TRUST-02, UI-01, UI-02, UI-03, UI-04]
**Success Criteria** (what must be TRUE):
  1. O projeto continua operando apenas no repositório isolado e o original permanece intacto
  2. Header mobile, carrinho, páginas de produto e checkout exibem o refinamento premium definido no UI-SPEC
  3. O build de produção passa após a rodada de implementação
**Plans**: 2 plans

Plans:
- [x] 01-01: Mapear o brownfield, registrar o contexto GSD e gerar o contrato visual da fase com agente de UI
- [x] 01-02: Aplicar o refinamento nos componentes-chave e validar o build

### Phase 2: Commerce QA hardening
**Goal**: Reduzir risco de regressão com smoke checks voltados à navegação comercial
**Depends on**: Phase 1
**Requirements**: [OPS-01]
**Success Criteria** (what must be TRUE):
  1. Navegação principal, carrinho e checkout têm checks reproduzíveis
  2. Regressões críticas de UI/comércio ficam mais fáceis de detectar
**Plans**: 2 plans

Plans:
- [ ] 02-01: Definir cenários mínimos de smoke para home, produto, carrinho e checkout
- [ ] 02-02: Implementar e rodar a primeira suíte de verificação

### Phase 3: Release guardrails
**Goal**: Fechar a continuidade operacional do repositório isolado para próximas iterações
**Depends on**: Phase 2
**Requirements**: [OPS-02]
**Success Criteria** (what must be TRUE):
  1. Existe checklist de manutenção/publicação para a equipe continuar o trabalho
  2. A próxima fase de crescimento fica documentada no repositório isolado
**Plans**: 2 plans

Plans:
- [ ] 03-01: Documentar checklist operacional, build e push do repositório isolado
- [ ] 03-02: Registrar backlog de crescimento com prioridades de conversão

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Premium refinement | 2/2 | Complete | 2026-03-30 |
| 2. Commerce QA hardening | 0/2 | Not started | - |
| 3. Release guardrails | 0/2 | Not started | - |
