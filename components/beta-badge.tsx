type BetaBadgeProps = {
  className?: string;
};

export function BetaBadge({ className = "" }: BetaBadgeProps) {
  return (
    <span className={["beta-badge", className].filter(Boolean).join(" ")}>
      Beta
    </span>
  );
}
