import type { Metadata } from "next";

// Utility page (client component, so metadata lives here): keep it out of
// Google's index and stop it inheriting the homepage canonical from the
// root layout.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
