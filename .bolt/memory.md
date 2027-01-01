# Project memory

## Product intent & audience

- Personal website (Next.js, static export) intended to be hosted on GitHub Pages.
- Contains at least a home page and an "About me" (Sobre mí) page → personal/portfolio-style site for an individual.
- Owner audience: non-technical user deploying via GitHub; content in Spanish.

## Brand personality & voice

- Spanish-language site; assistant/user communication in Spanish.

## Visual design & UX direction

- Static multi-page structure (home + about). No specific aesthetic decisions recorded yet.

## Decisions, constraints & rationale

- Deployment target is GitHub Pages via GitHub Actions (user must set Source = GitHub Actions in repo Settings → Pages).
- Build must produce a static `index.html` at repo output root; verified locally that the full build generates it.
- A malformed pnpm config file (missing `packages` field) was breaking dependency installation and thus the Pages build; it was fixed.
- A `pnpm-lock.yaml` / frozen-lockfile install path is also expected to work (matches CI environment).
- Site is currently configured with custom domain `longhi.cl` (CNAME-like file present). User has not yet confirmed whether to keep it or switch to the default `username.github.io/repo` URL.
- Deployment trigger: pushes to `main` branch auto-build and publish.

## Open questions & assumptions

- Does the user want to keep `longhi.cl` (requires custom domain setting in Pages + DNS records at their registrar) or use the free `github.io` path?
- Custom DNS setup at the registrar is unverified.