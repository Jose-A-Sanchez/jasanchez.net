# jasanchez.net

Personal portfolio site for Andy Sanchez, identity and access management. Plain HTML, CSS and JavaScript with no build step.

## Structure

- `index.html` – home page (about, experience, work, side projects, skills, credentials, FAQ, contact)
- `projects/` – one case study page per project
- `styles.css` – all styles; the accent color is `--sky` at the top
- `photos/` – images, including screenshots of the live project sites
- `brand/` – logo mark and favicons
- `resume.pdf` – the resume linked from every page
- `PRODUCT.md` – what the site is for and the rules it keeps (not published)
- `script.js` – mobile menu, active nav link, contact form

## Deploy

Hosted on Cloudflare Workers (static assets), deployed automatically from the `main` branch. `wrangler.jsonc` serves the repo root; `.assetsignore` keeps repo-only files from being published.

## To do

- Add the Formspree form ID in `index.html`
