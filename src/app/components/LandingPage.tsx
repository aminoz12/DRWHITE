import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import ProductCard from './ProductCard';
import SectionHeading from './SectionHeading';
import Marker from './Marker';
import FaqList from './FaqList';
import JsonLd from './JsonLd';
import RelatedGuides from './RelatedGuides';
import GuaranteeBand from './GuaranteeBand';
import { getProducts, type ShopifyProductEdge } from '@/lib/shopify';
import { getServerCountry } from '@/lib/market-server';
import { getProductKind, type ProductKind } from '@/lib/productKind';
import { displayTitle } from '@/lib/productTitle';
import { getGuide } from '@/content/guides';
import type { Guide } from '@/content/guides/types';
import { breadcrumbSchema, faqSchema, WEBSITE_ID } from '@/lib/seo';
import { SITE_URL } from '@/lib/siteConfig';

// A shopping page built around one search ("purple teeth whitening",
// "peroxide-free whitening"): the products first, then the reasons in plain
// words, then the questions shoppers ask, then the guides that go deeper.
export interface LandingContent {
  path: string;
  /** Breadcrumb and schema name. */
  name: string;
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  kinds: ProductKind[];
  points: { eyebrow: string; title: ReactNode; items: { title: string; text: ReactNode }[] };
  faqs: { question: string; answer: string }[];
  guides: string[];
}

export default async function LandingPage({ content }: { content: LandingContent }) {
  const country = await getServerCountry();
  const products = ((await getProducts(country)) as ShopifyProductEdge[]).filter((p) =>
    content.kinds.includes(getProductKind(p.node.title))
  );
  const guides = content.guides.map(getGuide).filter((g): g is Guide => Boolean(g));

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: content.name,
    url: `${SITE_URL}${content.path}`,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/product/${p.node.handle}`,
        name: displayTitle(p.node.title),
      })),
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={collectionSchema} />
      <JsonLd data={faqSchema(content.faqs)} />
      <JsonLd data={breadcrumbSchema([[content.name, content.path]])} />
      <Header country={country} />

      <main id="main-content">
        <section className="pb-16 pt-10 sm:pb-24 sm:pt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              as="h1"
              eyebrow={content.eyebrow}
              split
              className="mb-10 sm:mb-14"
              title={content.title}
              description={content.description}
            />
            {products.length === 0 ? (
              <div className="rounded-3xl border border-gray-200 p-12 text-center">
                <p className="font-medium text-gray-600">
                  We couldn&apos;t load the products just now. Please refresh in a moment.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.node.id} product={product.node} />
                ))}
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="landing-points-heading" className="bg-porcelain py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading id="landing-points-heading" eyebrow={content.points.eyebrow} title={content.points.title} />
            <ol className="grid gap-x-10 md:grid-cols-3">
              {content.points.items.map(({ title, text }, i) => (
                <li
                  key={title}
                  data-reveal=""
                  style={{ '--reveal-i': i } as React.CSSProperties}
                  className="border-t-2 border-grape py-6"
                >
                  <span aria-hidden className="font-display font-wide text-sm font-extrabold text-violet">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display font-wide text-xl font-extrabold uppercase leading-tight tracking-[-0.01em] text-grape">
                    {title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-gray-600 [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_a]:underline-offset-2">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="landing-faq-heading" className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-20 lg:px-8">
            <SectionHeading
              id="landing-faq-heading"
              eyebrow="Frequently asked"
              className=""
              title={
                <>
                  Questions, <Marker>answered</Marker>
                </>
              }
            />
            <div className="border-t border-gray-200">
              <FaqList faqs={content.faqs} />
            </div>
          </div>
        </section>

        <RelatedGuides guides={guides} className="bg-porcelain" />
        <GuaranteeBand />
      </main>

      <Footer country={country} />
    </div>
  );
}
