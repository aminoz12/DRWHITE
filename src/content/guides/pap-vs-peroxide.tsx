import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'pap-vs-peroxide',
  title: 'PAP vs hydrogen peroxide: how do they compare?',
  seoTitle: 'PAP vs Peroxide Teeth Whitening Compared',
  description:
    'What PAP is, how it whitens, and how it compares with hydrogen and carbamide peroxide on results, sensitivity and safety, according to the research.',
  topic: 'Ingredients',
  answer:
    'Hydrogen peroxide, and carbamide peroxide which releases it, lightens the tooth itself and is the most effective whitener, but it often causes temporary sensitivity and needs a dentist above 0.1% in the UK and EU. PAP is a different oxidising agent that mainly lifts surface stains: lab studies show a gentler, smaller effect, and clinical data on sensitivity is still limited.',
  published: '2026-12-02',
  updated: '2026-12-02',
  readMinutes: 6,
  image: {
    src: '/images/reviews/2.webp',
    alt: 'A smiling woman holding a box of CLINIWHITE whitening strips',
    width: 1400,
    height: 1120,
  },
  kinds: ['strips', 'bundle'],
  sections: [
    {
      id: 'what-is-pap',
      title: 'What is PAP?',
      body: (
        <>
          <p>
            PAP stands for <strong>phthalimidoperoxycaproic acid</strong>. It’s an oxidising agent, chemically a
            peroxy acid, that breaks down the coloured molecules in stains. It is not hydrogen peroxide or carbamide
            peroxide, the two bleaching agents dentists use, which is why it has become the main alternative in
            shop-bought whitening.<Ref n={[1, 2]} />
          </p>
          <p>
            Researchers studying PAP products describe the whitening as coming mainly from PAP itself, rather than
            working the way peroxide bleaching does.<Ref n={2} />
          </p>
        </>
      ),
    },
    {
      id: 'how-each-whitens',
      title: 'How each one whitens',
      body: (
        <>
          <h3>Hydrogen and carbamide peroxide</h3>
          <p>
            Hydrogen peroxide passes through enamel and dentine and reaches the pulp within 15 minutes, oxidising stain
            molecules inside the tooth on the way. That is why it can change the tooth’s own shade, including stains
            brushing never reaches.<Ref n={3} /> Carbamide peroxide releases about a third of its content as hydrogen
            peroxide, so a 10% carbamide gel acts like roughly 3.5% hydrogen peroxide.<Ref n={3} />
          </p>
          <h3>PAP</h3>
          <p>
            In a lab comparison of shop-bought whitening agents on coffee-stained teeth, every agent including PAP
            removed stains, but only hydrogen peroxide went further and lightened the tooth itself.<Ref n={5} /> A 2026
            lab study of a PAP gel found it whitened over two weeks, then levelled off, and was less effective than 10%
            carbamide peroxide.<Ref n={6} />
          </p>
        </>
      ),
    },
    {
      id: 'side-by-side',
      title: 'Side by side',
      body: (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">Peroxide at the dentist</th>
                <th scope="col">PAP at home</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">What it whitens</th>
                <td>The tooth itself, including deeper stains</td>
                <td>Mainly surface stains</td>
              </tr>
              <tr>
                <th scope="row">Size of change</th>
                <td>The largest of any whitening method</td>
                <td>Smaller and gradual</td>
              </tr>
              <tr>
                <th scope="row">Sensitivity</th>
                <td>Common, usually mild and temporary</td>
                <td>Little clinical data yet</td>
              </tr>
              <tr>
                <th scope="row">Enamel in lab studies</th>
                <td>Very mild surface changes in some studies</td>
                <td>No surface damage in two recent studies</td>
              </tr>
              <tr>
                <th scope="row">Who can provide it (UK)</th>
                <td>A dentist, above 0.1% hydrogen peroxide</td>
                <td>Sold directly to consumers</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 text-sm text-gray-600">
            Sources: ADA, Müller-Heupt 2023, Jiménez-Díez 2026, Terra 2025 and the UK cosmetics rules, listed below.
          </p>
        </div>
      ),
    },
    {
      id: 'sensitivity',
      title: 'Sensitivity: the main reason people look for an alternative',
      body: (
        <>
          <p>
            Sensitivity is the most common side effect of peroxide whitening. Mild to moderate, temporary sensitivity
            can affect up to two-thirds of people early in treatment, probably because peroxide reaching the pulp
            inflames it.<Ref n={3} /> A 2025 review of 77 studies found higher concentrations raise the risk, though on
            average the sensitivity was mild.<Ref n={7} />
          </p>
          <p>
            For PAP, the honest answer is that clinical trials measuring sensitivity haven’t been published yet. Lab
            studies found no enamel surface damage from PAP gels,<Ref n={[5, 6]} /> while a 2019 UK lab study of five
            shop-bought non-peroxide products found results varied widely: two lightened teeth less than salt water,
            and two caused marked changes to the enamel surface.<Ref n={8} /> Product by product, quality matters. If sensitivity is
            your main concern, read{' '}
            <Link href="/guides/whitening-sensitive-teeth">how to whiten sensitive teeth</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'which-to-choose',
      title: 'Which should you choose?',
      body: (
        <ul>
          <li>
            <strong>For the biggest, longest-lasting change:</strong> professional whitening with your dentist. It’s
            the most effective option and the only legal route to peroxide above 0.1% in the UK.<Ref n={4} />
          </li>
          <li>
            <strong>For gentle, gradual care of surface stains at home:</strong> a PAP-based product, used as directed.
          </li>
          <li>
            <strong>For an instant lift before a photo or an event:</strong> a purple colour corrector. See{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </li>
          <li>
            <strong>Under 18, pregnant or breastfeeding, or with gum problems:</strong> speak to your dentist first.
          </li>
        </ul>
      ),
    },
  ],
  faqs: [
    {
      question: 'Does PAP whiten as well as hydrogen peroxide?',
      answer:
        'No. In lab comparisons PAP removed surface stains while hydrogen peroxide went further and lightened the tooth itself, and a PAP gel was less effective than 10% carbamide peroxide over two weeks. PAP is the gentler, more gradual option.',
    },
    {
      question: 'Is PAP better for sensitive teeth?',
      answer:
        'PAP does not work like peroxide bleaching, which is what usually causes whitening sensitivity, and lab studies found no enamel damage from PAP gels. Clinical trials measuring sensitivity with PAP have not been published yet, so the benefit is likely but not proven.',
    },
    {
      question: 'Is PAP the same as peroxide-free?',
      answer:
        'PAP is not hydrogen peroxide or carbamide peroxide, which is why PAP products are sold as peroxide-free alternatives. Chemically it is a peroxy acid, an oxidising agent in its own right.',
    },
    {
      question: 'Is PAP teeth whitening legal in the UK?',
      answer:
        'PAP is not banned in the UK or the EU. Like any tooth whitening product sold directly to consumers, a PAP product must keep hydrogen peroxide, whether present or released, at 0.1% or less.',
    },
  ],
  sources: [
    {
      label: 'Boruga et al. Hydrogen peroxide-free color correctors for tooth whitening in adolescents and young adults: a systematic review of in vitro and clinical evidence. 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12384575/',
    },
    {
      label: 'Danish Environmental Protection Agency. Survey and risk assessment of teeth-whitening products for personal use. 2021',
      url: 'https://www2.mst.dk/Udgiv/publications/2021/09/978-87-7038-340-0.pdf',
    },
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
    {
      label: 'UK Cosmetic Products Regulation, Annex III (restricted substances), entry 12: hydrogen peroxide',
      url: 'https://www.legislation.gov.uk/eur/2009/1223/annex/III',
    },
    {
      label: 'Müller-Heupt LK et al. Effectiveness and safety of over-the-counter tooth-whitening agents compared to hydrogen peroxide in vitro. International Journal of Molecular Sciences, 2023',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36768279/',
    },
    {
      label: 'Jiménez-Díez et al. Efficacy, pH, and enamel effects of an over-the-counter non-hydrogen peroxide gel for at-home tooth bleaching. Journal of Dentistry, 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/42061739/',
    },
    {
      label: 'Terra et al. Effect of at-home bleaching agents and concentrations on tooth sensitivity: a systematic review and network meta-analysis. Journal of Dentistry, 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40484311/',
    },
    {
      label: "Greenwall-Cohen J et al. The safety and efficacy of 'over the counter' bleaching products in the UK. British Dental Journal, 2019",
      url: 'https://pubmed.ncbi.nlm.nih.gov/30787399/',
    },
  ],
};

export default guide;
