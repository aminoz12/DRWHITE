import type { ProductKind } from '@/lib/productKind';
import type { Guide } from './types';
import purpleToothpaste from './does-purple-toothpaste-work';
import papVsPeroxide from './pap-vs-peroxide';
import ukRules from './teeth-whitening-rules-uk';
import sensitiveTeeth from './whitening-sensitive-teeth';
import stains from './coffee-tea-wine-stains';
import dentalWork from './whitening-crowns-veneers-fillings';

// Every guide on the site, in the order /guides lists them. The sitemap,
// llms.txt, product pages and landing pages all read this list.
export const GUIDES: Guide[] = [purpleToothpaste, papVsPeroxide, ukRules, sensitiveTeeth, stains, dentalWork];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

/** Guides that feature a product type, for "Good to know" on product pages. */
export function guidesForKind(kind: ProductKind): Guide[] {
  return GUIDES.filter((g) => g.kinds.includes(kind));
}

/** Other guides, those sharing product types with this one first. */
export function relatedGuides(guide: Guide): Guide[] {
  const shared = (g: Guide) => g.kinds.filter((k) => guide.kinds.includes(k)).length;
  return GUIDES.filter((g) => g.slug !== guide.slug).sort((a, b) => shared(b) - shared(a));
}
