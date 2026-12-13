# IT Junkys website

Homepage for IT Junkys (Technology Support & IT Services). A single self-contained `index.html` (HTML, CSS and vanilla JavaScript), no build step.

- Preview locally: open `index.html` in a browser.
- Deploys: hosted on Vercel as a static site; every push to `main` redeploys.

Placeholders still to fill: opening hours, email and WhatsApp (see the Contact section).

Privacy notice: `privacy.html` (served at /privacy). Fill the amber placeholders (business name, company and ICO numbers, privacy email, retention periods). Fonts are self-hosted in `fonts/` and the hero photo is proxied through `/images/hero.jpg` (see `vercel.json`) so the site makes no third-party requests and needs no cookie banner.

Editable settings at the top of the script in `index.html`: `SOCIAL` (add the LinkedIn URL when the Company Page exists), `HUBS`, and each repair flow's `ref` reference prices in `FLOWS`.

## Website forms

All three forms (Business IT enquiry `#business-enquiry`, repair requests `#finder`, job applications with CV) post JSON to
`/api/enquiry`, `/api/repair` and `/api/apply` (Vercel functions in `api/`, shared code in `api/_mail.js`). They email through Resend.
Set these in Vercel > Project > Settings > Environment Variables, then redeploy:

- `RESEND_API_KEY` – from resend.com
- `FORMS_TO` – inbox for all forms (comma-separate for several)
- `FORMS_FROM` – sender, e.g. `ITjunkys website <onboarding@resend.dev>` (only delivers to the Resend account owner) or an address on a domain verified in Resend

Until they are set, the endpoint returns 503 `not_configured` and visitors are asked to phone instead.
The page only shows "sent" when the endpoint returns `{ ok: true }`.
