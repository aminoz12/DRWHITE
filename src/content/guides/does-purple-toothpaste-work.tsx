import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'does-purple-toothpaste-work',
  title: 'Does purple toothpaste actually work?',
  seoTitle: 'Does Purple Toothpaste Work? The Evidence',
  description:
    'How purple toothpaste and V34 colour correctors make teeth look whiter, what the studies show, how long the effect lasts, and what it cannot do.',
  topic: 'Colour correction',
  answer:
    'Yes, for an instant and temporary result. Purple toothpaste leaves a thin violet film on your teeth that cancels yellow tones, so teeth look whiter straight after brushing. A clinical trial of a violet serum measured the effect for up to an hour. It does not bleach teeth or change their natural shade, so treat it as a quick cosmetic boost.',
  published: '2026-12-02',
  updated: '2026-12-02',
  readMinutes: 6,
  image: {
    src: '/images/reviews/7.webp',
    alt: 'A hand holding CLINIWHITE V34 purple toothpaste, colour-corrector serum and an electric toothbrush',
    width: 1050,
    height: 1400,
  },
  kinds: ['toothpaste', 'serum', 'foam', 'powder', 'mouthwash'],
  sections: [
    {
      id: 'how-it-works',
      title: 'How purple toothpaste works',
      body: (
        <>
          <p>
            It’s colour theory. Violet and yellow sit opposite each other on the colour wheel, so a thin violet
            layer over a yellowish surface neutralises the yellow and the result reads as whiter. Purple shampoo does
            the same for blonde hair.
          </p>
          <p>
            When you brush, some of the violet pigment stays on the tooth surface. It doesn’t bleach anything: it
            changes how light reflects off your teeth, an effect toothpaste makers call optical
            whitening.<Ref n={6} /> The idea isn’t new. Toothpastes with a blue pigment called blue covarine were
            shown back in 2008 to deposit on enamel and measurably reduce yellowness after brushing.<Ref n={1} />
          </p>
        </>
      ),
    },
    {
      id: 'what-the-research-says',
      title: 'What the research says',
      body: (
        <>
          <p>The evidence is real but thin, and most of it comes from manufacturers. Here is what has been published:</p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Study</th>
                  <th scope="col">What was tested</th>
                  <th scope="col">Finding</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Joiner, 2008<Ref n={1} /></th>
                  <td>Blue covarine toothpaste, lab and clinical</td>
                  <td>Less yellow, whiter teeth straight after brushing</td>
                </tr>
                <tr>
                  <th scope="row">Zhang, 2025<Ref n={2} /></th>
                  <td>Blue covarine toothpastes, clinical trial</td>
                  <td>Whiter, less yellow teeth after a single brush, compared with a control toothpaste</td>
                </tr>
                <tr>
                  <th scope="row">Pascolutti, 2024<Ref n={3} /></th>
                  <td>Violet colour-corrector serum, clinical trial (60 people), funded by the serum’s maker</td>
                  <td>About three shades lighter straight away, still measurable at 60 minutes; the placebo did nothing</td>
                </tr>
                <tr>
                  <th scope="row">Palandi, 2026<Ref n={4} /></th>
                  <td>Two colour-corrector serums on extracted teeth, independent lab study</td>
                  <td>No significant difference from untreated teeth; a peroxide gel whitened more</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            A 2025 systematic review of peroxide-free colour correctors could find only six studies to
            include.<Ref n={5} /> So the fair summary is: colour correctors can make teeth look less yellow straight
            after use, results vary between products and studies, and nobody has shown a lasting effect.
          </p>
        </>
      ),
    },
    {
      id: 'how-long',
      title: 'How long does the effect last?',
      body: (
        <>
          <p>
            Not long, and that’s by design. The pigment sits on the surface, so eating, drinking and brushing wear it
            away. The serum trial measured the benefit up to an hour after use.<Ref n={3} /> When Which? asked a major
            toothpaste brand how long optical whitening lasts, it stressed the effect is temporary but couldn’t say
            exactly how long.<Ref n={6} />
          </p>
          <p>
            That’s why colour correctors are made for daily use and for moments that matter: before a photo, a
            meeting or a night out.
          </p>
        </>
      ),
    },
    {
      id: 'what-it-cant-do',
      title: 'What it can’t do',
      body: (
        <>
          <ul>
            <li>
              <strong>It won’t change your natural shade.</strong> That takes bleaching, which works inside the
              tooth.<Ref n={7} />
            </li>
            <li>
              <strong>It isn’t a stain remover on its own.</strong> Any cleaning comes from the toothpaste’s
              mild abrasives, the same as an ordinary whitening toothpaste.<Ref n={6} />
            </li>
            <li>
              <strong>It works on yellow, not every colour.</strong> Violet neutralises yellow tones. Grey or brown
              discolouration from inside the tooth won’t respond the same way.
            </li>
            <li>
              <strong>It won’t change crowns, veneers or fillings.</strong> See{' '}
              <Link href="/guides/whitening-crowns-veneers-fillings">whitening and dental work</Link>.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'best-results',
      title: 'How to get the most from it',
      body: (
        <>
          <ul>
            <li>
              <strong>Brush well first.</strong> Pigment shows best on clean teeth, and twice-daily brushing with a
              fluoride toothpaste keeps new stains down. The V34 Colour Corrector Serum can go on top of your usual
              toothpaste.
            </li>
            <li>
              <strong>Use it when it counts.</strong> After coffee or tea, before a photo, or on the way out: the
              mouthwash sachets and foam are made for exactly that.
            </li>
            <li>
              <strong>Pair it with whitening for a longer change.</strong> Colour correction gives the instant lift;
              whitening and professional cleaning handle the shade underneath. Read{' '}
              <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link> for how those compare.
            </li>
          </ul>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'Is purple toothpaste safe to use every day?',
      answer:
        'Colour correctors work with pigment rather than bleach, and no safety issues were reported in the clinical trial of a violet colour-corrector serum. Follow the directions on the pack and stop if you notice any irritation.',
    },
    {
      question: 'How long does purple toothpaste take to work?',
      answer:
        'The effect is immediate: teeth look less yellow as soon as you have brushed and rinsed. It is also temporary, fading as you eat, drink and brush, which is why it is meant for daily use.',
    },
    {
      question: 'Is purple toothpaste better than whitening strips?',
      answer:
        'They do different jobs. Purple toothpaste gives an instant, temporary colour correction on the surface. Whitening strips work gradually over a course of treatment to lighten the tooth itself. Many people use both: strips for the longer change, colour correction for an instant boost.',
    },
    {
      question: 'Does purple toothpaste work on very yellow teeth?',
      answer:
        'Colour correction targets yellow tones, so it is most noticeable on teeth that look yellow. It cannot fully mask strong or deep discolouration, and it will not change grey or brown staining from inside the tooth.',
    },
  ],
  sources: [
    {
      label: 'Joiner A et al. A novel optical approach to achieving tooth whitening. Journal of Dentistry, 2008',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18646364/',
    },
    {
      label: 'Zhang et al. Clinical study of toothpastes containing blue covarine. International Dental Journal, 2025',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40834827/',
    },
    {
      label: 'Pascolutti M et al. Safety and effectiveness of a novel color corrector serum for causing temporary changes to tooth shade: a randomized controlled clinical study. 2024 (funded by Hismile)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11276226/',
    },
    {
      label: 'Palandi et al. Are the so-called color corrector serums effective for immediate dental colorimetric changes? An in vitro study. Journal of Dentistry, 2026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/42603662/',
    },
    {
      label: 'Boruga et al. Hydrogen peroxide-free color correctors for tooth whitening in adolescents and young adults: a systematic review of in vitro and clinical evidence. 2025',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12384575/',
    },
    { label: 'Which?: Does purple toothpaste work?', url: 'https://www.which.co.uk/news/article/does-purple-toothpaste-work-aRPnv1g3I16t' },
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
  ],
};

export default guide;
