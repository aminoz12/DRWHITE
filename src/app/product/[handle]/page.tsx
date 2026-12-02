import type { Metadata } from 'next';
import { getProduct, getProducts, type ShopifyProductEdge } from '@/lib/shopify';
import ProductDetails from '@/app/components/ProductDetails';
import FAQ from '@/app/components/FAQ';
import FeaturedCollection from '@/app/components/FeaturedCollection';
import RealResults from '@/app/components/RealResults';
import UgcReels from '@/app/components/UgcReels';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { SITE_URL, BRAND_NAME } from '@/lib/siteConfig';
import { getServerCountry } from '@/lib/market-server';
import { brandSpelling, displayTitle, shortTitle } from '@/lib/productTitle';
import { pageMetadata } from '@/lib/seo';
import { getProductKind } from '@/lib/productKind';
import { guidesForKind } from '@/content/guides';
import RelatedGuides from '@/app/components/RelatedGuides';

export async function generateStaticParams() {
  try {
    const products = await getProducts();
    return products.map((product: ShopifyProductEdge) => ({
      handle: product.node.handle,
    }));
  } catch {
    console.log('generateStaticParams: Shopify fetch failed, returning empty array');
    return [];
  }
}

interface ProductPageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ subscribe?: string }>;
}

const DESCRIPTION_MAX = 160;

// Shopify descriptions run long and spell the brand three ways. Use the one
// brand spelling, then end on a full sentence when one fits, else on a whole
// word (never mid-word).
function cleanDescription(text: string | undefined, fallback: string): string {
  const collapsed = brandSpelling(text?.replace(/\s+/g, ' ').trim() ?? '');
  if (!collapsed) return fallback;
  if (collapsed.length <= DESCRIPTION_MAX) return collapsed;

  const cut = collapsed.slice(0, DESCRIPTION_MAX - 1);
  const sentenceEnd = cut.lastIndexOf('. ');
  if (sentenceEnd >= 100) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '')}…`;
}

function schemaDescription(text: string | undefined, fallback: string): string {
  const collapsed = brandSpelling(text?.replace(/\s+/g, ' ').trim() ?? '');
  return collapsed || fallback;
}

// Google truncates <title> around 60 characters. Shopify names often start
// with the brand already, so build from the short name: "Name | CLINIWHITE",
// else "CLINIWHITE Name", else the name trimmed at a word so the suffix fits.
const TITLE_MAX = 60;

function seoTitle(productTitle: string): string {
  const name = shortTitle(productTitle);
  const suffix = ` | ${BRAND_NAME}`;
  for (const candidate of [`${name}${suffix}`, `${BRAND_NAME} ${name}`]) {
    if (candidate.length <= TITLE_MAX) return candidate;
  }

  const room = name.slice(0, TITLE_MAX - suffix.length + 1);
  const lastSpace = room.lastIndexOf(' ');
  return `${room.slice(0, lastSpace > 20 ? lastSpace : room.length - 1).replace(/[\s–-]+$/, '')}${suffix}`;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) {
    return {
      title: 'Product Not Found',
      alternates: { canonical: `${SITE_URL}/product/${handle}` },
    };
  }

  const name = displayTitle(product.title);
  const description = cleanDescription(
    product.description,
    `Shop ${name} from ${BRAND_NAME}. See product-specific directions, ingredients, price, and availability.`
  );
  const image = product.images?.edges?.[0]?.node?.url;

  return pageMetadata({
    // `absolute` so the layout's "%s | CLINIWHITE" template cannot re-append
    // the brand and push the tag back over 60 characters.
    title: { absolute: seoTitle(product.title) },
    description,
    path: `/product/${handle}`,
    image: image ? { url: image, alt: name } : undefined,
  });
}

export default async function ProductPage({ params, searchParams }: ProductPageProps) {
  const { handle } = await params;
  const { subscribe } = await searchParams;
  const country = await getServerCountry();
  const product = await getProduct(handle, country);

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header country={country} />
        <main id="main-content" className="py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold">Product Not Found</h1>
            <p className="text-gray-600 mt-4">
              The product you are looking for does not exist.
            </p>
          </div>
        </main>
        <Footer country={country} />
      </div>
    );
  }

  const price = product.priceRange?.minVariantPrice;
  const firstVariant = product.variants?.edges?.[0]?.node;
  const anyAvailable = product.variants?.edges?.some(
    (e: { node: { availableForSale: boolean } }) => e.node.availableForSale
  );

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: displayTitle(product.title),
    description: schemaDescription(product.description, product.title),
    image: product.images?.edges?.map((e: { node: { url: string } }) => e.node.url) ?? [],
    brand: { '@type': 'Brand', name: BRAND_NAME },
    url: `${SITE_URL}/product/${handle}`,
    ...(firstVariant?.sku ? { sku: firstVariant.sku } : {}),
    offers: {
      '@type': 'Offer',
      price: price?.amount,
      priceCurrency: price?.currencyCode || 'USD',
      availability: anyAvailable
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      url: `${SITE_URL}/product/${handle}`,
    },
    // NOTE: no aggregateRating/review markup until a real reviews platform
    // (e.g. Judge.me) supplies genuine data — invented values risk a Google
    // structured-data manual action and breach UK consumer-protection rules.
  };

  // Mirrors the visible Home / Shop / product breadcrumb in ProductDetails.
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
      { '@type': 'ListItem', position: 3, name: shortTitle(product.title), item: `${SITE_URL}/product/${handle}` },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header country={country} />
      <main id="main-content">
        <ProductDetails product={product} startWithSubscription={subscribe === '1'} />
        <RealResults />
        <UgcReels />
        <FAQ productTitle={shortTitle(product.title)} withSchema />
        <RelatedGuides guides={guidesForKind(getProductKind(product.title))} className="bg-porcelain" />
        <FeaturedCollection excludeHandle={handle} />
      </main>
      <Footer country={country} />
    </div>
  );
}
