import type { ReactNode } from 'react';
import type { ProductKind } from '@/lib/productKind';

export interface GuideSection {
  /** Anchor for the contents list and deep links. */
  id: string;
  /** The section's h2, ideally the question a reader would type. */
  title: string;
  /**
   * Write apostrophes and quotes as ’ “ ”, not &apos; / &ldquo;: when text
   * holding an entity follows an inline element (</strong>, <Ref />), the
   * compiler drops the space between them.
   */
  body: ReactNode;
}

export interface Guide {
  slug: string;
  /** The h1, phrased the way people ask the question. */
  title: string;
  /** The <title> tag. " | CLINIWHITE" is appended, so keep it to 47 characters. */
  seoTitle: string;
  /** Meta description, at most 160 characters. */
  description: string;
  /** Short label above the title and on the guide cards. */
  topic: string;
  /**
   * The direct answer, shown before anything else. Search and AI answer
   * engines lift this paragraph on its own, so it must stand alone: 40–70
   * words, no "see below", no claims the sources don't support.
   */
  answer: string;
  /** ISO dates. Bump `updated` whenever a fact or source changes. */
  published: string;
  updated: string;
  readMinutes: number;
  image: { src: string; alt: string; width: number; height: number };
  sections: GuideSection[];
  /** Shown in full under the article and marked up as FAQPage. */
  faqs: { question: string; answer: string }[];
  /** Cited in the text as [n] with <Ref n={n} />, listed under the article. */
  sources: { label: string; url: string }[];
  /** Product types featured under the article; their product pages link back here. */
  kinds: ProductKind[];
}
