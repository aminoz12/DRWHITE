// Product-type detection shared by the buy box and the FAQ, so a serum is
// never given strip instructions and a mouthwash is never counted in tubes.

export type ProductKind =
  | 'strips'
  | 'toothpaste'
  | 'serum'
  | 'foam'
  | 'powder'
  | 'mouthwash'
  | 'toothbrush'
  | 'bundle'
  | 'other';

export function getProductKind(title: string): ProductKind {
  const t = title.toLowerCase();
  if (t.includes('bundle') || t.includes('kit') || t.includes('7-in-1')) return 'bundle';
  if (t.includes('strip')) return 'strips';
  if (t.includes('toothpaste')) return 'toothpaste';
  if (t.includes('serum')) return 'serum';
  if (t.includes('foam')) return 'foam';
  if (t.includes('powder')) return 'powder';
  if (t.includes('mouthwash')) return 'mouthwash';
  if (t.includes('toothbrush')) return 'toothbrush';
  return 'other';
}

/** Answer to the "How do I use it?" FAQ, written per product type. */
export const USAGE_ANSWER: Record<ProductKind, string> = {
  strips:
    'Peel the strip from its backing, press it onto clean, dry upper and lower teeth, and leave it for 30 minutes. Peel it off and rinse. Use once daily for 14 days — one pack is a full treatment.',
  toothpaste:
    'Squeeze a pea-sized amount onto a dry toothbrush and brush gently for 2-3 minutes so the V34 pigments can neutralise yellow tones, then rinse thoroughly. Use once or twice daily.',
  serum:
    'Add a thin layer of serum to your toothbrush, either on its own or on top of your toothpaste, brush gently for 2-3 minutes, then rinse thoroughly. Use daily for an instant brightening boost.',
  foam:
    'Pump the foam directly onto your toothbrush, brush for 1-2 minutes to let the V34 formula work, then spit and rinse. Use daily — ideal after coffee, tea or red wine.',
  powder:
    'Dip a clean, damp toothbrush into the powder, brush gently for 2-3 minutes to lift surface stains, then rinse thoroughly. Use once daily alongside your regular routine.',
  mouthwash:
    'Empty one sachet into a glass of water, swish for 30-60 seconds so it coats every surface, then spit out — do not swallow. Use once daily after brushing.',
  toothbrush:
    'Charge the toothbrush fully before first use, then brush for the full 2-minute timer using your preferred mode. Rinse the head afterwards and replace it every 3 months.',
  bundle:
    'Start with the core whitening product in your set, then layer in the colour-correcting products as part of your daily routine. Each item includes its own directions — use as directed and stay consistent for 14 days.',
  other:
    'Use as directed on the packaging, once daily for best results. Every CLINIWHITE product is designed to work alongside the rest of the V34 range.',
};

const colourCorrector = (name: string) =>
  `${name} is a colour corrector. Its violet pigment coats the surface of your teeth and cancels out yellow tones (violet and yellow sit opposite each other on the colour wheel), so teeth look brighter straight after use. It is a cosmetic, optical effect rather than bleaching: it fades as you eat and drink, which is why it is made for daily use.`;

/**
 * Answer to "How does it work?" per product type, or null where the type has
 * nothing specific to explain. Only claims the guides back with sources.
 */
export function howItWorksAnswer(kind: ProductKind, name: string): string | null {
  switch (kind) {
    case 'serum':
    case 'foam':
    case 'toothpaste':
    case 'powder':
    case 'mouthwash':
      return colourCorrector(name);
    // PAP+ per the pack: PAP plus a violet colour corrector in one strip.
    case 'strips':
      return `${name} use PAP+: PAP, a whitening ingredient used instead of hydrogen or carbamide peroxide, together with a violet colour corrector. The violet brightens the look of your teeth as soon as you peel the strip off, while PAP works on surface stains gradually over the 14-day course.`;
    default:
      return null;
  }
}
