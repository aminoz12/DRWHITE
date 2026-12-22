import Link from 'next/link';
import LandingPage, { type LandingContent } from '@/app/components/LandingPage';
import Marker from '@/app/components/Marker';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Purple Toothpaste for Yellow Teeth: V34',
  description:
    'V34 purple toothpaste, serum, foam and powder brighten the look of yellow teeth as you brush, made without hydrogen or carbamide peroxide. 30-day guarantee.',
  path: '/purple-toothpaste',
});

// Targets "purple toothpaste", the product people search for, where
// /purple-teeth-whitening targets the method. The two link to each other.
const CONTENT: LandingContent = {
  path: '/purple-toothpaste',
  name: 'Purple toothpaste',
  eyebrow: 'V34 colour-correcting toothpaste',
  title: (
    <>
      Purple <Marker>toothpaste</Marker>
    </>
  ),
  description: (
    <>
      Brush, rinse, look brighter. <strong>Violet pigment cancels yellow tones while you brush.</strong>
    </>
  ),
  kinds: ['toothpaste', 'serum', 'powder', 'foam'],
  points: {
    eyebrow: 'What to expect',
    title: (
      <>
        Honest about <Marker>purple</Marker>
      </>
    ),
    items: [
      {
        title: 'An optical lift, not bleach',
        text: 'Violet sits opposite yellow on the colour wheel, so a thin violet layer on the enamel makes yellow tones read as neutral. Nothing is bleached and your tooth’s natural shade is unchanged.',
      },
      {
        title: 'Instant, and temporary',
        text: (
          <>
            The difference shows the moment you rinse and fades as you eat and drink, so purple toothpaste is made
            for every day rather than a one-off course.{' '}
            <Link href="/guides/does-purple-toothpaste-work">What the evidence says.</Link>
          </>
        ),
      },
      {
        title: 'Four ways to brush with it',
        text: 'The toothpaste replaces or follows your usual paste; the serum goes on top of any toothpaste; the powder mixes into a smooth purple paste on a wet brush; the foam is for a quick brush after coffee or tea.',
      },
    ],
  },
  faqs: [
    {
      question: 'What does purple toothpaste do?',
      answer:
        'It leaves a thin layer of violet pigment on the tooth surface, which cancels yellow tones in the same way purple shampoo tones blonde hair, so teeth look brighter straight after brushing. It is a cosmetic colour-correction effect: the toothpaste does not bleach or change the tooth’s own shade.',
    },
    {
      question: 'How often can I use purple toothpaste?',
      answer:
        'Follow the directions on the pack. V34 colour correctors are designed for everyday use because the effect is temporary; most people brush with one once or twice a day, in place of or after their usual toothpaste.',
    },
    {
      question: 'Does purple toothpaste stain teeth, gums or the sink?',
      answer:
        'The pigment is made to rinse away with water. Rinse your mouth, the brush and the basin straight after brushing and it leaves no mark. It is not a dye for teeth or gums. Stop using it if you notice any irritation.',
    },
    {
      question: 'Is purple toothpaste all right for sensitive teeth?',
      answer:
        'V34 colour correctors work with pigment rather than with hydrogen or carbamide peroxide, which is what usually makes whitening sting, so they are a gentle option for people who find bleaching uncomfortable. Follow the pack, stop if you notice irritation, and see your dentist first if your teeth already hurt.',
    },
    {
      question: 'Purple toothpaste or whitening strips?',
      answer:
        'Different jobs. Purple toothpaste gives an instant, temporary lift every time you brush. PAP+ whitening strips are a 30-minute treatment that targets surface stains over a course. Many people use both: the strips for the course, purple toothpaste to keep the look between uses.',
    },
  ],
  guides: ['does-purple-toothpaste-work', 'why-teeth-turn-yellow', 'whitening-sensitive-teeth', 'coffee-tea-wine-stains'],
};

export default function PurpleToothpastePage() {
  return <LandingPage content={CONTENT} />;
}
