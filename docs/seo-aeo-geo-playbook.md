# SEO, AEO and GEO: what's built and what's left

The site side is done: guides, landing pages, structured data, feeds, llms.txt and
IndexNow. What's left below needs an account, a login or a person, so it's yours.
Work top to bottom: each step makes the next one count for more.

## 1. Google Search Console and Bing Webmaster Tools

You're handling these. Once each is verified:

- **Submit the sitemap** in both: `https://www.cliniwhite.com/sitemap.xml`
- **Bing: import from Google.** Bing Webmaster Tools can import the verified
  Search Console property in one click. Bing's index feeds ChatGPT search and
  Copilot, so don't skip it.
- **Ask Google to index the new pages.** Search Console → URL inspection →
  "Request indexing" for `/guides`, each guide, `/purple-teeth-whitening`,
  `/peroxide-free-teeth-whitening` and `/bundles`.
- **After every deploy that adds or changes pages:** `npm run indexnow`
  (whole sitemap) or `npm run indexnow -- /guides/some-new-guide` (just those
  paths). This pings Bing and the other IndexNow engines; Google ignores it.

If you verify with the HTML-tag method instead of DNS, paste the codes into the
Vercel environment variables `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and
`NEXT_PUBLIC_BING_SITE_VERIFICATION` and redeploy. No code change needed.

## 2. Google Merchant Center (free product listings)

Products listed here can appear free in the Shopping tab, Google Images and
Google's AI Mode shopping answers.

1. merchants.google.com → create the account for www.cliniwhite.com, verify and
   claim the site (it reuses Search Console).
2. Shipping and returns: set them in the account (free shipping on bundles,
   30-day returns), matching the policies on the site.
3. Products → Add products → **Scheduled fetch**, one data source per country:
   - United States, USD: `https://www.cliniwhite.com/feeds/google.xml`
   - United Kingdom, GBP: `https://www.cliniwhite.com/feeds/google.xml?country=GB`
   - Euro countries, EUR: `https://www.cliniwhite.com/feeds/google.xml?country=FR`
     (one source per country you target: FR, DE, IE, IT, ES, NL…)
4. Fetch daily. The feed links carry `?country=` so Google's crawler sees the
   same currency on the product page as in the feed.

Products have no GTIN barcodes, so the feed declares `identifier_exists: no`.
If you ever register GS1 barcodes, add them to the Shopify variants and tell me:
products with GTINs get more visibility.

## 3. Real product reviews

This is the biggest gap left. Google shows review stars only for reviews on the
product itself, and AI assistants weigh reviews heavily when they recommend a
product. The 4.8 / 5,642 store rating can't be marked up as product reviews.

- Install a reviews app in Shopify: **Judge.me** (free plan is enough),
  Okendo or Yotpo. Turn on review-request emails after delivery.
- Import any existing reviews you have the source for.
- Tell me which app you chose. I'll put its reviews on the product pages and
  add the `aggregateRating` markup that gets stars in Google.

## 4. Facts only you can supply

- **Ingredient lists (INCI) for every product**, copied from the packaging.
  Shopify has none today. Shoppers and AI assistants both look for them, and
  "what's in it" questions are where competitors without them lose.
- **The strips' Shopify description** still says "works instantly", "visible
  results in minutes" and doesn't mention PAP+. It feeds the product page, the
  meta description and the Google/Pinterest feeds. Paste this instead
  (Shopify → Products → V34 Colour Corrector Strips → Description):

  > CLINIWHITE PAP+ whitening strips: 14 strips, one 14-day course. Each
  > strip combines PAP, a whitening ingredient used instead of hydrogen or
  > carbamide peroxide, with a violet colour corrector. The violet brightens
  > the look of your teeth as soon as you peel the strip off; PAP works on
  > surface stains gradually over the 14 days.
  >
  > How to use: make sure your teeth are clean and dry, apply the upper and
  > lower strips, leave them on for 30 minutes, then remove and discard. Use
  > once a day for 14 days.
  >
  > No hydrogen or carbamide peroxide. Cosmetic use. Results vary from person
  > to person.

- **A dentist or dental hygienist to review the guides.** Health content ranks
  and gets cited better with a named, qualified reviewer. If you find one
  (GDC-registered), I'll add "Reviewed by …" with their credentials to each
  guide and to the structured data.
