# IT Junkys website

Homepage for IT Junkys (Technology Support & IT Services). A single self-contained `index.html` (HTML, CSS and vanilla JavaScript), no build step.

- Preview locally: open `index.html` in a browser.
- Deploys: hosted on Vercel as a static site; every push to `main` redeploys.

Placeholders still to fill: opening hours, email and WhatsApp (see the Contact section).

Privacy notice: `privacy.html` (served at /privacy). Fill the amber placeholders (business name, company and ICO numbers, privacy email, retention periods). Fonts are self-hosted in `fonts/` and the hero photo is proxied through `/images/hero.jpg` (see `vercel.json`) so the site makes no third-party requests and needs no cookie banner.

Editable settings at the top of the script in `index.html`: `SOCIAL` (add the LinkedIn URL when the Company Page exists), `HUBS`, and each repair flow's `ref` reference prices in `FLOWS`. The repair request form is front-end only; nothing is sent.
