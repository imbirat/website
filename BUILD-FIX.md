# Vercel build fix notes

The Vercel log was produced from an older source layout (`app/home`,
`lib/github.ts`, and `lib/markdown.ts`). This project uses the newer layout:

- The homepage is `app/page.tsx`.
- Release data is loaded by `lib/releases.ts`.
- Release Markdown is rendered with the dependencies already declared in
  `package.json`: `react-markdown`, `remark-gfm`, and `rehype-sanitize`.
- `site.config.ts` exports `getRepoPath`, `getRepoUrl`, and
  `isDownloadLive`.

## Deployment notes

This commit places the contents of the `flux-code/` ZIP folder directly at the
repository root. In Vercel, leave **Root Directory** empty (or set it to `./`)
so that Vercel finds the root `package.json`.

The old files that caused the previous build failure are intentionally removed,
including `app/home/`, `lib/github.ts`, `lib/markdown.ts`, and
`components/github-button.tsx`.

Keep `package.json` and `package-lock.json` together. After the push, trigger a
fresh Vercel deployment. Confirm dependency installation and the production
build in Vercel; this environment could not run a full production build because
the npm registry was unreachable.
