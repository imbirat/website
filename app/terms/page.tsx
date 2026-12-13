import type { Metadata } from "next";
import { terms } from "@/content/legal";
import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

export const metadata: Metadata = legalMetadata(terms);

export default function Page() {
  return <LegalPage doc={terms} />;
}
