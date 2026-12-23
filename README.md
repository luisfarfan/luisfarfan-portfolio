# Luis Farfán Portfolio

The bilingual personal site of Luis Farfán, a software engineer and founder of PROXIMA. The site brings together project case studies, a technical blog, experiments, and release notes.

The work leads: each project has a color plate with a real capture on the home, and a case page that states the problem, the solution, how it works (as a diagram), what has been verified and what is still missing. Type is Mona Sans, with Geist Mono for code and version numbers. Both themes follow the system until the visitor chooses a preference, and motion respects reduced motion. `PRODUCT.md` and `DESIGN.md` record who the site is for and how it should look; `EDITORIAL.md` is the voice guide.

## Local development

Use Node.js 24 and pnpm 10. The pinned pnpm version is declared in `package.json`.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Astro serves the site at http://localhost:4321.

```sh
pnpm check
pnpm build
pnpm preview
```

To reproduce Cloudflare redirects and localized 404 responses, serve the build with Wrangler.

```sh
pnpm exec wrangler dev --port 4395
```

In another terminal, run the route smoke tests.

```sh
node scripts/smoke.mjs http://127.0.0.1:4395
```

## Content and routes

Astro Content Collections validate the Markdown frontmatter in `src/content/`. Spanish is served at the root and English under `/en/`. The Blog uses the canonical `/writing/` path and legacy `/blog/` links redirect there. Topics, series, the archive, and RSS each have their own routes.

| Content | Source |
| --- | --- |
| Blog posts and notes | `src/content/blog/{es,en}/` |
| Project case studies | `src/content/projects/{es,en}/` |
| Updates and releases | `src/content/updates/{es,en}/` |
| Home copy, biography, and supporting pages | `src/content/views/{es,en}/` |
| Captures, video, and localized media metadata | `public/media/` and `src/content/media.json` |

### Project pages

A project is one Markdown file per language. Its frontmatter carries the whole case: `tagline`, `problem`, `solution`, `capabilities`, `diagrams`, `architecture`, `verified`, `limits` and `facts` (a fact labelled `Versión` / `Version` is the one shown on plates and lists). `area` decides where it appears: `commerce`, `agents` and `creation` on the home and on Projects, `lab` on Lab. The Markdown body is optional extra context.

### Diagrams

Diagrams are data, not images. Each one is a bilingual spec in `src/diagrams/index.ts` (nodes on a 10-unit grid, edges, optional groups) that `src/components/Diagram.astro` draws as inline SVG with the site's tokens, so it follows the theme and the project's color. A project page references a diagram by its `id`.

### Media

Place files in `public/media/<project>/` and register them in `src/content/media.json` with dimensions, alt text and a caption in both languages. An image may have a `dark` variant, shown in the dark theme. A video with `loop: true` plays muted while it is on screen and gets controls when the visitor prefers reduced motion.

## Deployment

The GitHub Actions workflow validates the frozen install, Astro and TypeScript, the static build, and a Wrangler dry run. The deployment job runs on `main` once the following GitHub Actions settings are configured.

| Setting | Value |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` repository variable | ID of the target Cloudflare account |
| `CLOUDFLARE_SMOKE_URL` repository variable | Public URL to verify after deployment |
| `CLOUDFLARE_API_TOKEN` repository secret | Token with permission to deploy Workers in that account |

The target Worker is `luisfarfan-portfolio` and serves `dist/` as Static Assets. The canonical site URL lives in `src/config/origin.mjs`.

## Editorial guide

See [EDITORIAL.md](EDITORIAL.md) for the site’s voice, terminology, and publishing standards. The [editorial backlog](docs/editorial-backlog.md) records article ideas, source material, and what needs review before publication.
