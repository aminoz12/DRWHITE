import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'whitening-crowns-veneers-fillings',
  title: 'Can you whiten crowns, veneers and fillings?',
  seoTitle: 'Can You Whiten Crowns, Veneers & Fillings?',
  description:
    'Whitening only works on natural teeth. What happens to crowns, veneers, bonding and white fillings when you whiten, and how to avoid a mismatch.',
  topic: 'Dental work',
  answer:
    'No. Whitening only changes the colour of natural teeth. Crowns, veneers, bonding, white fillings, dentures and implant crowns are made of porcelain, ceramic or resin and keep the shade they were made in. If you have visible dental work, talk to your dentist before you whiten, and whiten before any new work is shade-matched.',
  published: '2026-12-02',
  updated: '2026-12-02',
  readMinutes: 4,
  image: {
    src: '/images/reviews/1.webp',
    alt: 'A smiling man holding a box of CLINIWHITE whitening strips in his kitchen',
    width: 1400,
    height: 1120,
  },
  kinds: ['strips', 'serum', 'toothpaste'],
  sections: [
    {
      id: 'why-dental-work-stays',
      title: 'Why dental work keeps its colour',
      body: (
        <>
          <p>
            Whitening works on the tooth itself: enamel and the dentine underneath. Crowns and veneers are porcelain or
            ceramic, and bonding and white fillings are composite resin. Their colour is set when they are made, and
            whitening products don’t change it.<Ref n={[1, 2]} />
          </p>
          <p>
            The NHS lists crowns, dentures and implants among the reasons whitening isn’t recommended, because only
            natural teeth will lighten.<Ref n={2} />
          </p>
        </>
      ),
    },
    {
      id: 'the-mismatch',
      title: 'The real risk: a mismatch',
      body: (
        <>
          <p>
            Whitening won’t harm a sound crown or veneer, but it can leave it looking darker than the teeth around
            it. That matters most at the front of the mouth.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Dental work</th>
                  <th scope="col">Made of</th>
                  <th scope="col">Whitens?</th>
                  <th scope="col">If it no longer matches</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Crown</th>
                  <td>Porcelain, ceramic or metal-ceramic</td>
                  <td>No</td>
                  <td>Replace to the new shade</td>
                </tr>
                <tr>
                  <th scope="row">Veneer</th>
                  <td>Porcelain or composite</td>
                  <td>No</td>
                  <td>Replace or redo to the new shade</td>
                </tr>
                <tr>
                  <th scope="row">Bonding or white filling</th>
                  <td>Composite resin</td>
                  <td>No</td>
                  <td>Polish or replace</td>
                </tr>
                <tr>
                  <th scope="row">Denture or implant crown</th>
                  <td>Acrylic, porcelain or ceramic</td>
                  <td>No</td>
                  <td>Ask your dentist about matching</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
    },
    {
      id: 'whiten-first',
      title: 'Planning new dental work? Whiten first',
      body: (
        <>
          <p>
            Because restorations can’t be lightened afterwards, the usual order is whiten first, let the shade
            settle, then have new crowns, veneers or fillings matched to it. Your dentist will tell you how long to wait.
          </p>
          <p>
            Before any whitening, get a check-up. Your dental team should confirm your teeth and gums are healthy and
            that existing work is sound.<Ref n={1} />
          </p>
        </>
      ),
    },
    {
      id: 'colour-correctors',
      title: 'What about purple colour correctors?',
      body: (
        <>
          <p>
            Colour correctors work differently from bleaching: violet pigment cancels yellow tones on the surface for a
            brighter look that wears off as you eat and drink. They don’t change the shade of dental work either, but because
            the effect is temporary, any difference between natural teeth and restorations is temporary too.
          </p>
          <p>
            That makes them a low-commitment way to brighten a smile with some dental work in it. Read{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link> for what to expect.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'Do whitening strips work on veneers?',
      answer:
        'No. Veneers are porcelain or composite and keep their original shade whatever whitening product you use. Only your natural teeth will change colour.',
    },
    {
      question: 'Can stained crowns or veneers be cleaned?',
      answer:
        'Surface staining on crowns and veneers can often be polished away by your dentist or hygienist. If the restoration itself has darkened or no longer matches, it would need replacing.',
    },
    {
      question: 'Is it safe to whiten if I have fillings?',
      answer:
        'Usually, but see your dentist first to check fillings and other dental work are sound. Your fillings will not whiten, so visible white fillings may look darker than the teeth around them afterwards.',
    },
    {
      question: 'Do dental implants whiten?',
      answer:
        'No. An implant is topped with a porcelain or ceramic crown, which keeps the shade it was made in.',
    },
  ],
  sources: [
    { label: 'Oral Health Foundation: Tooth whitening', url: 'https://www.dentalhealth.org/tooth-whitening' },
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
  ],
};

export default guide;
