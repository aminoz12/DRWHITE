// What each whitening kit holds, from the product descriptions in Shopify.
// Feeds the comparison table on /bundles and the kits' own product FAQs.
// `match` finds the kit in the live catalogue by its Shopify title.

export const KIT_ITEMS = [
  'V34 Whitening Toothpaste',
  'V34 Colour Corrector Powder',
  'V34 Colour Corrector Serum',
  'V34 Colour Corrector Mouthwash',
  'V34 Colour Corrector Foam',
  'Whitening Strips',
  'Electric Toothbrush',
] as const;

export type KitItem = (typeof KIT_ITEMS)[number];

export interface Kit {
  name: string;
  match: RegExp;
  bestFor: string;
  items: readonly KitItem[];
}

export const KITS: Kit[] = [
  {
    name: 'Advanced Care Set',
    match: /advanced care/i,
    bestFor: 'A better daily brush',
    items: ['V34 Whitening Toothpaste', 'V34 Colour Corrector Powder', 'Electric Toothbrush'],
  },
  {
    name: 'Essential 4-Step Kit',
    match: /essential/i,
    bestFor: 'Brush, rinse, strips and serum',
    items: ['V34 Whitening Toothpaste', 'V34 Colour Corrector Mouthwash', 'Whitening Strips', 'V34 Colour Corrector Serum'],
  },
  {
    name: 'Ultimate 7-in-1',
    match: /ultimate|7-in-1/i,
    bestFor: 'The whole range, brush included',
    items: KIT_ITEMS,
  },
];

export function getKit(productTitle: string): Kit | undefined {
  return KITS.find((kit) => kit.match.test(productTitle));
}

/** "A, B and C" */
export function listItems(items: readonly string[]): string {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}
