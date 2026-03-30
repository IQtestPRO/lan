# Requirements: Landerlan Revamp

**Defined:** 2026-03-30
**Core Value:** Entregar uma jornada premium e confiável da descoberta ao checkout consultivo sem jamais comprometer o isolamento do repositório original.

## v1 Requirements

### Isolation & Ownership

- [x] **ISO-01**: Todo o desenvolvimento acontece somente no repositório isolado `landerlan-revamp`
- [x] **ISO-02**: O repositório original permanece intacto, sem commits, branches ou alterações

### Commerce Experience

- [x] **COMM-01**: Usuário consegue navegar pela landing premium com catálogo renderizado a partir de dados locais
- [x] **COMM-02**: Usuário consegue abrir páginas de produto estáticas com merchandising, prova e CTA consultivo
- [x] **COMM-03**: Usuário consegue montar um pedido com carrinho persistido no navegador
- [x] **COMM-04**: Usuário consegue revisar o pedido no checkout e enviar o resumo para o atendimento oficial via WhatsApp

### Trust & Content

- [x] **TRUST-01**: Usuário encontra certificação GMP, blocos de prova e ativos principais carregados localmente
- [x] **TRUST-02**: Usuário encontra vídeos de processo, FAQ e pontos de autenticidade antes do CTA final

### UI Refinement

- [x] **UI-01**: Mobile header usa barra superior compacta com ações de carrinho e atendimento, mais trilho de âncoras rolável
- [x] **UI-02**: Carrinho mobile funciona como bottom sheet com resumo fixo e controles de toque confortáveis
- [x] **UI-03**: Página de produto apresenta buy box, chips de prova e bloco "Por que escolher" antes da ficha técnica
- [x] **UI-04**: Checkout mantém resumo visível em desktop e barra fixa de ação em mobile

### Ops & Continuity

- [ ] **OPS-01**: Projeto possui smoke checks básicos para navegação, carrinho e checkout
- [ ] **OPS-02**: Projeto possui checklist de manutenção/publicação para próximas fases

## v2 Requirements

### Conversion Growth

- **GROW-01**: Usuário consegue filtrar ou buscar rapidamente dentro do catálogo
- **GROW-02**: Equipe consegue medir melhor pontos de saída com instrumentação analítica

## Out of Scope

| Feature | Reason |
|---------|--------|
| Gateway de pagamento | O fluxo atual é consultivo via WhatsApp |
| Autenticação de usuário | Não é requisito da landing/catalogo atual |
| Backoffice administrativo | Fora do objetivo de vitrine e conversão |
| Migração para biblioteca de UI externa | A base manual atual já atende bem ao brownfield |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| ISO-01 | Phase 1 | Complete |
| ISO-02 | Phase 1 | Complete |
| COMM-01 | Phase 1 | Complete |
| COMM-02 | Phase 1 | Complete |
| COMM-03 | Phase 1 | Complete |
| COMM-04 | Phase 1 | Complete |
| TRUST-01 | Phase 1 | Complete |
| TRUST-02 | Phase 1 | Complete |
| UI-01 | Phase 1 | Complete |
| UI-02 | Phase 1 | Complete |
| UI-03 | Phase 1 | Complete |
| UI-04 | Phase 1 | Complete |
| OPS-01 | Phase 2 | Pending |
| OPS-02 | Phase 3 | Pending |

**Coverage:**
- v1 requirements: 14 total
- Mapped to phases: 14
- Unmapped: 0 ✓

---
*Requirements defined: 2026-03-30*
*Last updated: 2026-03-30 after Phase 1 premium refinement*
