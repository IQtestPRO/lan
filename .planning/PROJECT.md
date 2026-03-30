# Landerlan Revamp

## What This Is

Landerlan Revamp é uma reconstrução brownfield da landing pública da linha Gold Premium Series, feita em um repositório isolado e separado do projeto original. O produto atende um fluxo de catálogo premium, páginas de produto, certificação e checkout consultivo via WhatsApp para usuários do mercado brasileiro.

## Core Value

Entregar uma jornada premium e confiável da descoberta ao checkout consultivo sem jamais comprometer o isolamento do repositório original.

## Requirements

### Validated

- ✓ Todo o desenvolvimento ficou confinado ao repositório isolado `landerlan-revamp` sem alterações no original.
- ✓ A landing principal, as páginas de produto, a página de certificação, o carrinho e o checkout consultivo funcionam em Next.js App Router com build validado.
- ✓ Os principais assets usados em runtime foram localizados em `public/`, reduzindo dependência operacional do deploy público.
- ✓ A primeira fase de refinamento premium fortaleceu o mobile header, o carrinho em bottom sheet, a profundidade de merchandising e a visibilidade da conversão no checkout.

### Active

- [ ] Endurecer a camada de QA com smoke checks voltados ao carrinho, checkout e navegação principal.
- [ ] Documentar checklist de manutenção e publicação para próximas iterações no repositório isolado.
- [ ] Priorizar uma futura rodada de refinamento de conversão com busca, filtros e instrumentação.

### Out of Scope

- Alterar o repositório original ou reutilizar sua branch principal. Isso violaria o requisito central do trabalho.
- Implementar gateway de pagamento, autenticação ou backoffice. O escopo atual é landing, catálogo e checkout consultivo.
- Migrar para `shadcn/ui` ou outra biblioteca de componentes. A base atual já possui sistema manual consistente em `app/globals.css`.

## Context

- A base partiu do deploy público atual e foi recriada em Next.js 15 com App Router.
- O trabalho exigiu preservar a experiência comercial da Landerlan enquanto aumentava a clareza visual, a prova de confiança e a conversão mobile.
- O projeto agora possui artefatos GSD em `.planning/` para brownfield mapping, UI contract, roadmap e estado do projeto.

## Constraints

- **Repository isolation**: todo o trabalho precisa acontecer em uma cópia isolada do projeto — exigência explícita do usuário.
- **Tech stack**: manter Next.js App Router com React 19 e dados locais tipados — reduz complexidade e mantém o build previsível.
- **Commerce flow**: o handoff final continua consultivo via WhatsApp — é o comportamento comercial já validado da solução.
- **Asset strategy**: priorizar assets locais em `public/` — reduz fragilidade operacional e dependência de fontes externas.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Manter repositório isolado como única base de desenvolvimento | Preserva 100% o projeto original e atende a regra mais importante do trabalho | ✓ Good |
| Usar sistema de UI manual em `app/globals.css` | O brownfield já estava funcional sem dependência de biblioteca externa | ✓ Good |
| Modelar o checkout como fluxo consultivo com resumo para WhatsApp | Mantém o comportamento comercial do domínio e evita scope creep de pagamentos | ✓ Good |
| Formalizar a próxima rodada com GSD brownfield docs e agentes | Cria continuidade de contexto para evoluções futuras | ✓ Good |

---
*Last updated: 2026-03-30 after Phase 1 premium refinement*
