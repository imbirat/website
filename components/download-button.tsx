import { isDownloadLive, siteConfig } from "@/site.config";

type DownloadButtonProps = {
  size?: "sm" | "lg";
  className?: string;
};

export function DownloadButton({
  size = "lg",
  className = "",
}: DownloadButtonProps) {
  const classes = [
    "btn-primary",
    size === "sm" ? "btn-primary-sm" : "btn-primary-lg",
    !isDownloadLive() ? "btn-primary-off" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (isDownloadLive()) {
    return (
      <a className={classes} href={siteConfig.downloadUrl}>
        Download
      </a>
    );
  }

  return (
    <button type="button" className={classes} disabled aria-disabled="true">
      Download
    </button>
  );
}
