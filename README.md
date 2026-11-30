# LP Leandro Bernardes

Landing page da mentoria de Facilities de Leandro Bernardes.

## Stack

React, Vite, TypeScript e Tailwind CSS. O `base` é relativo (`./`). `npm run build` gera `index.html` na raiz de `dist/`.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy manual na Gen3

Envie o conteúdo de `dist/` para a pasta pública do domínio. O `index.html` precisa ficar na raiz que o domínio abre.

## Variáveis de ambiente

Gravadas no build (arquivo `.env`, a partir de `.env.example`). O domínio e o GTM ainda não estão definidos.

| Variável | Uso |
|---|---|
| `VITE_SITE_URL` | URL pública, sem barra no fim. Entra no canonical, Open Graph, JSON-LD, `robots.txt` e `sitemap.xml`. |
| `VITE_GTM_ID` | ID do contêiner do Google Tag Manager (`GTM-XXXX`). Vazio: o GTM não é carregado. |
