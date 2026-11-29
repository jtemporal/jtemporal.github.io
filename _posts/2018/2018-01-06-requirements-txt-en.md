---
author_note: false
comments: true
date: 2018-01-06 08:00:00
last_modified_at: 2026-11-29
description: Learn about the requirements.txt file
image: /images/covers/pro_tip.webp
lang: en
layout: post
tags:
- protip
- python
- requirements
- dependencies
- versioning
- versions
- english
- AI
title: 'Python project dependencies: requirements.txt'
translations:
- lang: pt
  url: /requirements-txt
type: post
---

After a long conversation the other day about dependencies and environments reproducibility, I decided to make this post to talk about a very common file in Python projects that I see all around: the requirements.txt.

A common step in setting up Python development environments is to install dependencies. This step is often performed as follows:

```bash
$ pip install -r requirements.txt
```

But what is this file really? According to pip [documentation on requirement files](https://pip.pypa.io/en/stable/user_guide/#requirements-files):

> “Requirements files” are files containing a list of items to be installed using pip install

That is, this file is nothing more than a text file, containing a list of packages to be installed during pip install.

## Let’s go to an example

Considering this requirements.txt here:

```txt
-e git+https://github.com/jtemporal/caipyra.git@master#egg=caipyra
seaborn==0.8.1
pandas>=0.18.1
serenata-toolbox
```

We have several important information, let’s go over it line by line:

- `-e git+https://github.com/jtemporal/caipyra.git@master#egg=caipyra`: This way we were able to install Python packages that are available on GitHub but not on PyPI. This is a really cool tip when, for example, you need the development version of a library or when you prefer to use a fork instead of the traditional version of the package.
- `seaborn==0.8.1`: We are installing version 0.8.1 of seaborn package. Fixing the version in this way is interesting because it ensures that your project will always be working since changes in the packages are indicated by the change in the version number.
- `pandas>=0.18.1`: In the same way that the == sign defines a specific version to be installed, when we use the >= sign in this list, we are saying that we want to install a version of the library higher that is equals to 0.18.1 or higher than that. Interesting in this case is to note that you can define a range of versions, for example, `pandas>=0.15.0, <=0.18.1`.
- `serenata-toolbox`: When we don’t specify a version, pip will always try to install the latest version available of the specified package.

## Creating your requirements.txt

A simple way to create your own requirements file is to use the pip freeze command as follows:

```bash
$ pip freeze > requirements.txt
```

The command pip freeze lists the Python packages installed in your environment in the terminal already in the format that the pip install can understand, by associating it with the > redirection operator you can write the same list that appears in the terminal inside the text file.

## Using requirements.txt with AI

Coding agents tend to be pretty good at following what is already in repos, but it still might hallucinate and create a `pyproject.toml`, a `Pipfile` or a lockfile, because it has seen all of those in other projects. Or worse: it may install the package and never record it anywhere, which is how a friend's clone ends up failing on the first run.

If your project uses a requirements.txt, say so, and say what you expect to happen after an install. These are some prompts I’ve used in the past you can use on your projects:

- "Add pandas to this project. Install it, add it to requirements.txt with a version, and show me the diff."
- "Install the dependencies from requirements.txt into the existing .venv."
- "This project uses requirements.txt. Don't create a pyproject.toml or any other dependency file."
- "Check that requirements.txt matches what is installed, and list anything missing or extra. Don't change the file yet."

And if you use `AGENTS.md`, here’s a block you can copy and paste in yours:

```markdown
## Python dependencies

- Dependencies live in `requirements.txt`. Do not create `pyproject.toml`, `Pipfile` or lockfiles.
- After `pip install <package>`, add the package to `requirements.txt` with a version.
- Install from the file with `pip install -r requirements.txt`, inside the `.venv` environment.
- Don't run `pip freeze > requirements.txt` unless I ask.
- Don't change or remove existing version pins without asking.
```

This will help any agent keep your dependencies to the `requirements.txt` instead of creating another dependency file. If starting with a new agent it will know to run the `pip install` correctly without loading in all the repo context in order to figure out what to do. And it also put some guardrails in place to avoid overwriting versions and the file itself.

Awesome right? Now just create dependency files for all projects 😜

## Links

- [Caipyra](https://github.com/jtemporal/caipyra)
- [pandas](https://pandas.pydata.org/)
- [seaborn](https://seaborn.pydata.org/)
- [serenata-toolbox](https://github.com/datasciencebr/serenata-toolbox)
- [A post on control and redirection operators](https://unix.stackexchange.com/questions/159513/what-are-the-shells-control-and-redirection-operators)

## Thanks

Thanks to friends who participated in the conversation about dependencies and environments reproducibility <3
