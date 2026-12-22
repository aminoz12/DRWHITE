import Link from 'next/link';
import LandingPage, { type LandingContent } from '@/app/components/LandingPage';
import Marker from '@/app/components/Marker';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'PAP+ Whitening Strips: 30 Minutes a Day',
  description:
    'Teeth whitening strips that pair PAP+ for surface stains with a violet colour corrector for an instant lift. 30-minute application, 30-day guarantee.',
  path: '/whitening-strips',
});

// The strips are PAP+ (PAP plus a violet colour corrector). PAP is a
// peroxide-type compound, so this page never calls them "peroxide-free";
// it says what they are made with and how that differs from bleaching.
const CONTENT: LandingContent = {
  path: '/whitening-strips',
  name: 'Whitening strips',
  eyebrow: 'PAP+ whitening strips',
  title: (
    <>
      Whitening <Marker>strips</Marker>
    </>
  ),
  description: (
    <>
      One strip, two actions. <strong>PAP+ for surface stains, a violet corrector for an instant lift.</strong>
    </>
  ),
  kinds: ['strips', 'bundle'],
  points: {
    eyebrow: 'How they work',
    title: (
      <>
        One strip, <Marker>two jobs</Marker>
      </>
    ),
    items: [
      {
        title: 'PAP+ targets surface stains',
        text: (
          <>
            PAP (phthalimidoperoxycaproic acid) is a whitening agent that works in a different way from
            hydrogen-peroxide bleaching, and it is permitted in UK and EU cosmetics.{' '}
            <Link href="/guides/pap-vs-peroxide">PAP vs peroxide, explained.</Link>
          </>
        ),
      },
      {
        title: 'Violet corrects the tone',
        text: 'The same colour-correction idea as the V34 range: a violet pigment cancels yellow tones on the surface, so teeth look brighter the moment you peel the strip off, while PAP+ works on the stains over the course.',
      },
      {
        title: '30 minutes, then get on with your day',
        text: 'Dry your teeth, press the strip on from the gum line down, fold the rest behind, and leave it for 30 minutes as the pack directs. No trays, no light, nothing to mix.',
      },
    ],
  },
  faqs: [
    {
      question: 'How long do I leave whitening strips on?',
      answer:
        'CLINIWHITE PAP+ strips are a 30-minute application. Leaving any strip on longer than its pack says does not whiten more; it only raises the chance of gum irritation and sensitivity. Set a timer, then remove the strip and rinse.',
    },
    {
      question: 'How many days does a course of strips take?',
      answer:
        'Follow the pack. Results build gradually over a course rather than in one session, and they vary with the type of staining and your starting shade. If your teeth become sensitive, pause for a few days before continuing.',
    },
    {
      question: 'Do the strips use hydrogen peroxide?',
      answer:
        'The whitening agent is PAP+, not hydrogen or carbamide peroxide. PAP is a peroxide-type compound that works in a different way from hydrogen-peroxide bleaching, which is why we don’t describe the strips as peroxide-free. The colour corrector in the strip is a pigment, not a bleach.',
    },
    {
      question: 'Will strips whiten crowns, veneers or fillings?',
      answer:
        'No. No whitening strip changes the colour of dental work, so whitening the natural teeth next to a crown or veneer can leave a visible difference. If you have visible restorations at the front, ask your dentist before starting a course.',
    },
    {
      question: 'Can I use strips if my teeth are sensitive?',
      answer:
        'Sensitivity during whitening usually comes from hydrogen peroxide reaching the nerve. PAP+ works differently, but clinical trials on its sensitivity profile are limited, so start carefully: use a sensitivity toothpaste alongside, take a break if you feel twinges, and see your dentist if your teeth already hurt.',
    },
  ],
  guides: ['how-to-use-whitening-strips', 'pap-vs-peroxide', 'whitening-strips-vs-trays-vs-dentist', 'whitening-sensitive-teeth'],
};

export default function WhiteningStripsPage() {
  return <LandingPage content={CONTENT} />;
}
