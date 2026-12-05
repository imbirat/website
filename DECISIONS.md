# Decisions

Recorded while building the Flux Code marketing site. The product, features,
content order, live installer link and "Coming soon" fallback follow the
supplied build prompt. Where the prompt left room, the design direction below
decided.

## Design direction

Built with a pass of the **unslop** method by Damir Sokolovsky (CC BY 4.0).

- **Product:** Flux Code, a desktop AI coding agent for developers who bring
  their own provider keys and keep their work on their own machine.
- **Character:** precise, nocturnal, quietly warm.
- **World:** an instrument panel at night. Graphite surfaces, hairline rules,
  terminal mono and one small green signal.
- **Moments:** the app window in the hero, built in HTML/CSS as a real working
  session: a tool card, file changes, and a composer with folder, permission,
  model and effort selectors. Everything around it stays quiet.
- **Signature:** the block caret in the logo, repeated in the "Coming soon"
  state, the app composer and the 404; mono metadata; and a 1px "flux" rule at
  the top of every home section.
- **Accent:** white is the action color; signal green is only used for live
  state (Ready, Latest, a code addition) so it always means something.

### Audit of the supplied brief and what changed

The brief itself contained several patterns that tend to read as generated UI.
They were handled deliberately:

- **Centered hero stack** → kept the brief's centered copy, but the app window
  is the real composition, runs past the first fold, and is the single rich
  element. Everything above it is quiet.
- **Six equal icon cards** → one hairline spec-grid, no filled cards, no hover
  lift, no shadows. It reads as a product surface, not six SaaS cards.
- **Provider pills** → kept because the brief requires them, but they are quiet
  outlined text with no logos, fills or gradients.
- **Shimmer** → the brief requires the app's thinking animation on "Coming
  soon". It is the one exception to the no-gradient-text rule: monochrome, one
  small mono label, not on a heading, and removed entirely under
  `prefers-reduced-motion`.
- **No generated hero imagery.** The product window is the visual. This avoids
  generic AI art and keeps the page fast.
- **No emoji, sparkles, glows, glass, gradient badges, fake social proof or
  floating decoration.**

## Visual system

- **Palette:** a custom graphite ramp with a slightly warm off-white
  (`#f4f3ef`) and near-black page (`#050506`), inside the brief's black range.
  Borders use `#262626` plus quieter 7.5% hairlines.
- **Text roles:** primary `#f4f3ef`, secondary `#a9a7a1`, muted `#8b8983`. All
  three pass AA contrast on the page background; muted is used only for meta.
- **Type:** Inter for the interface and IBM Plex Mono for code and metadata,
  both through `next/font` and self-hosted. Headline weight is 500, section
  titles 500, body 400. No 700+ weights, no uppercase tracked labels, no italic.
- **H1 treatment:** "Your AI coding agent," in primary off-white, "on your
  desktop." in a dimmer warm grey on desktop. On mobile the whole headline is
  one color so wrapped lines never change tone mid-line.
- **Spacing:** 4px grid throughout. Page shell max 1200px, 24/32px edges,
  80–96px section rhythm, 16/20/24px control and cell padding.
- **Radii:** controls 9–10px, windows 16px, cards 16px, tags 5–6px, provider
  pills 18px (half of their height), inner code chips 5px.
- **Icons:** hand-drawn 1.5px stroke SVGs at one 18px size in page chrome.
  Smaller sizes exist only inside the scaled, decorative app window where a real
  app would use them. No icon set dependency.
- **Motion:** one easing curve, `cubic-bezier(0.22, 1, 0.36, 1)`. Transitions
  are 150–180ms on color/background/border only; the chevron rotates on open.
  No entrance animations, hovers that move cards, loops or scroll effects.
- **Logo:** a flat prompt chevron plus block caret. It exists as
  `public/flux-code.svg`, is used in the header/footer via `next/image`, is the
  favicon, and is reused inside the generated social card. No gradient tile.

## Content decisions

- The headline was kept as supplied: it names the category, the object and the
  differentiator in one line. The hero subhead is the supplied sentence, cleaned
  to one line of copy.
- Feature, provider, step, install and FAQ copy follows the brief. Only
  typography and connective wording changed. The `Documents/Flux Projects` path
  is set in mono.
- The install card always shows the beta and SmartScreen guidance. GitHub Issues
  and repository links appear only when the repository is configured; otherwise
  the same warning is given without a dead link.
- The footer GitHub link renders only when `github.owner` and `github.repo` are
  set. A dead `github.com/OWNER/REPO` link would be worse than no link. The same
  applies to the header, hero and closing GitHub buttons and the changelog.
- The FAQ content is defined once in `lib/faqs.ts` and used for both the native
  `details` list and the FAQPage JSON-LD, so the two cannot drift.
- Legal pages are **drafts**. They cover every point in the brief but use
  bracketed placeholders for the company name, governing law, jurisdiction,
  contact email and address. They must be reviewed by a lawyer before launch.
  There is deliberately no visible "draft" banner.
- The Terms of Service separate the MIT-licensed source code from the website
  and official downloads. They do not impose redistribution or reverse-engineering
  restrictions that would contradict the MIT License.

