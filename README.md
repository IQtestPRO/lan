# Landerlan Revamp

Nova versão isolada da landing Landerlan Gold Premium Series, reconstruída a partir do deploy público atual e evoluída em um repositório separado.

## O que mudou

- layout mais editorial e premium
- catálogo reorganizado com páginas de produto tipadas
- carrinho e checkout consultivo restaurados
- assets principais localizados em `public/`
- estrutura em Next.js App Router com dados em `lib/`

## Como rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Build de produção

```bash
npm run build
npm start
```

## Estrutura principal

- `app/` páginas e rotas
- `components/` composição de UI e carrinho
- `lib/` conteúdo e catálogo tipado
- `public/` imagens, ícones, fontes e documentos
- `.planning/` artefatos GSD gerados durante o trabalho
