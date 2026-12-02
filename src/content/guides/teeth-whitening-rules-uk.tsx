import Link from 'next/link';
import type { Guide } from './types';
import { Ref } from './Ref';

const guide: Guide = {
  slug: 'teeth-whitening-rules-uk',
  title: 'Is teeth whitening legal in the UK? The 0.1% rule explained',
  seoTitle: 'Teeth Whitening Laws UK: The 0.1% Rule',
  description:
    'What UK law allows in shop-bought teeth whitening, why stronger peroxide needs a dentist, who can legally whiten teeth, and how to spot an illegal kit.',
  topic: 'UK rules',
  answer:
    'Yes, within limits. Whitening products sold directly to UK consumers may contain or release no more than 0.1% hydrogen peroxide. Products with 0.1–6% can only be supplied through a dental professional, with the first use by or under a dentist, and never for cosmetic use on under-18s. Anything above 6% is illegal, and only GDC-registered professionals may whiten teeth.',
  published: '2026-12-02',
  updated: '2026-12-02',
  readMinutes: 6,
  image: {
    src: '/images/reviews/19.webp',
    alt: 'A smiling woman holding a box of CLINIWHITE whitening strips at home',
    width: 1400,
    height: 1120,
  },
  kinds: ['strips', 'serum', 'toothpaste', 'bundle'],
  sections: [
    {
      id: 'rules-at-a-glance',
      title: 'The rules at a glance',
      body: (
        <>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Hydrogen peroxide, present or released</th>
                  <th scope="col">Who can supply it</th>
                  <th scope="col">Conditions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Up to 0.1%</th>
                  <td>Anyone: shops, pharmacies, online</td>
                  <td>Must meet the general cosmetics rules</td>
                </tr>
                <tr>
                  <th scope="row">Over 0.1%, up to 6%</th>
                  <td>Dental professionals only</td>
                  <td>First use of each course by or under a dentist; not for under-18s</td>
                </tr>
                <tr>
                  <th scope="row">Over 6%</th>
                  <td>No one, for cosmetic whitening</td>
                  <td>Illegal to supply or use</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The limits cover hydrogen peroxide and anything that releases it, including carbamide
            peroxide.<Ref n={[1, 3]} /> Carbamide peroxide releases about a third of its weight as hydrogen peroxide, so
            the 6% ceiling works out at roughly 16–18% carbamide peroxide.<Ref n={[6, 7]} />
          </p>
        </>
      ),
    },
    {
      id: 'why-the-limits',
      title: 'Why the limits exist',
      body: (
        <>
          <p>
            The rules come from a 2011 EU directive that the UK adopted on 31 October 2012 and still
            applies.<Ref n={2} /> They followed a European scientific opinion that whitening products with more than 0.1%
            and up to 6% hydrogen peroxide are safe when used properly, after a dentist has checked and approved
            it.<Ref n={8} />
          </p>
          <p>
            The reason is what strong peroxide can do without supervision: tooth sensitivity, sore gums and white
            patches on the gums are recognised side effects even when a dentist does it.<Ref n={5} /> A dentist checks
            that your teeth and gums are healthy before anything starts.<Ref n={4} />
          </p>
        </>
      ),
    },
    {
      id: 'who-can-whiten',
      title: 'Who can legally whiten your teeth?',
      body: (
        <>
          <p>
            In the UK, tooth whitening counts as the practice of dentistry. Only GDC-registered dental professionals may
            do it: dentists, or dental hygienists, dental therapists and clinical dental technicians working to a
            dentist’s prescription.<Ref n={3} />
          </p>
          <ul>
            <li>
              <strong>Beauty salons and mobile whitening services</strong> run by people who aren’t registered are
              illegal, and the General Dental Council prosecutes them under the Dentists Act 1984.<Ref n={3} />
            </li>
            <li>
              <strong>Selling over-limit products</strong> is a criminal offence enforced by Trading
              Standards.<Ref n={3} />
            </li>
            <li>
              <strong>Check before you book:</strong> you can search the GDC register to confirm someone is a registered
              dental professional.<Ref n={5} />
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'spot-an-illegal-kit',
      title: 'How to spot an illegal whitening kit',
      body: (
        <>
          <p>
            Over-limit kits are mostly sold online and through social media. In one UK recall, a kit was found to release
            11% hydrogen peroxide, 110 times the legal maximum for oral products, and it carried no business address or
            batch number.<Ref n={9} /> In Ireland, the regulator detained 6,849 illegal whitening units in 2025
            alone.<Ref n={10} />
          </p>
          <ul>
            <li>A peroxide percentage above 0.1% on a product you can buy without a dentist.</li>
            <li>No ingredient list, batch number or company address on the pack.</li>
            <li>Claims of “professional strength” or “dentist-grade” results from a kit sold straight to you.</li>
            <li>Prices or sellers that look too good to be true, especially through social media ads.</li>
          </ul>
        </>
      ),
    },
    {
      id: 'peroxide-free-options',
      title: 'Where peroxide-free products fit',
      body: (
        <>
          <p>
            Products built on other ingredients, such as PAP, or on colour correction, can be sold directly to consumers,
            as long as they meet the cosmetics rules, including the 0.1% limit on hydrogen peroxide present or
            released.<Ref n={1} />
          </p>
          <p>
            Be realistic about what they do. The Oral Health Foundation notes that shop-bought products can help remove
            surface stains but usually don’t change the natural colour of teeth much.<Ref n={4} /> Colour correctors
            give an instant, temporary lift (see{' '}
            <Link href="/guides/does-purple-toothpaste-work">does purple toothpaste work?</Link>), and{' '}
            <Link href="/guides/pap-vs-peroxide">PAP vs peroxide</Link> compares the two whitening approaches. For a real
            change in shade, see your dentist.
          </p>
        </>
      ),
    },
    {
      id: 'eu-and-us',
      title: 'Is it different in the EU and the US?',
      body: (
        <>
          <p>
            The EU has the same limits: they started in the same 2011 directive and sit in the EU Cosmetics Regulation
            today.<Ref n={[1, 10]} />
          </p>
          <p>
            The US works differently. Peroxide whitening strips are sold in ordinary shops there, and when the American
            Dental Association asked the FDA to classify whitening products, the FDA chose to decide case by
            case.<Ref n={11} /> A product that is legal in the US can therefore be illegal to sell in the UK.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: 'Can I buy 6% hydrogen peroxide whitening gel online in the UK?',
      answer:
        'No. Products containing or releasing more than 0.1% and up to 6% hydrogen peroxide cannot be sold directly to consumers. They can only be supplied through a registered dental professional, with the first use of each course carried out or supervised by a dentist.',
    },
    {
      question: 'Is it legal for beauticians to whiten teeth in the UK?',
      answer:
        'No. Tooth whitening is the practice of dentistry under the Dentists Act 1984, so only GDC-registered dental professionals may carry it out. The General Dental Council prosecutes people who whiten teeth illegally.',
    },
    {
      question: 'Can under-18s have their teeth whitened?',
      answer:
        'Products containing or releasing more than 0.1% hydrogen peroxide must not be used on anyone under 18, except where the use is wholly to treat or prevent disease. The NHS notes that whitening is not done for people aged 17 or under.',
    },
    {
      question: 'Are LED teeth whitening kits legal?',
      answer:
        'The light is not the issue; the gel is. An LED kit sold directly to consumers is only legal if its gel contains or releases no more than 0.1% hydrogen peroxide. Stronger gels can only be supplied through a dental professional.',
    },
  ],
  sources: [
    {
      label: 'UK Cosmetic Products Regulation, Annex III (restricted substances), entry 12: hydrogen peroxide',
      url: 'https://www.legislation.gov.uk/eur/2009/1223/annex/III',
    },
    { label: 'The Cosmetic Products (Safety) (Amendment) Regulations 2012 (SI 2012/2263)', url: 'https://www.legislation.gov.uk/uksi/2012/2263/made' },
    {
      label: 'General Dental Council: Tooth whitening position statement',
      url: 'https://www.gdc-uk.org/docs/default-source/what-is-the-legal-position/tooth-whitening-position-statement.pdf',
    },
    { label: 'Oral Health Foundation: Tooth whitening', url: 'https://www.dentalhealth.org/tooth-whitening' },
    { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
    {
      label: 'Danish Environmental Protection Agency. Survey and risk assessment of teeth-whitening products for personal use. 2021',
      url: 'https://www2.mst.dk/Udgiv/publications/2021/09/978-87-7038-340-0.pdf',
    },
    { label: 'American Dental Association: Tooth whitening', url: 'https://www.ada.org/resources/ada-library/oral-health-topics/whitening' },
    {
      label: 'Scientific Committee on Consumer Products. Opinion on hydrogen peroxide in tooth whitening products (SCCP/1129/07)',
      url: 'https://ec.europa.eu/health/ph_risk/committees/04_sccp/docs/sccp_o_122.pdf',
    },
    {
      label: 'Office for Product Safety and Standards: Ivismile teeth whitening kit (product safety report)',
      url: 'https://www.gov.uk/product-safety-alerts-reports-recalls/product-safety-report-ivismile-teeth-whitening-kit-2103-0294',
    },
    {
      label: 'Health Products Regulatory Authority (Ireland): Safety warning on teeth whitening products',
      url: 'https://www.hpra.ie/news-events/news/article/hpra-issues-safety-warning-to-consumers-on-teeth-whitening-products',
    },
    {
      label: 'RAPS: Are products used to whiten your teeth drugs or cosmetics? FDA weighs in',
      url: 'https://www.raps.org/resource/are-products-used-to-whiten-your-teeth-drugs-or-co.html',
    },
  ],
};

export default guide;
