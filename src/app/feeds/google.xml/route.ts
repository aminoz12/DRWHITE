import type { NextRequest } from 'next/server';
import { normalizeCountry } from '@/lib/market';
import { feedResponse } from '@/lib/productFeed';

// Product catalogue for Google Merchant Center (free listings in Shopping,
// Search, Images and AI Mode). Add one scheduled-fetch data source per target
// country: /feeds/google.xml for the US, ?country=GB for the UK, ?country=FR
// (or DE, IE, …) for euro markets.
export async function GET(request: NextRequest) {
  return feedResponse('google', normalizeCountry(request.nextUrl.searchParams.get('country')));
}
