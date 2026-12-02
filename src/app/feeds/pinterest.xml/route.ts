import type { NextRequest } from 'next/server';
import { normalizeCountry } from '@/lib/market';
import { feedResponse } from '@/lib/productFeed';

// Product catalogue for Pinterest Shopping (Catalogs → data source). One feed
// per market: /feeds/pinterest.xml is US/USD, ?country=GB is GBP, ?country=FR
// is EUR.
export async function GET(request: NextRequest) {
  return feedResponse('pinterest', normalizeCountry(request.nextUrl.searchParams.get('country')));
}
