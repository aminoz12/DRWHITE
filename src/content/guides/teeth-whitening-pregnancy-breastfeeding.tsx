import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'teeth-whitening-pregnancy-breastfeeding',
  title: 'Can you whiten your teeth while pregnant or breastfeeding?',
  seoTitle: 'Whitening Teeth When Pregnant or Breastfeeding',
  description:
    'Why the advice is to wait, what pregnancy does to your gums, the free NHS dental care to use instead, and where PAP and purple colour correctors stand.',
  topic: 'Safety',
  answer:
    'Wait. Whitening is cosmetic, there are no studies showing that peroxide whitening is safe during pregnancy or breastfeeding, and the NHS lists both among the reasons it is not recommended. The same lack of data applies to PAP and purple colour correctors, so ask your dentist or midwife first, or wait. Pregnancy is also a poor time to whiten: gums are more sensitive and more likely to bleed.',
  published: '2026-12-22',
  updated: '2026-12-22',
  readMinutes: 6,
  image: {
    src: '/images/reviews/16.webp',
    alt: 'A smiling customer holding a CLINIWHITE V34 product at home',
    width: 1400,
    height: 1050,
  },
  kinds: ['toothpaste', 'mouthwash'],
  sections: [
    {
      id: 'straight-answer',
      title: 'The straight answer: wait',
      body: (
        <>
          <p>
            Teeth whitening is a cosmetic treatment. It is not available on the NHS and nothing about it is urgent, so
            it can wait until after the birth and, ideally, until you have finished breastfeeding.<Ref n={1} />
          </p>
          <p>
            The NHS lists being pregnant or breastfeeding among the reasons whitening is not recommended, alongside
            being 17 or under and having unhealthy teeth or gums.<Ref n={1} /> That advice does not rest on evidence
            of harm. It rests on the absence of evidence either way: trials of whitening products routinely exclude
            pregnant and breastfeeding women, and a 2026 strip trial, for example, checked every participant for
            pregnancy before it began.<Ref n={2} /> Nobody can tell you a product is safe for you, because nobody has
            checked.
          </p>
          <p>
            In the US, shop-bought strips and gels can contain up to 6% hydrogen peroxide, sixty times the limit for
            products sold directly to consumers in the UK and EU, and when researchers reviewed online vendors in 2023,
            only one in six even mentioned pregnancy or breastfeeding as a reason for caution.<Ref n={[3, 4]} /> A
            stronger product with no safety data is a reason to wait, not to hurry.
          </p>
        </>
      ),
    },
    {
      id: 'why-pregnancy-is-a-bad-time',
      title: 'Why pregnancy is a bad time to whiten anyway',
      body: (
        <>
          <p>
            Hormone changes in pregnancy make your gums react more strongly to plaque, which is why swollen, sore and
            bleeding gums are so common: the Oral Health Foundation calls it pregnancy gingivitis.<Ref n={[5, 6]} /> Whitening
            strips and trays sit right against the gum line, and the NHS says whitening is not done on unhealthy gums in
            the first place.<Ref n={1} />
          </p>
          <p>
            Morning sickness adds acid. Each time you are sick, stomach acid coats your teeth and attacks the enamel,
            which is why the NHS tells you to rinse your mouth out with water afterwards.<Ref n={5} /> Enamel that is
            repeatedly softened by acid is not a surface you want to be bleaching.
          </p>
          <p>
            Peroxide whitening also often causes temporary sensitivity, and inflamed gums are more likely to sting. If
            your mouth is already sore, see{' '}
            <Link href="/guides/whitening-sensitive-teeth">how to whiten sensitive teeth</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'what-to-do-instead',
      title: 'What is worth doing instead',
      body: (
        <ul>
          <li>
            <strong>Use your free dental care.</strong> NHS dental check-ups and treatment are free during pregnancy
            and for a year after your baby is born; ask your doctor or midwife about a maternity exemption
            certificate.<Ref n={5} /> Routine care, including gum treatment, is safe in pregnancy.<Ref n={6} />
          </li>
          <li>
            <strong>Book a hygienist clean.</strong> Professional cleaning is safe during pregnancy,<Ref n={6} /> and
            a scale and polish removes the surface staining from tea, coffee and red wine that most people hope
            whitening will shift (see <Link href="/guides/coffee-tea-wine-stains">coffee, tea and wine stains</Link>).
          </li>
          <li>
            <strong>Brush well and gently.</strong> Twice a day with a fluoride toothpaste, a soft brush and small
            circles; cut down on sugary snacks and drinks, and stick to an alcohol-free mouthwash.<Ref n={5} />
          </li>
          <li>
            <strong>After being sick, rinse, don’t brush.</strong> Rinse with water or a fluoride mouthwash and wait at
            least 30 minutes before brushing, so you are not scrubbing softened enamel.<Ref n={[5, 6]} />
          </li>
        </ul>
      ),
    },
    {
      id: 'pap-and-colour-correctors',
      title: 'What about PAP and purple colour correctors?',
      body: (
        <>
          <p>
            It is tempting to assume that anything made without hydrogen or carbamide peroxide is automatically fine in
            pregnancy. None of it has been studied in pregnant or breastfeeding women either: these are cosmetics, and
            the data does not exist.
          </p>
          <p>
            <strong>PAP</strong> (phthalimidoperoxycaproic acid) is legal to sell in the UK and EU and works
            differently from peroxide bleaching, but the clinical evidence behind it is still limited, and none of it
            involves pregnancy. See <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link> for what the research
            does show.
          </p>
          <p>
            <strong>Purple colour correctors</strong>, whether toothpaste, serum, foam or mouthwash, do not bleach at
            all. Violet pigment sits on the tooth surface and optically cancels yellow tones, and the evidence for it
            comes from six small, mostly laboratory studies, none in pregnancy.<Ref n={7} /> The effect is instant,
            small and washes away. Our own V34 range is made without hydrogen or carbamide peroxide, but that is a
            description of the formula, not a safety claim for pregnancy. The cautious choice is to ask your dentist or
            midwife first, and otherwise to wait. See{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </p>
        </>
      ),
    },
    {
      id: 'breastfeeding-and-when-to-start',
      title: 'Breastfeeding, and when to start',
      body: (
        <>
          <p>
            The NHS groups breastfeeding with pregnancy as a reason not to whiten.<Ref n={1} /> One nuance, mainly for
            US readers: the US National Library of Medicine’s LactMed database notes that carbamide peroxide, used in
            many take-home gels, has not been studied during breastfeeding, but reasons that it is unlikely to be
            absorbed and would break down into urea and hydrogen peroxide, both found normally in human milk, so use as
            directed is not a reason to stop breastfeeding.<Ref n={8} /> That is a judgement rather than a study, and
            it says nothing about PAP or colour correctors, so raise it with your dentist or health visitor rather than
            treating it as a green light.
          </p>
          <p>
            The simplest plan is to book whitening once you have stopped breastfeeding, and to use the free check-ups
            in the meantime to get your gums healthy, since whitening is not done on unhealthy gums
            anyway.<Ref n={1} /> If you want to start sooner, ask your dentist. In the UK anything above 0.1% hydrogen
            peroxide can only be supplied through a dentist,<Ref n={4} /> and a dentist can weigh your circumstances in
            a way a packet cannot. The full rules are in{' '}
            <Link href="/guides/teeth-whitening-rules-uk">teeth whitening rules in the UK</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'safe-for-now',
      title: 'Safe for now',
      body: (
        <ul>
          <li>
            <strong>Yes:</strong> brushing twice a day with fluoride toothpaste, a soft brush and gentle
            circles.<Ref n={5} />
          </li>
          <li>
            <strong>Yes:</strong> NHS check-ups, gum treatment and hygienist cleaning, free during pregnancy and for a
            year after.<Ref n={[5, 6]} />
          </li>
          <li>
            <strong>Yes:</strong> rinsing with water after being sick, then waiting at least 30 minutes to
            brush.<Ref n={[5, 6]} />
          </li>
          <li>
            <strong>Yes:</strong> an alcohol-free mouthwash, and fewer sugary snacks and drinks.<Ref n={5} />
          </li>
          <li>
            <strong>Not for now:</strong> peroxide strips, gels and trays, whatever the strength or the
            country.<Ref n={1} />
          </li>
          <li>
            <strong>Ask first, otherwise wait:</strong> PAP strips and purple colour correctors. No data, so no
            promises.
          </li>
        </ul>
      ),
    },
  ],
  faqs: [
    {
      question: 'Is it safe to use whitening strips while pregnant?',
      answer:
        'Nobody knows, because the studies have not been done: whitening trials exclude pregnant women. The NHS lists pregnancy among the reasons whitening is not recommended, and whitening is cosmetic, so the sensible choice is to wait until after the birth and to ask your dentist before you start.',
    },
    {
      question: 'Can I use purple toothpaste or a colour corrector while pregnant?',
      answer:
        'There are no studies of colour correctors in pregnancy. They tint the tooth surface rather than bleaching it and are made without hydrogen or carbamide peroxide, but that is not evidence of safety. They are cosmetics, so ask your dentist or midwife first; otherwise wait until after the birth.',
    },
    {
      question: 'Can I whiten my teeth while breastfeeding?',
      answer:
        'The NHS advises against it. The US LactMed database takes a more relaxed view of carbamide peroxide used as directed, noting it breaks down into substances already found in breast milk, but that is a reasoned judgement rather than a study. Talk to your dentist or health visitor; waiting costs nothing.',
    },
    {
      question: 'How soon after the baby arrives can I whiten my teeth?',
      answer:
        'There is no official waiting period. If you are not breastfeeding, you can whiten once your dentist has confirmed your teeth and gums are healthy, which may mean treating pregnancy gingivitis first. If you are breastfeeding, the NHS advice is to hold off, or to ask your dentist.',
    },
  ],
  sources: [
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    {
      label:
        'Wang et al. Efficacy and safety of low-concentration whitestrips for extrinsic tooth discoloration: a randomized controlled trial. Frontiers in Oral Health, 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13121329/',
    },
    {
      label:
        'Fittler M et al. Rampant online marketing of teeth whitening products: evaluation of online information, labelling accuracy and quantitative analysis of high peroxide content gels. Heliyon, 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10558595/',
    },
    {
      label: 'UK Cosmetic Products Regulation, Annex III (restricted substances), entry 12: hydrogen peroxide',
      url: 'https://www.legislation.gov.uk/eur/2009/1223/annex/III',
    },
    {
      label: 'NHS Best Start in Life: 13 weeks pregnant (teeth and gums in pregnancy)',
      url: 'https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/2nd-trimester/week-13/',
    },
    { label: 'Oral Health Foundation: Pregnancy', url: 'https://www.dentalhealth.org/pregnancy' },
    {
      label:
        'Boruga et al. Hydrogen peroxide-free color correctors for tooth whitening in adolescents and young adults: a systematic review of in vitro and clinical evidence. 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12384575/',
    },
    {
      label: 'Drugs and Lactation Database (LactMed): Carbamide peroxide. US National Library of Medicine, 2021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30000756/',
    },
  ],
};

export default guide;
