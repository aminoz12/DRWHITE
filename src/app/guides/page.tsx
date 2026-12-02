import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import SectionHeading from '@/app/components/SectionHeading';
import Marker from '@/app/components/Marker';
import JsonLd from '@/app/components/JsonLd';
import { GUIDES } from '@/content/guides';
import { breadcrumbSchema, pageMetadata, WEBSITE_ID } from '@/lib/seo';
import { SITE_URL } from '@/lib/siteConfig';
import GuideCard from './GuideCard';

export const metadata = pageMetadata({
  title: 'Teeth Whitening Guides & Answers',
  description:
    'Straight answers on purple toothpaste, PAP, peroxide, sensitivity and stains — how at-home whitening works, what the rules are, and what to expect.',
  path: '/guides',
});

export default function GuidesPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'CLINIWHITE teeth whitening guides',
    url: `${SITE_URL}/guides`,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: GUIDES.map((guide, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/guides/${guide.slug}`,
        name: guide.title,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={collectionSchema} />
      <JsonLd data={breadcrumbSchema([['Guides', '/guides']])} />
      <Header />
      <main id="main-content">
        <section className="pb-16 pt-10 sm:pb-24 sm:pt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              as="h1"
              eyebrow="Guides"
              split
              title={
                <>
                  Whitening, <Marker>explained</Marker>
                </>
              }
              description={
                <>
                  How at-home whitening works, what the rules are, and what to expect.{' '}
                  <strong>Straight answers, with sources.</strong>
                </>
              }
            />
            <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {GUIDES.map((guide) => (
                <li key={guide.slug}>
                  <GuideCard guide={guide} headingLevel="h2" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
