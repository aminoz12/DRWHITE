import Link from 'next/link';
import { getProducts, getProductsByCollection, type ShopifyProductEdge } from '@/lib/shopify';
import { getDiscountPercent } from '@/lib/money';
import { getServerCountry } from '@/lib/market-server';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BundlesGrid from './BundlesGrid';
import GuaranteeBand from '@/app/components/GuaranteeBand';
import SectionHeading from '@/app/components/SectionHeading';
import Marker from '@/app/components/Marker';
import FaqList from '@/app/components/FaqList';
import JsonLd from '@/app/components/JsonLd';
import RelatedGuides from '@/app/components/RelatedGuides';
import { PiggyBank, Truck, BadgeCheck, Check, Minus } from 'lucide-react';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { KIT_ITEMS, KITS, listItems } from '@/lib/kits';
import { getGuide } from '@/content/guides';
import type { Guide } from '@/content/guides/types';

export const metadata = pageMetadata({
  title: 'Teeth Whitening Kits & Bundles',
  description:
    "Compare CLINIWHITE's three peroxide-free teeth whitening kits: what's inside each, who each one suits, and what you save. Every kit ships free.",
  path: '/bundles',
});

const FAQS = [
  {
    question: "What's the difference between the CLINIWHITE whitening kits?",
    answer: KITS.map((kit) => `The ${kit.name} contains ${listItems(kit.items)}.`).join(' '),
  },
  {
    question: 'Which teeth whitening kit should I choose?',
    answer:
      'Choose the Advanced Care Set for a better daily brushing routine with an electric toothbrush. Choose the Essential 4-Step Kit for whitening strips plus instant colour correction from the serum and mouthwash. Choose the Ultimate 7-in-1 for everything, including the brush and the foam.',
  },
  {
    question: 'Are the whitening kits peroxide-free?',
    answer: 'Yes. Every CLINIWHITE product, and so every kit, is made without hydrogen peroxide or carbamide peroxide.',
  },
  {
    question: 'Do the kits ship free?',
    answer:
      'Yes. Every bundle ships free with express delivery. Orders are processed within 1–2 business days; UK delivery usually takes 1–3 business days, Europe 3–7 and the rest of the world 7–14.',
  },
  {
    question: "What if a kit doesn't work for me?",
    answer:
      'Every order is covered by our 30-day money-back guarantee. Contact us within 30 days of delivery and we will guide you through your refund.',
  },
];

const GUIDES = ['does-purple-toothpaste-work', 'pap-vs-peroxide', 'coffee-tea-wine-stains']
  .map(getGuide)
  .filter((g): g is Guide => Boolean(g));

const WHY_BUNDLE = [
  {
    title: 'Bigger savings',
    desc: 'Each set is priced below buying its items separately.',
  },
  {
    title: 'A complete routine',
    desc: 'Products chosen to work together, from daily care to deeper whitening.',
  },
  {
    title: 'Free express shipping',
    desc: 'Every set ships free and fast — no minimum spend.',
  },
];

