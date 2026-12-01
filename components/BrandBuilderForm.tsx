'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { getStoredAttribution } from '@/lib/attribution';
import { brandBuilderItems } from '@/lib/brand-builder-items';

type Status = 'idle' | 'loading' | 'success' | 'error';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export function BrandBuilderForm() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  function toggleItem(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (selected.size === 0) {
      setErrorMessage('Pick at least one item below before submitting.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const items = brandBuilderItems
      .filter((item) => selected.has(item.id))
      .map((item) => item.label)
      .join(', ');

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, items, ...getStoredAttribution() }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Something went wrong.');
      }

      setStatus('success');
      window.fbq?.('track', 'Lead');
      window.gtag?.('event', 'generate_lead');
      form.reset();
      setSelected(new Set());
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (status === 'success') {
    return (
      <div className="mx-auto max-w-3xl rounded-chunky border-2 border-brand-red/40 bg-white p-8 text-center">
        <p className="font-display text-2xl text-brand-navy">You&apos;re In!</p>
        <p className="mt-2 text-brand-navy/70">
          We got your list and will follow up shortly with a quote.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl rounded-chunky border-2 border-brand-navy/10 bg-white p-8 text-left"
    >
      {/* Honeypot field, hidden from real users */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px]"
        aria-hidden="true"
      />

      <h2 className="font-display text-xl text-brand-navy">What do you need built?</h2>
      <p className="mt-1 text-sm text-brand-navy/60">Select everything you&apos;re interested in.</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {brandBuilderItems.map((item) => {
          const isSelected = selected.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={isSelected}
              className={`flex items-start gap-3 rounded-chunky border-2 p-4 text-left transition-colors ${
                isSelected
                  ? 'border-brand-red bg-brand-red/5'
                  : 'border-brand-navy/10 hover:border-brand-red/50'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
                  isSelected ? 'border-brand-red bg-brand-red text-white' : 'border-brand-navy/30'
                }`}
              >
                {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              <span>
                <span className="block text-sm font-bold text-brand-navy">{item.label}</span>
                <span className="mt-0.5 block text-xs text-brand-navy/60">{item.description}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 border-t border-brand-navy/10 pt-6">
        <h2 className="font-display text-xl text-brand-navy">Your Info</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="bb-name" className="text-sm font-semibold text-brand-navy">
              Name *
            </label>
            <input
              id="bb-name"
              name="name"
              type="text"
              required
              className="mt-1 w-full rounded-lg border border-brand-navy/20 px-3 py-2.5 text-brand-navy focus:border-brand-red focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="bb-company" className="text-sm font-semibold text-brand-navy">
              Company Name *
            </label>
            <input
              id="bb-company"
              name="company"
              type="text"
              required
              className="mt-1 w-full rounded-lg border border-brand-navy/20 px-3 py-2.5 text-brand-navy focus:border-brand-red focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="bb-phone" className="text-sm font-semibold text-brand-navy">
              Phone *
            </label>
            <input
              id="bb-phone"
              name="phone"
              type="tel"
              required
              className="mt-1 w-full rounded-lg border border-brand-navy/20 px-3 py-2.5 text-brand-navy focus:border-brand-red focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="bb-email" className="text-sm font-semibold text-brand-navy">
              Email
            </label>
            <input
              id="bb-email"
              name="email"
              type="email"
              className="mt-1 w-full rounded-lg border border-brand-navy/20 px-3 py-2.5 text-brand-navy focus:border-brand-red focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bb-companyWebsite" className="text-sm font-semibold text-brand-navy">
              Company Website
            </label>
            <input
              id="bb-companyWebsite"
              name="companyWebsite"
              type="text"
              placeholder="e.g. yourcompany.com"
              className="mt-1 w-full rounded-lg border border-brand-navy/20 px-3 py-2.5 text-brand-navy focus:border-brand-red focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bb-message" className="text-sm font-semibold text-brand-navy">
              Anything else we should know?
            </label>
            <textarea
              id="bb-message"
              name="message"
              rows={3}
              className="mt-1 w-full rounded-lg border border-brand-navy/20 px-3 py-2.5 text-brand-navy focus:border-brand-red focus:outline-none"
            />
          </div>
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-4 text-sm text-brand-red">
          {errorMessage} You can also reach us directly at{' '}
          <a href={`tel:${siteConfig.phone}`} className="font-semibold underline">
            {siteConfig.phoneDisplay}
          </a>{' '}
          or{' '}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold underline">
            {siteConfig.email}
          </a>
          .
        </p>
      )}

      <div className="mt-6 flex justify-center">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full rounded-chunky btn-red-gradient px-6 py-3.5 font-display uppercase tracking-wide text-white shadow-[0_6px_0_0_#7a1414] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_4px_0_0_#7a1414] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-16"
        >
          {status === 'loading' ? 'Sending...' : 'Get My Quote'}
        </button>
      </div>
    </form>
  );
}
