import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'whitening-sensitive-teeth',
  title: 'How to whiten sensitive teeth without the pain',
  seoTitle: 'Whitening Sensitive Teeth Without the Pain',
  description:
    'Why whitening makes teeth sensitive, who is most at risk, the gentler options, and what to do if your teeth start to ache during treatment.',
  topic: 'Sensitivity',
  answer:
    'Peroxide whitening can make teeth sensitive because peroxide passes through the enamel to the nerve, which may become briefly inflamed. Up to two-thirds of people notice it early in treatment, usually mildly and temporarily. To whiten with less discomfort, use a lower strength, use a sensitivity toothpaste, or choose a non-peroxide option such as a colour corrector, and see a dentist first if your teeth already hurt.',
  published: '2026-12-02',
  updated: '2026-12-02',
  readMinutes: 5,
  image: {
    src: '/images/reviews/3.webp',
    alt: 'A smiling woman holding a CLINIWHITE V34 colour-corrector box at home',
    width: 1400,
    height: 1050,
  },
  kinds: ['serum', 'toothpaste', 'foam', 'mouthwash', 'powder'],
  sections: [
    {
      id: 'why-it-hurts',
      title: 'Why whitening makes teeth sensitive',
      body: (
        <>
          <p>
            Hydrogen peroxide is a small molecule. It passes through the tiny gaps in enamel and dentine and can reach
            the pulp, where the tooth’s nerve sits, within 15 minutes. The sensitivity that follows is probably
            caused by inflammation of the pulp.<Ref n={1} />
          </p>
          <p>
            That is also why it fades: once treatment stops, the inflammation settles. The Oral Health Foundation lists
            whitening among the common causes of sensitivity and describes it as usually temporary.<Ref n={[2, 5]} />
          </p>
        </>
      ),
    },
    {
      id: 'how-common',
      title: 'How common is it?',
      body: (
        <>
          <p>
            Very common. Mild to moderate, temporary sensitivity can affect up to two-thirds of people in the early
            stages of peroxide whitening.<Ref n={1} /> A 2025 review of 77 studies found that stronger gels raise both the
            risk and the intensity, but on average sensitivity was mild whatever the gel.<Ref n={3} />
          </p>
          <p>
            It usually shows up as a sharp twinge with cold or sweet food and drink.<Ref n={4} />
          </p>
        </>
      ),
    },
    {
      id: 'check-first',
      title: 'Already sensitive? Find the cause first',
      body: (
        <>
          <p>
            Sensitive teeth have plenty of causes besides whitening: gums that have receded, brushing too hard, acid wear
            from fizzy drinks and juice, brushing straight after acidic food, a cracked tooth or
            decay.<Ref n={2} /> Whitening on top of any of these can make it worse.
          </p>
          <p>
            So if your teeth already hurt, see your dentist before you whiten. They should check that your teeth and
            gums are healthy before any whitening starts.<Ref n={5} />
          </p>
        </>
      ),
    },
    {
      id: 'gentler-options',
      title: 'Gentler ways to whiten',
      body: (
        <ul>
          <li>
            <strong>Go lower and slower.</strong> Lower-strength gels carry less risk of sensitivity than stronger
            ones.<Ref n={3} /> Ask your dentist about a gentler gel over a longer course.
          </li>
          <li>
            <strong>Use a sensitivity toothpaste</strong> with potassium nitrate, potassium citrate or stannous fluoride,
            before and during treatment.<Ref n={2} />
          </li>
          <li>
            <strong>Try colour correction.</strong> Purple colour correctors brighten with pigment rather than bleach,
            so they don’t depend on peroxide reaching the nerve.<Ref n={6} /> The trade-off: the effect is
            temporary. See <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </li>
          <li>
            <strong>Consider PAP.</strong> It works differently from peroxide bleaching, though clinical trials on
            sensitivity haven’t been published yet. See <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link>.
          </li>
        </ul>
      ),
    },
    {
      id: 'if-it-hurts',
      title: 'If your teeth hurt during whitening',
      body: (
        <ul>
          <li>
            <strong>Pause the treatment</strong> for a few days and let your teeth settle.
          </li>
          <li>
            <strong>Use a sensitivity toothpaste</strong>, spit after brushing rather than rinsing, and at night rub a
            little onto the sore area and leave it on.<Ref n={2} />
          </li>
          <li>
            <strong>Brush gently with a soft brush</strong>, using small circular movements.<Ref n={2} />
          </li>
          <li>
            <strong>See your dentist</strong> if sensitivity bothers you or doesn’t settle.<Ref n={4} />
          </li>
        </ul>
      ),
    },
  ],
  faqs: [
    {
      question: 'How long does sensitivity after whitening last?',
      answer:
        'It is usually short-term and settles once treatment stops. If it continues, or if one tooth hurts more than the others, see your dentist: it may have another cause.',
    },
    {
      question: 'Can I whiten my teeth if they are already sensitive?',
      answer:
        'Often yes, with care. See your dentist first to rule out causes like gum recession, cracks or decay, then choose a lower-strength or non-peroxide option and use a sensitivity toothpaste before and during treatment.',
    },
    {
      question: 'Do purple colour correctors cause sensitivity?',
      answer:
        'Colour correctors brighten teeth with pigment rather than bleaching, so they do not rely on peroxide reaching the nerve, which is what causes whitening sensitivity. As with any product, stop using it if you notice irritation.',
    },
    {
      question: 'Which toothpaste is best for sensitive teeth?',
      answer:
        'Look for a toothpaste containing potassium nitrate, potassium citrate or stannous fluoride, the ingredients the Oral Health Foundation recommends for sensitivity. Spit after brushing rather than rinsing, so it keeps working.',
    },
  ],
  sources: [
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
    { label: 'Oral Health Foundation: Sensitive teeth', url: 'https://www.dentalhealth.org/sensitive-teeth' },
    {
      label: 'Terra et al. Effect of at-home bleaching agents and concentrations on tooth sensitivity: a systematic review and network meta-analysis. Journal of Dentistry, 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40484311/',
    },
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    { label: 'Oral Health Foundation: Tooth whitening', url: 'https://www.dentalhealth.org/tooth-whitening' },
    {
      label: 'Boruga et al. Hydrogen peroxide-free color correctors for tooth whitening in adolescents and young adults: a systematic review of in vitro and clinical evidence. 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12384575/',
    },
  ],
};

export default guide;
