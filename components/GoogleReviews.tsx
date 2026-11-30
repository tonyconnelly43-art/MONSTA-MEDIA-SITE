import Script from 'next/script';
import { Container } from './Container';

export function GoogleReviews() {
  return (
    <section className="bg-brand-cream py-20">
      <Container>
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red">Social Proof</p>
          <h2 className="mt-3 font-display text-3xl text-brand-navy md:text-4xl">What Our Clients Say</h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-navy/70">
            Real Google reviews from the home service and trades businesses we&apos;ve branded.
          </p>
        </div>

        <div className="mt-10">
          <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
          <div className="elfsight-app-e7fea1bb-5424-4f17-9187-d73af387c4e2" data-elfsight-app-lazy />
        </div>
      </Container>
    </section>
  );
}
