import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { Square, SquareCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/** GitHub release notes link to their own repository with root-relative paths. */
function absolute(href?: string): string | undefined {
  if (!href) return undefined;
  return href.startsWith("/") ? `https://github.com${href}` : href;
}

const link =
  "rounded font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:decoration-foreground";

/*
 * Release notes are content written by the project maintainers and fetched from
 * GitHub. They are sanitised (rehype-sanitize) before rendering, and every
 * element is mapped onto the site's monochrome styles.
 *
 * Headings sit three levels down (the page has h1, each release h2), so no
 * level is skipped whatever depth the notes use: "#"/"##" become h3, "###" h4.
 */
const components: Components = {
  h1: ({ children }) => <h3 className="mt-6 mb-2 text-xl font-semibold tracking-[-0.02em]">{children}</h3>,
  h2: ({ children }) => <h3 className="mt-6 mb-2 text-lg font-semibold tracking-[-0.02em]">{children}</h3>,
  h3: ({ children }) => <h4 className="mt-5 mb-2 text-base font-semibold">{children}</h4>,
  h4: ({ children }) => <h5 className="mt-4 mb-2 text-sm font-medium uppercase tracking-[0.12em] text-secondary">{children}</h5>,
  h5: ({ children }) => <h6 className="mt-4 mb-2 text-sm font-semibold">{children}</h6>,
  h6: ({ children }) => <p className="mt-4 mb-2 text-sm font-semibold">{children}</p>,
  p: ({ children }) => <p className="my-3 leading-relaxed text-secondary">{children}</p>,
  a: ({ href, children }) => (
    <a href={absolute(href)} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="my-3 list-disc space-y-1.5 pl-5 text-secondary">{children}</ul>,
  ol: ({ children }) => <ol className="my-3 list-decimal space-y-1.5 pl-5 text-secondary">{children}</ol>,
  li: ({ children, className }) => <li className={cn("leading-relaxed [&>span]:mr-1.5 [&>span]:inline-flex [&>span]:align-middle", className)}>{children}</li>,
  // Task-list checkboxes are states, not controls: shown as icons with the state read out.
  input: ({ checked }) => (
    <span className="text-foreground">
      {checked ? <SquareCheck className="h-4 w-4" aria-hidden="true" /> : <Square className="h-4 w-4" aria-hidden="true" />}
      <span className="sr-only">{checked ? "(done) " : "(to do) "}</span>
    </span>
  ),
  code: ({ className, children }) =>
    // Block code is styled by its <pre>; this leaves only inline code.
    className?.includes("language-") ? (
      <code className="text-foreground">{children}</code>
    ) : (
      <code className="rounded border border-border bg-[#080808] px-1 py-0.5 font-mono text-[0.9em] text-foreground">{children}</code>
    ),
  pre: ({ children }) => (
    <pre className="my-4 overflow-x-auto rounded-lg border border-border bg-[#080808] p-4 font-mono text-[13px] leading-relaxed">{children}</pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-4 border-l border-border pl-4 text-secondary">{children}</blockquote>
  ),
  hr: () => <hr className="my-6 border-border" />,
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-border px-3 py-2 font-medium text-foreground">{children}</th>,
  td: ({ children }) => <td className="border-b border-[#1c1c1c] px-3 py-2 text-secondary">{children}</td>,
  img: (props) => (
    // A plain <img> is right here: notes can point at any host, which next/image cannot whitelist at build time.
    // eslint-disable-next-line @next/next/no-img-element -- see above
    <img {...props} alt={props.alt ?? ""} loading="lazy" decoding="async" className="my-4 max-w-full rounded-lg border border-border" />
  ),
};

export function ReleaseNotes({ markdown }: { markdown: string }) {
  return (
    <div className="text-sm">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
