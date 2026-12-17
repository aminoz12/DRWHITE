import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { META_PIXEL_ID, SITE_URL } from '@/lib/siteConfig';

// Meta Conversions API relay. The browser pixel (components/Analytics.tsx and
// lib/track.ts) posts each event here with the event ID it gave fbq; this
// forwards it to Meta server-side, where ad blockers and browser tracking
// limits can't drop it. Meta deduplicates the pair on that shared event ID.
// The token is a secret, so it is server-only (never NEXT_PUBLIC_):
//   META_CAPI_TOKEN      Events Manager → dataset → Settings → Conversions API
//   META_CAPI_TEST_CODE  optional: routes events to the "Test events" tab
// Without a token every request is a quiet no-op.
const TOKEN = process.env.META_CAPI_TOKEN;
const TEST_CODE = process.env.META_CAPI_TEST_CODE;
const GRAPH_API = 'https://graph.facebook.com/v23.0';

// Only what the site itself sends. Checkout, payment and purchase events
// happen on Shopify's checkout and come from its own Conversions API
// connection, so they are refused here.
const EVENTS = new Set(['PageView', 'ViewContent', 'AddToCart', 'Lead', 'Contact']);

const bareHost = (url: string) => new URL(url).hostname.replace(/^www\./, '');
const SITE_HOST = bareHost(SITE_URL);

function isSiteUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    return bareHost(value) === SITE_HOST;
  } catch {
    return false;
  }
}

// Keep only the product fields the site sends, so the endpoint can't be used
// to write arbitrary data into the dataset.
function cleanCustomData(raw: unknown) {
  if (!raw || typeof raw !== 'object') return undefined;
  const d = raw as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  if (Array.isArray(d.content_ids)) {
    out.content_ids = d.content_ids.filter((id) => typeof id === 'string').slice(0, 20);
  }
  if (typeof d.content_name === 'string') out.content_name = d.content_name.slice(0, 200);
  if (d.content_type === 'product') out.content_type = 'product';
  if (typeof d.value === 'number' && Number.isFinite(d.value)) out.value = d.value;
  if (typeof d.currency === 'string' && /^[A-Z]{3}$/.test(d.currency)) out.currency = d.currency;
  return Object.keys(out).length ? out : undefined;
}

// Meta matches on the SHA-256 of the trimmed, lower-cased email; the raw
// address is never sent on.
function hashedEmail(value: unknown) {
  if (typeof value !== 'string') return undefined;
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return undefined;
  return [createHash('sha256').update(email).digest('hex')];
}

// The pixel sets _fbc only after its script loads, which can be after the
// landing-page event fires, so fall back to the ad click ID in the URL.
function clickId(req: NextRequest, url: string) {
  const cookie = req.cookies.get('_fbc')?.value;
  if (cookie) return cookie;
  const fbclid = new URL(url).searchParams.get('fbclid');
  return fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined;
}

export async function POST(req: NextRequest) {
  if (!TOKEN || !META_PIXEL_ID) return new Response(null, { status: 204 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return new Response(null, { status: 400 });

  const { event_name, event_id, event_source_url } = body as Record<string, unknown>;
  if (
    typeof event_name !== 'string' ||
    !EVENTS.has(event_name) ||
    typeof event_id !== 'string' ||
    event_id.length > 64 ||
    !isSiteUrl(event_source_url)
  ) {
    return new Response(null, { status: 400 });
  }

  const userData = Object.fromEntries(
    Object.entries({
      client_ip_address:
        req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        req.headers.get('x-real-ip'),
      client_user_agent: req.headers.get('user-agent'),
      fbp: req.cookies.get('_fbp')?.value,
      fbc: clickId(req, event_source_url),
      em: hashedEmail((body as Record<string, unknown>).email),
    }).filter(([, v]) => v),
  );

  const payload = {
    data: [
      {
        event_name,
        event_time: Math.floor(Date.now() / 1000),
        event_id,
        event_source_url,
        action_source: 'website',
        user_data: userData,
        custom_data: cleanCustomData((body as Record<string, unknown>).custom_data),
      },
    ],
    ...(TEST_CODE && { test_event_code: TEST_CODE }),
  };

  try {
    const res = await fetch(
      `${GRAPH_API}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(TOKEN)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      },
    );
    // A 502 marks an event Meta refused (bad token, bad field), so failures
    // show in the browser's network tab and not only in Vercel's logs.
    if (!res.ok) {
      console.error('Meta CAPI error', res.status, await res.text());
      return new Response(null, { status: 502 });
    }
  } catch (err) {
    console.error('Meta CAPI error', err);
    return new Response(null, { status: 502 });
  }
  return new Response(null, { status: 204 });
}
