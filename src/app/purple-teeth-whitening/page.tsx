import Link from 'next/link';
import LandingPage, { type LandingContent } from '@/app/components/LandingPage';
import Marker from '@/app/components/Marker';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Purple Teeth Whitening: V34 Colour Correctors',
  description:
    'Purple toothpaste, serum, foam, powder and mouthwash that cancel yellow tones for instantly brighter-looking teeth. Peroxide-free, with a 30-day guarantee.',
  path: '/purple-teeth-whitening',
});

const CONTENT: LandingContent = {
  path: '/purple-teeth-whitening',
  name: 'Purple teeth whitening',
  eyebrow: 'V34 colour correctors',
  title: (
    <>
      Purple teeth <Marker>whitening</Marker>
    </>
  ),
  description: (
    <>
      Violet cancels yellow. <strong>Brighter-looking teeth the moment you rinse.</strong>
    </>
  ),
  kinds: ['toothpaste', 'serum', 'foam', 'powder', 'mouthwash', 'strips'],
  points: {
    eyebrow: 'How it works',
    title: (
      <>
        Why <Marker>purple?</Marker>
      </>
    ),
    items: [
      {
        title: 'Violet cancels yellow',
        text: 'Violet and yellow sit opposite each other on the colour wheel. A thin violet layer on the tooth surface neutralises yellow tones: the same idea as purple shampoo for blonde hair.',
      },
      {
        title: 'Instant, not permanent',
        text: (
          <>
            The difference shows as soon as you rinse and fades as you eat and drink. It is a cosmetic, optical effect,
            not bleaching, so the range is made for every day.{' '}
            <Link href="/guides/does-purple-toothpaste-work">Does purple toothpaste work?</Link>
          </>
        ),
      },
      {
        title: 'Five ways to use it',
        text: (
          <>
            Brush with the toothpaste, serum, foam or powder, or rinse with a mouthwash sachet on the go. Every formula
            is peroxide-free. <Link href="/purple-toothpaste">Start with the purple toothpaste.</Link>
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: 'Does purple toothpaste really whiten teeth?',
      answer:
        'Purple toothpaste makes teeth look whiter through colour correction: violet pigment left on the tooth surface cancels yellow tones, so the change is visible straight after brushing. The effect is small and temporary, it does not bleach the tooth or change its natural shade, and results vary between products.',
    },
    {
      question: 'How long does the purple effect last?',
      answer:
        'It is temporary. A clinical trial of a violet colour-corrector serum measured the effect for up to an hour; the violet layer wears away as you eat, drink and brush. That is why colour correctors are made for daily use, or for a quick boost before a photo or an event.',
    },
    {
      question: 'Which V34 product should I start with?',
      answer:
        'Choose the toothpaste to build it into your daily brush, the serum to boost the toothpaste you already use, the foam for a quick brush after coffee, tea or red wine, the mouthwash sachets for on the go, and the powder for a smooth purple paste you mix as you brush.',
    },
    {
      question: 'Is purple teeth whitening OK for sensitive teeth?',
      answer:
        'V34 colour correctors brighten with pigment rather than bleach, so they do not rely on peroxide reaching the nerve, which is what usually makes whitening sting. Follow the directions on the pack, stop if you notice irritation, and speak to your dentist if sensitivity persists.',
    },
    {
      question: 'Does purple whitening work on crowns and veneers?',
      answer:
        'No whitening product changes the shade of crowns, veneers or fillings, and colour correctors are no exception. If you have visible dental work, whiten your natural teeth with care and ask your dentist about matching the two.',
    },
  ],
  guides: ['does-purple-toothpaste-work', 'coffee-tea-wine-stains', 'whitening-sensitive-teeth'],
};

export default function PurpleTeethWhiteningPage() {
  return <LandingPage content={CONTENT} />;
}
