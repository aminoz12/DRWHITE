'use client';

import Link from 'next/link';
import { SOCIALS, FOLLOW_US, CONTACT, COMPANY, WELCOME_OFFER } from '@/lib/siteConfig';
import WelcomeOfferForm from './WelcomeOfferForm';
import CurrencySwitcher from './CurrencySwitcher';
import PaymentIcons from './PaymentIcons';
import SocialIcon, { socialLabel } from './SocialIcon';
import { Eyebrow } from './SectionHeading';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'Shop all', href: '/shop' },
      { label: 'Purple whitening', href: '/purple-teeth-whitening' },
      { label: 'Purple toothpaste', href: '/purple-toothpaste' },
      { label: 'Whitening strips', href: '/whitening-strips' },
      { label: 'Peroxide-free whitening', href: '/peroxide-free-teeth-whitening' },
      { label: 'Whitening kits', href: '/bundles' },
      { label: 'Results', href: '/results' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'All guides', href: '/guides' },
      { label: 'Does purple toothpaste work?', href: '/guides/does-purple-toothpaste-work' },
      { label: 'PAP vs peroxide', href: '/guides/pap-vs-peroxide' },
      { label: 'Whitening sensitive teeth', href: '/guides/whitening-sensitive-teeth' },
      { label: 'About us', href: '/about' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Track my order', href: '/account' },
      { label: 'FAQs', href: '/contact#faq-heading' },
      { label: 'Contact', href: '/contact' },
      { label: 'Shipping policy', href: '/policies/shipping-policy' },
      { label: 'Refund policy', href: '/policies/refund-policy' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of service', href: '/policies/terms-of-service' },
      { label: 'Privacy policy', href: '/policies/privacy-policy' },
      { label: 'Cookie policy', href: '/policies/cookie-policy' },
    ],
  },
];

/** `country`: the pricing country of a page that shows prices (see CurrencySwitcher). */
export default function Footer({ country }: { country?: string } = {}) {
  return (
    <footer className="overflow-hidden bg-grape-deep text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        {/* Welcome offer */}
        <div className="grid gap-8 border-b border-white/10 pb-14 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow tone="dark">Welcome offer</Eyebrow>
            <h2 className="type-display mt-4 text-balance">
              Get {WELCOME_OFFER.percentOff}% off <span className="text-lilac">your first order</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/65">
              Plus first access to new products and routine tips.
            </p>
          </div>
          <WelcomeOfferForm tone="dark" />
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 md:grid-cols-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <p className="font-display font-wide text-xl font-black tracking-[-0.02em]">CLINIWHITE</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Peroxide-free, colour-correcting oral care for a brighter-looking smile, made to fit your routine.
            </p>
            <div className="mt-5 text-sm leading-relaxed text-white/55">
              <p className="font-semibold text-white/80">{COMPANY.displayName}</p>
              {COMPANY.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p>
                Company no. {COMPANY.companyNumber}, registered in {COMPANY.registeredIn}
              </p>
            </div>
            <a href={`mailto:${CONTACT.email}`} className="mt-2 inline-block py-1.5 text-sm text-white/80 underline underline-offset-4 hover:text-white">
              {CONTACT.email}
            </a>
            <div className="mt-6 flex items-center gap-3">
              {FOLLOW_US.map((name) => (
                <a
                  key={name}
                  href={SOCIALS[name]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lilac hover:text-lilac"
                  aria-label={socialLabel(name)}
                >
                  <SocialIcon name={name} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="type-eyebrow text-white/50">{col.title}</h3>
              <ul className="mt-4 space-y-0.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 text-base text-white/80 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 md:flex-row">
          {/* Country / currency selector (geo-defaulted) */}
          <CurrencySwitcher initialCountry={country} />
          <p className="text-sm text-white/50">&copy; 2026 {COMPANY.displayName}. All rights reserved.</p>
          <PaymentIcons />
        </div>
      </div>

      {/* Oversized wordmark: the brand signs off the page. */}
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.2em] select-none whitespace-nowrap text-center font-display font-wide text-[13.5vw] font-black leading-none tracking-[-0.04em] text-white/[0.07]"
      >
        CLINIWHITE
      </p>
    </footer>
  );
}
