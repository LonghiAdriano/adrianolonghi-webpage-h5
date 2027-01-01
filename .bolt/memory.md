# Project memory

## Product intent & audience

- Personal website (Next.js, static export) hosted on GitHub Pages with custom domain `longhi.cl`; owner is non-technical, deploys via GitHub, content and communication in Spanish.
- Site content includes home, "Sobre mí", a news/updates section ("noticias"), a "Convicciones" text section, and a contact form.
- Owner wants to edit content easily without touching code.

## Brand personality & voice

- Spanish-language site; explanations to the user kept simple and non-technical.

## Visual design & UX direction

- Static multi-page structure with styles and animations; no specific aesthetic decisions recorded yet.

## Decisions, constraints & rationale

- Deployment via GitHub Actions (pushes to `main` auto-build and publish); user must keep Settings → Pages → Source = GitHub Actions.
- Build must produce a static `index.html` at output root.
- Fixed "unstyled text" bug: builds must always use root-relative paths (not a repo-subfolder base path) when serving from `longhi.cl`; CNAME-style domain file generated into every publish.
- Fixed malformed pnpm config (missing `packages` field) that broke installs; frozen-lockfile install expected in CI.
- Proposed (not yet confirmed) approach for easy editing: move editable content (noticias, textos, contacto) to an online database, plus a private admin page with password authentication using simple forms; public pages read content at request time so changes appear instantly without republishing. Requires auth (credentials must be kept in secure storage, never in code/memory).
- Simpler alternative offered: editing files directly in the GitHub browser UI, but less comfortable for a non-technical user.

## Open questions & assumptions

- Awaiting user confirmation of the admin-panel + database approach and which sections they want editable (noticias, Convicciones, contact form suggested).
- DNS records for `longhi.cl` at the registrar are unverified — if the domain doesn't resolve, check DNS.
- Assumed permanent use of `longhi.cl`; switching to the `github.io` URL would require reintroducing the repo base-path config.