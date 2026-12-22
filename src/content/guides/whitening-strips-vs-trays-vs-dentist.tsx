import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'whitening-strips-vs-trays-vs-dentist',
  title: 'Whitening strips, trays or the dentist: which should you choose?',
  seoTitle: 'Whitening Strips vs Trays vs Dentist Compared',
  description:
    'How strips, dentist trays and in-surgery whitening compare on strength, UK and US rules, time, cost, evenness and sensitivity, and who should choose which.',
  topic: 'Options',
  answer:
    'Strips are the simplest, lowest-strength route and suit mild yellowing. Custom trays from a dentist hold stronger gel and cover every tooth. In-surgery whitening is the strongest and is done in a single visit. Sensitivity becomes more likely as strength rises. In the UK, anything above 0.1% hydrogen peroxide must come from a dentist, and no option changes crowns, veneers or fillings.',
  published: '2026-12-22',
  updated: '2026-12-22',
  readMinutes: 7,
  image: {
    src: '/images/reviews/15.webp',
    alt: 'A smiling customer with CLINIWHITE whitening products',
    width: 1400,
    height: 1050,
  },
  kinds: ['strips', 'bundle'],
  sections: [
    {
      id: 'how-each-works',
      title: 'How each option works',
      body: (
        <>
          <p>
            Conventional versions of all three use hydrogen peroxide, or carbamide peroxide which releases it. What
            differs is the strength of the gel, how it is held against the teeth and who applies it.
          </p>
          <h3>Whitening strips</h3>
          <p>
            A strip is a thin, flexible film coated with gel. You press it onto the front teeth for a set time each day
            across a course lasting days to weeks, then peel it off. Strips are the over-the-counter tier, alongside
            whitening toothpastes and paint-on gels, with less peroxide than anything a dentist dispenses.<Ref n={1} />
          </p>
          <h3>Custom trays from a dentist</h3>
          <p>
            Your dentist takes impressions and makes thin trays that fit your teeth like a mouthguard. You load them
            with gel and wear them at home for around two to six weeks.<Ref n={2} /> Dentist-dispensed gels typically
            run from 10% to 38% carbamide peroxide, and the treatment time depends mainly on the strength.<Ref n={1} />
          </p>
          <h3>In-surgery whitening</h3>
          <p>
            The dentist protects your gums, then applies a concentrated hydrogen peroxide gel for up to 30 minutes at
            a time, with or without a light.<Ref n={1} /> It is usually done in a single appointment of one to two
            hours.<Ref n={2} /> The light adds little: a meta-analysis of trials found it neither improved the colour
            change nor altered sensitivity, whatever the gel strength.<Ref n={3} />
          </p>
        </>
      ),
    },
    {
      id: 'strength-and-law',
      title: 'Strength and the law: UK versus US',
      body: (
        <>
          <p>
            In the UK and EU, a whitening product sold directly to you may contain or release no more than 0.1%
            hydrogen peroxide. Products between 0.1% and 6% may only be sold to dentists, who must carry out or
            supervise the first application and may not use them on anyone under 18. Nothing above 6% is
            permitted.<Ref n={4} /> Whitening itself counts as dentistry: only dentists, or hygienists, therapists and
            clinical dental technicians working to a dentist’s prescription, may provide it. A beautician with a
            training certificate cannot, and even handing you a tray and talking you through it is a criminal
            offence.<Ref n={5} /> We cover the detail in{' '}
            <Link href="/guides/teeth-whitening-rules-uk">the UK whitening rules</Link>.
          </p>
          <p>
            The US has no equivalent 0.1% cap on shop-bought products. Over-the-counter strips there still carry less
            peroxide than dentist-applied gels,<Ref n={1} /> but the gap is one of degree: the at-home gels in published
            trials run around 10–16% carbamide peroxide or 5.5–10% hydrogen peroxide, and in-surgery gels 25–40%
            hydrogen peroxide.<Ref n={6} /> So a US strip can be far stronger than anything legally sold on a UK
            shelf.
          </p>
        </>
      ),
    },
    {
      id: 'time-and-cost',
      title: 'How long each takes and what it costs',
      body: (
        <>
          <p>
            Speed follows strength. In-surgery whitening is done in one visit, and dentist trays take two to six weeks
            of daily wear.<Ref n={2} /> Shop-bought products are slowest: in one comparison cited by the American
            Dental Association, an over-the-counter product took 16 days to match a seven-day tray course or a single
            in-surgery session.<Ref n={1} /> No result is permanent: the NHS puts professional whitening at around
            three years if you follow your dentist’s advice.<Ref n={2} /> Your habits matter too; see{' '}
            <Link href="/guides/coffee-tea-wine-stains">coffee, tea and wine stains</Link>.
          </p>
          <p>
            On cost, the honest answer is “ask”. Whitening is not available on the NHS; it is private treatment and
            each practice sets its own price.<Ref n={2} /> A box of strips costs a small fraction of a professional
            course, which is why most people start there. US prices vary by practice too, so compare quotes.
          </p>
        </>
      ),
    },
    {
      id: 'evenness-and-sensitivity',
      title: 'Evenness of results and sensitivity',
      body: (
        <>
          <h3>Evenness</h3>
          <p>
            A strip is a flat film, so it only whitens where it touches. It can lift away from the curve of a canine
            or bridge the gaps between crowded teeth, and it covers the front teeth only. A custom tray is moulded to
            every tooth and holds gel against the whole surface, including teeth a strip never reaches.
          </p>
          <p>
            That is the theory; the trials are more even-handed. A meta-analysis of eight trials found strips and 10%
            carbamide peroxide trays produced a similar overall colour change, with strips slightly better at reducing
            yellowness and trays causing more gum irritation.<Ref n={7} /> Cochrane’s review of home whitening
            concluded the evidence is too weak to call any home method superior, and rated its certainty low to very
            low.<Ref n={8} /> The NHS, for its part, says kits bought from a pharmacy or online do not work as well as
            treatment from a dentist.<Ref n={2} />
          </p>
          <h3>Sensitivity</h3>
          <p>
            Peroxide passes through enamel to the nerve, and mild to moderate, temporary sensitivity can affect up to
            two-thirds of people early in treatment.<Ref n={1} /> The risk rises with strength: Cochrane found
            sensitivity and gum irritation more common with higher concentrations, though mild and
            short-lived.<Ref n={8} /> An umbrella review found no difference in either colour change or sensitivity
            between in-surgery and dentist-supervised home whitening; the slower, weaker route simply catches
            up.<Ref n={6} /> If your teeth already twinge, read{' '}
            <Link href="/guides/whitening-sensitive-teeth">how to whiten sensitive teeth</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'where-pap-fits',
      title: 'Where PAP+ strips fit',
      body: (
        <p>
          PAP, phthalimidoperoxycaproic acid, is a different oxidising agent and a route that does not rely on
          hydrogen-peroxide bleaching. The 0.1% rule limits hydrogen peroxide specifically, which is why PAP strips
          can be sold directly to consumers in the UK and EU provided they stay within it.<Ref n={4} /> Clinical
          evidence for PAP is still limited and its effect on sensitivity has not been tested in published trials, so
          treat it as a gentle, gradual option rather than a substitute for the dentist. CLINIWHITE’s{' '}
          <Link href="/peroxide-free-teeth-whitening">PAP+ whitening strips</Link> pair PAP with a violet colour
          corrector for a small, instant, temporary brightening on top. We weigh the studies in{' '}
          <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link>.
        </p>
      ),
    },
    {
      id: 'which-to-choose',
      title: 'Which should you choose?',
      body: (
        <ul>
          <li>
            <strong>Mild yellowing, healthy teeth, a modest budget:</strong> start with strips. In the UK that means a
            PAP+ or low-peroxide strip; in the US stronger strips are on the shelf, so start low.
          </li>
          <li>
            <strong>Uneven or stubborn staining, or teeth with gaps:</strong> see your dentist. Custom trays hold gel
            against every surface, and stronger gel reaches what a strip cannot.
          </li>
          <li>
            <strong>A deadline:</strong> in-surgery whitening gets it done in one visit,<Ref n={2} /> with trays or
            strips to maintain it.
          </li>
          <li>
            <strong>Crowns, veneers, fillings, implants or dentures:</strong> dentist first. Whitening only lightens
            natural teeth, so existing work keeps its colour and may no longer match.<Ref n={[1, 2]} /> See{' '}
            <Link href="/guides/whitening-crowns-veneers-fillings">whitening with crowns, veneers and fillings</Link>.
          </li>
          <li>
            <strong>Under 18, pregnant or breastfeeding, or with sore teeth or gums:</strong> talk to your dentist
            first. In the UK, dentists do not whiten under-18s, and peroxide above 0.1% may not be used on
            them.<Ref n={[2, 4]} />
          </li>
          <li>
            <strong>Just a quick cosmetic boost:</strong> a purple colour corrector gives a small, temporary lift
            without bleaching. See{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </li>
        </ul>
      ),
    },
  ],
  faqs: [
    {
      question: 'Are whitening strips as good as dentist trays?',
      answer:
        'In trials, strips and 10% carbamide peroxide trays produced a similar overall colour change, and Cochrane found the evidence too weak to call any home method superior. Trays cover every tooth and can hold stronger gel, so for uneven or stubborn staining a dentist’s trays usually win in practice.',
    },
    {
      question: 'Is in-surgery whitening better than take-home trays?',
      answer:
        'Faster, not better. An umbrella review found no difference in colour change or sensitivity between in-surgery and dentist-supervised home whitening; the weaker gel simply takes weeks instead of an hour or two. Pay for the chair if you need results by a date, and choose trays if you would rather spread the effort.',
    },
    {
      question: 'How strong are whitening strips in the UK compared with the US?',
      answer:
        'In the UK and EU, any strip sold to you directly may contain or release at most 0.1% hydrogen peroxide; stronger gels are dentist-only. The US has no equivalent retail cap, so over-the-counter strips there are far stronger, which is why strips imported from abroad may not comply with UK law.',
    },
    {
      question: 'Can I whiten crowns, veneers or fillings with any of these?',
      answer:
        'No. Peroxide only lightens natural tooth, so crowns, veneers, fillings, implants and dentures keep their colour whichever method you choose. If you have visible dental work, see your dentist first: they can whiten the natural teeth, then judge whether the work needs replacing to match.',
    },
  ],
  sources: [
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    {
      label: 'Maran BM et al. In-office dental bleaching with light vs. without light: a systematic review and meta-analysis. Journal of Dentistry, 2018',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29289725/',
    },
    {
      label: 'UK Cosmetic Products Regulation, Annex III (restricted substances), entry 12: hydrogen peroxide',
      url: 'https://www.legislation.gov.uk/eur/2009/1223/annex/III',
    },
    {
      label: 'General Dental Council: Tooth whitening and illegal practice',
      url: 'https://www.gdc-uk.org/standards-guidance/information-for-patients-public/tooth-whitening-and-illegal-practice',
    },
    {
      label: 'Aidos M et al. Comparison of in-office and at-home bleaching techniques: an umbrella review of efficacy and post-operative sensitivity. Heliyon, 2024',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10873745/',
    },
    {
      label: 'Serraglio CR et al. Efficacy and safety of over-the-counter whitening strips as compared to home-whitening with 10% carbamide peroxide gel: systematic review of RCTs and meta-analysis. Clinical Oral Investigations, 2016',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26245272/',
    },
    {
      label: 'Eachempati P et al. Home-based chemically-induced whitening (bleaching) of teeth in adults. Cochrane Database of Systematic Reviews, 2018',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30562408/',
    },
  ],
};

export default guide;
