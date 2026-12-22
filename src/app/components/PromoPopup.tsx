'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowRight, Check, X } from 'lucide-react';
import { WELCOME_OFFER } from '@/lib/siteConfig';
import WelcomeOfferForm from './WelcomeOfferForm';
import { useCartStore } from '@/lib/cartStore';
import { OPEN_WELCOME_OFFER } from '@/lib/events';

const DISMISSED_KEY = 'clini_white_promo_dismissed';

function hasDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISSED_KEY) !== null;
  } catch {
    return false;
  }
}

function rememberDismissed() {
  try {
    localStorage.setItem(DISMISSED_KEY, 'true');
  } catch {
    // The offer can appear again if storage is unavailable.
  }
}

export default function PromoPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [isClaimed, setIsClaimed] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const isApplied = useCartStore((s) => s.appliedDiscountCode === WELCOME_OFFER.code);
  const cartOpen = useCartStore((s) => s.isOpen);
  const pathname = usePathname();
  const onProductPage = pathname.startsWith('/product/');

  useEffect(() => {
    if (!hasDismissed()) {
      const timer = setTimeout(() => setShowBubble(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const openOffer = useCallback(() => {
    setShouldRender(true);
    setTimeout(() => setIsVisible(true), 50);
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_WELCOME_OFFER, openOffer);
    return () => window.removeEventListener(OPEN_WELCOME_OFFER, openOffer);
  }, [openOffer]);

  const hideBubble = () => {
    setShowBubble(false);
    rememberDismissed();
  };

  const handleDismiss = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => setShouldRender(false), 300);
  }, []);

  useEffect(() => {
    if (!shouldRender) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleDismiss();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [shouldRender, handleDismiss]);

  const handleClaimed = () => {
    setIsClaimed(true);
    setShowBubble(false);
    rememberDismissed();
  };

  if (!shouldRender) {
    if (!showBubble || cartOpen) return null;
    return (
      <div className={`fixed left-4 z-[90] lg:bottom-6 lg:left-6 ${onProductPage ? 'bottom-24' : 'bottom-6'}`}>
        <button
          type="button"
          onClick={openOffer}
          aria-haspopup="dialog"
          aria-label={`Get ${WELCOME_OFFER.percentOff}% off your first order`}
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-white text-grape shadow-[0_12px_35px_-12px_rgba(18,13,46,0.55)] ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 lg:h-16 lg:w-auto lg:gap-2 lg:pl-4 lg:pr-5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-soft text-sm font-black text-violet">
            {WELCOME_OFFER.percentOff}%
          </span>
          <span className="hidden text-left text-xs font-bold leading-tight lg:block">
            Welcome offer
            <span className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-violet">
              Claim discount <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={hideBubble}
          aria-label="Hide the welcome offer"
          className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-grape text-white shadow"
        >
          <X className="h-3 w-3" strokeWidth={3} />
        </button>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-popup-title"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div aria-hidden className="absolute inset-0 bg-grape-deep/70 backdrop-blur-sm" onClick={handleDismiss} />

      <div className={`relative my-auto max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] bg-white shadow-2xl transition-transform duration-300 ease-out ${isVisible ? 'translate-y-0 scale-100' : 'translate-y-4 scale-[0.98]'}`}>
        <button
          type="button"
          autoFocus
          onClick={handleDismiss}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-grape transition-colors hover:bg-gray-100"
          aria-label="Close welcome offer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-lavender px-6 pb-8 pt-10 text-center sm:px-10">
          <p className="font-display font-wide text-lg font-black tracking-[-0.02em] text-grape">CLINIWHITE</p>
          <span className="tag mt-5 bg-white text-violet">A little welcome from us</span>
          <h2 id="promo-popup-title" className="mt-4 text-balance font-display font-wide text-3xl font-extrabold leading-[1.05] tracking-[-0.025em] text-grape sm:text-4xl">
            {isClaimed ? 'Your welcome offer is ready' : `Get ${WELCOME_OFFER.percentOff}% off your first order`}
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-gray-600 sm:text-base">
            {isClaimed
              ? isApplied
                ? 'Your code is below and already applied to your cart.'
                : 'Your code is below. Copy it and use it at checkout.'
              : 'Join the CLINIWHITE list for your discount, new routines and practical smile-care tips.'}
          </p>
          {!isClaimed && (
            <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-semibold text-grape">
              <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-violet" /> Instant code</li>
              <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-violet" /> Applied to your cart</li>
            </ul>
          )}
        </div>

        <div className="px-6 py-7 sm:px-10">
          <WelcomeOfferForm layout="stacked" onClaimed={handleClaimed} />
          {isClaimed && (
            <button type="button" onClick={handleDismiss} className="btn-primary mt-5 w-full">
              Shop with {WELCOME_OFFER.percentOff}% off <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
