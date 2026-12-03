import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Palette, Shirt, Truck, Zap, Globe } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { BrandTransformation } from '@/components/BrandTransformation';
import { Container } from '@/components/Container';
import { CTAButton } from '@/components/CTAButton';
import { GoogleReviews } from '@/components/GoogleReviews';
import { GoogleReviewsBadge } from '@/components/GoogleReviewsBadge';
import { ProcessSteps } from '@/components/ProcessSteps';
import { RecentWork } from '@/components/RecentWork';
import { WhyChooseMonsta } from '@/components/WhyChooseMonsta';
import { WorkGallery } from '@/components/WorkGallery';
import { WrapTester } from '@/components/WrapTester';
import { buildMetadata } from '@/lib/seo';
import { promos } from '@/lib/promos';
import { workItems } from '@/lib/work';

export const metadata: Metadata = buildMetadata({
  title: 'HVAC Marketing & Branding Agency in Cleveland, OH',
  description:
    'Monsta Media & Design builds branding, websites, and local SEO for HVAC and home service companies in Cleveland, Northfield, and Northeast Ohio.',
  path: '/',
});

const services = [
  {
    icon: Palette,
    title: 'Logo & Brand Identity',
    body: 'A monster-tough logo, color system, and brand guide that makes your trucks, uniforms, and signage instantly recognizable.',
  },
  {
    icon: Truck,
    title: 'Van & Fleet Wraps',
    body: 'Full and partial van wrap design built for HVAC, plumbing, electrical, and contractor fleets that need to turn heads on every job.',
  },
  {
    icon: Globe,
    title: 'Websites & SEO',
    body: 'Fast, mobile-first websites built to rank for the home service searches your customers are already typing into Google.',
  },
  {
    icon: Shirt,
    title: 'Uniforms & Print',
    body: 'Uniform design, business cards, yard signs, and print collateral that keep your brand consistent from the truck to the doorstep.',
  },
];

