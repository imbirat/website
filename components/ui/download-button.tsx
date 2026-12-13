import { Download } from "lucide-react";
import { currentVersion, downloadUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button, ButtonLink, type ButtonSize } from "@/components/ui/button";

type DownloadButtonProps = {
  size?: ButtonSize;
  /** Label used while the installer is available. */
  label?: string;
  className?: string;
};

/**
 * The download action itself. When no installer can be resolved it becomes a
 * properly disabled button labelled "Coming Soon", so the site never emits a
 * dead or broken download link.
 */
export function DownloadButton({ size = "md", label = "Download for Windows", className }: DownloadButtonProps) {
  if (downloadUrl) {
    return (
      <ButtonLink href={downloadUrl} size={size} className={cn(className)}>
        <Download className="h-4 w-4" aria-hidden="true" />
        {label}
      </ButtonLink>
    );
  }

  return (
    <Button size={size} disabled aria-disabled="true" className={cn(className)}>
      <Download className="h-4 w-4" aria-hidden="true" />
      Coming Soon
    </Button>
  );
}

/** Version label shown next to download actions, e.g. "Version 0.1.0". */
export function versionLabel(): string | null {
  return currentVersion ? `Version ${currentVersion}` : null;
}
