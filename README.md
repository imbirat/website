# Flux Code — official website

Production source for the website of **Flux Code**, a Windows desktop AI coding agent.
Built with Next.js (App Router, React Server Components by default), TypeScript, Tailwind CSS v4,
`motion` for animation and `lucide-react` for icons. Monochrome design, no third-party logos,
no tracking scripts, no fake backend.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint (flat config, Next + React Compiler rules)
npm run typecheck  # tsc --noEmit
npm run build && npm run start   # production build, then serve it
```

Requires Node 20.9 or later.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero with app mockup, features, providers, how it works, control and security, feature showcase, simulated demo, FAQ, download call to action |
| `/download` | Download or "Coming Soon", requirements, installation steps |
| `/changelog` | Releases fetched server-side from GitHub Releases; empty and error states |
| `/docs` | Documentation landing with the four guides |
| `/docs/getting-started`, `/docs/providers`, `/docs/permissions`, `/docs/features` | Guides with sidebar, search, table of contents and previous / next |
| `/privacy-policy`, `/terms` | Legal pages built from `content/legal.ts` |
| `not-found.tsx`, `error.tsx` | Branded 404 and an error boundary |
| `sitemap.ts`, `robots.ts`, `manifest.ts` | Generated at build time |

## Configure

Every value that depends on the owner's accounts lives in **`site.config.ts`** (or in the
environment, see `.env.example`). Nothing else in the codebase hardcodes these.

| Value | How to set | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | env (or `VERCEL_PROJECT_PRODUCTION_URL` on Vercel) | Canonical URLs, sitemap, structured data |
| `NEXT_PUBLIC_GITHUB_OWNER`, `NEXT_PUBLIC_GITHUB_REPO` | env | Enables the GitHub link, the changelog and the update-check copy |
| `GITHUB_TOKEN` | env, server only | Optional; raises the GitHub API rate limit for the changelog |
| `download.available`, `download.version`, `download.url` | `siteConfig.download` | Master switch for every download button. With no URL, the installer link is derived as `https://github.com/<owner>/<repo>/releases/latest/download/Installer.exe` |
| `download.assetFileName` | `siteConfig.download` | File name of the installer asset on each release |
| `legal.ownerName`, `contactEmail`, `governingLaw`, `lastUpdated` | `siteConfig.legal` | Owner, contact and jurisdiction on the legal pages |
| `product.telemetry` | `siteConfig.product` | Drives the privacy copy about analytics and telemetry |

With `download.available` set to `false`, every download button renders as a disabled
"Coming Soon" button and no dead link is emitted. With no owner and repository configured, the
changelog shows an empty state and GitHub links are hidden.

## Deploy

The project is ready for Vercel: push the repository, import it, set the environment variables
above and deploy. Next.js builds it anywhere Node 20.9+ is available (`npm run build`,
`npm run start`). Static pages are prerendered; the changelog revalidates once an hour
(`releases.revalidateSeconds`) and retries after a failed read.

## Structure

```
app/            routes, layout, metadata, sitemap / robots / manifest
components/     ui (buttons, section, reveal), layout (nav, footer), home, product (mockups), docs, changelog, legal, brand
content/        copy and data: faq, demo timeline, docs guides, legal texts, product mock content
lib/            site and release helpers, docs registry helpers, seo, focus trap hook
site.config.ts  single configuration file
public/         icon-192.png, icon-512.png
app/icon.svg, favicon.ico, apple-icon.png, opengraph-image.png   brand assets
```

Guides are written as typed data in `content/docs/*.tsx` and rendered through
`components/docs/kit.tsx` (`DocSection`, `Callout`, `Steps`, `Label`, `Prompt`, `CodeBlock`).
Adding a guide: create a `DocGuide` in `content/docs/`, add it to `guides` in
`content/docs/index.ts`; sidebar, search, table of contents, previous / next, sitemap and
static generation follow automatically.

See `DECISIONS.md` for the decisions behind the site and the list of things to verify before launch.
