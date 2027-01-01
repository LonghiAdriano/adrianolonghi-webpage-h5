# Project memory

## Product intent & audience

- Personal website (Next.js, static export) hosted on GitHub Pages with custom domain `longhi.cl`.
- Contains at least home + "Sobre mí" pages; personal/portfolio-style site for an individual.
- Owner is non-technical, deploying via GitHub; content and communication in Spanish.

## Brand personality & voice

- Spanish-language site; explanations to the user kept simple and non-technical.

## Visual design & UX direction

- Static multi-page structure (home + about). Site has styles and animations, but no specific aesthetic decisions recorded yet.

## Decisions, constraints & rationale

- Deployment via GitHub Actions (pushes to `main` auto-build and publish); user must keep Settings → Pages → Source = GitHub Actions.
- Build must produce a static `index.html` at output root.
- Root cause of "unstyled text" bug (fixed): the build used a base path for the repo subfolder (`/adrianolonghi-webpage-h5/`), which breaks asset URLs when served from the custom domain root. Fix: build always with root-relative paths regardless of repo name; CNAME-style custom domain file is generated into every publish so GitHub Pages keeps serving `longhi.cl`.
- A malformed pnpm config file (missing `packages` field) previously broke installs/builds; fixed. Frozen-lockfile install path expected to work in CI.
- User hasn't confirmed final preference between `longhi.cl` and the free `github.io` URL, but current setup assumes `longhi.cl`.

## Open questions & assumptions

- Custom DNS records at the registrar for `longhi.cl` are unverified — if the domain still doesn't resolve, DNS setup is the next thing to check.
- Confirm whether user wants to permanently keep `longhi.cl`; if they switch to `username.github.io/repo`, the base-path config would need to be reintroduced.