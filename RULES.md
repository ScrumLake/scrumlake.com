# Scrum Lake site rules

Read this before you change anything. It is not published on the site: keep RULES.md in `exclude` in `_config.yml`.

Scrum Lake is a separate public brand, run with Ryan Brook. Write "we". It links to and from All Agile.

## Tone and look
- Fun and friendly, with the hand-drawn look: the submarine, the ship, the treasure chest and the faces in bubbles.
- British spelling. No em dashes. No AI clichés. Vary sentence lengths, and avoid lists of three.
- Never call Scrum Lake a course and never imply a certificate. Saying it is not a course, or that there is no certificate, is fine.

## The lake
- The lake model lives in `_data/lake_model.yml` and is checked against the Scrum Guide. Parts tagged Guide are in the Guide. Only the depth levels, and anything under Our picture, are ours.
- Hippos stay off the lake page. The shark and the octopus are described but are not on the picture.
- Use John's original artwork files. Never crop parts out of another picture.
- Scrum Lake is not created or endorsed by Scrum.org. Never suggest it is.
- Pictures come from the lake and the workshops only. No dates, headshots or Miro menus in pictures.

## Prices and money
- Prices come from `_config.yml` (`private_workshop`, `past_public_ticket_gbp` and `public_ticket_row_gbp`). Never type a price into a page or into this file. Use the price includes in `_includes/`.
- Private prices are shown plus VAT where it applies. Public ticket prices include VAT. `company.vat_registered` switches the VAT wording off.
- All Agile Limited takes card payments through Ticket Tailor and Stripe.

## People
- John facilitates, with Ryan Brook, Kay Wagner or Scott Richards supporting as needed. Never say "led by" or "lead". Link each name to its own section on /facilitators (for example /facilitators#kay-wagner).
- Name no client and no person from a client, and no colleagues from client work. Public event hosts and co-presenters may be named.
- Coach wording is always "Certified coach (MOE), with coach training accredited by the Association for Coaching". Never "accredited coach".

## Promises
- Never promise a reply time. Say "We aim to reply promptly."

## Every language
- Scrum terms follow the official translation of the Scrum Guide in that language (scrumguides.org). Never re-translate a Scrum term.
- Every line copied from the Guide is checked character for character against the official text.
- Every line we write ourselves (the lake pictures, "Why it fits", the stories, page text) is checked by a native reader of that language before it goes live. A first draft can be machine or Claude assisted. Nothing goes live on the draft alone.
- Our own ideas stay marked as ours in every language, as on the English site.

## Public repository
- This repository is public. Keep private business information out of pull requests, comments, commits and code.

## Checking your work
- Build locally before you open a pull request (Jekyll with `jekyll-redirect-from`, `jekyll-sitemap` and `jekyll-feed`).
- Check pages at 1920, 1440, 1280 and 390 wide, with no sideways scroll.
- The agent's cloud network cannot reach the live site, so John's Claude checks the live site after each merge.

## The blog
- Every post needs `lake_topics` in its front matter, using the names in `_data/blog_topics.yml` (Scrum Team, Events, Artefacts, Values, Theory, About the lake). A post may have more than one. The filter on /blog and the labels on posts come from it, so a new story only needs the field added.

## Never again (re-check on every card)
Each line is a fault that reached the live site before. Check every line against your change before you open a pull request. You may add a line with a dated note; removing one needs John.
- Nothing private in code, commits, pull request text or comments: no client names, no money, tax or accountant details, no business notes, no links to Claude chats or sessions.
- Every change must be visible to a visitor where the card says. Check the page it should appear on.
- Lists that say "latest" or "newest" show the newest first, in English and Japanese.
- Pictures and their captions sit in the middle of the content column at 1920, 1440 and 1280.
- Every visible Japanese string has a Japanese version: headings, buttons, dates, alt text, the cookie bar and the 404 page.
- Japanese Scrum terms come from the official Japanese 2020 Scrum Guide, and Guide quotes match it word for word.
- In Japanese, "lake" is 湖 in sentences and レイク only inside names. Use the Japanese colon ： in Japanese text.
- A change to an English content page is not finished until its Japanese page has the same change.
- Legal pages are never translated. The Japanese side only has Japanese link titles and the summary page /ja/legal.
- The cookie bar works by keyboard: Tab reaches "Allow cookies" and "Disallow cookies" in English and Japanese, the focus outline shows, and Enter and Space both work. (Added 27 December 2026.)
