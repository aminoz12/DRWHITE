import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'whiten-teeth-before-an-event',
  title: 'How to get your teeth looking their best before a wedding or big event',
  seoTitle: 'Whiten Teeth Before a Wedding: 8-Week Plan',
  description:
    'A countdown for whitening before a wedding or big event: when to see the dentist, when to run an at-home course, what to cut in the last week and what to skip.',
  topic: 'Routine',
  answer:
    'Start six to eight weeks out with a dental check-up and a hygienist clean, which lifts surface stain on its own. Run any at-home whitening course two to four weeks before, so sensitivity can settle, and start nothing new in the final days. In the last week, cut back on tea, coffee, red wine and smoking. On the day, a purple colour corrector gives a small, temporary optical lift.',
  published: '2026-12-22',
  updated: '2026-12-22',
  readMinutes: 5,
  image: {
    src: '/images/reviews/7.webp',
    alt: 'A smiling customer holding CLINIWHITE V34 whitening products',
    width: 1400,
    height: 1050,
  },
  kinds: ['strips', 'serum', 'foam', 'bundle'],
  sections: [
    {
      id: 'six-to-eight-weeks',
      title: 'Six to eight weeks out: see your dentist first',
      body: (
        <>
          <p>
            Book a check-up before you buy anything. Dentists check that your teeth and gums are healthy before
            whitening starts, and the American Dental Association recommends a clinical examination first to find the cause
            of the discolouration.<Ref n={[1, 2]} /> Whitening won’t change fillings,
            crowns or veneers either, so find out now, not the week before.<Ref n={1} /> See{' '}
            <Link href="/guides/whitening-crowns-veneers-fillings">whitening crowns, veneers and fillings</Link>.
          </p>
          <p>
            Book a hygienist clean at the same time. A scale and polish removes the surface stain left by tea, coffee
            and wine, and that alone may be all the lift you need.<Ref n={2} />
          </p>
          <p>
            Then decide: dentist or at-home. A dentist-supplied tray course runs from about a fortnight to six weeks,
            so it needs the lead time.<Ref n={[1, 3]} /> A shop-bought course is the alternative, with the Oral Health
            Foundation’s caveat that it helps with surface stain but usually doesn’t change the natural colour of teeth
            much.<Ref n={1} />
          </p>
        </>
      ),
    },
    {
      id: 'two-to-four-weeks',
      title: 'Two to four weeks out: run your at-home course',
      body: (
        <>
          <p>
            Start an at-home course two to four weeks before the event and finish with at least a week to spare. The
            reason is sensitivity: it affects up to two-thirds of people early in peroxide whitening, usually mildly
            and briefly, and you want it settled, not peaking, on the day.<Ref n={2} /> Finishing early also leaves
            room to pause if your teeth twinge. See{' '}
            <Link href="/guides/whitening-sensitive-teeth">whitening sensitive teeth</Link>.
          </p>
          <p>
            Know what you’re buying. In the UK and EU, over-the-counter products may contain or release no more than
            0.1% hydrogen peroxide; gels up to 6% come only through a registered dental professional.<Ref n={4} /> US
            shop-bought strips are peroxide-based and not held to that limit, so an American strip and a British one
            are not the same product.<Ref n={2} /> UK options such as PAP+ whitening
            strips, which pair PAP with a violet colour corrector, work differently, with limited clinical evidence so
            far. See <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link> and{' '}
            <Link href="/guides/teeth-whitening-rules-uk">teeth whitening rules in the UK</Link>.
          </p>
          <p>
            Don’t start anything new in the final days: if a product irritates your gums, you want time to stop.
          </p>
        </>
      ),
    },
    {
      id: 'last-week',
      title: 'The last week: protect what you’ve got',
      body: (
        <ul>
          <li>
            <strong>Cut back on the stainers.</strong> Smoking and drinks like tea, coffee and red wine bring staining
            back fastest.<Ref n={[1, 3]} /> Add curry and anything else that would mark a white shirt.
          </li>
          <li>
            <strong>Rinse with water</strong> after anything you can’t skip, so less pigment sits on your teeth. Our{' '}
            <Link href="/guides/coffee-tea-wine-stains">coffee, tea and wine stains</Link> guide has the full routine.
          </li>
          <li>
            <strong>Keep brushing twice a day with a fluoride toothpaste.</strong> Good brushing and regular cleaning are
            what maintain a result.<Ref n={1} />
          </li>
          <li>
            <strong>Don’t over-bleach.</strong> Doubling up in the last week won’t buy a better result on the day; it
            just invites the known side effects: sensitivity to cold or sweet food and drink, and sore
            gums.<Ref n={3} />
          </li>
        </ul>
      ),
    },
    {
      id: 'the-day',
      title: 'On the day: an instant lift, not instant whitening',
      body: (
        <>
          <p>
            This is where purple colour correctors earn their place. Violet pigment on the tooth surface cancels yellow
            tones, so teeth look brighter straight away. Nothing is bleached, and the effect is small and temporary:
            the one clinical trial so far followed a violet serum for an hour after application and did not look
            beyond it.<Ref n={[5, 6]} /> A 2025 review found only that trial plus five laboratory studies and called
            for larger ones.<Ref n={6} /> Use one after breakfast and again before
            the photographs; the <Link href="/purple-teeth-whitening">V34 colour-corrector range</Link> is made without
            hydrogen or carbamide peroxide. Read{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link> for the full picture.
          </p>
          <p>
            Then use colour against itself. Blue-toned lipstick (berry, plum or a blue-red rather than orange-red or
            coral) makes teeth look whiter by contrast, the same trick the pigment relies on. Test it in daylight.
          </p>
          <p>
            Pack a small kit: a straw so wine and coffee miss your front teeth, a travel toothbrush or mouthwash sachet
            for after the meal, and water on the table.
          </p>
        </>
      ),
    },
    {
      id: 'what-not-to-do',
      title: 'What not to do',
      body: (
        <ul>
          <li>
            <strong>Don’t book a beautician.</strong> In the UK, tooth whitening may only be carried out by a registered
            dental professional, and whitening by someone without dental training can permanently damage teeth and
            gums.<Ref n={[1, 4]} /> That includes the shopping-centre kiosk.
          </li>
          <li>
            <strong>Don’t rub lemon on your teeth.</strong> Fruit and vinegar are acidic, and holding acid against enamel
            wears it away.<Ref n={7} />
          </li>
          <li>
            <strong>Don’t scrub with bicarbonate or charcoal.</strong> There is no evidence that charcoal dental products
            are safe or effective, and anything too abrasive can make teeth look more yellow, not whiter.<Ref n={7} />
          </li>
          <li>
            <strong>Don’t expect a transformation.</strong> Shop-bought products usually don’t change the natural
            colour of teeth much.<Ref n={1} /> A clean, healthy smile you’re not thinking about is what reads in the
            photographs.
          </li>
        </ul>
      ),
    },
  ],
  faqs: [
    {
      question: 'How far in advance of a wedding should I whiten my teeth?',
      answer:
        'Start planning six to eight weeks out with a check-up and a hygienist clean. A dentist’s home tray course takes roughly two to six weeks. For a shop-bought course, start two to four weeks before and finish with a week to spare so any sensitivity has settled.',
    },
    {
      question: 'Can I whiten my teeth the day before an event?',
      answer:
        'You can use a purple colour corrector on the day for a temporary optical lift, but do not start a bleaching course the day before. Sensitivity is common early in treatment and a new product can irritate your gums.',
    },
    {
      question: 'Does blue-toned lipstick really make teeth look whiter?',
      answer:
        'Yes, by contrast rather than by changing your teeth. Cool, blue-based reds, berries and plums make the yellow in teeth less noticeable, while warm orange, coral and brown shades draw the eye to it. Try shades in daylight before the day.',
    },
    {
      question: 'Is it worth having a hygienist clean before whitening?',
      answer:
        'Yes. A scale and polish removes surface stain from tea, coffee, red wine and smoking, so you see the true colour of your teeth before deciding whether whitening is needed. Dentists also check that teeth and gums are healthy first.',
    },
  ],
  sources: [
    { label: 'Oral Health Foundation: Tooth whitening', url: 'https://www.dentalhealth.org/tooth-whitening' },
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    {
      label: 'General Dental Council: What is the legal position on tooth whitening?',
      url: 'https://www.gdc-uk.org/standards-guidance/standards-and-guidance/working-within-the-law/what-is-the-legal-position',
    },
    {
      label: 'Pascolutti M et al. Safety and effectiveness of a novel color corrector serum for causing temporary changes to tooth shade: a randomized controlled clinical study. 2024 (funded by Hismile)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11276226/',
    },
    {
      label: 'Boruga et al. Hydrogen peroxide-free color correctors for tooth whitening in adolescents and young adults: a systematic review of in vitro and clinical evidence. 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12384575/',
    },
    { label: 'American Dental Association, MouthHealthy: Natural teeth whitening', url: 'https://www.mouthhealthy.org/all-topics-a-z/natural-teeth-whitening' },
  ],
};

export default guide;
