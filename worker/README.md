# Enquiry form Worker

A small Cloudflare Worker that sends the private workshop enquiry form on /team and /book to our email. Jekyll does not publish this folder (`exclude` in `_config.yml`).

- It stores nothing and logs nothing a visitor typed. Cloudflare keeps each email's sender, recipient and subject for 31 days, so the subject is always the same.
- The email is plain text. Whatever a visitor types arrives as text, never as code.
- It only accepts the form from https://scrumlake.com, has a rate limit, and has a hidden field that catches robots.
- After sending, it returns the visitor to the page they came from, at `#enquiry-sent` or `#enquiry-failed`.

## Settings in Cloudflare

These are set in Cloudflare, never in this repository. There are no keys.

- `FORM_TO`: the address enquiries go to. It must be a verified destination address in Cloudflare (Email, Destination addresses).
- `FORM_FROM`: the address the email is sent from. It must be on a domain in the same Cloudflare account that can send email.

## Switching the form on or off

The site shows the form when `enquiry_form_action` in `_config.yml` holds the Worker's address. With it empty, the pages show the email button instead.

## Tests

`node --test worker/enquiry.test.mjs` runs the tests. They use a stand-in for Cloudflare's email, so nothing is sent.
