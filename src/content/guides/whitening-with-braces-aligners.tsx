import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'whitening-with-braces-aligners',
  title: 'Can you whiten your teeth with braces or aligners?',
  seoTitle: 'Can You Whiten Teeth With Braces or Aligners?',
  description:
    'Why to wait with fixed braces, what to do meanwhile, white spots after braces, whitening with clear aligners and attachments, and how long to wait.',
  topic: 'Braces',
  answer:
    'Not with fixed braces: whitening gel reaches the enamel under each bracket less than the rest of the tooth, so you can end up with a two-tone result when they come off. Wait, and whiten once the adhesive is polished away and your orthodontist agrees. With clear aligners whitening is often possible, but ask first, especially if you have attachments.',
  published: '2026-12-22',
  updated: '2026-12-22',
  readMinutes: 5,
  image: {
    src: '/images/reviews/19.webp',
    alt: 'A smiling customer holding a CLINIWHITE V34 product',
    width: 1400,
    height: 1050,
  },
  kinds: ['foam', 'mouthwash', 'toothpaste'],
  sections: [
    {
      id: 'fixed-braces',
      title: 'Fixed braces: wait until they come off',
      body: (
        <>
          <p>
            A bracket covers the middle of each tooth for the whole treatment. Whitening gel does reach the enamel
            under it, but whitens it less than the surface around it, and a 2019 study of bleaching during fixed
            treatment warned that this can leave a two-colour tooth once the brackets come off.<Ref n={1} />
          </p>
          <p>
            So: braces first, whitening after. Plenty of people ask partway through,<Ref n={1} /> and the American
            Association of Orthodontists’ answer is to ask your orthodontist or dentist first, because they can tell
            you whether it is a good time for your teeth and gums.<Ref n={2} />
          </p>
          <p>
            UK readers have a legal limit on top: shop-bought products may contain at most 0.1% hydrogen peroxide, and
            anything up to 6% comes only through a dentist, who carries out or supervises the first
            application.<Ref n={3} /> The US regulates whitening as a cosmetic, so strengths vary more. See{' '}
            <Link href="/guides/teeth-whitening-rules-uk">teeth whitening rules in the UK</Link>.
          </p>
        </>
      ),
    },
    {
      id: 'while-braces-are-on',
      title: 'What you can do while the braces are on',
      body: (
        <>
          <p>
            Clean teeth come out of braces brighter and unmarked, so keep your check-ups and hygienist visits and put
            your effort here:
          </p>
          <ul>
            <li>
              <strong>Brush at least twice a day</strong>, ideally after meals, with fluoride toothpaste, plus any extra
              fluoride your dental team recommends.<Ref n={4} />
            </li>
            <li>
              <strong>Clean between your teeth and around every bracket daily</strong> with interdental brushes, floss
              threaders or a water flosser.<Ref n={4} />
            </li>
            <li>
              <strong>Limit sugary and acidic drinks</strong>, which feed the plaque acids behind white
              marks.<Ref n={4} /> Coffee, tea and red wine stain the surface too: see{' '}
              <Link href="/guides/coffee-tea-wine-stains">coffee, tea and wine stains</Link>.
            </li>
            <li>
              <strong>Whitening toothpaste is fine</strong> but modest: it polishes away surface stains rather than
              changing the tooth’s colour.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'white-spots',
      title: 'White spots after braces are not stains',
      body: (
        <>
          <p>
            Chalky white patches revealed when brackets come off are decalcification: enamel that lost minerals where
            plaque acids and sugary or acidic drinks sat against it too long.<Ref n={4} /> They often look more obvious
            once the braces are gone,<Ref n={2} /> and because they are a weakness in the enamel, not a stain on it,
            no whitening product removes them.
          </p>
          <p>
            Will whitening make them blend in or stand out? Nobody knows: a 2020 review found one clinical trial and
            eight laboratory studies, of very low certainty, and could neither support nor refute bleaching for
            them.<Ref n={5} />
          </p>
          <p>
            What does help: early spots can fade as the enamel re-hardens and cleaning improves, and your dental team
            can suggest fluoride or remineralising products.<Ref n={4} /> For deeper spots, resin infiltration seals
            the porous enamel and holds its colour well, while microabrasion polishes away a fine layer of enamel and
            tends to relapse within months.<Ref n={6} /> Both are chairside treatments.
          </p>
        </>
      ),
    },
    {
      id: 'clear-aligners',
      title: 'Clear aligners: often possible, but ask first',
      body: (
        <>
          <p>
            Aligners come out for eating, drinking and brushing, so whitening during treatment is often possible. The
            catch is attachments, the small tooth-coloured composite bumps bonded to some teeth to give the aligner
            grip. In a laboratory study using a 35% in-surgery gel, far stronger than any home kit, enamel with
            attachments still lightened, though somewhat less than bare enamel.<Ref n={7} /> Attachments come off at
            the end of treatment, so any difference would show then.
          </p>
          <p>
            Two rules. Ask your orthodontist before you start anything,<Ref n={2} /> and don’t fill your aligners with
            gel unless they say so: only they know whether your current set, attachments and gums suit it. If they
            agree, strips or a separate tray between wears keep the aligner clean and back in on time. See{' '}
            <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link> for how at-home strips differ.
          </p>
        </>
      ),
    },
    {
      id: 'after-braces',
      title: 'How long to wait after braces come off',
      body: (
        <>
          <p>
            There is no official waiting period. When the brackets come off, the team polishes away the remaining
            adhesive, and some tooth and gum tenderness is common while your mouth adjusts; it usually settles on its
            own.<Ref n={2} /> Don’t whiten before both are sorted: gel can’t lighten enamel under leftover resin, and
            peroxide can make sensitivity worse (see{' '}
            <Link href="/guides/whitening-sensitive-teeth">whitening sensitive teeth</Link>).
          </p>
          <p>
            Let the tenderness pass, get any white spots checked at your first retainer visit, and ask for your
            orthodontist’s go-ahead: usually weeks rather than months, but their answer beats any rule of thumb.
          </p>
          <p>
            Keep wearing your retainer as instructed throughout; it is one of the most important ways to limit unwanted
            movement.<Ref n={2} /> Don’t put gel in a retainer unless your orthodontist says so, and never skip
            retainer hours to whiten.
          </p>
        </>
      ),
    },
    {
      id: 'colour-correctors',
      title: 'Colour correctors: a cosmetic option in the meantime',
      body: (
        <>
          <p>
            Purple colour correctors (toothpaste, serum, foam, powder or mouthwash) work on the surface: violet pigment
            cancels yellow tones for an instant, small lift that wears off as you eat and drink. The CLINIWHITE V34
            range is made without hydrogen or carbamide peroxide, so nothing in it bleaches a tooth unevenly, or fixes
            a white spot. The evidence is thin and short-term; see{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </p>
          <p>
            Whether the pigment marks clear aligners, attachments or the coloured elastics on brackets has not been
            studied, so we won’t claim either way: rinse well, put aligners back in only once your teeth are clean, and
            check with your orthodontist first.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'Can I use whitening strips with braces?',
      answer:
        'Not with fixed braces: a strip cannot sit flat over brackets and wires, and the enamel under each bracket whitens less than the rest, so you risk a two-tone result. With clear aligners, strips between wears are often possible, but ask your orthodontist first.',
    },
    {
      question: 'Will the white spots left by my braces go away?',
      answer:
        'Early spots can fade as the enamel re-hardens and cleaning improves. Deeper ones usually need treatment from your orthodontist or dentist, such as fluoride or remineralising products, resin infiltration or microabrasion. Whitening does not remove them, and whether it helps them blend in is unproven.',
    },
    {
      question: 'Can I put whitening gel in my clear aligners or retainer?',
      answer:
        'Only if your orthodontist tells you to. Aligners and retainers are made to move or hold teeth, not to carry gel, and your orthodontist knows whether your attachments, gums and stage of treatment suit it. They may prefer a separate tray or strips between wears.',
    },
    {
      question: 'How soon after braces come off can I whiten my teeth?',
      answer:
        'There is no official waiting period. Let the tenderness settle, make sure every trace of adhesive has been polished off, and ask your orthodontist to confirm you are ready, usually a matter of weeks. Keep wearing your retainer as instructed throughout.',
    },
  ],
  sources: [
    {
      label: 'Sardarian A et al. Bleaching during orthodontic treatment and its effect on bracket bond strength. Dental Research Journal, 2019',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6596175/',
    },
    {
      label: 'American Association of Orthodontists: What to expect after your braces come off',
      url: 'https://aaoinfo.org/whats-trending/what-to-expect-after-braces-removal/',
    },
    { label: 'Oral Health Foundation: Safe Smiles, tooth whitening and the law', url: 'https://www.dentalhealth.org/safe-smiles-tooth-whitening-law' },
    {
      label: 'American Association of Orthodontists: Do braces cause white spots on teeth?',
      url: 'https://aaoinfo.org/whats-trending/will-treatment-cause-white-marks-on-teeth/',
    },
    {
      label: 'Gizani S et al. Is bleaching effective in managing post-orthodontic white-spot lesions? A systematic review. Oral Health & Preventive Dentistry, 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11654630/',
    },
    {
      label: 'Shaban IM et al. Comparative study of microabrasion and resin infiltration on enamel color stability and surface characteristics: a systematic review. Journal of International Society of Preventive & Community Dentistry, 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12799084/',
    },
    {
      label: 'Barreto BCT et al. Effect of 35% hydrogen peroxide in promoting enamel whitening with orthodontic attachments bonded on its surface. Dental Press Journal of Orthodontics, 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12536979/',
    },
  ],
};

export default guide;
