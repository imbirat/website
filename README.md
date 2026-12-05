# Flux Code website

Marketing site for Flux Code, a desktop AI coding agent. Built with Next.js
(App Router), TypeScript and Tailwind CSS. Dark theme only.

The download is live: every Download button points at the installer committed to
`release/Installer.exe` in `imbirat/Flux-Code`. Emptying `downloadUrl` in
`site.config.ts` switches the site to its disabled, shimmering "Coming soon"
state.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the development server at `http://localhost:3000` |
| `npm run build` | Production build (outputs to `.next`) |
| `npm start` | Serve the production build |
| `npm run typecheck` | Run TypeScript with no emit |

The build output folder is `.next`. This is a Next.js server app: `/` is
redirected with `next.config.ts`, the changelog is fetched on the server, and
pages use the Metadata API. It is not exported as a static folder.

## Download link

`site.config.ts` is already set to the beta installer:

```ts
downloadUrl:
  "https://github.com/imbirat/Flux-Code/raw/main/release/Installer.exe",
```

This is the installer committed at `release/Installer.exe` on `main`, so the URL
always serves the newest build. Before launch, the link was checked end to end:
GitHub responds with a 302 to `raw.githubusercontent.com`, then
`application/octet-stream` with a Windows `MZ` header. It is a real executable,
not a Git LFS pointer or a web page.

The header, hero and closing call to action all use the same component and link
straight to that URL, with no lookup. To change the link, edit `downloadUrl`.

- While it is empty, every Download button is a disabled `<button>` with
  `aria-disabled="true"` and no link. The hero shows the shimmering
  `Coming soon` label, removed under `prefers-reduced-motion`.
- When it is set, the buttons become normal links and `Coming soon` disappears.
- `github.owner` and `github.repo` are set to `imbirat/Flux-Code`, which enables
  the GitHub buttons, the installer `Updated` label and the changelog.

## Site configuration

Everything editable lives in `site.config.ts`:

```ts
export const siteConfig: SiteConfig = {
  name: "Flux Code",
  url: "https://fluxcode.example", // replace with the production origin
  description: "...",
  downloadUrl:
    "https://github.com/imbirat/Flux-Code/raw/main/release/Installer.exe",
  github: { owner: "imbirat", repo: "Flux-Code" },
};
```

- `url` is used for canonical URLs, the sitemap, robots and social cards.
  Replace `https://fluxcode.example` before launch.
- `github.owner` + `github.repo` enable the changelog, the installer `Updated`
  label and the GitHub buttons. Both are set to the real repository.
- `GITHUB_TOKEN` is an optional **server-side** environment variable. It raises
  the GitHub API rate limit for the changelog and installer check. Never prefix
  it with `NEXT_PUBLIC_`; it must not reach the browser.

## Deploy

### Vercel (default)

1. Replace `siteConfig.url` with the production domain.
2. Push the project to a GitHub repository.
3. In Vercel, **Add New → Project**, import the repository. Vercel detects
   Next.js automatically. Keep the default build command (`npm run build`) and
   output (`.next`).
4. Add `GITHUB_TOKEN` under **Settings → Environment Variables** if desired.
5. Deploy. No database, cookies or other services are required.

### Any Next.js host

Run `npm install`, then `npm run build`, then `npm start` behind HTTPS. The host
must support a Node.js server (for redirects, server-rendered metadata, the
changelog fetch and image generation). Platform-specific deployment steps for
Vercel, Docker, Node servers and other providers are in the
[Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying).

## Changelog

`/changelog` reads GitHub on the server, revalidated hourly. It shows up to 30
published releases, newest first. Pre-releases get a `Beta` badge, drafts are
skipped, and the newest entry is marked `Latest`.

The repository has no published GitHub Releases yet, so the page falls back to
the latest 30 commits on `main`. Each row shows the short hash, date and first
line of the commit message, expands to the rest of the message as sanitized
Markdown, and links to the commit on GitHub.

