import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'how-long-does-teeth-whitening-last',
  title: 'How long does teeth whitening last?',
  seoTitle: 'How Long Does Teeth Whitening Last?',
  description:
    'How long dentist whitening, shop-bought strips and purple colour correctors keep teeth whiter, what makes the shade fade, and how to make it last longer.',
  topic: 'Results',
  answer:
    'Dentist whitening is not permanent, but the NHS says the effect can last around three years, and clinical studies find the shade stays stable for one to two and a half years before fading gradually. Weaker shop-bought products fade sooner, and purple colour correctors last hours, because their violet pigment only sits on the surface. Coffee, tea, red wine, smoking and age all bring the yellow back.',
  published: '2026-12-22',
  updated: '2026-12-22',
  readMinutes: 6,
  image: {
    src: '/images/reviews/5.webp',
    alt: 'A smiling customer holding a CLINIWHITE V34 colour-corrector box',
    width: 1400,
    height: 1050,
  },
  kinds: ['strips', 'serum', 'toothpaste'],
  sections: [
    {
      id: 'dentist-whitening',
      title: 'How long does dentist whitening last?',
      body: (
        <>
          <p>
            Not for ever, but longer than most people expect. The NHS says teeth whitening is not permanent, but that
            if you follow your dentist’s advice the effect may last for around three years.<Ref n={1} /> The Oral
            Health Foundation puts it at “several years”, and adds that this varies from person to
            person.<Ref n={2} />
          </p>
          <p>
            The research backs that up. A 2023 systematic review of 24 clinical studies, covering nearly 1,200 people
            followed for up to seven and a half years, found that the colour stayed stable for between one and two
            and a half years, whichever bleaching agent or method was used.<Ref n={3} /> After that the shade drifts
            back gradually; it does not switch off overnight.
          </p>
          <p>
            “Dentist-strength” means something specific in the UK and EU: a product containing or releasing more than
            0.1% and up to 6% hydrogen peroxide, which may only be sold to dental practitioners, with the first use
            of each cycle by a dentist or under their direct supervision, and never on anyone under
            18.<Ref n={4} /> Anything stronger cannot legally be sold for whitening teeth, and beauticians may not
            whiten at all.<Ref n={2} /> The full picture is in{' '}
            <Link href="/guides/teeth-whitening-rules-uk">the UK teeth-whitening rules</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'shop-bought',
      title: 'Why shop-bought whitening fades sooner',
      body: (
        <>
          <p>
            Shop-bought products make a smaller change to start with, so there is less to lose and the return to your
            old shade is quicker. The trials behind them are also short. A Cochrane review of home whitening products
            found only low- to very-low-certainty evidence, over short periods, that they work better than a placebo,
            and could not say which strength or method was best.<Ref n={5} /> No one has followed a shop-bought course
            for years, so any precise figure for how long strips last is a guess.
          </p>
          <p>
            In the UK and EU, anything sold directly to you must contain or release no more than 0.1% hydrogen
            peroxide,<Ref n={4} /> so most products rely on other
            ingredients: PAP, mild abrasives or violet pigment. In the US, shop-bought strips and gels are
            peroxide-based, at lower strengths than a dentist uses.<Ref n={6} /> Either way, expect months rather
            than years, and less if you drink a lot of tea or coffee. For how the home options differ, see{' '}
            <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'colour-correctors',
      title: 'Why purple colour correctors last hours, not weeks',
      body: (
        <>
          <p>
            Purple colour correctors do not bleach. A thin film of violet pigment sits on the tooth surface and
            optically cancels the yellow tones, so teeth look brighter straight away without any chemical change to
            the tooth.<Ref n={7} /> When the film wears off, through eating, drinking and brushing, the effect goes
            with it.
          </p>
          <p>
            That is why the effect is measured in hours. The one clinical trial in a 2025 systematic review tracked
            the lift for 60 minutes after a single application; the review found only six studies in total and called
            for larger trials, so treat longer claims with caution.<Ref n={7} /> CLINIWHITE’s{' '}
            <Link href="/purple-teeth-whitening">V34 colour correctors</Link>, made without hydrogen or carbamide
            peroxide, are built for that moment: a quick lift before a photo, not a substitute for whitening. More
            in <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </p>
        </>
      ),
    },
    {
      id: 'what-fades-it',
      title: 'What makes whiteness fade',
      body: (
        <ul>
          <li>
            <strong>Staining drinks and food.</strong> Coffee, tea, red wine and cola are full of strongly coloured
            compounds that build up on the enamel surface, and tobacco does the same.<Ref n={6} /> Smoking and these
            drinks make staining return more quickly after whitening.<Ref n={2} />
          </li>
          <li>
            <strong>Age.</strong> With age, enamel becomes thinner and more translucent, so the yellower dentine
            underneath shows through and teeth darken.<Ref n={6} /> Whitening does not stop that process.
          </li>
          <li>
            <strong>Plaque and tartar.</strong> Stain clings to the deposits on your teeth as much as to the teeth
            themselves. In a one-year trial of at-home bleaching, teeth looked slightly darker after a year until a
            professional clean, which brought them back to the shade recorded a month after
            bleaching.<Ref n={8} />
          </li>
          <li>
            <strong>Smoking.</strong> Smokers whiten about as well as non-smokers,<Ref n={8} /> but colour creeps back
            in both groups and smoking brings the staining back more quickly.<Ref n={[2, 3]} />
          </li>
        </ul>
      ),
    },
    {
      id: 'keep-it-longer',
      title: 'How to keep your teeth whiter for longer',
      body: (
        <ul>
          <li>
            <strong>Rinse with water</strong> after coffee, tea or red wine, so less pigment sits on your teeth. Use a
            straw for iced coffee and other cold drinks. See{' '}
            <Link href="/guides/coffee-tea-wine-stains">how to deal with coffee, tea and wine stains</Link>.
          </li>
          <li>
            <strong>Brush twice a day with a fluoride toothpaste.</strong> Good brushing is the Oral Health
            Foundation’s first tip for keeping a whitening result.<Ref n={2} />
          </li>
          <li>
            <strong>Book regular hygienist cleans.</strong> Professional cleaning removes the stain a brush cannot,
            and in the trial above it restored the bleached shade a year on.<Ref n={[2, 8]} />
          </li>
          <li>
            <strong>Don’t smoke.</strong> Smoking makes staining return more quickly.<Ref n={2} />
          </li>
          <li>
            <strong>Save bleaching top-ups for when you need them</strong>, and use a colour corrector for the day it
            matters.
          </li>
        </ul>
      ),
    },
    {
      id: 'whitening-again',
      title: 'When is it safe to whiten again?',
      body: (
        <>
          <p>
            Follow the instructions that came with your product, or your dentist’s plan, rather than topping up
            whenever your teeth look dull. In the UK, each new cycle of dentist-strength whitening begins with the
            dentist, after a check that your teeth and gums are healthy.<Ref n={[2, 4]} /> That check matters: new
            sensitivity, gum problems or decay change the advice.
          </p>
          <p>
            Do not bleach continuously. Sensitivity and gum irritation are the most common side effects and are more
            frequent with stronger products,<Ref n={5} /> and since a finished course holds its shade for a year or
            more,<Ref n={3} /> there is nothing to gain from running courses back to back. If your teeth already
            twinge, read <Link href="/guides/whitening-sensitive-teeth">how to whiten sensitive teeth</Link> first.
          </p>
          <p>
            Whitening does not change crowns, veneers or fillings, so a top-up can leave them looking darker next to
            your natural teeth. See{' '}
            <Link href="/guides/whitening-crowns-veneers-fillings">whitening with crowns, veneers and fillings</Link>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'Is teeth whitening permanent?',
      answer:
        'No. The NHS says the effect of dentist whitening may last around three years if you follow your dentist’s advice, and the Oral Health Foundation says several years. Teeth gradually pick up new stains and darken with age, so the shade drifts back and an occasional top-up restores it.',
    },
    {
      question: 'How long do whitening strips last?',
      answer:
        'Nobody has measured it properly. The trials behind home whitening products were short, so no reliable figure exists. Expect months rather than years, less if you drink a lot of tea or coffee or smoke, and plan on repeating the course as the instructions allow.',
    },
    {
      question: 'How long does purple toothpaste last?',
      answer:
        'Hours. Colour correctors leave a violet film on the tooth surface that cancels yellow tones; eating, drinking and brushing remove it, and the effect goes with it. The only clinical trial so far measured the lift for 60 minutes. Use it before a photo or an event, not as a whitening course.',
    },
    {
      question: 'How often can I whiten my teeth?',
      answer:
        'Follow your product’s instructions or your dentist’s plan. A finished course of dentist whitening usually holds its shade for a year or more, so a top-up is something to think about after that, not a monthly habit. If your teeth become sensitive, pause and see your dentist before whitening again.',
    },
  ],
  sources: [
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    { label: 'Oral Health Foundation: Tooth whitening', url: 'https://www.dentalhealth.org/tooth-whitening' },
    {
      label: 'Fioresta R et al. Prognosis in home dental bleaching: a systematic review. Clinical Oral Investigations, 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10329590/',
    },
    {
      label: 'UK Cosmetic Products Regulation, Annex III (restricted substances), entry 12: hydrogen peroxide',
      url: 'https://www.legislation.gov.uk/eur/2009/1223/annex/III',
    },
    {
      label: 'Eachempati P et al. Home-based chemically-induced whitening (bleaching) of teeth in adults. Cochrane Database of Systematic Reviews, 2018',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6517292/',
    },
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
    {
      label: 'Boruga et al. Hydrogen peroxide-free color correctors for tooth whitening in adolescents and young adults: a systematic review of in vitro and clinical evidence. 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12384575/',
    },
    {
      label: 'de Geus JL et al. One-year follow-up of at-home bleaching in smokers before and after dental prophylaxis. Journal of Dentistry, 2015',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26303401/',
    },
  ],
};

export default guide;
