import type { Metadata } from "next";

import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="shell not-found">
      <p className="not-found-code">
        404
        <span className="caret-block" aria-hidden="true" />
      </p>
      <h1 className="not-found-title">Page not found</h1>
      <p className="not-found-text">
        The page you were looking for does not exist, or it moved. The app is
        still on the home page.
      </p>
      <div className="not-found-actions">
        <a href="/home" className="btn-primary btn-primary-lg">
          Back to home
        </a>
        <a href="/changelog" className="text-link">
          Read the changelog
          <ArrowRightIcon />
        </a>
      </div>
    </div>
  );
}
