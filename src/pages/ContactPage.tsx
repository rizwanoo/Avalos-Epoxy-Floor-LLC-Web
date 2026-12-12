import { useRef } from 'react';
import { HardCta } from '../components/HardCta';
import { QuoteSection } from '../components/QuoteSection';
import { BRAND_PROFILE, OFFICIAL_LINKS } from '../data/brandData';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

export function ContactPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  useCinematicScroll(rootRef, 'contact');

  return (
    <div ref={rootRef}>
      {/* CONTACT HEADER BAND */}
      <section className="bg-[#0D1520] text-white pt-36 pb-20 md:pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="gsap-hero-stagger text-xs font-extrabold uppercase tracking-[0.24em] text-[#E5C17B] mb-4">
            Contact {BRAND_PROFILE.name} &middot; {BRAND_PROFILE.serviceArea}
          </p>
          <h1 className="gsap-hero-stagger font-display font-black uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] leading-[0.94] tracking-[-0.03em] max-w-4xl">
            Get Your Free Floor Quote Today.
          </h1>
          <p className="gsap-hero-stagger mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
            Message us directly on WhatsApp, call {OFFICIAL_LINKS.phoneDisplay}, or
            fill out the simple four-step brief below with your project location.
          </p>

          <div className="gsap-hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <HardCta
              href={OFFICIAL_LINKS.whatsapp}
              external
              tone="gold"
              size="lg"
            >
              Chat on WhatsApp Now
            </HardCta>
            <HardCta
              href={OFFICIAL_LINKS.phoneHref}
              tone="glass"
              size="lg"
            >
              Call {OFFICIAL_LINKS.phoneDisplay}
            </HardCta>
          </div>
        </div>
      </section>

      {/* SIMPLE CONTACT & QUOTE SECTION */}
      <QuoteSection />
    </div>
  );
}
