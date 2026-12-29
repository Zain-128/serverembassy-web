import type { Metadata } from "next";
import { Figtree, Sora } from "next/font/google";
import Script from "next/script";
import Providers from "@/components/Providers";
import SiteShell from "@/components/SiteShell";
import { getStoreSettings } from "@/lib/api/store";
import { STORE_CONTACT } from "@/lib/constants/contact";
import { GA_ID } from "@/lib/analytics";
import { getSiteUrl, websiteJsonLd } from "@/lib/seo";
import { SITE_KEYWORDS } from "@/lib/seoKeywords";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getStoreSettings().catch(() => null);
  const name = settings?.name ?? "Power Line Devices";
  const description =
    "Enterprise IT hardware from Cisco, Dell, HPE, Juniper & Supermicro: servers, server memory, hard drives, switches, firewalls & optics. New & certified refurbished.";
  const siteUrl = getSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${name} | Trusted Enterprise IT Hardware`,
      template: `%s | ${name}`,
    },
    description,
    keywords: SITE_KEYWORDS,
    icons: { icon: "/favicon.jpg" },
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: siteUrl,
      siteName: name,
      title: `${name} | Trusted Enterprise IT Hardware`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} | Trusted Enterprise IT Hardware`,
      description,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getStoreSettings().catch(() => null);
  const name = settings?.name ?? "Power Line Devices";
  const siteUrl = getSiteUrl();
  const phone = settings?.phone || STORE_CONTACT.phone;
  const email = settings?.email || STORE_CONTACT.email;
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url: siteUrl,
    telephone: phone,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1317 Edgewater Dr Suite #6089",
      addressLocality: "Orlando",
      addressRegion: "FL",
      postalCode: "32804",
      addressCountry: "US",
    },
    // Official profiles: helps search engines and AI assistants tie mentions to this business.
    sameAs: [STORE_CONTACT.social.facebook, STORE_CONTACT.social.instagram],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://powerlinedevices.com" />
        <link rel="dns-prefetch" href="https://powerlinedevices.com" />
      </head>
      <body
        className={`${figtree.variable} ${sora.variable} ${figtree.className}`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>

        {GA_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        ) : null}

        {/* Live AI Hardware & RFQ Concierge Widget */}
        <script
          src="https://agent-studio-blush.vercel.app/widget.js"
          data-agent-id="agent-powerline-concierge"
          data-business-id="biz-powerline"
          data-host="https://agent-studio-blush.vercel.app"
          data-color="#0066ff"
          data-position="bottom-right"
          defer
        />
      </body>
    </html>
  );
}
