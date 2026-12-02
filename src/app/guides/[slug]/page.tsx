import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ProductCard from '@/app/components/ProductCard';
import RelatedGuides from '@/app/components/RelatedGuides';
import SectionHeading, { Eyebrow } from '@/app/components/SectionHeading';
import Marker from '@/app/components/Marker';
import JsonLd from '@/app/components/JsonLd';
import FaqList from '@/app/components/FaqList';
import { GUIDES, getGuide, relatedGuides } from '@/content/guides';
import { getProducts, type ShopifyProductEdge } from '@/lib/shopify';
import { getServerCountry } from '@/lib/market-server';
import { getProductKind } from '@/lib/productKind';
import { breadcrumbSchema, faqSchema, ORGANIZATION_ID, pageMetadata, WEBSITE_ID } from '@/lib/seo';
import { SITE_URL } from '@/lib/siteConfig';

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export const dynamicParams = false;

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

const AUTHOR = 'the CLINIWHITE team';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: 'Guide Not Found' };

  const meta = pageMetadata({
    title: guide.seoTitle,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    image: { url: guide.image.src, alt: guide.image.alt, width: guide.image.width, height: guide.image.height },
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const country = await getServerCountry();
  const products = ((await getProducts(country)) as ShopifyProductEdge[])
    .filter((p) => guide.kinds.includes(getProductKind(p.node.title)))
    .slice(0, 4);

  const url = `${SITE_URL}/guides/${guide.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: guide.title,
    description: guide.description,
    image: [`${SITE_URL}${guide.image.src}`],
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: 'en-GB',
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    isPartOf: { '@id': WEBSITE_ID },
    mainEntityOfPage: url,
    citation: guide.sources.map((s) => s.url),
  };

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema(guide.faqs)} />
      <JsonLd data={breadcrumbSchema([['Guides', '/guides'], [guide.title, `/guides/${guide.slug}`]])} />
      <Header country={country} />

      <main id="main-content">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:px-8">
          {/* Contents: sticks beside the text on desktop */}
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h,64px)+2rem)] transition-[top] duration-300">
              <p className="type-eyebrow text-gray-500">On this page</p>
              <ol className="mt-4 space-y-2.5 border-l border-gray-200">
                {[...guide.sections, { id: 'faq', title: 'Quick answers' }].map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-gray-600 transition-colors hover:border-grape hover:text-grape"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* min-w-0: lets wide tables scroll inside the column instead of
              stretching the grid past the screen on phones. */}
          <article className="min-w-0 max-w-3xl">
            <nav aria-label="Breadcrumb" className="type-eyebrow text-gray-500">
              <ol className="flex items-center gap-2">
                <li><Link href="/" className="inline-block py-2 transition-colors hover:text-grape">Home</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/guides" className="inline-block py-2 transition-colors hover:text-grape">Guides</Link></li>
              </ol>
            </nav>

            <header className="mt-4">
              <Eyebrow>{guide.topic}</Eyebrow>
              <h1 className="mt-4 text-balance font-display font-wide text-[1.875rem] font-extrabold uppercase leading-[1.04] tracking-[-0.015em] text-grape sm:text-[2.5rem]">
                {guide.title}
              </h1>
              <p className="mt-5 text-sm text-gray-600">
                By <Link href="/about" className="font-semibold text-grape underline-offset-4 hover:underline">{AUTHOR}</Link>
                {' · '}Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
                {' · '}{guide.readMinutes} min read
              </p>
            </header>

            {/* The answer first: the paragraph search and AI answers quote. */}
            <div className="mt-8 rounded-[1.75rem] bg-lavender p-6 sm:p-8">
              <p className="type-eyebrow text-violet">The short answer</p>
              <p className="mt-3 text-lg font-medium leading-relaxed text-grape">{guide.answer}</p>
            </div>

            <figure className="relative mt-10 aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-lavender">
              <Image
                src={guide.image.src}
                alt={guide.image.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </figure>

            {guide.sections.map((section) => (
              <section key={section.id} id={section.id} className="mt-12 scroll-mt-28 border-t border-gray-200 pt-8">
                <h2 className="text-balance font-display font-wide text-xl font-extrabold uppercase leading-tight tracking-[-0.01em] text-grape sm:text-2xl">
                  {section.title}
                </h2>
                <div className="guide-prose mt-5">{section.body}</div>
              </section>
            ))}

            <section id="faq" className="mt-14 scroll-mt-28 border-t-2 border-grape pt-8">
              <h2 className="font-display font-wide text-xl font-extrabold uppercase leading-tight tracking-[-0.01em] text-grape sm:text-2xl">
                Quick answers
              </h2>
              <div className="mt-2">
                <FaqList faqs={guide.faqs} />
              </div>
            </section>

            <section aria-labelledby="sources-heading" className="mt-10 border-t border-gray-200 pt-8">
              <h2 id="sources-heading" className="type-eyebrow text-grape">Sources</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-600 marker:text-gray-500">
                {guide.sources.map((source, i) => (
                  <li key={source.url} id={`source-${i + 1}`} className="scroll-mt-28">
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-grape">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-relaxed text-gray-600">
                This guide is general information about cosmetic oral care, not dental or medical advice. If you have
                pain, sensitivity that doesn&apos;t settle, or dental work you&apos;re unsure about, speak to your dentist.
              </p>
            </section>
          </article>
        </div>

        {products.length > 0 && (
          <section aria-labelledby="guide-products-heading" className="bg-porcelain py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                id="guide-products-heading"
                eyebrow="Shop the guide"
                split
                title={
                  <>
                    Products <Marker>in this guide</Marker>
                  </>
                }
                action={{ label: 'Shop all', href: '/shop' }}
              />
              <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.node.id} product={product.node} />
                ))}
              </div>
            </div>
          </section>
        )}

        <RelatedGuides guides={relatedGuides(guide)} eyebrow="Keep reading" />
      </main>

      <Footer country={country} />
    </div>
  );
}
