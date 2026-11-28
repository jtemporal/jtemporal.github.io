---
bookbanner: true
comments: true
date: 2026-11-28 17:00:00 -0500
description: "How I used Stitch with Google to design a new look for my Jekyll blog and Grok to build it, plus the Netlify migration hiccups along the way."
image: /images/covers/ai.webp
lang: en
layout: post
type: post
related: false
tags:
- geral
title: "Using Stitch with Google and Grok to redesign a Jekyll blog"
author_note: false
---

How I went from this

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-02-02-8.10.26-am.webp" width="48%" alt="">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-02-02-8.10.40-am.webp" width="48%" alt="">
</div>

and this

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-02-02-8.10.36-am.webp" width="48%" alt="">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-02-02-8.10.33-am.webp" width="48%" alt="">
</div>

to this

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-12.02.30-pm.webp" width="48%" alt="">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-12.02.47-pm.webp" width="48%" alt="">
</div>

and this

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-12.03.07-pm.webp" width="48%" alt="">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-12.03.18-pm.webp" width="48%" alt="">
</div>

This is not a full tutorial or a perfect step-by-step. It is more of a behind-the-scenes look at how I used AI tools to rethink my blog, where they helped, where they got stuck, and where I still had to make the judgement calls and apply taste.

## The context

My blog was born in 2016, but [it was a website first and a blog second](https://github.com/jtemporal/old-site). It was a place where people could find out about me and where I could make "public notes" about things I was learning:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-10.17.39-am.webp)

Once I started getting into writing more, in 2019, I felt the need to shift focus [and make it a blog first](https://jtemporal.com/from-0-to-17-thousand-pageviews/). So I went with the cards layout you used to see:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-02-02-8.10.26-am.webp)

Over the past years, I changed the template I was using a lot! From implementing my own modules for language selection, this is a bilingual site after all, to bundling series of posts together. Then I even changed part of the styling so I could have more modern syntax highlighting. And now, after so many years, the change *itch* attacks again.

## The tools

There's no discussion about it: we are in the age of AI and new tools show up every day. My favourite new tool of the moment is [Stitch with Google](https://stitch.withgoogle.com/). Stitch is a Google tool that helps turn prompts, screenshots, and design ideas into visual mockups. It was Stitch that helped me make [My Yarn Stash](https://myyarnstash.app) look like [it had a designer](https://jtemporal.com/ai-powered-development-workflow/#functional-first-pretty-later-because-im-not-a-designer) when it was only me and Claude working on it.

Quick recap of how that went: my first try was asking Stitch to redesign the working app from its link, and it made something pretty that didn't look like my product. What I eventually figured out worked was writing the branding guidelines down first and then giving Stitch screenshots of the app plus the branding document. Giving the tool direction first is a lesson that can probably sum up my whole year.

I always wanted to build a template for my own blog with all the prerequisites I wanted while keeping the same Jekyll engine for simplicity's sake, but making it more modern. And there's no time like the present. Of course I'll also have my favourite AI companions: Claude for some planning and decision making, and Grok with Composer for implementation.

Outside of that, I'll keep using GitHub to host the code and Netlify to deploy and preview it.

## Creating the design for the new blog in Stitch with Google

I started by giving Stitch a bunch of images of my current site and then I said:

```txt
I want to update my site with a more modern look, this is a bilingual technical blog here are the primary pages. I want to have both dark and light mode and to continue with the cards layout
```

Stitch then created a board, and offered the first few designs:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-11.04.27-am.webp)

I picked a few things I liked and asked for some adjustments here and there. I also gave it screenshots of specific pages and asked it to generate them for me using the same design like the about page:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-11.08.26-am.webp)

And the socials page:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-11.09.08-am.webp)

So when we landed on a color scheme I liked, I asked it to create a design document. This is where I made a mistake: Stitch uses `DESIGN.md`, and I gave it my website instead of using the designs I generated. So let's say we went on a detour. It generated 4 design documents with the wrong colours, and even though I prompted a lot to try to correct my errors, it just got stuck.

