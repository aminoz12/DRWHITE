import Link from 'next/link';
import LandingPage, { type LandingContent } from '@/app/components/LandingPage';
import Marker from '@/app/components/Marker';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Peroxide-Free Teeth Whitening',
  description:
    'Teeth whitening made without hydrogen peroxide or carbamide peroxide: colour correctors, strips and kits for gentle, everyday care at home. 30-day guarantee.',
  path: '/peroxide-free-teeth-whitening',
});

// "Peroxide-free" is defined on the page as it is everywhere else on the site:
// no hydrogen peroxide and no carbamide peroxide.
const CONTENT: LandingContent = {
  path: '/peroxide-free-teeth-whitening',
  name: 'Peroxide-free teeth whitening',
  eyebrow: 'No hydrogen or carbamide peroxide',
  title: (
    <>
      Peroxide-free <Marker>whitening</Marker>
    </>
  ),
  description: (
    <>
      Gentle, everyday brightening at home. <strong>Made without hydrogen or carbamide peroxide.</strong>
    </>
  ),
  kinds: ['strips', 'toothpaste', 'serum', 'foam', 'powder', 'mouthwash', 'bundle'],
  points: {
    eyebrow: 'What it means',
    title: (
      <>
        Why go <Marker>peroxide-free?</Marker>
      </>
    ),
    items: [
      {
        title: 'No bleaching agents',
        text: (
          <>
            No hydrogen peroxide and no carbamide peroxide: the bleaching agents dentists use, capped at 0.1% in
            shop-bought products in the UK and EU.{' '}
            <Link href="/guides/teeth-whitening-rules-uk">The UK rules explained</Link>
          </>
        ),
      },
      {
        title: 'Kinder to sensitive teeth',
        text: (
          <>
            Peroxide whitening can make teeth sensitive because peroxide reaches the nerve. Colour correctors brighten
            with pigment instead.{' '}
            <Link href="/guides/whitening-sensitive-teeth">Whitening sensitive teeth</Link>
          </>
        ),
      },
      {
        title: 'Honest about results',
        text: (
          <>
            Peroxide-free care brightens and lifts surface stains. It won’t change your natural shade the way
            dentist whitening does.{' '}
            <Link href="/guides/pap-vs-peroxide">PAP vs peroxide, compared</Link> ·{' '}
            <Link href="/whitening-strips">Our PAP+ strips</Link>
          </>
        ),
      },
    ],
  },
  faqs: [
    {
      question: 'What does peroxide-free teeth whitening mean?',
      answer:
        'It means the product contains no hydrogen peroxide or carbamide peroxide, the bleaching agents used in dentist whitening. Peroxide-free products brighten teeth in other ways, such as colour correction with violet pigment or other whitening ingredients like PAP.',
    },
    {
      question: 'Does peroxide-free whitening work?',
      answer:
        'It brightens teeth, but differently. Colour correctors give an instant, temporary lift by cancelling yellow tones, and other peroxide-free whiteners mainly lift surface stains. Neither changes the natural shade of your teeth the way dentist whitening with peroxide does.',
    },
    {
      question: 'Is peroxide-free whitening better for sensitive teeth?',
      answer:
        'Peroxide reaching the nerve is the usual cause of whitening sensitivity, so avoiding it removes the main trigger. Follow the directions, stop if you notice irritation, and see a dentist first if your teeth are already sensitive.',
    },
    {
      question: 'Is peroxide-free teeth whitening legal in the UK?',
      answer:
        'Yes. Peroxide-free whitening products can be sold directly to consumers in the UK, provided they meet the cosmetics rules, including the 0.1% limit on hydrogen peroxide present or released.',
    },
    {
      question: 'Which CLINIWHITE products are peroxide-free?',
      answer:
        'All of them. Every product and kit in the range is made without hydrogen peroxide or carbamide peroxide.',
    },
  ],
  guides: ['pap-vs-peroxide', 'teeth-whitening-rules-uk', 'whitening-sensitive-teeth'],
};

export default function PeroxideFreeTeethWhiteningPage() {
  return <LandingPage content={CONTENT} />;
}
