/**
 * Single source of truth for links shared by the header and the footer.
 * Hash links are written absolute so they work from any page.
 */
export const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Documentation", href: "/docs" },
  { label: "Changelog", href: "/changelog" },
] as const;

export const faqLink = { label: "FAQ", href: "/#faq" } as const;
export const downloadLink = { label: "Download", href: "/download" } as const;

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
] as const;