export default async function BundlesPage() {
  // "huge-savings" is the store's bundle collection — same one the homepage
  // section reads. Falls back to any product with "bundle" in its title so
  // the page never renders empty.
  const country = await getServerCountry();
  const products = await getProductsByCollection('huge-savings', country);
  const allProducts =
    products.length > 0
      ? products
      : (await getProducts(country)).filter((p: ShopifyProductEdge) =>
          /bundle|kit/i.test(p.node.title)
        );

  // The headline saving is read from the live prices, so it can never claim
  // more than the biggest "SAVE x%" badge actually shown on the cards.
  const maxSaving = Math.max(
    0,
    ...(allProducts as ShopifyProductEdge[]).map(({ node }) =>
      getDiscountPercent(
        node.priceRange.minVariantPrice.amount,
        node.compareAtPriceRange?.minVariantPrice?.amount
      )
    )
  );
  const kits = KITS.map((kit) => ({
    ...kit,
    handle: (allProducts as ShopifyProductEdge[]).find((p) => kit.match.test(p.node.title))?.node.handle,
  }));

  const perks = [
    ...(maxSaving > 0 ? [{ icon: PiggyBank, text: `Save up to ${maxSaving}%` }] : []),
    { icon: Truck, text: 'Free shipping on bundles' },
    { icon: BadgeCheck, text: '30-day money-back guarantee' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd data={breadcrumbSchema([['Teeth whitening kits', '/bundles']])} />
      <Header country={country} />
      <main id="main-content">
        {/* Page head — compact, no hero */}
        <section className="pb-8 pt-10 sm:pt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              as="h1"
              eyebrow="Bundle & save"
              split
              className="mb-8"
              title={
                <>
                  Teeth whitening <Marker>kits</Marker>
                </>
              }
              description={
                <>
                  Your whole routine in one box — <strong>for less, and shipped free.</strong>
                </>
              }
            />
            <ul className="flex flex-wrap gap-x-8 gap-y-3 border-y border-gray-200 py-4">
              {perks.map(({ icon: Icon, text }) => (
                <li key={text} className="type-eyebrow inline-flex items-center gap-2 text-grape">
                  <Icon className="h-4 w-4 text-violet" strokeWidth={1.75} />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bundles Grid — client component for cart */}
        <section className="bg-white pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BundlesGrid products={allProducts} />
          </div>
        </section>

        {/* Why bundle */}
        <section aria-labelledby="why-bundle-heading" className="bg-porcelain py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="why-bundle-heading"
              eyebrow="Better together"
              title={
                <>
                  Why <Marker>bundle?</Marker>
                </>
              }
            />
            <ol className="grid gap-x-10 md:grid-cols-3">
              {WHY_BUNDLE.map(({ title, desc }, i) => (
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
                  <p className="mt-3 text-base leading-relaxed text-gray-600">{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What's in each kit */}
        <section aria-labelledby="compare-kits-heading" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="compare-kits-heading"
              eyebrow="Compare the kits"
              split
              title={
                <>
                  What&apos;s <Marker>inside each</Marker>
                </>
              }
              description="Every kit is peroxide-free, ships free and is covered by the 30-day guarantee."
            />
            <div className="-mx-4 overflow-x-auto px-4">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <caption className="sr-only">Products included in each CLINIWHITE whitening kit</caption>
                <thead>
                  <tr className="border-b-2 border-grape">
                    <th scope="col" className="type-eyebrow py-4 pr-4 align-bottom text-gray-600">Product</th>
                    {kits.map((kit) => (
                      <th key={kit.name} scope="col" className="w-[22%] py-4 pr-4 align-bottom">
                        {kit.handle ? (
                          <Link href={`/product/${kit.handle}`} className="type-eyebrow text-grape underline-offset-4 hover:text-violet hover:underline">
                            {kit.name}
                          </Link>
                        ) : (
                          <span className="type-eyebrow text-grape">{kit.name}</span>
                        )}
                        <span className="mt-1.5 block text-sm font-normal leading-snug text-gray-600">{kit.bestFor}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {KIT_ITEMS.map((item) => (
                    <tr key={item} className="border-b border-gray-200">
                      <th scope="row" className="py-4 pr-4 text-base font-semibold text-grape">{item}</th>
                      {kits.map((kit) => (
                        <td key={kit.name} className="py-4 pr-4">
                          {kit.items.includes(item) ? (
                            <Check className="h-5 w-5 text-violet" strokeWidth={2.5} aria-label="Included" />
                          ) : (
                            <Minus className="h-5 w-5 text-gray-300" aria-label="Not included" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="py-4 pr-4 text-base font-semibold text-grape">Products in the box</th>
                    {kits.map((kit) => (
                      <td key={kit.name} className="py-4 pr-4 font-display font-wide text-xl font-extrabold text-grape">
                        {kit.items.length}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section aria-labelledby="kits-faq-heading" className="bg-porcelain py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-20 lg:px-8">
            <SectionHeading
              id="kits-faq-heading"
              eyebrow="Frequently asked"
              className=""
              title={
                <>
                  Choosing <Marker>a kit</Marker>
                </>
              }
            />
            <div className="border-t border-gray-200">
              <FaqList faqs={FAQS} />
            </div>
          </div>
        </section>

        <RelatedGuides guides={GUIDES} />
        <GuaranteeBand />
      </main>
      <Footer country={country} />
    </div>
  );
}
