---
author_note: false
comments: true
date: 2017-12-30 00:00:00
last_modified_at: 2026-11-28
description: Learn how to create virtual environments using Python's module venv
image: /images/covers/pro_tip.webp
lang: en
layout: post
tags:
- english
- virtual environment
- virtual environments
- versions
- protip
- pro tip
- python
- python 3
- python3
- venv
- virtualenv
title: 'Python virtual environments: venv'
translations:
- lang: pt
  url: /venv-inicio
type: post
---


After learning that Python has several versions, and after learning how to install any of them using [pyenv](https://jtemporal.com/python-and-its-versions/), today's tip teaches you the next step: how to use [venv](https://docs.python.org/3/library/venv.html) to create virtual environments with Python 3.

At the launch of Python 3.3 venv was announced as a new language module, and in version 3.6, venv became the official choice for creating Python virtual environments with the [deprecation of the pyenv script](https://docs.python.org/dev/whatsnew/3.6.html#id8). History of how venv came to life aside, let's go to what matters. You can use any version equal to or higher than Python's 3.3 that the commands below should work `¯\_(ツ)_/¯`.

To create a virtual environment:

``` console
$ python -m venv myenv
```

To activate the environment:

``` console
$ source myenv/bin/activate
```

Now pay attention to one thing: this way of creating virtual environments doesn't allow you to create environments to other Python versions than the one you are already using.

``` console
$ python --version
# Python 3.3.0
```

Here I was using Python 3.3.0, so my virtual env has that version. That's when having _pyenv_ installed is a good thing! You only have to use pyenv and switch to the version you want then create the environment. Take a look:

``` console
$ python --version
# Python 3.3.0
$ pyenv local 3.6.4
$ python --version
# Python 3.6.4
$ python -m venv meuoutroenv
$ source meuoutroenv/bin/activate
```

One of the advantages of having one module of this kind built-in the language is that you don't need to install anything else to create your virtual environments. To the people that avoid installing things on the computer like myself, this is fantastic!

## Virtual envs in Python and AI

When you ask an AI coding agent to install a package, it runs `pip install` with whichever Python it finds first. If no virtual environment is active, that is your system Python. On a Linux machine with a recent system install of Python, a package installation can get refused:

``` console
$ python3 -m pip install requests
error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.
```

On other setups the install goes through, and the package lands in the Python that every project on your machine shares. Neither result is what you wanted, and on the second case it can even be an issue if two projects require different packages versions.

### Check where you are

Two quick checks, for you or for the agent, these can be run in the terminal and will check the Python installation path and if you are in a virtual environment:

``` console
which python
python -c "import sys; print(sys.prefix != sys.base_prefix)"
```

Inside an active virtual environment, the first one prints a path ending in something like: `.venv/bin/python` and the second will print `True`, the `sys.prefix` will say the directory of the the current Python installation files while `sys.base_prefix` is the directory of the system-wide Python installation (even when a virtual environment is activated). Following the same logic, outside of the virtual environment, you get the system-with Python path and `False` for the environment check.

### What the agent should do

If you are working with a harness or an agent, your coding assistant should still follow best practices where virtual environments are concerned. It should always follow steps like the ones below:

1. Look for a `.venv` folder in the project before creating anything.
2. If there is one, use it. If there isn't, create it with `python -m venv .venv`.
3. Don't create a second environment next to the first one. Unless permission is given or explicitly asked for it.
4. Remember to activate and use the available virtual environments. Some agent tools run every command in a fresh shell, so an `activate` from one command may not carry over to the next.
5. Never install outside a virtual environment, and never add `--break-system-packages` to get past that error above.
6. Keep `.venv` out of git by adding it to `.gitignore`.

Write those down once, in your `AGENTS.md`:

``` markdown
## Python environment

- This project uses a virtual environment in `.venv`. Use it for every install and every run.
- Only use the virtual environment to run packages and scripts: `.venv/bin/python -m pip install <package>`, `.venv/bin/python -m pytest`.
- If `.venv` doesn't exist, create it with `python -m venv .venv`. Don't create another environment.
- Never install packages into the system Python. Never use `--break-system-packages`.
- `.venv` stays in `.gitignore`.
```

And some prompts to try when you are asking in the moment:

- "Create a virtual environment for this project in .venv with Python's venv module, then install the dependencies."
- "Before you install anything, tell me which Python you are about to use."
- "Use the existing .venv. If you think we need a new one, ask me first."

---

Now that you have your virtual environment created you can go ahead, `pip install` all things and start coding. ☺️

## Links

* [Highlights of Python 3.3 version release](https://docs.python.org/dev/whatsnew/3.3.html#summary-release-highlights "Highlights of Python 3.3 version release")
