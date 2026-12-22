import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'why-teeth-turn-yellow',
  title: 'Why do teeth turn yellow, even when you brush every day?',
  seoTitle: 'Why Teeth Turn Yellow (Even If You Brush)',
  description:
    'Surface stains, thinning enamel, yellow dentine, fluorosis, childhood antibiotics and injury: the real reasons teeth go yellow, and what each one responds to.',
  topic: 'Causes',
  answer:
    'Teeth turn yellow for two separate reasons. Surface stains from coffee, tea, wine, tobacco and plaque build up on the enamel. At the same time the tooth itself changes: enamel thins with age and the naturally yellow dentine beneath shows through, and too much fluoride or certain antibiotics in childhood, or an injury, can colour a tooth from within. Brushing clears surface stain; it cannot change the colour inside.',
  published: '2026-12-22',
  updated: '2026-12-22',
  readMinutes: 7,
  image: {
    src: '/images/reviews/2.webp',
    alt: 'A smiling customer holding a CLINIWHITE V34 colour-corrector box',
    width: 1400,
    height: 1050,
  },
  kinds: ['toothpaste', 'serum', 'powder'],
  sections: [
    {
      id: 'surface-or-inside',
      title: 'Surface stains, or colour inside the tooth?',
      body: (
        <>
          <p>
            Dentists sort discolouration into two kinds, and the difference decides what will work.{' '}
            <strong>Extrinsic</strong> stains sit on the enamel: coloured compounds from coffee, tea, red wine, cola,
            dark fruit and tobacco build up on the surface, cup by cup.<Ref n={1} /> <strong>Intrinsic</strong>{' '}
            discolouration is colour inside the tooth itself, within the enamel or the dentine beneath
            it.<Ref n={1} />
          </p>
          <p>
            Plaque adds a third, very ordinary layer. Left on the teeth, it hardens into tartar, which a toothbrush
            will not shift and only the dental team can remove.<Ref n={2} />
          </p>
          <p>
            A quick way to tell the two apart: surface stain is yellow to brown, patchy, and visibly lighter after a
            hygienist visit. Colour inside the tooth is more even, often greyer, and looks the same after a clean as
            it did before. Drink stains have their own guide,{' '}
            <Link href="/guides/coffee-tea-wine-stains">how to remove coffee, tea and wine stains</Link>; this one
            covers everything else.
          </p>
        </>
      ),
    },
    {
      id: 'age-and-natural-shade',
      title: 'Why teeth get yellower with age, whatever you do',
      body: (
        <>
          <p>
            Enamel is translucent, and the dentine underneath it is naturally yellow. With age, enamel becomes thinner
            and more translucent, so more of that yellow dentine shows through.<Ref n={1} /> The dentine changes too:
            the pulp chamber shrinks and lays down extra dentine over the years, its colour becomes more saturated,
            and the tooth as a whole loses lightness.<Ref n={3} /> The NHS lists getting older among the ordinary
            causes of discoloured teeth, next to dark drinks and smoking.<Ref n={4} />
          </p>
          <p>
            Brushing removes plaque and some surface stain. It does nothing to the thickness of your enamel or the
            colour of your dentine, which is why it cannot keep teeth the colour they were at twenty.
          </p>
          <p>
            Your starting shade is partly inherited. Tooth colour depends on how thick the enamel is, how thick the
            dentine is and how large the pulp chamber is, and all three vary from person to
            person.<Ref n={3} /> Someone with thinner enamel or thicker dentine has warmer-looking teeth from the
            start, however well they clean them. Nobody’s teeth are paper white: a healthy natural tooth has a warm
            tone, and the whites of your eyes are a fairer comparison than a sheet of paper.
          </p>
        </>
      ),
    },
    {
      id: 'built-in-colour',
      title: 'Colour that was built into the tooth',
      body: (
        <>
          <p>
            Some intrinsic colour was set while the teeth were forming, or arrived after an injury. A dentist looks
            for these when one tooth does not match its neighbours, or when brushing never changes anything.
          </p>
          <ul>
            <li>
              <strong>Fluorosis.</strong> Faint white lines or streaks that develop only when a young child takes in
              too much fluoride over a long period while the teeth are forming under the gums. It is not a disease
              and does not harm the tooth, and once teeth have come through it cannot start.<Ref n={5} /> Marked
              cases can show brown patches too.<Ref n={1} />
            </li>
            <li>
              <strong>Tetracycline and some other antibiotics</strong> taken in childhood, while the teeth were
              forming, can build colour into the tooth itself.<Ref n={1} />
            </li>
            <li>
              <strong>A knock to a tooth.</strong> Bleeding inside the pulp, or a pulp that has died, releases
              breakdown products that darken the tooth from within.<Ref n={1} /> The same happens in some
              root-canal-treated teeth, which can turn grey or dark yellow years later.
            </li>
            <li>
              <strong>Decay and old fillings.</strong> Caries and amalgam fillings can both show through enamel as
              grey or brown shadows.<Ref n={1} />
            </li>
          </ul>
          <p>
            A single tooth darker than the rest usually points to one of these. It is a dentist’s job: they will check
            the pulp first, and may be able to bleach the tooth from the inside.
          </p>
        </>
      ),
    },
    {
      id: 'habits',
      title: 'Everyday habits that add up',
      body: (
        <>
          <p>
            <strong>Smoking</strong> is the clearest. A 2022 systematic review found that cigarette smoke stains both
            enamel and dentine.<Ref n={6} /> <strong>Vaping</strong> is less settled: laboratory studies suggest
            e-cigarette aerosol also stains, though less intensely than cigarettes, and the same review rated that
            evidence limited and of low certainty, because almost all of it comes from the lab rather than from
            people.<Ref n={6} />
          </p>
          <p>
            <strong>Acidic drinks</strong> yellow teeth by a different route. Dental erosion is the loss of enamel to
            acid, from fizzy drinks, energy and sports drinks, fruit juice, wine and cider, and as the enamel wears
            the teeth can look thinner and more yellow.<Ref n={7} /> Wait at least an hour after eating or drinking
            before you brush, so softened enamel can harden again.<Ref n={7} /> Thin enamel can also make whitening
            uncomfortable; see <Link href="/guides/whitening-sensitive-teeth">whitening sensitive teeth</Link>.
          </p>
          <p>
            <strong>A dry mouth</strong> may play a part, though direct evidence is thin: with less saliva to rinse
            the teeth between meals, stain and plaque have longer to settle. <strong>Rushed brushing</strong> matters
            more. Plaque left behind hardens into tartar, so brush last thing at night and at least once more in the
            day with a fluoride toothpaste, and spit rather than rinse.<Ref n={2} />
          </p>
        </>
      ),
    },
    {
      id: 'what-responds',
      title: 'What each kind of yellow responds to',
      body: (
        <ul>
          <li>
            <strong>Surface stain and tartar.</strong> A clean by the dental team removes plaque and
            tartar.<Ref n={2} /> Whitening toothpastes mainly use mild abrasives to remove extrinsic
            stain,<Ref n={1} /> so they help with surface marks but do not change the natural colour of your teeth
            much.<Ref n={8} /> Purple colour correctors take a different route: violet pigment on the tooth surface
            neutralises yellow tones, so teeth look brighter straight away. The lift is small, temporary and optical,
            not a bleach, and the published evidence is still thin. Our V34 range, made without hydrogen or carbamide
            peroxide, works on exactly this principle and will not reach colour inside the tooth. See{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link> and{' '}
            <Link href="/purple-teeth-whitening">purple teeth whitening</Link>.
          </li>
          <li>
            <strong>Colour inside the tooth.</strong> Bleaching lightens the tooth itself, and in the UK it must be
            carried out by a registered dental professional.<Ref n={8} /> Brown fluorosis or tetracycline marks may
            respond; white fluorosis marks respond less, though they can become less noticeable as the tooth around
            them lightens.<Ref n={1} /> Where bleaching is not enough, a dentist may suggest bonding or veneers. For
            how the home options compare, read <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link> and{' '}
            <Link href="/guides/teeth-whitening-rules-uk">the UK whitening rules</Link>.
          </li>
          <li>
            <strong>Crowns, veneers and fillings</strong> do not whiten, so they can start to look yellow once the
            teeth around them change.<Ref n={8} /> More in{' '}
            <Link href="/guides/whitening-crowns-veneers-fillings">whitening with crowns, veneers and fillings</Link>.
          </li>
          <li>
            <strong>One dark tooth.</strong> See your dentist; this is not a job for any product.
          </li>
        </ul>
      ),
    },
    {
      id: 'what-to-do-now',
      title: 'What to do now',
      body: (
        <ul>
          <li>
            <strong>Book a check-up and a clean.</strong> Your dentist should check that your teeth and gums are
            healthy before any whitening,<Ref n={4} /> and the clean shows how much of the yellow was surface stain.
          </li>
          <li>
            <strong>Cut off the supply.</strong> Rinse with water after coffee, tea or wine, wait an hour before
            brushing after anything acidic,<Ref n={7} /> and if you smoke, stopping is the biggest single change you
            can make for your teeth.
          </li>
          <li>
            <strong>Brush properly</strong>: last thing at night and once more in the day, with a fluoride toothpaste,
            and spit rather than rinse.<Ref n={2} />
          </li>
          <li>
            <strong>Match the fix to the cause.</strong> Surface yellow: a clean first, then a colour corrector if you
            want an instant lift. Colour inside the tooth: talk to a dentist about bleaching.
          </li>
          <li>
            <strong>Get one odd tooth looked at</strong> rather than buying more products for it.
          </li>
        </ul>
      ),
    },
  ],
  faqs: [
    {
      question: 'Why are my teeth yellow when I brush twice a day?',
      answer:
        'Because brushing only deals with surface stain and plaque. The colour inside the tooth comes from your dentine, which is naturally yellow, and from how thick and translucent your enamel is. Both are set by genetics and change with age, and no amount of brushing alters them.',
    },
    {
      question: 'Can yellow teeth become white again?',
      answer:
        'It depends where the yellow is. Surface stain and tartar come off with a professional clean, whitening toothpaste can lift some of what is left, and a colour corrector can make it look brighter for a while. Colour inside the tooth only lightens with bleaching by a dental professional, and nothing makes teeth paper white, because natural teeth never are.',
    },
    {
      question: 'Does vaping turn teeth yellow?',
      answer:
        'Probably a little, but the evidence is weak. Laboratory studies find that e-cigarette aerosol stains enamel less intensely than cigarette smoke, and a 2022 systematic review rated that evidence limited and of low certainty, because almost none of it comes from studies in people.',
    },
    {
      question: 'Why is one of my teeth darker than the others?',
      answer:
        'A single dark tooth usually means the pulp inside was damaged, often by a knock years earlier, or that the tooth has had root canal treatment. Blood and tissue breakdown products darken it from within. See your dentist: they can check the tooth and may be able to bleach it from the inside.',
    },
  ],
  sources: [
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
    { label: 'Oral Health Foundation: Caring for my teeth and gums', url: 'https://www.dentalhealth.org/caring-for-my-teeth' },
    {
      label: 'Srikant N et al. Tooth shade variation in Indian population: an objective guide to age estimation. Heliyon, 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7868604/',
    },
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    { label: 'American Dental Association, MouthHealthy: Fluorosis', url: 'https://www.mouthhealthy.org/all-topics-a-z/fluorosis' },
    {
      label: 'Karanjkar RR et al. Effect of tobacco and nicotine in causing staining of dental hard tissues and dental materials: a systematic review and meta-analysis. Clinical and Experimental Dental Research, 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9932248/',
    },
    { label: 'Oral Health Foundation: Dental erosion', url: 'https://www.dentalhealth.org/dental-erosion' },
    { label: 'Oral Health Foundation: Tooth whitening', url: 'https://www.dentalhealth.org/tooth-whitening' },
  ],
};

export default guide;
