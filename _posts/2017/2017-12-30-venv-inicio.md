---
author_note: false
comments: true
date: 2017-12-30 00:00:00+00:00
last_modified_at: 2026-11-28
description: Aprenda a criar ambientes virtuais Python usando o módulo venv
image: /images/covers/colinha.webp
lang: pt
layout: post
tags:
- colinha
- python
- python 3
- python3
- venv
- versoes
- ambiente virtual
- ambientes virtuais
- virtualenv
- português
title: 'Ambientes virtuais Python: venv'
translations:
- lang: en
  url: /python-virtual-environments-venv
type: post
---


Depois de aprender que [Python](https://www.python.org/) possui várias versões e [aprender a instalar mais de uma delas com o pyenv](https://jtemporal.com/pyenv-inicio/), a colinha de hoje mostra um próximo passo: utilizar o [venv](https://docs.python.org/3/library/venv.html) para criar ambientes virtuais com o Python 3.

No lançamento da versão 3.3 foi anunciado o venv como novo módulo da linguagem. E na versão 3.6 o venv se torna a escolha oficial para criação de ambientes virtuais Python com o script do pyvenv se tornando [deprecated](https://docs.python.org/dev/whatsnew/3.6.html#id8).

História do surgimento do venv a parte, vamos aos finalmentes. Basta ter qualquer versão do Python apartir da 3.3 que os códigos abaixo devem funcionar `¯\_(ツ)_/¯`.

Para criar um ambiente virtual:

``` console
$ python -m venv meuenv
```

E para ativar o ambiente:

``` console
$ source meuenv/bin/activate
```

Agora atenção para uma coisa: essa forma de criar ambientes virtuais não permite que você crie ambientes para outras versões que não aquela que você esteja usando.

``` console
$ python --version
# Python 3.3.0
```

Aqui eu estava usando o Python 3.3.0 então o _myenv_ vai ter essa versão. Daí é que fica legal ter o _pyenv_ instalado! Você só precisa trocar a versão para a que você quer e criar o ambiente. Veja:

``` console
$ python --version
# Python 3.3.0
$ pyenv local 3.6.4
$ python --version
# Python 3.6.4
$ python -m venv meuoutroenv
$ source meuoutroenv/bin/activate
```

Uma das vantagens de ter um módulo desses embutido na linguagem é não precisar instalar nada mais para conseguir criar ambientes virtuais. Pra galera evita instalar coisas extras no computador como eu isso é fantástico.

## Ambientes virtuais em Python na era da IA

Quando você pede pra um agente de IA instalar um pacote, ele roda `pip install` com o primeiro Python que encontra. Se nenhum ambiente virtual estiver ativo, esse Python é o do sistema. Numa máquina Linux com uma instalação recente de Python, a instalação do pacote pode ser recusada:

``` console
$ python3 -m pip install requests
error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.
```

Em outros setups a instalação acontece, e o pacote vai para o Python que todos os projetos da sua máquina compartilham. Nenhum dos dois resultados é o que você queria, e no segundo caso isso ainda pode virar um problema se dois projetos precisarem de versões diferentes dos mesmos pacotes.

### Confira onde você está

Duas checagens rápidas, para você ou para o agente, que podem ser rodadas no terminal e verificam o caminho da instalação do Python e se você está num ambiente virtual:

``` console
which python
python -c "import sys; print(sys.prefix != sys.base_prefix)"
```

Dentro de um ambiente virtual ativo, o primeiro comando imprime um caminho que termina em algo como: `.venv/bin/python` e o segundo imprime `True`. O `sys.prefix` indica o diretório dos arquivos da instalação atual do Python, enquanto o `sys.base_prefix` é o diretório da instalação do Python do sistema (mesmo quando um ambiente virtual está ativado). Seguindo a mesma lógica, fora do ambiente virtual você vê o caminho do Python do sistema e `False` na checagem do ambiente.

### O que o agente deve fazer

Se você está trabalhando com um harness ou um agente, o assistente ainda deve seguir as boas práticas de ambientes virtuais. Os passos são mais ou menos esses:

1. Procurar uma pasta `.venv` no projeto antes de criar qualquer coisa.
2. Se ela existir, usar essa. Se não existir, criar com `python -m venv .venv`.
3. Não criar um segundo ambiente ao lado do primeiro, a menos que haja permissão ou que isso tenha sido pedido de forma explícita.
4. Lembrar de ativar e usar os ambientes virtuais disponíveis. Algumas ferramentas de agentes rodam cada comando num shell novo, então um `activate` de um comando pode não valer para o próximo.
5. Nunca instalar fora de um ambiente virtual, e nunca adicionar `--break-system-packages` para contornar o erro acima.
6. Manter o `.venv` fora do git, adicionando-o ao `.gitignore`.

Escreva isso uma vez só no seu `AGENTS.md`:

``` markdown
## Ambiente Python

- Este projeto usa um ambiente virtual em `.venv`. Use esse ambiente em toda instalação e em toda execução.
- Só use o ambiente virtual para rodar pacotes e scripts: `.venv/bin/python -m pip install <package>`, `.venv/bin/python -m pytest`.
- Se o `.venv` não existir, crie com `python -m venv .venv`. Não crie outro ambiente.
- Nunca instale pacotes no Python do sistema. Nunca use `--break-system-packages`.
- O `.venv` fica no `.gitignore`.
```

E alguns prompts para você usar na sua próxima conversa com o agente:

- "Crie um ambiente virtual para este projeto em .venv com o módulo venv do Python, e depois instale as dependências."
- "Antes de instalar qualquer coisa, me diga qual Python você vai usar."
- "Use o .venv que já existe. Se você achar que precisamos de um novo, me pergunte primeiro."

---

E agora só fazer `pip install` e começar com os códigos ☺️

## Links

* [Pontos altos do lançamento da versão 3.3 do Python](https://docs.python.org/dev/whatsnew/3.3.html#summary-release-highlights)
