// Tell Bing (which also feeds ChatGPT search and Copilot), Yandex, Seznam and
// the other IndexNow engines which pages changed, so they recrawl them within
// hours instead of weeks. Google does not use IndexNow.
//
//   npm run indexnow                       every URL in the live sitemap
//   npm run indexnow -- /guides /bundles   only these paths
//
// In Git Bash, prefix with MSYS_NO_PATHCONV=1: otherwise it rewrites
// "/guides" into a Windows folder path and IndexNow rejects the URLs (422).
//
// Run it after a deploy has gone live. The key file lives in public/ so the
// engines can confirm the site owns the key.

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cliniwhite.com';
const KEY = 'fa67cb69665ea64c4535db1abd4191b6';

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => new URL(p, SITE).href);
} else {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  urls = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: urls,
  }),
});

// 200 = accepted, 202 = accepted while the key is being verified.
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
if (res.status >= 300) {
  console.log(await res.text());
  process.exitCode = 1;
}
