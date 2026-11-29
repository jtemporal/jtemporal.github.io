---
bookbanner: true
comments: true
date: 2026-11-28 17:00:00 -0500
description: "Como eu usei o Stitch with Google pra criar um visual novo pro meu blog em Jekyll e o Grok pra construir ele, mais as enrascadas da migração pra Netlify no caminho."
image: /images/covers/ai.webp
lang: pt
layout: post
type: post
related: false
tags:
- geral
title: "Usando Stitch with Google e Grok pra redesenhar um blog em Jekyll"
translations:
- lang: en
  url: /using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog
author_note: false
---

---

Author note: You can [read this post in English here](https://jtemporal.com/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/).

---

Como eu saí disso

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/old-blog-home-cards.webp" width="48%" alt="A home antiga do blog, com cards de posts numa grade branca simples.">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/old-blog-series-page.webp" width="48%" alt="A página antiga de All Series, com uma lista de séries e a divulgação do livro à direita.">
</div>

e disso

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/old-blog-talks-page.webp" width="48%" alt="A página antiga de Talks: uma lista simples de links de palestras e podcasts com data, num fundo branco.">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/old-blog-books-page.webp" width="48%" alt="A página antiga de Books, mostrando The Big Git Microbook com três botões rosas de compra.">
</div>

pra isso

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/new-blog-home-cards.webp" width="48%" alt="A home redesenhada, com cards de posts arredondados abaixo do título Latest Posts.">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/new-blog-series-page.webp" width="48%" alt="A página redesenhada de All Series, com as séries em cards arredondados e a divulgação do livro ao lado.">
</div>

e isso

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/new-blog-talks-page.webp" width="48%" alt="A página redesenhada de Talks &amp; podcasts, com entradas datadas à esquerda e uma foto à direita.">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/new-blog-books-page.webp" width="48%" alt="A página redesenhada de Books, com o microbook num card e os botões de compra mais evidentes.">
</div>

Isto não é um tutorial completo nem um passo a passo perfeito. É mais uma narração de como eu usei ferramentas de IA pra repensar o meu blog, onde elas ajudaram, onde elas empacaram, e onde eu ainda tive que tomar as decisões e colocar “*taste*” no resultado.

## O contexto

O meu blog nasceu em 2016, mas [ele era um site em primeiro lugar e um blog em segundo](https://github.com/jtemporal/old-site). Era um lugar onde as pessoas podiam me achar e onde eu podia fazer "notas públicas" sobre o que eu estava aprendendo:

![O site original de 2016: um card de perfil centralizado com links de redes, sobre uma foto de um cachorro e um notebook.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/original-2016-website-home.webp)

Quando eu comecei a escrever mais, em 2019, senti necessidade de mudar o foco do site [e transformar ele num blog em primeiro lugar](https://jtemporal.com/de-0-a-17-mil-pageviews/). Então eu fui pro layout de cards que você costumava ver por aqui:

![A home antiga do blog, com cards de posts numa grade branca simples.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/old-blog-home-cards.webp)

Ao longo dos últimos anos, eu mudei bastante o template que eu estava usando. Desde implementar os meus próprios módulos de seleção de idioma, afinal este é um site bilíngue, até agrupar séries de posts. Depois eu até mudei parte do estilo pra ter um syntax highlighting mais moderno. E agora, depois de tantos anos, aquela *coceira* de mudar a cara do site me atacou novamente.

## As ferramentas

Não tem o que discutir: a gente está na era da IA e ferramentas novas aparecem todo dia. A minha ferramenta nova favorita é o [Stitch with Google](https://stitch.withgoogle.com/). O Stitch é uma ferramenta da Google que ajuda a transformar prompts, prints e ideias de design em mockups visuais. Foi o Stitch que me ajudou a fazer o [My Yarn Stash](https://myyarnstash.app) parecer que [tinha um designer](https://jtemporal.com/desenvolvimento-de-software-com-ia-licoes-ao-lancar-my-yarn-stash/#funcional-primeiro-bonito-depois-porque-eu-n%C3%A3o-sou-designer) quando era só eu e o Claude trabalhando nele.

Resumo rápido de como foi: na primeira tentativa eu pedi pro Stitch redesenhar o app a partir do link, e ele fez algo bonito que não parecia o meu produto. O que eu acabei descobrindo que funcionava era escrever as diretrizes de branding primeiro e depois dar pro Stitch os prints do app mais o documento de branding. Dar direção pra ferramenta primeiro é uma lição que provavelmente resume o meu ano inteiro.

Eu sempre quis montar um template pro meu próprio blog, com todos os requisitos que eu queria, mantendo o Jekyll como engine por simplicidade, mas deixando a cara do blog mais moderna. E não tem hora melhor que agora. E, claro, vou ter meus companheiros de IA favoritos: o Claude pra um pouco de planejamento e tomada de decisão, e o Grok com o Composer pra implementação.

Fora isso, vou continuar usando o GitHub pra hospedar o código e a Netlify pra publicar e fazer o preview.

## Criando o design do blog novo no Stitch with Google

Eu comecei dando pro Stitch um monte de imagens do meu site atual e aí eu disse:

```txt
Quero atualizar o meu site com um visual mais moderno, este é um blog técnico bilíngue, estas são as páginas principais. Quero ter modo escuro e modo claro e continuar com o layout de cards
```

(Detalhe que o prompt original que eu usei foi em inglês e você pode encontrar o prompt original mudando a língua aqui no site na barra de navegação. Aqui eu traduzi o prompt para facilitar a leitura e a escrita do post, porém eu não posso garantir que o Stitch vá funcionar dando prompts em português).

O Stitch então criou um board e ofereceu os primeiros designs:

![Um board do Stitch com os primeiros mockups da home: um layout em modo claro e três opções em modo escuro.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/stitch-first-home-design-options.webp)

Eu escolhi algumas coisas que eu gostei e pedi uns ajustes aqui e ali. Também dei prints de páginas específicas e pedi pra ele gerar elas pra mim no mesmo design, como a página sobre:

![Lado a lado: a página About antiga ao lado do redesenho em modo escuro do Stitch para a mesma página.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/stitch-about-page-redesign.webp)

E a página de redes sociais:

![Lado a lado: a página Socials antiga ao lado do redesenho mais escuro e mais estruturado do Stitch.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/stitch-socials-page-redesign.webp)

Quando a gente chegou numa paleta de cores que eu gostei, eu pedi pra ele criar um documento de design. Foi aqui que eu errei: o Stitch usa o `DESIGN.md`, e eu dei o meu site em vez de usar os designs que eu tinha gerado. Vamos dizer que a gente entrou num desvio. Ele gerou 4 documentos de design com as cores erradas, e mesmo eu promptando bastante pra tentar corrigir os meus erros, ele simplesmente travou.

### Gerando o arquivo `DESIGN.md`

Aí, quando eu vi que não ia sair do lugar, ao invés de brigar com ele eu só selecionei as páginas que tinham as cores que eu gostava e pedi pra gerar o documento de design a partir delas, e finalmente deu certo:

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/ethereal-ink-design-system-light.webp" width="48%" alt="O design system Ethereal Ink em modo claro, com amostras de cores, tipografia e componentes de interface.">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/ethereal-ink-design-system-dark.webp" width="48%" alt="O mesmo design system em modo escuro, com as mesmas cores e tipografia num fundo escuro.">
</div>

Com o design pronto, eu pedi pro Stitch recriar as páginas que tinham ficado de fora:

![O Stitch no meio da geração: uma fileira de mockups das páginas que faltavam, a maioria ainda esmaecida e com o rótulo Generating Screen.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/stitch-generating-leftover-pages.webp)

Isso me ajudou a validar o design, e quando essas páginas ficaram prontas eu me senti confiante o bastante pra começar a exportar algumas:

![Um board do Stitch cheio com os mockups prontos das páginas e o design system Ethereal Ink.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/stitch-exported-page-collection.webp)

Essa coleção de páginas representa o que eu queria que o meu blog fosse, então eu fiz uma limpeza: tirei todas as páginas que não estavam com o design, pra não ter o dobro do trabalho na hora de fazer a IA entender o que estava sendo pedido.

## Fazendo o Grok transformar o mockup num blog em Jekyll

Por fim, eu exportei as páginas e o `DESIGN.md`, juntei tudo na pasta em que eu estava trabalhando e comecei uma sessão nova do Grok com o seguinte prompt, em plan mode:

```txt
hey grok, precisamos trabalhar num tema pro meu blog, eu tenho algumas páginas desenhadas com Stitch (from google), você consegue descobrir o que a gente precisa pra deixar esses arquivos prontos pra hospedar o meu blog?

um pouco de contexto:

1. Eu quero trabalhar no blog novo aqui: [Path to the new blog repo]
2. O blog antigo está aqui: [Path to the current blog repo]

algumas restrições:

1. Quero manter o Jekyll como engine;
2. também quero ter certeza de que nenhuma URL muda quando o blog novo estiver pronto;
3. isso vai ser hospedado na Netlify, como o blog antigo;
4. Quero ter certeza de que posso continuar tendo posts em vários idiomas;
5. Eu uso collections em alguns posts, isso não pode quebrar;
6. Por fim, o tema novo vai ter modo claro e modo escuro.

O design está dentro da pasta do blog novo neste diretório: stitch_bilingual_blog_post_page_v1, e o documento de design está em stitch_bilingual_blog_post_page_v1/ethereal_ink/DESIGN.md
```

Depois de estudar o repo do site anterior, o Grok entendeu melhor o setup do blog e gerou um plano de ação detalhado.

![O Grok em plan mode, lendo arquivos do repo do blog antigo depois do prompt de criação do tema.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/grok-studying-old-blog-repo.webp)

Aí *eu fiz a minha parte*: revisei com cuidado o plano que ele gerou, procurando problemas e pontos cegos da IA, principalmente em volta do conhecimento histórico que eu tenho de como o meu site funciona. Mas ele acertou praticamente todos os detalhes.

![O plano de migração do Grok esperando aprovação, comparando os mockups do Stitch com o site antigo em Jekyll.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/grok-jekyll-theme-migration-plan.webp)

Ele mapeou os mockups do Stitch em relação às páginas que eu já tinha no blog:

![Um diagrama ligando cada mockup do Stitch às páginas e layouts correspondentes no Jekyll.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/stitch-mockups-to-jekyll-page-mapping.webp)

Quando eu comecei esse projeto no Stitch, eu ainda não tinha algumas páginas que tenho hoje, então não havia mockup da página de Vídeos, por exemplo. Mas isso não deveria ser um problema, porque eu podia adicionar mais mockups e trabalhar nas páginas que faltavam depois. Então eu aprovei como estava.

![O Grok confirmando que o plano foi aprovado e começando a Phase 1 na pasta new-blog.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/grok-plan-approved-phase-1.webp)

Aí o Grok foi trabalhar, pedindo permissões aqui e ali. Quando ele terminou o que estava fazendo, eu pedi pra ele subir o servidor pra mim:

![O Grok avisando que o servidor de preview local está no ar e que a homepage e o CSS retornam 200.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/grok-local-preview-server-running.webp)

Como eu esperava: ainda precisava ajustar algumas coisas. Depois de um vai e volta entre eu e o Grok, e de ajustar detalhes aqui e ali, o site finalmente chegou num ponto bom o bastante.

## Plano de migração pra Netlify com a ajuda do Grok

Fazer o site funcionar localmente era só uma parte da migração. O teste de verdade era encaixar isso no setup que eu já tinha na Netlify, sem quebrar o blog no ar.

Com o site funcionando e sem nenhum problema visível nas minhas interações e ajustes, eu pedi:

```txt
legal, agora eu acho que está na hora de publicar isso na Netlify e tirar o blog antigo de lá... vamos trabalhar na migração, me diz o que eu preciso fazer?
```

E o Grok me deu todos os detalhes do que eu precisava fazer:

![A resposta do Grok explicando como trocar o repo no site que já existia na Netlify.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/grok-netlify-migration-plan.webp)

Aqui vai a lista rápida de passos (se você quiser a lista completa, [eu registrei a resposta neste gist](https://gist.github.com/jtemporal/e5d722f01b28915e0ff116077e1d65ec)):

1. Conectar o repo novo;
2. Confirmar as configurações de build;
3. Fazer o deploy do site novo;
4. Aposentar o repo antigo.

Mas vamos dizer que não foi tão simples quanto os passos faziam parecer. Alerta de spoiler: eu tive 2 problemas. O primeiro: há muito tempo, quando eu configurei a Netlify pela primeira vez, eu só dei acesso aos repos que ela realmente precisava:

![O seletor de repos da Netlify, listando só os repositórios públicos antigos e não o blog novo.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/netlify-limited-repo-list.webp)

Isso quer dizer que eu não conseguia ver o repo novo, então precisava ajustar essa configuração de novo. Isso se configura no lado do GitHub, então se você fez a mesma coisa que eu, aqui vai um [passo a passo mais detalhado](https://jtemporal.com/dando-ao-netlify-acesso-a-um-novo-repositorio-no-github/) de como atualizar a lista de repos que a Netlify pode acessar.

Mas no fundo eu só adicionei o repo novo à lista de repositórios que a Netlify tinha acesso no GitHub, como você pode ver abaixo:

![O acesso de repositórios do GitHub pra Netlify, agora incluindo o repo new-blog numa lista curta de selecionados.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/github-netlify-repo-access-updated.webp)

Com isso resolvido, eu fui linkar o repo no projeto do blog que eu tenho na Netlify. Então eu linkei o repo novo e disparei o deploy… e ele falhou. E esse foi o segundo problema.

![Um deploy da Netlify que falhou no jtemporal, com Initializing marcado como failed e os passos seguintes pulados.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/netlify-deploy-failed.webp)

O lado bom é que a Netlify mantém o deploy anterior no ar, então eu não preciso me preocupar com o site fora do ar, mas ainda preciso resolver a situação. Eu entrei no passo que falhou, achei o primeiro erro e copiei o log de lá. Aí eu colei o erro no Grok e disse que o deploy tinha falhado:

```txt
something went wrong: 12:09:55 PM: Failed during stage 'Install dependencies': dependency_installation script returned non-zero exit code: 1
```

O Grok começou comparando o setup novo com o setup antigo que funcionava, que era exatamente o contexto que eu precisava que ele usasse.

A causa raiz foi um descompasso na versão do Ruby. A Netlify estava usando Ruby 3.4.1, o que forçou o `google-protobuf` a compilar a partir da fonte. Isso pedia o `rake`, mas o `rake` não estava disponível durante o install do Bundler. O site antigo usava Ruby 3.2.0, em que o build podia usar gems pré-compiladas.

A correção foi a seguinte:

1. Colocar o `RUBY_VERSION` de volta em `3.2.0` no `netlify.toml`;
2. Adicionar `gem "rake"` no `Gemfile`;
3. Atualizar o `Gemfile.lock`;
4. Manter o desenvolvimento local no Ruby 3.4.1 com o `.ruby-version`, enquanto a Netlify usa Ruby 3.2.0.

A parte útil aqui não foi só a correção. Foi o Grok ter olhado o que costumava funcionar e comparado com o que tinha mudado. Esse é o tipo de contexto de debug que é fácil esquecer quando você está no meio de uma migração.

Dessa vez o deploy saiu sem nenhum problema:

![A lista de deploys da Netlify, com um deploy de produção posterior marcado como Published acima do que falhou.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/netlify-deploy-published.webp)

E o resultado é o que você vê no ar agora!

## Mais uma coisa: o teste do PageSpeed

Como o design anterior não tinha uma nota muito boa no [teste do PageSpeed](https://pagespeed.web.dev), principalmente em acessibilidade, eu achei que devia checar o novo também. Logo depois do deploy, essa foi a avaliação do site:

![As notas do PageSpeed logo depois do deploy: Performance 60, Accessibility 93, Best Practices 100 e SEO 100.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/pagespeed-scores-after-deploy.webp)

Aí eu pedi pro Grok dar uma olhada, e a melhoria foi clara:

![As notas do PageSpeed depois dos ajustes: Performance 97, Accessibility 98, Best Practices 100 e SEO 92.](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/pagespeed-scores-after-improvements.webp)

Tanto o Performance quanto o Accessibility melhoraram bastante. Agora eu preciso trabalhar no SEO pra voltar aos 100, mas isso fica como tarefa pra depois, porque enquanto eu escrevo isso eu tenho um post pra publicar e um repo antigo pra descontinuar.

*Nota da Jess do futuro*: este post ficou uns meses nos rascunhos, mas a única coisa que eu senti falta ao descontinuar o repo antigo foi a incrível quantidade de contribuições que eu recebi ao longo dos anos de Hacktoberfests antes da IA. Então, pra não perder esse histórico por completo, eu só arquivei o repo do blog antigo ao invés de apagar, [você encontra ele aqui](https://github.com/jtemporal/old-blog-v2).

## Aprendizados

As ferramentas de IA ajudaram bastante, mas ainda precisou de pontos de checagem feitos por humanos.

Com o Stitch, eu pude perceber quando o documento de design estava indo na direção errada e recomeçar o processo. Com o Grok, eu ainda tive que revisar o plano antes de aprovar a implementação. Depois disso, eu tive que decidir o que era "pronto", validar o site localmente, fazer o deploy e ter certeza de que a produção batia com o que eu via na minha máquina.

Essa provavelmente foi a maior lição pra mim: a IA consegue andar com o trabalho, mas ainda precisa de contexto, revisão e uma definição clara do que é o “pronto”.

## Recapitulando

Redesenhar o meu blog com ferramentas de IA funcionou bem, mas não porque eu entreguei tudo e esperei um resultado perfeito.

O que mais ajudou foi:

1. Usar o Stitch pra explorar a direção visual antes de mexer no código;
2. Perceber o desvio do `DESIGN.md` errado em vez de tentar forçar ele a funcionar;
3. Dar pro Grok contexto suficiente sobre os repos do blog antigo e do novo;
4. Revisar o plano de implementação antes de aprovar as mudanças;
5. Manter o deploy antigo da Netlify no ar enquanto eu testava o novo;
6. Validar localmente e depois conferir a produção depois do deploy.

Se eu tivesse que resumir o processo, eu diria o seguinte: as ferramentas de IA deixaram o redesenho mais rápido, mas a parte importante foi saber quando guiar elas, quando parar e recomeçar, e quando o resultado estava bom o bastante pra publicar.
