---
bookbanner: true
comments: true
date: 2026-11-28T05:00:00+00:00
description: "O preview do meu link no X estava quebrado, mesmo com as meta tags de Open Graph certas. Os problemas de verdade: uma imagem de OG pesada e uma rota no FastAPI que respondia 405 pra requisições HEAD."
image: /images/covers/tutorial.webp
lang: pt
layout: post
type: post
related: false
tags:
- python
title: "O preview do meu link estava quebrado e não eram as meta tags"
translations:
- lang: en
  url: /my-link-preview-was-broken-and-it-wasnt-the-meta-tags
author_note: false
---

---

Author note: You can [read this post in English here](https://jtemporal.com/my-link-preview-was-broken-and-it-wasnt-the-meta-tags/).

---

Eddie Jaoude postou um daqueles tópicos de "quem tem um side project, compartilha aqui embaixo" no X, então eu soltei o link do [My Yarn Stash](https://myyarnstash.app). O card de preview voltou quebrado. Sem banner, sem descrição, só uma caixinha cinza com um ícone de placeholder e um título cortado.

O que irritou ainda mais é que eu já tinha corrigido as meta tags de Open Graph e Twitter Card no PR. As tags estavam lá. A imagem existia. O card mesmo assim não renderizou.

Aí eu pedi pro Grok investigar, e ele voltou com dois problemas.

## Problema 1: a imagem estava pesada demais

![](/images/link-preview/old-og-banner.webp)

A imagem de OG que você vê aí em cima era um PNG de 2.4 MB. O limite oficial é 5 MB, então tecnicamente passa, mas na prática PNGs grandes frequentemente dão timeout ou são pulados pelo crawler do card. Não vale o risco pra um banner.

As dimensões também estavam um pouco fora do esperado. A minha era 1536x1024, e a recomendação clássica é por volta de 1.91:1, então 1200x630. Sozinho isso geralmente não é o fim do mundo, mas também não estava ajudando.

Sinceramente, aquela image inicial era temporária. Eu fiz essa imagem quando montei o app e nunca mais mexi nela, porque sempre era prioridade baixa. Então eu aproveitei pra refazer e criar uma versão com vibe de produto:

![](/images/link-preview/pacifico-og-banner.webp)

## Problema 2: requisições HEAD retornavam 405

Essa daqui era novidade pra mim.

Um simples `curl -I https://myyarnstash.app/` voltou com **405 Method Not Allowed**. Um `GET` normal funciona perfeitamente e devolve a página inteira, com todas as meta tags no lugar.

Uma nota rápida antes de continuar: isso aqui é o método HTTP `HEAD`. Não tem nada a ver com o `HEAD` do Git.

### GET vs HEAD, uma linha cada

- `GET` quer dizer "me dá a página inteira", headers mais o body do HTML.
- `HEAD` quer dizer "me dá só os headers dessa página, pulando o body".

`HEAD` é o jeito leve que bots e crawlers usam pra checar se uma URL existe e está saudável, sem baixar a página inteira.

### Por que isso mata o card

O Twitterbot muitas vezes manda uma requisição `HEAD` primeiro quando quer montar o preview do link. Só se essa resposta parecer saudável é que ele segue com um `GET` de verdade pra ler `og:image`, `twitter:image` e o resto.

O meu app em FastAPI só definia uma rota `GET` pra `/`. Versões recentes do FastAPI e do Starlette não aceitam `HEAD` automaticamente nas rotas de `GET`. Então o que o crawler via era:

- `GET /` retorna 200 OK, a página carrega normal no navegador
- `HEAD /` retorna 405 Method Not Allowed

O crawler toma esse 405 e desiste antes mesmo de buscar o body. Meta tags perfeitas que ninguém lê.

Aliás, se eu já tivesse o meu [projeto Share Preview](https://github.com/jtemporal/sharepreview) local, eu teria pego isso mais cedo:

![](/images/link-preview/screenshot-share-preview.webp)

### A correção

O mesmo handler da landing page só precisa aceitar `HEAD` também:

```python
@app.api_route("/", methods=["GET", "HEAD"])
async def landing(...):
    ...
```

Ou a versão com dois decorators:

```python
@app.head("/")
@app.get("/")
async def landing(...):
    ...
```

O body da resposta é omitido automaticamente no `HEAD`, então a mesma função cobre os dois casos.

![](/images/link-preview/screenshot-head-fix.webp)

Com essa mudança tão pequena, os crawlers param de tomar 405 e finalmente conseguem ler as tags de Open Graph e Twitter Card que já estavam lá.

Com as duas correções no ar, o card finalmente aparece assim, num post de verdade:

![O card de preview do My Yarn Stash depois das duas correções, com o banner novo, o título e o domínio](/images/link-preview/mys-card-after-fixes.webp)

## Aprendizados

Quando um card de preview quebra, o instinto é ir direto nas meta tags. As minhas estavam certas o tempo todo. As duas coisas que de fato atrapalhavam eram um arquivo que eu nunca me dei ao trabalho de otimizar e uma rota que recusava, quietinha, metade das requisições que um crawler faz.

Vale incluir um `curl -I` na sua homepage na lista de debug, se você ainda não tiver isso.
