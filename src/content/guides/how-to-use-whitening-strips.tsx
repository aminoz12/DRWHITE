import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'how-to-use-whitening-strips',
  title: 'How to use whitening strips properly (and the mistakes that waste them)',
  seoTitle: 'How to Use Whitening Strips: Steps & Mistakes',
  description:
    'The right way to apply whitening strips, the mistakes that waste a pack, what results to expect at UK strengths, and where PAP+ strips fit in.',
  topic: 'How-to',
  answer:
    'Brush gently, dry your teeth with a tissue, press the gel side onto your front teeth from the gum line down and fold the rest behind. Smooth out any bubbles, leave the strip on for the time the pack states, then peel it off and rinse. Keep gel off your gums, never leave strips on longer or double up, and don’t whiten teeth or gums that already hurt.',
  published: '2026-12-22',
  updated: '2026-12-22',
  readMinutes: 5,
  image: {
    src: '/images/reviews/17.webp',
    alt: 'A smiling customer holding CLINIWHITE V34 whitening strips',
    width: 1400,
    height: 1050,
  },
  kinds: ['strips'],
  sections: [
    {
      id: 'before-you-start',
      title: 'Before you start: are your teeth ready?',
      body: (
        <>
          <p>
            Whitening strips are for healthy teeth and gums. The Oral Health Foundation and the NHS both say a dentist
            should check your teeth and gums are healthy before any whitening.<Ref n={[1, 2]} /> If you have decay, a
            cracked tooth, exposed roots or bleeding gums, see your dentist first.
          </p>
          <p>
            Strips only change natural teeth. Crowns, veneers, bonding and white fillings keep the shade they were made
            in, so they can end up looking darker than the teeth beside them.<Ref n={[1, 2]} /> See{' '}
            <Link href="/guides/whitening-crowns-veneers-fillings">can you whiten crowns, veneers and fillings?</Link>
          </p>
        </>
      ),
    },
    {
      id: 'step-by-step',
      title: 'How to apply whitening strips, step by step',
      body: (
        <ol>
          <li>
            <strong>Brush gently first, or do as the pack says,</strong> so the gel reaches enamel rather than plaque.
          </li>
          <li>
            <strong>Dry your teeth with a tissue.</strong> Saliva stops the strip gripping, and a sliding strip spreads
            gel onto your gums.
          </li>
          <li>
            <strong>Line the strip up just below the gum line,</strong> gel side to the teeth. Press it onto the front
            of the teeth and fold the spare length behind the biting edge.
          </li>
          <li>
            <strong>Smooth out air bubbles</strong> with a fingertip.
          </li>
          <li>
            <strong>Keep your lips off it,</strong> and don’t eat, drink or smoke while it’s on.
          </li>
          <li>
            <strong>Time it.</strong> Set a timer for the exact time on the pack.
          </li>
          <li>
            <strong>Peel off, then rinse or brush gently</strong> to clear the leftover gel.
          </li>
        </ol>
      ),
    },
    {
      id: 'mistakes',
      title: 'The mistakes that waste a pack',
      body: (
        <ul>
          <li>
            <strong>Leaving strips on longer.</strong> In at-home peroxide bleaching trials, the makers’ recommended
            times were longer than needed: shorter applications whitened as well, with less
            sensitivity.<Ref n={3} /> Cochrane found no reliable evidence that any application time or duration beats
            another.<Ref n={4} />
          </li>
          <li>
            <strong>Doubling up, or hunting for stronger strips.</strong> Higher concentrations don’t give better final
            results, but they do raise sensitivity and gum irritation.<Ref n={[3, 4]} />
          </li>
          <li>
            <strong>Letting the strip sit on your gums.</strong> Gel turns gum tissue white for a while and leaves it
            sore; the NHS lists sore gums and white patches among whitening’s side effects.<Ref n={2} /> Fold the
            excess behind the teeth, not onto the gum.
          </li>
          <li>
            <strong>Eating, drinking or smoking while the strip is on.</strong> It dilutes the gel and shifts the strip.
            Afterwards, tobacco, tea, coffee and red wine bring staining back sooner,<Ref n={1} /> though a strict
            “white diet” isn’t supported by the trials: coloured drinks didn’t measurably reduce bleaching
            results.<Ref n={3} />
          </li>
          <li>
            <strong>Using them every day for weeks on end.</strong> A pack is a course, not a habit; more use is not
            shown to work better.<Ref n={4} />
          </li>
          <li>
            <strong>Whitening teeth that already hurt.</strong> Sensitivity and mild gum irritation are the usual
            short-lived side effects even when all goes well.<Ref n={1} /> If your teeth already hurt, find the cause
            first: see <Link href="/guides/whitening-sensitive-teeth">how to whiten sensitive teeth</Link>.
          </li>
          <li>
            <strong>Expecting crowns, veneers or fillings to change.</strong> They won’t.<Ref n={1} />
          </li>
        </ul>
      ),
    },
    {
      id: 'what-to-expect',
      title: 'What results to expect',
      body: (
        <>
          <p>
            Gradual and modest. Cochrane found that home whitening products, strips included, did whiten teeth compared
            with placebo, but with low to very low certainty.<Ref n={4} /> Strips work on surface staining; deeper
            discolouration is a job for your dentist. See{' '}
            <Link href="/guides/coffee-tea-wine-stains">how to remove coffee, tea and red wine stains</Link>.
          </p>
          <p>
            In the UK and EU, strips sold directly to you may contain or release no more than 0.1% hydrogen peroxide
            (see <Link href="/guides/teeth-whitening-rules-uk">the UK whitening rules</Link>), so expect a gentle change:
            shop-bought strips and gels usually don’t change the natural colour of teeth much.<Ref n={[1, 5]} />
          </p>
          <p>
            In the US, over-the-counter strips can contain up to 6% hydrogen peroxide, sixty times the UK consumer
            limit.<Ref n={6} /> In trials, 6% strips were the one shop-bought option that kept pace with
            dentist-supervised home bleaching, but higher concentrations mean more sensitivity and gum
            irritation.<Ref n={[3, 4]} />
          </p>
        </>
      ),
    },
    {
      id: 'how-often',
      title: 'How often, and how long a course should last',
      body: (
        <>
          <p>
            Follow the pack. Cochrane found the evidence too thin to say which frequency, concentration or course
            length is best, so the maker’s schedule, set for its own strength, is the only sensible guide.<Ref n={4} />{' '}
            Finish the course, then stop and judge the result in daylight.
          </p>
          <p>
            If your teeth start twinging, pause for a few days: sensitivity during whitening is usually short-lived
            and settles once you stop.<Ref n={1} /> If it doesn’t, or one tooth hurts more than the rest, see your
            dentist.
          </p>
        </>
      ),
    },
    {
      id: 'pap-strips',
      title: 'Where PAP+ strips fit',
      body: (
        <>
          <p>
            Conventional strips whiten with hydrogen peroxide; PAP (phthalimidoperoxycaproic acid) is a different
            oxidising agent. In a lab comparison, PAP removed stains like the other shop-bought agents, but only
            hydrogen peroxide also lightened the tooth itself; PAP left the enamel surface undamaged.<Ref n={7} />{' '}
            Clinical trials of PAP are scarce, so treat it as a gentler, surface-stain option, not a proven substitute
            for bleaching. See <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link>.
          </p>
          <p>
            PAP is legal in the UK and EU; like any whitening product sold directly to consumers, a PAP strip must keep
            hydrogen peroxide, present or released, at 0.1% or less.<Ref n={5} /> CLINIWHITE’s PAP+ strips pair PAP
            with a violet colour corrector and are worn for 30 minutes, as the pack directs. The violet pigment gives an
            instant, small, temporary cosmetic lift by cancelling yellow tones on the tooth surface; it doesn’t bleach.
            See <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'Can I leave whitening strips on longer for a better result?',
      answer:
        'No. Past the pack time, strips add sensitivity and gum irritation without adding whiteness: in at-home bleaching trials shorter applications whitened as well as longer ones, and Cochrane found no evidence that any application time is superior. Set a timer.',
    },
    {
      question: 'Why have my gums gone white after whitening strips?',
      answer:
        'Gel that touched the gum has irritated it. The NHS lists white patches and sore gums among whitening’s side effects; they are usually short-lived. Rest the strips for a few days and keep the edge below the gum line next time. See your dentist if it doesn’t settle.',
    },
    {
      question: 'Can I eat and drink after using whitening strips?',
      answer:
        'Yes. Rinse first, then eat and drink normally. A strict white diet after whitening isn’t borne out by clinical trials, where coloured drinks did not measurably reduce bleaching results. Over months, though, tea, coffee, red wine and smoking bring staining back sooner.',
    },
    {
      question: 'How often can I use whitening strips?',
      answer:
        'As often as the pack says, and no more. The evidence cannot tell us which schedule works best, so the maker’s instructions for its own strength are the guide. Finish the course, judge the result and leave a break before repeating. Pause if your teeth become sensitive.',
    },
  ],
  sources: [
    { label: 'Oral Health Foundation: Tooth whitening', url: 'https://www.dentalhealth.org/tooth-whitening' },
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    {
      label: 'Reis A et al. Clinical myths in dental bleaching: an evidence-based structured narrative review. Brazilian Oral Research, 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13502519/',
    },
    {
      label: 'Eachempati P et al. Home-based chemically-induced whitening (bleaching) of teeth in adults. Cochrane Database of Systematic Reviews, 2018',
      url: 'https://www.cochrane.org/CD006202/ORAL_home-based-chemically-induced-whitening-bleaching-teeth-adults',
    },
    {
      label: 'UK Cosmetic Products Regulation, Annex III (restricted substances), entry 12: hydrogen peroxide',
      url: 'https://www.legislation.gov.uk/eur/2009/1223/annex/III',
    },
    {
      label: 'Fittler M et al. Rampant online marketing of teeth whitening products: evaluation of online information, labelling accuracy and quantitative analysis of high peroxide content gels. Heliyon, 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10558595/',
    },
    {
      label: 'Müller-Heupt LK et al. Effectiveness and safety of over-the-counter tooth-whitening agents compared to hydrogen peroxide in vitro. International Journal of Molecular Sciences, 2023',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36768279/',
    },
  ],
};

export default guide;