### Generating the `DESIGN.md` file

So after I realized it was going nowhere, instead of fighting against it I just selected the pages that had the colours I like and asked it to generate the design document from them, and we finally had a good result:

<div style="display: flex; justify-content: space-between;">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-11.58.00-am.webp" width="48%" alt="">
    <img src="/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-11.59.15-am.webp" width="48%" alt="">
</div>

With the design ready I asked Stitch to re-create the leftover pages:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-12.56.01-pm.webp)

This helped me validate the design, and once those were ready I felt confident enough to start exporting some pages:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-12.58.25-pm.webp)

This collection of pages represents what I wanted my blog to look like, so then I did some cleaning: I removed all pages that didn't look like the design so I could avoid having double the work when trying to get AI to understand what was being asked.

## Having Grok build the site from the mockup into a Jekyll blog

Finally, I exported the pages and the `DESIGN.md`, dropped them in the folder I was working on, and started a new Grok session with the following prompt in plan mode:

```txt
hey grok we need to do some work on creating a theme for my blog, I have a few pages designed with Stitch (from google) can you figure out what we need to get these files in shape to hold my blog?

some context:

1. I want to work on the new blog in here: [Path to the new blog repo]
2. I have my old blog in here: [Path to the current blog repo]

some constraints:

1. I want to keep Jekyll as an engine;
2. also make sure no URLs change once the new blog is built;
3. this is going to be hosted on netlify like the old blog is;
4. I want to make sure I can keep having multiple languages for posts;
5. I use collections for some posts, those cannot break;
6. Finally the new theme will have both light and dark mode.

The design is available inside the new blog folder under this directory: stitch_bilingual_blog_post_page_v1 with the design document being found in stitch_bilingual_blog_post_page_v1/ethereal_ink/DESIGN.md
```

After studying the repo from the previous site, Grok understood more about the blog setup and generated a detailed plan of action.

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-8.00.23-pm.webp)

Then *I did my part*: I carefully reviewed the plan it generated, looking for problems and blind spots from the AI, especially around historical knowledge I have about how my site works. But it pretty much nailed all the details.

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-8.02.17-pm.webp)

It mapped out the corresponding mockups from Stitch versus existing pages I had in the blog:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-8.04.38-pm.webp)

When I first started this project in Stitch, I didn't have some pages I currently have, so there were no mockups for the Videos page, for example. But that shouldn't be a problem because I could add more mockups and work on the missing pages later. So I approved as it was.

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-8.34.27-pm.webp)

Then Grok went to work, asking for permissions here and there. Once it finished what it was doing, I asked it to run the server for me:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-06-29-9.01.58-pm.webp)

As expected: I still needed to adjust a few things. After some back and forth between me and Grok, and adjusting details here and there, the site was finally in a good enough spot.

## Migration plan for Netlify with help from Grok

Getting the site working locally was only part of the migration. The real test was moving it into the existing Netlify setup without breaking the live blog.

With the site functional and without any visible problems from my interactions and adjustments, I asked:

```txt
cool now I think it is time to deploy this to Netlify and remove the old blog from there... let's work migrating it, let me know what I need to do?
```

And Grok gave me all the details about what to do:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-10.55.56-am.webp)

Here's the quick list of steps (if you want the full list [I logged the response in this gist](https://gist.github.com/jtemporal/e5d722f01b28915e0ff116077e1d65ec)):

1. Connect the new repo;
2. Confirm build settings;
3. Deploy the new site;
4. Retire the old repo.

But let's just say it wasn't as simple as the steps made it out to be. Spoiler alert: I faced 2 issues. The first problem: A long time ago when I set up Netlify for the first time I only gave it access to the repos it absolutely needed:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-11.00.18-am.webp)