- **Product photo alt text.** Product images have no alt text in Shopify, so
  the site falls back to the product name. Shopify → Products → click each
  image → "Add alt text" with a short description ("Box of 14 CLINIWHITE
  PAP+ whitening strips"). The site and feeds pick it up automatically.
- **SKUs and barcodes** in Shopify (Products → variant → SKU / Barcode). The
  product structured data and the Merchant feed include them once they exist.
- **Captions for the five testimonial videos.** Send me the transcripts (or
  the videos' spoken lines) and I'll add caption tracks.

## 4b. Shopify checkout fixes (from Ayoub's checkout test, 2 Dec)

In order of impact. All in Shopify admin; none need code.

1. **Create the `WELCOME10` discount code** (Discounts → Create → Amount off
   order, 10%, one use per customer). Checked on 4 Dec: Shopify still rejects
   it. The popup and footer promise it, so every sign-up currently hits a dead
   code at checkout.
2. **Show the discount field at checkout.** Settings → Checkout → check the
   checkout editor still shows "Discount code" (on mobile it sits inside the
   order summary).
3. **PayPal.** It isn't enabled at checkout, so its logo has been removed from
   the site. If you enable it (Settings → Payments), tell me and I'll put the
   logo back.
4. **Brand the checkout.** Settings → Checkout → Customize: add the CLINIWHITE
   logo and the navy/violet colours. The header currently shows "CLINI WHITE"
   as plain text.
5. **Policies in the checkout footer.** Settings → Policies: fill in Refund
   and Shipping (copy from www.cliniwhite.com/policies/…) so they show next to
   Privacy and Terms.
6. **Shop account wording** ("By paying, you agree to create a Shop
   account"): Settings → Payments → Shop Pay, review whether to keep it.
7. **Markets.** EU, UK, Morocco and US are open. Check each market prices in
   its own currency (Settings → Markets), or limit shipping to the countries
   you actually serve.

## 5. Claims: what changed, and one check for your safety assessor

The site now only says what can be backed up. Already done:

- **PAP wording.** Every "peroxide-free PAP" pairing is gone. The header bar,
  About page, comparison table and free-from band now say what the products
  leave out precisely: no hydrogen or carbamide peroxide. The product page's
  "What is PAP" answer no longer calls PAP itself peroxide-free.
  Why: PAP isn't hydrogen or carbamide peroxide, but chemically it is a peroxy
  acid. Denmark's Environmental Protection Agency (2021 survey of whitening
  products) calls it "a type of peroxide" that can release hydrogen peroxide in
  water, and files it under the same 0.1% "present or released" rule.
  Source: https://www2.mst.dk/Udgiv/publications/2021/09/978-87-7038-340-0.pdf
- **"2–8 shades after 14 days"** is gone from the FAQ (homepage and product
  pages). A number like that needs evidence under UK advertising rules, and the
  FAQ is marked up for search and AI answers. The new answer explains instant
  colour correction vs the 14-day strips course, without a number.

Still yours to check:

- **Ask the safety assessor who signed the strips' product safety report** to
  confirm the released hydrogen peroxide is 0.1% or less. PAP is not banned in
  the UK or EU; this is the one figure that matters. The box also says "Peroxide
  free"; ask them whether that wording is fine on the pack.
- **Shade numbers in the results gallery** ("8 shades", "12 shades") are
  presented as customer results. Keep only ones you can trace to a real customer.

## 6. Check the Shopify duplicate store is hidden

`shop.cliniwhite.com` still serves a copy of the catalogue. Make sure the
`noindex` snippet from `docs/shopify-storefront-redirect.md` is in the theme:
open any `https://shop.cliniwhite.com/products/...` page, view source, and look
for `<meta name="robots" content="noindex,follow">`.

## 7. Get mentioned elsewhere (GEO)

AI assistants recommend brands they see mentioned across the web, not just on
the brand's own site. The site can't do this part.

- **"Best of" lists.** Search "best purple toothpaste UK", "best peroxide-free
  whitening strips", "best teeth whitening kit 2026". Contact the writers of the
  pages that rank: offer samples for an honest review. Affiliate commission
  helps.
- **Reddit.** r/AskUK, r/SkincareAddictionUK, r/beauty, r/Teeth: answer
  whitening questions honestly as the brand (say who you are) and link the
  guides when they actually answer the question. No fake accounts or posts.
- **Creators.** TikTok and YouTube reviews show up in Google and in AI answers.
  Seed products to small oral-care and beauty creators.
- **Trustpilot.** Once the profile is live, invite every customer. AI answers
  quote Trustpilot often.
- **Keep the facts identical everywhere.** Same company name, address, email
  and product names on social bios, marketplaces and directories.

## 8. Measure it

- Search Console → Performance, filtered to pages containing `/guides/`. Expect
  the first impressions within 2–6 weeks.
- Every month, ask ChatGPT, Perplexity, Gemini and Google AI Mode the questions
  the guides answer ("does purple toothpaste work", "is PAP whitening safe",
  "best peroxide-free whitening UK"). Note whether CLINIWHITE is mentioned or
  linked.
- Written 22 Dec 2026 (14 guides now): how long whitening lasts; strips vs
  trays vs dentist; pregnancy and breastfeeding (answer: wait); the routine
  before an event; why teeth turn yellow; how to use strips; baking soda,
  charcoal and oil pulling; braces and aligners. Two more search landing pages
  went live the same day: /purple-toothpaste and /whitening-strips.
- Next guides to write (one or two a month keeps the section alive): whitening
  for smokers and vapers; whitening toothpaste vs whitening strips; how to
  keep teeth white after a dentist course; teeth whitening and enamel (is it
  safe long-term); what the shade guide dentists use actually means.
- After each batch: push, wait for the deploy, then
  `MSYS_NO_PATHCONV=1 npm run indexnow -- /guides/<slug> …` and request
  indexing of the new URLs in Search Console.
