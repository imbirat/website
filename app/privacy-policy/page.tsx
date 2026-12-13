import type { Metadata } from "next";
import { privacyPolicy } from "@/content/legal";
import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

export const metadata: Metadata = legalMetadata(privacyPolicy);

export default function Page() {
  return <LegalPage doc={privacyPolicy} />;
}
