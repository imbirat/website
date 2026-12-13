# Decisions

Record of the decisions behind the Flux Code website and of everything that
must be checked or filled in before launch.

## Values to fill in before launch

| What | Where | Current state |
| --- | --- | --- |
| GitHub owner and repository | `site.config.ts` (`github.owner`, `github.repo`) or `NEXT_PUBLIC_GITHUB_OWNER`, `NEXT_PUBLIC_GITHUB_REPO` | empty: GitHub links and the changelog stay off, copy that depends on the repository is hidden |
| Public URL of the site | `NEXT_PUBLIC_SITE_URL` (or Vercel's `VERCEL_PROJECT_PRODUCTION_URL`) | falls back to `http://localhost:3000` |
| Download switch, version, installer URL | `siteConfig.download` | `available: false`, no version, URL derived from owner/repo when set |
| Owner name, contact e-mail, governing law | `siteConfig.legal` | empty: the legal pages use neutral wording |
| Telemetry in the app | `siteConfig.product.telemetry` | `false`: the site states that the app has no analytics or telemetry |

Nothing in these lists was invented. Where a value is unknown, the site either
shows neutral wording or hides the element.

## Decisions

- **Stack.** Next.js App Router with React Server Components by default, as requested in the brief. Only the interactive parts are client components: navigation, showcase tabs, the demo, the FAQ accordion, the docs navigation and table of contents, the error boundary.
- **Monochrome brand.** Only the palette from the brief is used: black background, four greys, white. Differences are made with weight, size and spacing; icons come from `lucide-react`. Provider names are plain text, never logos.
- **Configuration in one place.** `site.config.ts` and `lib/site.ts` derive every URL: the installer link is only produced when the download switch is on and an address can be resolved, so the site never emits a broken download link.
- **Changelog.** Releases are fetched server-side from the GitHub Releases API (newest first, pre-releases marked, "Latest" skips pre-releases) and revalidated once an hour; a failed read is retried after 60 seconds. When GitHub fails or nothing has shipped, the page shows an honest empty or error state. Release notes are sanitised (`rehype-sanitize`) and rendered without skipped heading levels.
- **Legal pages.** Written from the points in the brief and built from `content/legal.ts`. They must be reviewed by whoever owns the project before launch: owner, contact address and jurisdiction are unknown and are left configurable. No draft banner is shown on the live site.
- **Pricing answer.** The FAQ uses the required wording verbatim: "Pricing will be announced at launch. You pay your AI provider directly for model usage."
- **Structured data.** `SoftwareApplication` (without offers or ratings, because none exist), `WebSite`, `FAQPage`, a `CollectionPage` with `TechArticle` entries for the documentation and `BreadcrumbList` on guide pages.
- **Motion.** Every animation respects `prefers-reduced-motion`: entrance effects are disabled by `motion`'s `MotionConfig`, and the demo then steps through its stages by button instead of playing.
- **Demo.** The homepage demo is a time-based front-end simulation. It never calls an agent and says so on the page.
- **Accessibility.** Static product mockups are single `role="img"` elements with a description; controls are at least 44 px tall; dialogs lock scrolling, trap focus, close on Escape and return focus to their trigger; the FAQ accordion and docs navigation expose the appropriate ARIA states.

## To verify against the released application

The application was not available while the site was built. The following copy was
written from the brief and from the previews shown on this site, and must be
checked against the real app before launch:

- Control names used in the documentation: Settings, Providers, Add API key, Manage,
  Add provider, Select model, Reasoning effort, and the model name as the entry point
  of the model list in the composer.
- The meaning of **Allow once**, **Allow for this chat** and **Deny** on an approval card.
- The Custom provider being set up with a base URL, an API key and model names.
- Slash commands (`/plan`, `/init`, `/compact`, `/settings`) and what each does;
  the plan-mode buttons "Keep planning" and "Build this plan".
- When checkpoints are taken, what a checkpoint covers, and how restoring works.
- What the browser panel opens (localhost addresses, local HTML files) and how a
  permission mode is switched.
- The update flow: the FAQ and the Getting Started guide say the app checks the
  project's GitHub Releases page for a newer version.
- The behaviour behind the privacy copy: conversations and settings stored locally,
  API keys kept in the operating system's credential store, direct communication
  with the chosen provider, no usage tracking (tied to `product.telemetry`).

## Known limits

- Search in the documentation is a client-side search over the guides' titles and
  opening text; it does not search external content.
- Release-note images are loaded with a plain `<img>` element because notes can
  reference any host, which the Next.js image loader cannot whitelist at build time.