- GitHub is never called from the browser.
- Images in notes are stripped, and scripts, styles and iframes are not allowed,
  so the page makes no third-party requests. Links are restricted to
  http/https/mailto and forced to `rel="noopener noreferrer"`.
- If GitHub is unreachable, rate-limited or not configured, the page shows its
  last cached build or `No releases yet. The first version is coming soon.`
  instead of an error.
- The home page reads only the latest commit that touched
  `release/Installer.exe` for the optional `Updated` label. That fetch is cached
  for 10 minutes and fails silently.

## Performance

Measured on the production build with Lighthouse mobile emulation (4× CPU,
slow 4G):

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/home` | 73 | 100 | 100 | 100 |
| `/changelog` | 80 | 100 | 100 | 100 |
| `/tos` | 83 | 100 | 100 | 100 |

In the latest run, the homepage measured FCP and LCP 0.8 s, CLS 0, and Total
Blocking Time 1,780 ms. The changelog measured 0.9 s and 850 ms; the legal page
measured 0.8 s and 680 ms. Performance has ranged from 73 to 83 across runs
because blocking time varies; the other three categories stay at 100.

The homepage authors no client-side code, but the Next.js App Router ships its
React, router and hydration runtime on every route: about 140 KB of compressed
external JavaScript here, plus a 45 KB inline RSC payload. The brief asks for
under 100 KB of first-load JavaScript and 95+ mobile performance. The runtime
alone is about 140 KB, and its boot accounts for almost all of the blocking
time; Next.js has no supported option to omit it for a route. Because App
Router, Server Components and `next/image` are required, the stack was kept and
the gap is recorded in `DECISIONS.md` rather than hidden.

## Before launch

- [ ] Replace `https://fluxcode.example` in `site.config.ts` with the production
  origin.
- [ ] Replace the legal placeholders in `/tos` and `/privacy-policy`:
  `[Company name]`, `[governing law]`, `[jurisdiction]`, `[contact email]`,
  `[contact address]`.
- [ ] Have both legal pages reviewed by a lawyer. They are drafts, not legal
  advice.
- [ ] Confirm the installer link still returns the executable, not a Git LFS
  pointer or an HTML page.
- [ ] Re-run Lighthouse on the deployed origin (see Performance above).

## Project layout

```
app/
  home/page.tsx           Home page and all marketing sections
  tos/page.tsx            Terms of Service
  privacy-policy/page.tsx Privacy Policy
  changelog/page.tsx      Releases, or commits when there are none, from GitHub
  not-found.tsx           Branded 404
  layout.tsx              Fonts, metadata, header and footer
  opengraph-image.tsx     Generated social card
  sitemap.ts robots.ts    SEO routes
  globals.css             Design tokens and component styles
components/               Header, footer, icons, app preview, FAQ, etc.
lib/                      GitHub, Markdown sanitizing, FAQ and SEO helpers
public/flux-code.svg      Logo mark and favicon
site.config.ts            Download, repository and site URL settings
```

## Notes

- No authored client components, no analytics, no cookies and no third-party
  runtime requests. The logo uses `next/image`, as the stack requires; the rest
  of the first-load JavaScript is the Next.js App Router runtime itself.
- The logo is an unoptimized local SVG, so it never hits the image optimizer or
  an external host.
- Fonts (Inter and IBM Plex Mono) are downloaded at build time by `next/font`
  and self-hosted. The social image uses a bundled Inter file. Both families are
  licensed under the SIL Open Font License.
- The app preview is built in HTML/CSS and is decorative (`aria-hidden`).
- The GitHub mark is the only third-party logo. Provider names are plain text
  pills with no provider logos.
- The only looping animation is the "Coming soon" shimmer, which matches the
  app's thinking animation and is disabled under `prefers-reduced-motion`.
- Re-run Lighthouse against the deployed origin before launch; the scores above
  were measured on the local production build. Run `npm run typecheck` before
  shipping changes.
