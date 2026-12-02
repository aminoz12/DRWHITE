import type { Metadata } from 'next';
import { BRAND_NAME, SITE_URL } from './siteConfig';

// Next.js replaces the layout's `openGraph` and `twitter` objects wholesale
// when a page sets its own, and inherits them unchanged when it doesn't. So a
// page that sets only a title shares as the homepage (its og:title and og:url),
// and one that sets `openGraph` without images shares with no picture.
// pageMetadata() gives every page complete, page-specific social tags.

export const OG_IMAGE = {
  // Pre-cropped 1200x630 share image (hero.jpeg itself is 2752x1321;
  // declaring the wrong size made link previews crop unpredictably).
  url: '/og.jpg',
  width: 1200,
  height: 630,
  alt: 'CLINIWHITE at-home teeth whitening for a brighter smile',
};

export const OG_BASE = { type: 'website', locale: 'en_GB', siteName: BRAND_NAME } as const;
export const TWITTER_CREATOR = '@cliniwhite';

/** @id of the site-wide OnlineStore and WebSite entities declared in the layout. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** schema.org BreadcrumbList from [name, path] pairs, starting after Home. */
export function breadcrumbSchema(trail: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', ''] as const, ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

/** schema.org FAQPage. Only for questions answered in full on the same page. */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function pageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
}: {
  /** A plain string gets the layout's "%s | CLINIWHITE" template. */
  title: string | { absolute: string };
  description: string;
  path: string;
  image?: { url: string; alt: string; width?: number; height?: number };
}): Metadata {
  const fullTitle = typeof title === 'string' ? `${title} | ${BRAND_NAME}` : title.absolute;
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...OG_BASE, title: fullTitle, description, url, images: [image] },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image.url],
      creator: TWITTER_CREATOR,
    },
  };
}
