import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'coffee-tea-wine-stains',
  title: 'How to remove coffee, tea and red wine stains from teeth',
  seoTitle: 'Remove Coffee, Tea & Wine Stains From Teeth',
  description:
    'Why coffee, tea and red wine stain teeth, what lifts the stains, what only hides them, and the simple habits that keep them from coming back.',
  topic: 'Stains',
  answer:
    'Coffee, tea and red wine leave surface (extrinsic) stains: coloured compounds in the drinks stick to the thin protein film that coats your enamel. Brushing twice a day with fluoride toothpaste and regular cleaning by your dental team keep them in check, whitening lightens the tooth underneath, and rinsing with water after a drink slows new staining.',
  published: '2026-12-02',
  updated: '2026-12-02',
  readMinutes: 5,
  image: {
    src: '/images/reviews/17.webp',
    alt: 'A CLINIWHITE V34 mouthwash sachet being poured into a glass of water',
    width: 932,
    height: 1400,
  },
  kinds: ['foam', 'mouthwash', 'toothpaste', 'powder'],
  sections: [
    {
      id: 'why-drinks-stain',
      title: 'Why do coffee, tea and wine stain teeth?',
      body: (
        <>
          <p>
            Within minutes of brushing, a thin, invisible film of saliva proteins called the <strong>pellicle</strong>{' '}
            forms over your enamel. Dark drinks are full of strongly coloured compounds (chromogens), and the tannins in
            tea and red wine help those compounds bind to the pellicle. Cup by cup, the film darkens to the yellow-brown
            tint most of us know.<Ref n={1} /> Tea, coffee, red wine and smoking are the usual
            culprits.<Ref n={[2, 3]} />
          </p>
          <p>
            Wine is also acidic, and every acidic sip softens the enamel surface for a while before saliva helps it
            recover.<Ref n={5} /> Staining and acid wear are separate problems, but they share a cause and the same
            habits help with both.
          </p>
        </>
      ),
    },
    {
      id: 'surface-or-deeper',
      title: 'Is it a surface stain, or deeper?',
      body: (
        <>
          <p>
            Dentists split discolouration into two kinds, and they respond to very different
            things.<Ref n={1} />
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Type</th>
                  <th scope="col">Typical causes</th>
                  <th scope="col">What helps</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Extrinsic (on the surface)</th>
                  <td>Coffee, tea, red wine, cola, curry, smoking</td>
                  <td>Brushing, whitening toothpaste, a scale and polish, whitening</td>
                </tr>
                <tr>
                  <th scope="row">Intrinsic (inside the tooth)</th>
                  <td>Ageing as enamel thins, some medicines, injury, too much fluoride while teeth were forming</td>
                  <td>Professional whitening or restorative work, planned with a dentist</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Drink stains are extrinsic, which is the good news: they sit on the surface and they shift with the right
            routine. Grey, blue-ish or patchy discolouration that brushing never touches is more likely intrinsic and
            worth showing to your dentist.
          </p>
        </>
      ),
    },
    {
      id: 'what-removes-stains',
      title: 'What actually removes the stains',
      body: (
        <>
          <ul>
            <li>
              <strong>Brush twice a day for about two minutes</strong> with a fluoride toothpaste, so pigment has less
              time to build up.<Ref n={4} />
            </li>
            <li>
              <strong>Shop-bought whitening products</strong> such as whitening toothpastes can help remove some surface
              stains, but they don’t change the natural colour of your teeth much.<Ref n={2} />
            </li>
            <li>
              <strong>Regular cleaning by your dental team</strong> removes staining a toothbrush can’t reach and
              helps keep teeth brighter.<Ref n={2} />
            </li>
            <li>
              <strong>Whitening</strong> lightens the tooth itself, for the shade left once the surface is clean. See{' '}
              <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link> for how the at-home options differ.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'prevent-stains',
      title: 'How to stop stains coming back',
      body: (
        <>
          <ul>
            <li>
              <strong>Rinse with water</strong> after coffee, tea or wine, or follow them with a glass of water, so less
              pigment sits on your teeth.
            </li>
            <li>
              <strong>Don’t brush straight after eating or drinking.</strong> Wait at least an hour so acid-softened
              enamel can recover first.<Ref n={5} />
            </li>
            <li>
              <strong>Use a straw</strong> for iced coffee and other cold drinks: it keeps them off your front teeth.
            </li>
            <li>
              <strong>Chew sugar-free gum</strong> after a drink to get saliva flowing, your mouth’s own rinse.
            </li>
            <li>
              <strong>Keep up your check-ups</strong>, and book a hygienist visit as often as your dentist suggests.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'where-purple-fits',
      title: 'Where purple colour correctors fit in',
      body: (
        <>
          <p>
            Colour correctors don’t remove stains. Their violet pigment cancels yellow tones on the surface, so teeth
            look brighter straight away while the stain is still there. That makes them a quick fix after the morning
            coffee or before a dinner out, not a replacement for brushing or cleaning.
          </p>
          <p>
            The V34 Colour Corrector Foam and the mouthwash sachets were made for exactly that moment. For how the effect
            works and how long it lasts, read{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'Should I brush my teeth straight after coffee?',
      answer:
        'Rinse with water straight away, but wait at least an hour before brushing. The Oral Health Foundation advises waiting an hour after eating or drinking, because acids soften enamel for a while and brushing it then can wear it.',
    },
    {
      question: 'Can whitening toothpaste remove coffee stains?',
      answer:
        'It can help remove some surface staining from coffee, tea and wine, but it does not change the natural colour of your teeth much. For built-up staining, a professional clean works better.',
    },
    {
      question: 'Does drinking through a straw stop staining?',
      answer:
        'For cold drinks, a straw keeps much of the liquid away from your front teeth, so it reduces staining there. It is not practical for hot coffee or tea, so rinsing with water afterwards is the easier habit.',
    },
    {
      question: 'Are tea stains harder to remove than coffee stains?',
      answer:
        'Tea is one of the strongest stainers because its tannins help pigment bind to teeth, but both cause surface staining that responds to the same routine: regular brushing, rinsing with water and professional cleaning.',
    },
  ],
  sources: [
    {
      label: 'Watts A, Addy M. Tooth discolouration and staining: a review of the literature. British Dental Journal, 2001',
      url: 'https://www.nature.com/articles/4800959',
    },
    { label: 'Oral Health Foundation: Tooth whitening', url: 'https://www.dentalhealth.org/tooth-whitening' },
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    { label: 'NHS: How to keep your teeth clean', url: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/' },
    { label: 'Oral Health Foundation: Dental erosion', url: 'https://www.dentalhealth.org/dental-erosion' },
  ],
};

export default guide;
