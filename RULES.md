# Scrum Lake site rules

Read this before you change anything. It is not published on the site.

## Tone and look
- Fun and friendly, with the hand-drawn look: the submarine, the ship, the treasure chest and the faces in bubbles.
- British spelling. No em dashes. No AI clichés.
- Never call Scrum Lake a course and never imply a certificate. Saying it is not a course, or that there is no certificate, is fine.

## The lake
- The lake model lives in `_data/lake_model.yml` and is checked against the Scrum Guide. Parts tagged Guide are in the Guide. Only the depth levels, and anything under Our picture, are ours.
- Hippos stay off the lake page. The shark and the octopus are described but are not on the picture.
- Use John's original artwork files. Never crop parts out of another picture.

## Prices and money
- Prices come from `_config.yml` (`private_workshop`, `past_public_ticket_gbp` and `public_ticket_row_gbp`). Never type a price into a page or into this file. Use the price includes in `_includes/`.
- Private prices are shown plus VAT where it applies. Public ticket prices include VAT. `company.vat_registered` switches the VAT wording off.
- All Agile Limited takes card payments through Ticket Tailor and Stripe.

## People
- John facilitates, with Ryan Brook, Kay Wagner or Scott Richards supporting as needed. Never say "led by" or "lead". Link each name to its own section on /facilitators (for example /facilitators#kay-wagner).
- Name no client and no person from a client.

## Promises
- Never promise a reply time. Say "We aim to reply promptly."

## Public repository
- This repository is public. Keep private business information out of pull requests, comments, commits and code.

## Checking your work
- Build locally before you open a pull request (Jekyll with `jekyll-redirect-from`, `jekyll-sitemap` and `jekyll-feed`).
- Check pages at 1920, 1440, 1280 and 390 wide, with no sideways scroll.
- The agent's cloud network cannot reach the live site, so John's Claude checks the live site after each merge.

## The blog
- Every post needs `lake_topics` in its front matter, using the names in `_data/blog_topics.yml` (Scrum Team, Events, Artefacts, Values, Theory, About the lake). A post may have more than one. The filter on /blog and the labels on posts come from it, so a new story only needs the field added.
