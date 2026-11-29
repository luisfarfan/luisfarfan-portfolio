# Luis Farfán Portfolio

The bilingual personal site of Luis Farfán, a software engineer and founder of PROXIMA. The site brings together project case studies, a technical blog, experiments, and release notes.

The Modern Engineering design uses Geist and Geist Mono, graphite and steel-blue tones, a project explorer with real captures, and a restrained responsive layout. Both themes follow the system until the visitor chooses a preference. Pointer effects and animated previews respect reduced motion.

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

To add the home portrait, place the image in `public/media/`, register its dimensions and alt text for both languages in `src/content/media.json`, and set its media ID in the `portrait` field of both `home.md` files.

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