## Engineering decisions

- **Stack:** Next.js 16.5 App Router, React 19, TypeScript, Tailwind CSS 4.
  Tailwind's preflight and theme tokens are used; the component layer is plain
  CSS because the app window, prose and responsive shell need more control than
  utility soup would give in this one-page system. Server Components are the
  default.
- **No authored client components.** The header, footer, buttons, preview, FAQ,
  legal pages and changelog are all server-rendered. The logo uses `next/image`
  (unoptimized SVG), as the stack requires; it is the only framework client
  component. Internal links are plain anchors. The FAQ uses native `details` and
  works with JavaScript disabled. There is no analytics, cookie or third-party
  script.
- **Root redirect:** `/` → `/home` is implemented in `next.config.ts` with
  `redirects()`, as required. There is no duplicate root page.
- **Download config:** `site.config.ts` is the single toggle. The live value is
  `https://github.com/imbirat/Flux-Code/raw/main/release/Installer.exe`, the
  installer committed at `release/Installer.exe` on `main`. The link was checked
  before launch: GitHub returns a 302 to `raw.githubusercontent.com`, then
  `application/octet-stream` with an `MZ` executable header. It is not a Git LFS
  pointer or a web page. When `downloadUrl` is empty, the component renders a
  native disabled `<button>` with both `disabled` and `aria-disabled="true"`.
  When set, it renders an `<a>`. The header, hero and closing call to action all
  use the same component; the hero adds the shimmering `Coming soon` label only
  when the link is empty.
- **Installer label:** when the download is live and GitHub is configured, the
  home page asks the GitHub API for the latest commit that touched
  `release/Installer.exe` on the server. It shows the date and short hash as an
  `Updated` label, caches the request for 10 minutes and fails silently.
- **GitHub data:** fetched only on the server with a one-hour revalidate, a
  six-second timeout, a descriptive User-Agent, optional `GITHUB_TOKEN`, and a
  catch that resolves to empty data. The changelog prefers up to 30 published
  releases, newest first; drafts are skipped, pre-releases get a `Beta` badge and
  the newest entry gets `Latest`. Because this repository has no releases yet, it
  falls back to the latest 30 commits on `main`, showing the short hash, date and
  first line, with the rest of the message sanitized in the expanded row.
- **Markdown safety:** release notes are rendered with `marked`, then sanitized
  with `sanitize-html`: no scripts, styles, iframes or images, links restricted
  to http/https/mailto and forced to `rel="noopener noreferrer"`.
- **SEO:** unique title and description per page, canonical URLs, Open Graph and
  Twitter cards, generated 1200×630 OG image at build time, SVG favicon,
  `sitemap.xml` and `robots.txt`. The FAQ JSON-LD is generated from the same data
  as the visible FAQ. `/changelog`, `/tos` and `/privacy-policy` are in the
  sitemap.
- **Social image:** `app/opengraph-image.tsx` renders the logo, headline and an
  HTML mock of the app at build time with `next/og`, using a bundled Inter file.
  No third-party image service and no runtime request.
- **Fonts:** Inter and IBM Plex Mono are downloaded by `next/font` at build time
  and self-hosted. The browser makes no Google Fonts request. The OG image uses
  a local Inter TTF so the social card matches the site.
- **Performance:** no hero image, no authored client JS, no icon library, SVG
  logo, CSS-only preview, and static rendering for every page except the
  changelog's hourly data. Measured on the production build with Lighthouse
  mobile emulation: Performance 73–83 across runs, Accessibility 100, Best
  Practices 100, SEO 100. The latest run scored 73 (`/home`), 80 (`/changelog`)
  and 83 (`/tos`). FCP and LCP were 0.8–0.9 s, CLS was 0, and Total Blocking
  Time ranged from 680 to 1,780 ms, almost all of it the App Router runtime
  booting. The modern-browser payload is
  about 140 KB of compressed external JavaScript plus a 45 KB inline RSC
  payload. The brief asks for under 100 KB and 95+ mobile performance. The
  runtime alone is about 140 KB and accounts for almost all of the blocking
  time; Next.js has no supported way to omit it for a route. Because App Router,
  Server Components and `next/image` are explicit requirements, the stack was
  kept and the gap is recorded here rather than hidden. Reaching 95+ would
  require dropping App Router, or serving pre-rendered HTML outside Next's page
  routing, which would break the brief's stack.
- **Accessibility:** semantic landmarks, one h1 per page, visible focus rings,
  a skip link, keyboard-native FAQ and changelog, AA text contrast, decorative
  previews hidden from assistive tech, and no focusable elements inside the
  decorative window. The Download disabled state is announced.
- **Dark only:** `color-scheme: dark`, theme color `#050506`, no theme switcher.

## Pre-launch checklist

- Replace `https://fluxcode.example` in `site.config.ts`.
- Fill the legal placeholders and have both policies reviewed.
- Confirm the installer URL still serves the executable and is not LFS.
- Add `GITHUB_TOKEN` on the host if GitHub rate limits appear.
- Re-run Lighthouse on the deployed origin at 360, 768 and 1440px.
