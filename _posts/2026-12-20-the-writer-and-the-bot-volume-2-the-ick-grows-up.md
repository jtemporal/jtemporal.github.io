---
layout: post
type: post
bookbanner: true
comments: true
date: 2026-12-20 10:00:00 +0000
description: "A winter fairy tale about a writer, two new robots called Stitch and Grok, and the ick that came back to demand a blog redesign."
image: /images/fairy-tale-volume-2/01-winter-morning-grown-ick.webp
lang: en
related: true
posts_list:
- the-writer-and-the-bot-fairy-tale
- using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog
tags:
- ai
- geral
title: "The writer and the bot, volume 2: the ick grows up"
translations:
  - url: "/a-escritora-e-o-robo-volume-2-o-rancinho-cresceu"
    lang: "pt"
---

On a particularly cold winter morning, with fairy lights in the window and her usual coffee in hand, the writer opened her blog. And there the <i>ick</i> was again.

It's the monster that makes every writer (and developer) want to change their whole website. In [the first tale](https://jtemporal.com/the-writer-and-the-bot-fairy-tale/), it was a baby. Now it came back. Grown. Stronger. And much harder to defeat.

<img alt="The writer sits at her desk with a mug of coffee on a snowy winter morning, fairy lights around the window, while the grown ick, a huge dark spiky monster with glowing red eyes, looms behind her next to a screen showing a colourful geometric blog design." src="/images/fairy-tale-volume-2/01-winter-morning-grown-ick.webp" class="img-post">

Prefer watching? Here’s a walkthrough of the same topic:

<center>
<iframe style="max-width:100%; width:560px; aspect-ratio:16/9; height:auto;" src="https://www.youtube.com/embed/MP8KOxSIy6Y" title="The writer and the bot, volume 2: the ick grows up" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</center>

But the writer's magic had changed too. Her trusty robot had new friends: Stitch, a Google tool that turns screenshots into mockups, and Grok, a new robot that builds what the writer draws.

<img alt="The writer smiles with open arms as she introduces her robot friends: her trusty purple robot floating above, a glowing clipboard character holding a pencil, and a black spherical robot with a glowing ring and the Grok logo." src="/images/fairy-tale-volume-2/02-new-robot-friends-stitch-grok-v3.webp" class="img-post">

Driven by the fully grown ick, the writer had no choice but to cast the beginning spell of an ancient magic: a website overhaul. The first step was to draft and redesign.

In Stitch she added the ingredients: her old website pages. As the spell started to develop, Stitch started drawing pages out of thin air.

<img alt="A Stitch board with the first home mockups: one light-mode layout and three dark-mode options." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/stitch-first-home-design-options.webp" class="img-post">

But something went wrong. As the writer asked for a design document, she gave the wrong ingredient: she gave Stitch her old website instead of her new pages.

The ick gave an eerie laugh as the spell started to fail.

<img alt="The writer calmly holds out a page mockup with her eyes closed, while the grown ick laughs with its mouth wide open, surrounded by swirling purple magic and floating page mockups." src="/images/fairy-tale-volume-2/03-ick-eerie-laugh-wrong-ingredient.webp" class="img-post">

The more she tried to fix it, the more stuck it got, until she noticed where it all went wrong. The writer took a calming breath, picked the pages with the colours she loved, and asked again. This time, the design document came out right.

<img alt="The Ethereal Ink design system in light mode, with colour swatches, type samples, and UI components." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/ethereal-ink-design-system-light.webp" class="img-post">

But this was only the beginning. With the new designs organized, the writer called Grok to action. Grok studied the old blog and wrote a plan, and the writer checked it before saying yes.

<img alt="Grok's migration plan waiting for approval, comparing the Stitch mockups with the old Jekyll site." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/grok-jekyll-theme-migration-plan.webp" class="img-post">

Grok began the work, and work it did. Page after page, the new nifty AI made headway in implementing the new look. The writer worked alongside it, adding her own magic to the pile as she approved prompts and tested pages.

<img alt="The writer smiles and points at a glowing design sketch on her desk while the black Grok robot leans in with a stylus, with floating design panels and a snowy window behind them." src="/images/fairy-tale-volume-2/06-writer-and-grok-working-v3.webp" class="img-post">

Eventually the website came together as the first spell finished, but the ick looked smug. After all, a fully developed website that isn't deployed means nothing.

<img alt="The grown ick crosses its arms and grins smugly, its red eyes half closed, beside a cluster of floating website page mockups in purple mist." src="/images/fairy-tale-volume-2/07-smug-ick-undeployed-v3.webp" class="img-post">

The writer quickly started pushing changes so the cloud could do its part in this ancient magic, but the ick attacked again. First, Netlify couldn't even see the new repo. The protection spell the writer had set long ago, only allowing Netlify to see certain projects, kept Netlify from seeing the new temporary repo.

<img alt="Netlify's repo picker, listing only the older public repos and not the new blog." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/netlify-limited-repo-list.webp" class="img-post">

The writer quickly cast an augmentation spell giving Netlify access to the new repo.

<img alt="GitHub repository access for Netlify, now including the new-blog repo in a short selected list." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/github-netlify-repo-access-updated.webp" class="img-post">

Then the deploy failed. The old site stayed up, so no harm done.

<img alt="A failed Netlify deploy for jtemporal, with Initializing marked failed and later steps skipped." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/netlify-deploy-failed.webp" class="img-post">

Grok took action and compared the old setup with the new one and found the issue: a newer Ruby was the problem. As the writer dusted off the old Ruby from the shelf with determination, the ick started looking scared.

<img alt="The writer reaches up to a bookshelf for a glowing jar holding a red gem, a feather duster in her other hand, while the grown ick watches nervously from the left." src="/images/fairy-tale-volume-2/04-dusting-off-old-ruby.webp" class="img-post">

The writer also added one small gem to this second spell, and this time the deploy went through.

<img alt="The Netlify deploys list, with a later production deploy marked Published above the failed one." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/netlify-deploy-published.webp" class="img-post">

The new blog was live, like a gift under the tree.

<img alt="Before: the old blog home page, with post cards in a plain white grid and repeated Hacktoberfest and Open Source covers." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/old-blog-home-cards.webp" class="img-post">

<img alt="After: the redesigned home page, with rounded post cards under a Latest Posts heading." src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/new-blog-home-cards.webp" class="img-post">

The ick shrank fast. The robots did a lot of the work, but the writer was the one who caught the wrong turn, read the plan, and decided when it was ready.

To this day, the ancient magic seems to have taken root. New robots are here to stay, the blog magic is stronger than ever, and the ick was successfully relegated to the distant corner from whence it came, not to be seen for at least 200 pull requests.

<img alt="The writer and her three robots gather around a glowing gift box and a floating screen showing the new blog, beside a lit Christmas tree, while the small ick peeks in from the dark window." src="/images/fairy-tale-volume-2/05-gift-under-tree-banished-ick-v3.webp" class="img-post">

> The end

---

<i>Want the real behind-the-scenes version? Read </i>[<i>Using Stitch with Google and Grok to redesign a Jekyll blog</i>](https://jtemporal.com/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/)<i>.</i>
