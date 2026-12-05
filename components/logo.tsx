type LogoMarkProps = {
  className?: string;
};

/**
 * The Flux Code mark: a prompt chevron followed by a block caret. One color,
 * no gradient or tile, so it works at favicon size.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7.5 7.5 16.5 16 7.5 24.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="21" y="11.5" width="4.5" height="9" rx="1" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className }: LogoMarkProps) {
  return <span className={className}>Flux Code</span>;
}
