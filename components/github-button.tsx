import { GitHubIcon } from "@/components/icons";
import { getRepoUrl } from "@/site.config";

type GitHubButtonProps = {
  size?: "sm" | "lg";
  className?: string;
  iconOnly?: boolean;
};

export function GitHubButton({
  size = "lg",
  className = "",
  iconOnly = false,
}: GitHubButtonProps) {
  const repoUrl = getRepoUrl();

  if (!repoUrl) {
    return null;
  }

  const classes = [
    "btn-secondary",
    size === "sm" ? "btn-secondary-sm" : "btn-secondary-lg",
    iconOnly ? "btn-secondary-icon" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={classes}
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Flux Code on GitHub"
    >
      <GitHubIcon className="btn-icon" />
      {!iconOnly ? <span className="btn-label">GitHub</span> : null}
    </a>
  );
}
