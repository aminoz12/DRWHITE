import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import PromoPopup from "./components/PromoPopup";
import CartDrawer from "./components/CartDrawer";
import Analytics from "./components/Analytics";
import RouteTracker from "./components/RouteTracker";
import RevealObserver from "./components/RevealObserver";
import { SOCIALS, CONTACT, COMPANY, SITE_URL } from "@/lib/siteConfig";
import { OG_BASE, OG_IMAGE, ORGANIZATION_ID, TWITTER_CREATOR, WEBSITE_ID } from "@/lib/seo";
import { EU_COUNTRIES } from "@/lib/market";

// One variable family for the whole site: its wide cut (wdth 125) sets the
// wordmark and uppercase headlines, the regular cut sets everything you read.
// The hero keeps its original fonts (loaded in Hero.tsx).
const monaSans = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const SITE_NAME = "CLINIWHITE";
// Homepage title: the two things people search for, then the brand (55 chars).
const HOME_TITLE = "Teeth Whitening Strips & Purple Toothpaste | CLINIWHITE";
const SITE_DESCRIPTION =
  "At-home teeth whitening and colour-correcting oral care for a brighter-looking smile. Explore CLINIWHITE products worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | CLINIWHITE",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "Next.js",
  keywords: [
    "teeth whitening",
    "at-home teeth whitening",
    "peroxide-free whitening",
    "professional teeth whitening",
    "PAP whitening",
    "whitening kit",
    "whitening strips",
    "whitening pen",
    "whitening toothpaste",
    "sensitive teeth whitening",
    "CLINIWHITE",
    "worldwide teeth whitening",
    "cosmetic dentistry",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "health & beauty",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // Homepage social tags. Other pages set their own via pageMetadata().
  openGraph: {
    ...OG_BASE,
    url: SITE_URL,
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
    creator: TWITTER_CREATOR,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  // Search Console and Bing Webmaster Tools "HTML tag" codes come from the
  // environment, so verifying needs a Vercel variable, not a code change.
  // (Verifying by DNS instead needs neither.)
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    other: {
      "p:domain_verify": "6471094dab5014890941d15df1b902e2",
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : {}),
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#231b50",
  width: "device-width",
  initialScale: 1,
  // No maximumScale / userScalable restriction — pinch-to-zoom must stay
  // available for accessibility (WCAG 1.4.4).
  colorScheme: "light",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: COMPANY.legalName,
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Companies House",
    value: COMPANY.companyNumber,
  },
  foundingDate: "2026-05-19",
  url: SITE_URL,
  // Google requires a crawlable raster logo of at least 112x112px; an .ico
  // is ignored for the Organization/OnlineStore knowledge panel.
  logo: `${SITE_URL}/logo.png`,
  description: SITE_DESCRIPTION,
  email: CONTACT.email,
  sameAs: [SOCIALS.facebook, SOCIALS.instagram, SOCIALS.tiktok, SOCIALS.pinterest],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: CONTACT.email,
    availableLanguage: ["English"],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    addressLocality: COMPANY.city,
    postalCode: COMPANY.postalCode,
    addressCountry: COMPANY.country,
  },
  // The 30-day guarantee covers every order, so the policy applies to every
  // market we price in (Google reads it for products in those countries).
  hasMerchantReturnPolicy: {
    "@type": "MerchantReturnPolicy",
    applicableCountry: ["GB", "US", ...EU_COUNTRIES],
    returnPolicyCountry: "GB",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 30,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
    refundType: "https://schema.org/FullRefund",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": ORGANIZATION_ID },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-grape focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-bold"
        >
          Skip to content
        </a>
        <Analytics />
        <RouteTracker />
        {children}
        <CartDrawer />
        <PromoPopup />
        <RevealObserver />
      </body>
    </html>
  );
}
