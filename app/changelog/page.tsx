import type { Metadata } from "next";

import { BetaBadge } from "@/components/beta-badge";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  TerminalIcon,
} from "@/components/icons";
import { getChangelog } from "@/lib/github";
import { pageMetadata } from "@/lib/metadata";
import { getRepoUrl } from "@/site.config";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Changelog",
  description:
    "Release notes and recent commits for Flux Code, newest first.",
  path: "/changelog",
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(value: string): { label: string; dateTime?: string } {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return { label: "Unknown date" };
  }

  return {
    label: dateFormatter.format(date),
    dateTime: date.toISOString(),
  };
}

function EmptyReleases() {
  return (
    <div className="empty-releases">
      <TerminalIcon className="empty-releases-icon" />
      <p>
        <strong>No releases yet.</strong>
        The first version is coming soon.
      </p>
      <a href="/home" className="text-link">
        Back to home
        <ArrowRightIcon />
      </a>
    </div>
  );
}

export default async function ChangelogPage() {
  const { entries, source } = await getChangelog();
  const repoUrl = getRepoUrl();
  const commitsView = source === "commits";

  const lede = commitsView
    ? "No releases have been published yet, so this page lists the latest commits on main, newest first. Open an entry to read its message."
    : source === "releases"
      ? "Every published build, newest first. Open a release to read its full notes."
      : "Every published build and recent commit will appear here, newest first.";

  const browseLabel = commitsView
    ? "All commits on GitHub"
    : "All releases on GitHub";
  const browseHref = `${repoUrl}/${commitsView ? "commits" : "releases"}`;

  return (
    <div className="shell page">
      <header className="changelog-lede-row">
        <div>
          <h1 className="page-title">Changelog</h1>
          <p className="page-lede">{lede}</p>
        </div>

        {repoUrl ? (
          <a
            className="text-link"
            href={browseHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {browseLabel}
            <ArrowUpRightIcon />
          </a>
        ) : null}
      </header>

      {entries.length === 0 ? (
        <EmptyReleases />
      ) : (
        <ol className="release-list">
          {entries.map((entry) => {
            const date = formatDate(entry.date);
            const entryLabel =
              entry.kind === "commit" ? "commit" : "release";

            return (
              <li key={entry.id}>
                <details className="release">
                  <summary>
                    <span className="release-version">
                      {entry.version}
                      {entry.latest ? (
                        <span className="latest-badge">
                          <span className="signal-dot" aria-hidden="true" />
                          Latest
                        </span>
                      ) : null}
                      {entry.beta ? (
                        <BetaBadge className="beta-badge-release" />
                      ) : null}
                    </span>

                    <time className="release-date" dateTime={date.dateTime}>
                      {date.label}
                    </time>

                    <span className="release-title">{entry.title}</span>

                    <span className="release-chevron" aria-hidden="true">
                      <ChevronDownIcon />
                    </span>
                  </summary>

                  <div className="release-body">
                    {entry.notesHtml ? (
                      <div
                        className="release-notes"
                        dangerouslySetInnerHTML={{ __html: entry.notesHtml }}
                      />
                    ) : (
                      <p className="release-notes">
                        No additional notes for this {entryLabel}.
                      </p>
                    )}

                    <a
                      className="release-footer-link"
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View this {entryLabel} on GitHub
                      <ArrowUpRightIcon />
                    </a>
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
