'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getConsent, setConsent, OPEN_PREFERENCES_EVENT } from '@/lib/consent';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (getConsent() === null) setVisible(true);
    const openHandler = () => setVisible(true);
    window.addEventListener(OPEN_PREFERENCES_EVENT, openHandler);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, openHandler);
  }, []);

  // Reserve space at the bottom of the page equal to the banner's height so it
  // never permanently covers the footer once a visitor scrolls all the way down.
  useEffect(() => {
    if (!visible) {
      document.body.style.paddingBottom = '';
      return;
    }

    function updatePadding() {
      if (bannerRef.current) {
        document.body.style.paddingBottom = `${bannerRef.current.offsetHeight}px`;
      }
    }

    updatePadding();
    window.addEventListener('resize', updatePadding);
    return () => {
      window.removeEventListener('resize', updatePadding);
      document.body.style.paddingBottom = '';
    };
  }, [visible]);

  if (!visible) return null;

  function choose(value: 'granted' | 'denied') {
    setConsent(value);
    setVisible(false);
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex justify-center px-3 pb-3 sm:px-6 sm:pb-6">
      <div
        ref={bannerRef}
        role="dialog"
        aria-live="polite"
        aria-label="Cookie consent"
        className="pointer-events-auto w-full max-w-3xl rounded-chunky border-4 border-brand-red bg-brand-navy px-4 py-3 text-brand-cream shadow-2xl sm:px-6 sm:py-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="text-xs text-brand-cream/85 sm:text-sm">
            We use cookies and analytics tools to understand how visitors use this site.{' '}
            <span className="hidden sm:inline">
              We don&apos;t turn these on until you say it&apos;s okay.{' '}
            </span>
            See our{' '}
            <Link href="/privacy" className="font-bold text-brand-red-light hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              onClick={() => choose('denied')}
              className="rounded-chunky border-2 border-white/25 px-3 py-1.5 text-xs font-semibold uppercase text-brand-cream hover:border-white sm:px-4 sm:py-2 sm:text-sm"
            >
              Necessary Only
            </button>
            <button
              type="button"
              onClick={() => choose('granted')}
              className="rounded-chunky btn-red-gradient px-4 py-1.5 text-xs font-bold uppercase text-white transition-all hover:brightness-110 sm:px-5 sm:py-2 sm:text-sm"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
