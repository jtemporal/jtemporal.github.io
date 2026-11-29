---
author_note: false
comments: true
date: 2018-01-06 08:00:00+00:00
last_modified_at: 2026-11-29
description: Aprenda sobre o arquivo requirements.txt
image: /images/covers/colinha.webp
lang: pt
layout: post
tags:
- colinha
- python
- requirements
- dependências
- versões
- versoes
- português
- AI
title: 'Dependências de projetos Python: requirements.txt'
translations:
- lang: en
  url: /requirements-txt-en
type: post
---

Depois de uma conversa longa outro dia sobre dependências e reprodutibilidade de ambientes, decidi fazer essa colinha pra falar de um arquivo muito frequente nos projetos [Python](http://python.org/) que vejo por aí: o `requirements.txt`.

Um passo comum da configuração de ambientes de desenvolvimento Python é fazer a instalação de dependências. Muitas vezes esse passo é executado da seguinte forma:

```bash
$ pip install -r requirements.txt
```

Mas o que é de fato esse arquivo? Segundo a [documentação do pip sobre arquivos requirement](https://pip.pypa.io/en/stable/user_guide/#requirements-files):

> “Requirements files” are files containing a list of items to be installed using pip install

Ou seja, esse arquivo nada mais é do que um arquivo de texto, contendo uma lista de itens/pacotes para serem instalados durante o `pip install`.

## Vamos a um exemplo

Considerando esse `requirements.txt` aqui:

```txt
-e git+https://github.com/jtemporal/caipyra.git@master#egg=caipyra
seaborn==0.8.1
pandas>=0.18.1
serenata-toolbox
```

Temos várias informações importantes, vamos repassá-las linha a linha:

- `-e git+https://github.com/jtemporal/caipyra.git@master#egg=caipyra`: Dessa forma conseguimos instalar pacotes Python que estejam disponíveis no GitHub mas não no PyPI. Essa é uma dica muito legal quando por exemplo, você precisa da versão em desenvolvimento de uma biblioteca ou quando você prefere usar um fork no lugar da versão tradicional do pacote.
- `seaborn==0.8.1`: No caso do seaborn, estamos instalando a versão `0.8.1`. Fixar a versão dessa forma é interessante pois garante que o seu projeto vai sempre estar funcionando já que mudanças nos pacotes são indicadas pela alteração no número da versão.
- `pandas>=0.18.1`: Da mesma forma que o sinal de `==` define uma versão específica a ser instalada, quando usamos o sinal de `>=` nessa lista estamos dizendo que queremos instalar qualquer versão da biblioteca, nesse caso o pandas, seja ela a versão `0.18.1` ou uma mais recente. Interessante nesse caso é notar que você pode definir um intervalo de versões, por exemplo, `pandas>=0.15.0,<=0.18.1`.
- `serenata-toolbox`: Quando não especificamos uma versão, o pip sempre tentará instalar a versão mais recente do pacote especificado.

## Criando seu requirements.txt

Um jeito simples de criar o seu próprio arquivo de dependências é usando o comando `pip freeze` da seguinte forma:

```bash
$ pip freeze > requirements.txt
```

O comando `pip freeze` lista no terminal os pacotes Python instalados no seu ambiente já no formato que o pip install consegue entender, ao associá-lo com o operador de redirecionamento `>` você consegue escrever a mesma lista que aparece no terminal dentro do arquivo de texto.

## Usando o requirements.txt com IA

Agentes de código costumam ser bons em seguir o que já está no repositório, mas ainda podem alucinar e criar um `pyproject.toml`, um `Pipfile` ou um lockfile, porque já viram isso em outros projetos. Ou pior: o agente pode instalar um pacote e não anotar em lugar nenhum, e aí o clone de algum amigo seu quebra na primeira execução.

Se o seu projeto usa um `requirements.txt`, diga isso, e diga o que você espera que aconteça depois de uma instalação. Estes são alguns prompts que eu já usei e que você pode usar nos seus projetos:

- "Adicione pandas a este projeto. Instale, coloque no requirements.txt com uma versão e me mostre o diff."
- "Instale as dependências do requirements.txt no .venv que já existe."
- "Este projeto usa requirements.txt. Não crie um pyproject.toml nem nenhum outro arquivo de dependência."
- "Confira se o requirements.txt bate com o que está instalado e liste o que estiver faltando ou sobrando. Ainda não mude o arquivo."

E se você usa `AGENTS.md`, aqui vai um prompt para copiar e colar no seu:

```markdown
## Dependências Python

- As dependências ficam no `requirements.txt`. Não crie `pyproject.toml`, `Pipfile` nem lockfiles.
- Depois de um `pip install <package>`, adicione o pacote ao `requirements.txt` com uma versão.
- Instale a partir do arquivo com `pip install -r requirements.txt`, dentro do ambiente `.venv`.
- Não rode `pip freeze > requirements.txt` a menos que eu peça.
- Não mude nem remova pins de versão que já existem sem perguntar.
```

Isso ajuda o agente a manter as dependências no `requirements.txt` ao invés de criar outro arquivo. Se você estiver começando com um agente novo, ele já sabe rodar o `pip install` do jeito certo, sem precisar carregar o contexto inteiro do repositório para descobrir o que fazer. E também coloca alguns limites para não sobrescrever versões nem o arquivo em si.

Massa né? Agora é só criar arquivos de dependências para todos projetos 😜

## Links

- [Caipyra](https://github.com/jtemporal/caipyra)
- [pandas](https://pandas.pydata.org/)
- [seaborn](https://seaborn.pydata.org/)
- [serenata-toolbox](https://github.com/datasciencebr/serenata-toolbox)
- Artigo em inglês sobre [operadores de controle e redireção](https://unix.stackexchange.com/questions/159513/what-are-the-shells-control-and-redirection-operators)

## Agradecimentos

Obrigada aos amigos que participaram da conversa sobre dependências e reprodutibilidade de ambientes <3