That means that I couldn't see my new repo, so I needed to adjust that configuration again. This is configured on GitHub's side, so if you did the same thing I did, here's a [more detailed step by step](https://jtemporal.com/giving-netlify-access-to-a-new-github-repo/) blog post on updating the list of repos Netlify has access to.

But I basically added the new repo to the list of repositories Netlify had access to within GitHub, as you can see below:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-11.07.23-am.webp)

With that fixed I went on to link the repo in the blog project I have on Netlify. So I went and linked the new repo and triggered the Deploy… and it failed.

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-12.10.45-pm.webp)

The good side is Netlify keeps the previous deploy alive, so I don't have to worry about my site being down, but I still need to fix the situation. I went into the failed step and found the first error and copied the log from there. Then I pasted the error into Grok and said the deploy failed:

```txt
something went wrong: 12:09:55 PM: Failed during stage 'Install dependencies': dependency_installation script returned non-zero exit code: 1
```

Grok started by comparing the new setup with the old working setup, which was exactly the context I needed it to use.

The root cause was a Ruby version mismatch. Netlify was using Ruby 3.4.1, which forced `google-protobuf` to compile from source. That required `rake`, but `rake` was not available during Bundler's install. The old site used Ruby 3.2.0, where the build could use prebuilt gems instead.

The fix was:

1. Set `RUBY_VERSION` back to `3.2.0` in `netlify.toml`;
2. Add `gem "rake"` to the `Gemfile`;
3. Update `Gemfile.lock`;
4. Keep local development on Ruby 3.4.1 with `.ruby-version`, while Netlify uses Ruby 3.2.0.

The useful part here wasn't just the fix. It was that Grok looked at what used to work and compared it with what changed. That's the kind of debugging context that is easy to forget when you are in the middle of a migration.

This time the deploy happened without a hitch:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-12.29.20-pm.webp)

And the result you see live now!

## One more thing: PageSpeed test

Since my previous design didn't have a great score on the [PageSpeed test](https://pagespeed.web.dev), especially on accessibility, I thought I should do a check on the new one as well. Right after the deploy this was the evaluation for the site:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-1.28.12-pm.webp)

So I asked Grok to look into it and the improvement was clear:

![](/images/using-stitch-with-google-and-grok-to-redesign-a-jekyll-blog/screenshot-2026-07-01-1.28.32-pm.webp)

Both Performance and Accessibility improved quite a bit. Now I need to work on SEO to get it back to 100, but this will stay as a task for later since as I write this I have a blog post to publish and an old repo to deprecate.

*Note from future Jess*: This blog post sat on my drafts for a few months but the only thing I missed from deprecating the old repo was the amazing amount of contributions I had across years of pre-AI hacktoberfests. So in order not to lose this history completely, I only archived the old blog repo instead of deleting it, [you may find it here](https://github.com/jtemporal/old-blog-v2).

## Lessons learned

The AI tools helped a lot, but this still needed human checkpoints.

With Stitch, I had to notice when the design document was going in the wrong direction and reset the process. With Grok, I still had to review the plan before approving the implementation. After that, I had to decide what "ready" meant, validate the site locally, deploy it, and make sure production matched what I saw on my machine.

That was probably the biggest takeaway for me: AI can move the work forward, but it still needs context, review, and a clear definition of done.

## Recap

Redesigning my blog with AI tools worked well, but not because I handed everything over and waited for a perfect result.

The things that helped the most were:

1. Using Stitch to explore the visual direction before touching the code;
2. Catching the wrong `DESIGN.md` detour instead of trying to force it to work;
3. Giving Grok enough context about the old and new blog repos;
4. Reviewing the implementation plan before approving the changes;
5. Keeping the old Netlify deploy alive while testing the new one;
6. Validating locally and then checking production after the deploy.

If I had to summarize the process, I'd say this: AI tools made the redesign faster, but the important part was knowing when to guide them, when to stop and reset, and when the result was good enough to ship.
