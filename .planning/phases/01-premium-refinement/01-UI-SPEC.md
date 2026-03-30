---
phase: 1
slug: premium-refinement
status: draft
shadcn_initialized: false
preset: none
created: 2026-03-30
---

# Phase 1 - UI Design Contract

> Visual and interaction contract for the next brownfield refinement phase. Generated from the current manual CSS system and the existing home, header, cart, product-detail, and checkout surfaces in this isolated repo.

---

## Design System

| Property | Value |
|----------|-------|
| Tool | none |
| Preset | not applicable |
| Component library | none |
| Icon library | none |
| Font | Landerlan Display + Landerlan Sans |

---

## Spacing Scale

Declared values (must be multiples of 4):

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Hairline offsets, badge spacing, compact inline gaps |
| sm | 8px | Metadata clusters, chip gaps, stacked labels |
| md | 16px | Default card padding, body rhythm, form/control spacing |
| lg | 24px | Section internals, product-card body padding, buy-box grouping |
| xl | 32px | Hero copy blocks, page gutters, mobile section spacing |
| 2xl | 48px | Major section breaks, desktop panel padding |
| 3xl | 64px | First-fold spacing, desktop page rhythm |

Exceptions: 44px minimum touch target for compact cart controls and anchor chips; 52px minimum height for primary mobile CTAs; 64px mobile header row; 72px desktop header row.

---

## Typography

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Body | 16px | 400 | 1.5 |
| Label | 14px | 600 | 1.35 |
| Heading | 28px | 600 | 1.2 |
| Display | 52px | 600 | 0.95 |

---

## Color

| Role | Value | Usage |
|------|-------|-------|
| Dominant (60%) | #09090C | Page background, hero backdrop, global canvas |
| Secondary (30%) | #121219 | Cards, nav rails, cart surfaces, checkout panels |
| Accent (10%) | #D6BA5C | Primary CTA fill, active proof states, price highlights, count chips, certification emphasis |
| Destructive | #B95043 | Destructive confirmations only |

Accent reserved for: primary CTA backgrounds, active carousel dots, product price emphasis, cart-count chips, key certification facts, proof badges, and one high-intent highlight per viewport. Do not use accent for body copy, passive nav links, or default borders.

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Primary CTA | Solicitar atendimento oficial |
| Empty state heading | Seu pedido ainda nao comecou |
| Empty state body | Volte ao catalogo, escolha os itens e monte seu pedido para receber atendimento oficial. |
| Error state | Nao foi possivel atualizar seu pedido agora. Recarregue a pagina ou finalize direto pelo WhatsApp. |
| Destructive confirmation | Remover item: "Remover este item do pedido?" via inline two-step confirm. Limpar pedido: "Limpar todos os itens do pedido?" via destructive two-step button in drawer e checkout. |

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| shadcn official | none | not required |
| none | none | not applicable |

---

## Phase Focus

- Premium direction: push the black-and-gold language toward a more editorial look, with fewer accent moments, stronger hierarchy, larger media framing, and clearer proof groupings.
- Mobile commerce: reduce header clutter, keep cart actions one-thumb reachable, and keep the cart summary visible without relying on a side drawer on phones.
- Merchandising depth: move product-detail pages from simple spec pages to decision pages with trust, benefits, and comparison cues above long-form copy.
- Conversion: every major surface must end with one clear next action, with checkout maintaining visible intent from summary through WhatsApp handoff.

---

## Surface Contracts

| Surface | Contract |
|---------|----------|
| Home hero + first fold | First viewport must contain one display headline, one short supporting paragraph, one primary CTA, one secondary CTA, three proof metrics, and one premium framed media block. Add a proof strip directly below the hero so trust appears before the catalog. |
| Home catalog | Product cards must surface line, code, short description, rating, price, and two actions in a stable layout. Desktop cards may not wrap CTAs onto separate rows; mobile cards stack actions full width with the primary action first. |
| Mobile header | At `<= 760px`, use a two-row header: a 64px top bar with compact logo at left and `Carrinho` + `Atendimento` pills at right, plus a 44px horizontally scrollable anchor rail below for `Produtos`, `Processos`, `Certificacao`, and `FAQ`. |
| Mobile cart | Replace the phone side drawer with a bottom sheet that covers about 85vh, keeps a sticky summary footer, uses 44x44 quantity controls, and leaves `Fechar` visually secondary to the checkout CTA. |
| Product detail hero | Convert the hero into a merchandising buy box: badge, code, rating, stock state, price, three proof chips, one primary CTA, one secondary CTA, and a concise benefit summary before the long description begins. |
| Product detail depth | Insert a three-card `Por que escolher` block between the hero and technical specs, then keep related products before FAQ to encourage continued browsing. On desktop, the action cluster should remain visible as a sticky buy box after the hero media scrolls away. |
| Checkout | Desktop keeps a two-column layout with a sticky summary panel. Mobile adds a fixed bottom action bar with total + primary CTA, while trust notes (`atendimento oficial`, `resumo enviado no WhatsApp`, `confirmacao consultiva`) appear immediately above the final action. |

---

## Interaction Contracts

- Primary CTAs use filled accent treatment; secondary CTAs use ghost treatment with 1px tinted border.
- Only one filled accent CTA should appear per viewport. Additional actions must step down to ghost or text-link hierarchy.
- Quantity controls, cart close, and anchor chips must meet the 44px touch minimum and remain reachable with the right thumb on mobile.
- Empty and error states must always present a recovery action in the same component block.
- Destructive actions must never share the same visual treatment as purchase or checkout actions.

---

## Checker Sign-Off

- [ ] Dimension 1 Copywriting: PASS
- [ ] Dimension 2 Visuals: PASS
- [ ] Dimension 3 Color: PASS
- [ ] Dimension 4 Typography: PASS
- [ ] Dimension 5 Spacing: PASS
- [ ] Dimension 6 Registry Safety: PASS

**Approval:** pending