const valueProps = [
  { icon: MapPin, label: 'Local to Cleveland & Northfield, OH' },
  { icon: Zap, label: 'Built for HVAC, Plumbing & Trades' },
  { icon: Palette, label: 'One Brand, Every Touchpoint' },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; promo?: string }>;
}) {
  const { package: selectedPackage, promo } = await searchParams;
  const promoLabel = promo ? promos[promo] : undefined;

  return (
    <>
      <section className="relative overflow-hidden bg-brand-navy text-white md:min-h-[680px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-white/[0.06] bg-monster-dots" />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-0 hidden h-full w-[55%] md:block"
          viewBox="0 0 600 680"
          preserveAspectRatio="none"
        >
          <path
            d="M 560 0 Q 440 220 380 680"
            fill="none"
            stroke="white"
            strokeOpacity="0.07"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M 480 0 Q 370 220 320 680"
            fill="none"
            stroke="white"
            strokeOpacity="0.09"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M 410 0 Q 310 220 270 680"
            fill="none"
            stroke="#D62828"
            strokeOpacity="0.14"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>

        <div className="flex h-48 w-full items-center justify-center sm:h-56 md:hidden">
          <div className="-translate-y-8">
            <BrandMark priority emblemClassName="h-32 w-auto" mascotClassName="-ml-6 h-28 w-auto" />
          </div>
        </div>

        <div className="absolute inset-y-0 right-0 hidden w-[62%] md:flex md:items-center md:justify-center">
          <div className="-translate-y-16">
            <BrandMark
              priority
              emblemClassName="h-[280px] w-auto drop-shadow-[0_25px_35px_rgba(0,0,0,0.45)] lg:h-[340px]"
              mascotClassName="-ml-10 h-[260px] w-auto drop-shadow-[0_25px_35px_rgba(0,0,0,0.45)] lg:-ml-14 lg:h-[320px]"
            />
          </div>
        </div>

        <Container className="relative py-8 md:py-32">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-red/60 bg-brand-red/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-red">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Cleveland &amp; Northfield, Ohio
            </span>
            <h1 className="mt-5 font-display text-5xl leading-[1.2] text-white md:text-6xl md:leading-[1.2]">
              Branding That <span className="text-brand-red">Eats</span> The{' '}
              <span className="text-brand-red">Competition</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-brand-cream/90">
              Monsta Media &amp; Design builds bold logos, van wraps, uniforms, and websites for HVAC,
              plumbing, electrical, and other home service businesses across Cleveland, Northfield, and
              Northeast Ohio &mdash; branding that gets you noticed and gets you hired.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CTAButton href="/#free-brand-review">Get a Free Quote</CTAButton>
              <CTAButton href="/packages" variant="secondary">
                See Packages
              </CTAButton>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-brand-navy/70 py-2 pl-2 pr-5 backdrop-blur-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-cream">
                <Image src="/logo-emblem.png" alt="" aria-hidden="true" width={1856} height={1958} className="h-6 w-6 object-contain" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-cream/90">
                Van Wrap Design by Monsta Media
              </span>
            </div>
            <GoogleReviewsBadge />
          </div>
        </Container>

        <div className="relative border-t border-white/10 bg-brand-navy-light/60">
          <Container className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 text-sm font-semibold text-brand-cream/90 md:justify-between">
            {valueProps.map((item) => (
              <span key={item.label} className="flex items-center gap-2">
                <item.icon className="h-4 w-4 text-brand-red" aria-hidden="true" />
                {item.label}
              </span>
            ))}
          </Container>
        </div>
      </section>

      <section className="bg-brand-red/5 py-10">
        <Container className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red">
              Brand Builder Tool
            </p>
            <p className="mt-2 font-display text-xl text-brand-navy md:text-2xl">
              Not Sure What You Need?
            </p>
            <p className="mt-1 text-brand-navy/70">
              Pick exactly what you&apos;re looking for &mdash; logo, van wrap, uniforms, print, website,
              or all of it &mdash; and we&apos;ll send you a real quote.
            </p>
          </div>
          <CTAButton href="/brand-builder">Try It Now</CTAButton>
        </Container>
      </section>

      <RecentWork />

      <section className="py-20">
        <Container>
          <div className="text-center">
            <h2 className="font-display text-3xl text-brand-navy md:text-4xl">What We Do</h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-navy/70">
              Everything your brand needs, built as one connected system.
            </p>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-chunky border-2 border-brand-navy/10 p-6 text-center transition-colors hover:border-brand-red"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                  <service.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl text-brand-navy">{service.title}</h3>
                <p className="mt-3 text-sm text-brand-navy/70">{service.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSteps />

      <WhyChooseMonsta />

      <GoogleReviews />

      <section className="relative overflow-hidden bg-brand-navy py-16 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-white/[0.06] bg-monster-dots" />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-0 hidden h-full w-[55%] md:block"
          viewBox="0 0 600 680"
          preserveAspectRatio="none"
        >
          <path
            d="M 560 0 Q 440 220 380 680"
            fill="none"
            stroke="white"
            strokeOpacity="0.07"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M 480 0 Q 370 220 320 680"
            fill="none"
            stroke="white"
            strokeOpacity="0.09"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M 410 0 Q 310 220 270 680"
            fill="none"
            stroke="#D62828"
            strokeOpacity="0.14"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>

        <Container className="relative">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red">
              A Free Tool From Monsta Media
            </p>
            <h2 className="mt-3 font-display text-3xl text-white md:text-4xl">Wrap Reality Check</h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-cream/80">
              A driver gives your van about two seconds. Upload your wrap and see what actually survives
              distance, a squint, and a quick glance.
            </p>
          </div>
          <div className="mt-10">
            <WrapTester />
          </div>
          <div className="mt-8 text-center">
            <Link href="/wrap-tester" className="font-semibold text-brand-red underline">
              See the Full Breakdown
            </Link>
          </div>
        </Container>
      </section>

      <BrandTransformation selectedPackage={selectedPackage} promo={promo} promoLabel={promoLabel} />

      <section className="py-20">
        <Container>
          <div className="text-center">
            <h2 className="font-display text-3xl text-brand-navy md:text-4xl">Our Work</h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-navy/70">
              A few of the home service brands we&apos;ve transformed with bold logos and van wraps.
            </p>
          </div>
          <div className="mt-10">
            <WorkGallery items={workItems.slice(0, 6)} />
          </div>
          <div className="mt-10 text-center">
            <Link href="/work" className="font-semibold text-brand-red underline">
              View Full Portfolio
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-brand-cream py-20">
        <Container className="text-center">
          <h2 className="font-display text-3xl text-brand-navy md:text-4xl">
            Serving Home Service Companies Across Cleveland &amp; Northfield, OH
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-navy/80">
            HVAC, plumbing, electrical, roofing, and trades businesses trust Monsta Media &amp; Design to
            build a brand that matches the quality of their work. See how we do it for your industry on our{' '}
            <Link href="/branding" className="font-semibold text-brand-red underline">
              branding for home service companies
            </Link>{' '}
            page, or see the{' '}
            <Link href="/case-studies/good-hope" className="font-semibold text-brand-red underline">
              Good Hope Air Conditioning &amp; Heating case study
            </Link>{' '}
            for a real example of the results.
          </p>
          <div className="mt-8 flex justify-center">
            <CTAButton href="/#free-brand-review">Get Your Free Quote</CTAButton>
          </div>
        </Container>
      </section>
    </>
  );
}
