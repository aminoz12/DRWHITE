import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'baking-soda-charcoal-oil-pulling',
  title: 'Do baking soda, charcoal or oil pulling whiten teeth?',
  seoTitle: 'Do Baking Soda, Charcoal or Oil Pulling Work?',
  description:
    'What the evidence says about baking soda, charcoal toothpaste, oil pulling, lemon and vinegar: what does a little, what does nothing and what harms enamel.',
  topic: 'Myths',
  answer:
    'Not really. Bicarbonate of soda toothpastes lift some surface stain, and they are gentler than many, but they cannot change the colour of the tooth itself. Reviews have found no good evidence that charcoal whitens, and the American Dental Association says there are no reliable studies showing oil pulling does either. Lemon, vinegar and hard scrubbing wear away enamel, which never grows back.',
  published: '2026-12-22',
  updated: '2026-12-22',
  readMinutes: 5,
  image: {
    src: '/images/reviews/1.webp',
    alt: 'A smiling customer holding a CLINIWHITE V34 colour-corrector box',
    width: 1400,
    height: 1050,
  },
  kinds: ['powder', 'toothpaste'],
  sections: [
    {
      id: 'baking-soda',
      title: 'Baking soda: a little, on surface stain only',
      body: (
        <>
          <p>
            Bicarbonate of soda, or baking soda, is a mild abrasive, and it is the best studied of the home remedies. A
            2017 review in the Journal of the American Dental Association concluded that toothpastes built around it
            remove surface stain effectively and safely, at relatively low abrasivity, and that in several clinical
            studies they did better than some ordinary toothpastes that were harsher on the tooth.<Ref n={1} />
          </p>
          <p>
            What it cannot do is change the colour of the tooth itself. Stain removal is mechanical; the shade
            underneath only responds to bleaching, which uses peroxide to break down the colour inside the
            tooth.<Ref n={1} /> The Oral Health Foundation puts it plainly: whitening toothpastes are good at removing
            staining but not strong enough to change the natural shade.<Ref n={2} />
          </p>
          <p>
            The trouble starts when the toothpaste is left out. Neat powder has no fluoride, and the usual advice online
            is to scrub it in. Vigorous brushing wears away enamel and pushes gums back, and worn enamel looks more
            yellow, not whiter.<Ref n={3} /> Adding lemon juice, as many recipes suggest, puts citric acid on the enamel
            you have just scrubbed.<Ref n={4} /> A fluoride toothpaste containing bicarbonate is a reasonable choice. A
            lemon-and-bicarb paste is not.
          </p>
        </>
      ),
    },
    {
      id: 'charcoal',
      title: 'Activated charcoal: no good evidence, and often no fluoride',
      body: (
        <>
          <p>
            Charcoal toothpastes and powders are sold on the idea that charcoal soaks up stains and “toxins”. When
            researchers reviewed the literature for the Journal of the American Dental Association in 2017, they found
            118 potentially relevant papers and not one well-designed trial that met their criteria. Three older studies
            of brushing with raw charcoal or soot reported harm, including more decay and enamel abrasion, and the
            online adverts they surveyed made untested therapeutic claims. Their conclusion: insufficient evidence for
            either the safety or the whitening claims.<Ref n={5} />
          </p>
          <p>
            Later lab work has added detail. A 2023 Swiss study of 12 charcoal toothpastes found their abrasivity fell
            within the range of ordinary toothpastes, with wide variation between products, so the warning that charcoal
            strips enamel is not automatic. The bigger problems were that half the products contained no fluoride, the
            ingredient that protects against decay, and that clinical evidence does not back the whitening claims. They
            also note that charcoal turns the mouth black while you brush, so teeth look brighter by contrast
            afterwards.<Ref n={6} />
          </p>
          <p>
            Homemade versions are worse. The ADA cites a report of charcoal mixed with table salt that failed to whiten
            and left deep abrasion cavities on the front teeth.<Ref n={7} /> If you use one anyway, check it contains
            fluoride and expect surface cleaning, not a whiter shade.
          </p>
        </>
      ),
    },
    {
      id: 'oil-pulling',
      title: 'Oil pulling: harmless as an add-on, not a whitener',
      body: (
        <>
          <p>
            Oil pulling means swilling a spoonful of coconut, sesame or sunflower oil around the mouth for ten to twenty
            minutes, then spitting it out. The American Dental Association’s position is direct: there are no reliable
            scientific studies showing that oil pulling whitens teeth, reduces decay or improves oral health, and it
            does not recommend the practice.<Ref n={8} />
          </p>
          <p>
            The ADA’s review of whitening found no documented whitening from oil pulling at all, and notes that it has
            been linked to adverse events ranging from an upset stomach to lipoid pneumonia, a lung condition caused by
            inhaling oil.<Ref n={7} />
          </p>
          <p>
            If you enjoy it, treat it as an add-on, not a treatment. Keep brushing twice a day for two minutes with a
            fluoride toothpaste and cleaning between your teeth once a day, which is what the ADA recommends
            instead.<Ref n={8} />
          </p>
        </>
      ),
    },
    {
      id: 'harmful',
      title: 'The remedies that do real harm',
      body: (
        <>
          <p>
            Some remedies do nothing. These do damage, and the damage is permanent, because enamel does not grow
            back.<Ref n={[3, 4]} />
          </p>
          <ul>
            <li>
              <strong>Lemon juice and other citrus.</strong> Lemons, limes and oranges are high in citric acid, which
              breaks down enamel.<Ref n={4} /> Rubbing lemon on your teeth, or brushing with lemon and bicarbonate, is
              erosion by design.
            </li>
            <li>
              <strong>Apple cider vinegar.</strong> Vinegar is highly acidic and does the same damage, whether you swill
              it or brush with it.<Ref n={4} />
            </li>
            <li>
              <strong>Strawberry pastes.</strong> The mashed-strawberry-and-bicarbonate recipe has been put to the test:
              researchers found no measurable whitening.<Ref n={7} />
            </li>
            <li>
              <strong>Hydrogen peroxide from the chemist.</strong> The right chemical in the wrong form. Peroxide
              irritates gums on contact, more so at higher concentrations, which is why whitening gels are made to hold a
              measured dose on the tooth and off the gum.<Ref n={7} /> In the UK, anything above 0.1% hydrogen peroxide
              must come through a dentist: see <Link href="/guides/teeth-whitening-rules-uk">the whitening rules</Link>.
            </li>
            <li>
              <strong>Scrubbing harder.</strong> Hard brushing with anything wears enamel, makes teeth sensitive and
              makes gums recede, and worn teeth look more yellow.<Ref n={3} />
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'what-works',
      title: 'What actually works, within the rules',
      body: (
        <ul>
          <li>
            <strong>Fluoride toothpaste, twice a day.</strong> Last thing at night and at least once more, two minutes
            each time.<Ref n={[2, 8]} /> Everything else sits on top of this.
          </li>
          <li>
            <strong>A whitening toothpaste for surface stain.</strong> Bicarbonate or silica, it removes staining
            without changing the shade.<Ref n={[1, 2]} /> See{' '}
            <Link href="/guides/coffee-tea-wine-stains">coffee, tea and red wine stains</Link>.
          </li>
          <li>
            <strong>A professional clean.</strong> Your dental team can remove the build-up that brushing leaves
            behind.<Ref n={2} />
          </li>
          <li>
            <strong>Whitening that reaches the shade underneath.</strong> Only bleaching changes the colour inside the
            tooth, and it leaves{' '}
            <Link href="/guides/whitening-crowns-veneers-fillings">fillings, crowns and veneers</Link> as they
            are.<Ref n={7} /> PAP, a different oxidising agent used in some whitening strips, is gentler and lifts
            mainly surface stain: see <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link>.
          </li>
          <li>
            <strong>An optical lift.</strong> Purple colour correctors coat teeth with violet pigment that cancels
            yellow tones: instant, small and temporary, with only a handful of studies behind it. The CLINIWHITE V34
            powder is one of these, a colour corrector rather than an abrasive, made without hydrogen or carbamide
            peroxide. See <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </li>
        </ul>
      ),
    },
    {
      id: 'verdict',
      title: 'The verdict',
      body: (
        <>
          <ul>
            <li>
              <strong>Works a little:</strong> bicarbonate of soda toothpaste, for surface stain only.<Ref n={1} />
            </li>
            <li>
              <strong>Doesn’t work:</strong> activated charcoal, oil pulling, strawberry paste. No good evidence of
              whitening, and many charcoal products lack fluoride.<Ref n={[5, 6, 7, 8]} />
            </li>
            <li>
              <strong>Harmful:</strong> lemon juice, apple cider vinegar, scrubbing with neat powder, peroxide outside a
              regulated product. Acid and abrasion wear enamel, and enamel does not grow back.<Ref n={[3, 4]} />
            </li>
          </ul>
          <p>
            If your teeth look yellow and you are not sure why, see your dentist before trying anything from the
            kitchen. Thinning enamel, old fillings and stain from inside the tooth each need a different answer, and
            none of them is lemon.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'Is baking soda bad for your teeth?',
      answer:
        'Not in a toothpaste. Bicarbonate is a low-abrasivity cleaner and toothpastes containing it remove surface stain safely. The harm comes from scrubbing hard with neat powder, which has no fluoride, or mixing it with lemon juice, which adds acid. Choose a fluoride toothpaste that contains bicarbonate rather than the raw powder.',
    },
    {
      question: 'Does charcoal toothpaste whiten teeth?',
      answer:
        'There is no good evidence that it does. A 2017 review for the Journal of the American Dental Association found no well-designed trials behind the whitening claims, and a 2023 lab study found half of the charcoal toothpastes it tested had no fluoride. Any brightening you notice is surface cleaning and contrast, not a change of shade.',
    },
    {
      question: 'Is oil pulling safe?',
      answer:
        'The American Dental Association does not recommend it, because there is no evidence it helps rather than because it is dangerous, though it has been linked to upset stomachs and, in some reports, to lipoid pneumonia from inhaling the oil. Do it if you like it, but never instead of brushing twice a day with fluoride toothpaste.',
    },
    {
      question: 'Can lemon juice or apple cider vinegar whiten teeth?',
      answer:
        'No. Both are acidic enough to soften and break down enamel, and enamel does not grow back. As it thins, the yellower dentine underneath shows through, so acid makes teeth look more yellow over time, not whiter. If you have used either regularly, mention it to your dentist at your next check-up.',
    },
  ],
  sources: [
    {
      label: 'Li Y. Stain removal and whitening by baking soda dentifrice: a review of literature. Journal of the American Dental Association, 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29056186/',
    },
    { label: 'Oral Health Foundation: Caring for my teeth and gums', url: 'https://www.dentalhealth.org/caring-for-my-teeth' },
    { label: 'Oral Health Foundation: Brushing too hard', url: 'https://www.dentalhealth.org/smile-month-brushing-too-hard' },
    {
      label: 'Oral Health Foundation: Acidic foods and drinks, what you need to know',
      url: 'https://www.dentalhealth.org/acidic-foods-and-drinks-what-you-need-to-know',
    },
    {
      label: 'Brooks JK, Bashirelahi N, Reynolds MA. Charcoal and charcoal-based dentifrices: a literature review. Journal of the American Dental Association, 2017',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28599961/',
    },
    {
      label: 'Zoller MJ et al. Relative dentin and enamel abrasivity of charcoal toothpastes. International Journal of Dental Hygiene, 2023',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10099862/',
    },
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
    { label: 'American Dental Association, MouthHealthy: Oil pulling', url: 'https://www.mouthhealthy.org/all-topics-a-z/oil-pulling' },
  ],
};

export default guide;
