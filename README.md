# Leandro Bernardes

Landing page de Mentoria, Consultoria, Treinamento e Palestras em Facilities. Página única, estática, feita em React, Vite, TypeScript e Tailwind CSS. Projeto da Mtn em parceria com a Gen3.

A copy, a paleta, os links de WhatsApp e os textos alternativos seguem o briefing aprovado em 30/11/2026. Não há formulário: toda conversão vai para o WhatsApp.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em [http://127.0.0.1:41731](http://127.0.0.1:41731).

## Gerar o build

```bash
cp .env.example .env   # edite antes de publicar
npm run build
```

O resultado fica em `dist/`. O Vite usa `base: './'`, então os arquivos funcionam em qualquer pasta pública (não só na raiz do domínio).

Para olhar o build localmente:

```bash
npm run preview
```

## Variáveis

Copie `.env.example` para `.env`. As duas variáveis são gravadas no build; mudar o arquivo depois de publicado não altera o site.

| Variável | Para que serve | Valor enquanto não estiver definido |
|---|---|---|
| `VITE_SITE_URL` | URL pública, sem barra no fim. Entra no canonical, `og:url`, `og:image`, JSON-LD, `robots.txt` e `sitemap.xml`. | `https://leandrobernardes.example` |
| `VITE_GTM_ID` | ID do contêiner do Google Tag Manager, no formato `GTM-XXXX`. | vazio: o GTM não é carregado |

O Meta Pixel e o aviso de cookies não entram nesta versão. `src/lib/track.ts` já envia `Contact` no `whatsapp_click` se `window.fbq` existir, para quando a Mtn decidir anunciar.

## Publicar por FTP ou SSH

A Mtn publica o conteúdo de `dist/` na mão. Não há pipeline de deploy neste repositório.

1. Rode `npm run build` com o `.env` já preenchido (domínio e, se houver, GTM).
2. Envie **o conteúdo** de `dist/` para a pasta pública do hospedeiro (`public_html`, `www` ou a pasta do domínio). Não envie a pasta `dist` em si: `index.html` precisa ficar na pasta que o domínio abre.
3. Confira se subiram juntos `index.html`, `assets/`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.jpg`, `wordmark.svg`, `robots.txt` e `sitemap.xml`.
4. Abra o domínio e teste um botão de WhatsApp no celular. A mensagem pré-preenchida tem que bater com o serviço do botão.

Exemplo por SSH, com a pasta pública já criada:

```bash
rsync -av --delete dist/ usuario@servidor:/caminho/da/pasta-publica/
```

No FTP, apague o conteúdo antigo da pasta pública e envie tudo o que está dentro de `dist/`.

## O que ainda falta definir

- Domínio e hospedagem (`VITE_SITE_URL`).
- Se a página vai receber anúncio. Só nesse caso entram Meta Pixel, aviso de cookies e política de privacidade.

As fontes são Plus Jakarta Sans (700 e 800) e Inter (400, 500 e 600), as do briefing, servidas pelo próprio site para não depender do Google na hora em que a página abre.

## Rastreamento

Cliques empurram eventos para `window.dataLayer`:

- `whatsapp_click` com `servico`, `posicao` e `botao`
- `social_click` com `rede` e `posicao`
- `phone_click` com `posicao`
- `section_view` com `secao`, na primeira vez em que a seção fica metade visível

O botão flutuante de WhatsApp aparece depois que o hero sai da tela e some quando a seção de contato está visível.
