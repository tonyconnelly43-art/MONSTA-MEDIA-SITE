import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { BrandBuilderForm } from '@/components/BrandBuilderForm';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Brand Builder — Build Your Own Quote',
  description:
    'Pick exactly what you need — logo, van wrap, uniforms, business cards, yard signs, website, and more — and get a custom quote from Monsta Media & Design.',
  path: '/brand-builder',
});

export default function BrandBuilderPage() {
  return (
    <>
      <section className="bg-brand-navy py-16 text-center text-white md:py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red-light">
            Build Your Own Quote
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight text-white md:text-5xl">
            Tell Us What You Need. We&apos;ll Quote It.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-brand-cream/80">
            Not every business needs the same brand system. Check off exactly what you&apos;re looking
            for &mdash; logo, van wrap, uniforms, print, website, or all of it &mdash; and we&apos;ll get
            back to you with a real quote.
          </p>
        </Container>
      </section>

      <section className="bg-brand-cream py-16">
        <Container>
          <BrandBuilderForm />
        </Container>
      </section>
    </>
  );
}
