import { useRef } from 'react';
import { HardCta } from '../components/HardCta';
import { OwnerFeatureSection } from '../components/OwnerFeatureSection';
import { BRAND_PROFILE, OFFICIAL_LINKS, type PageRoute } from '../data/brandData';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  useCinematicScroll(rootRef, 'about');

  return (
    <div ref={rootRef}>
      {/* ABOUT HERO */}
      <section className="bg-[#0D1520] text-white pt-36 pb-20 md:pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="gsap-hero-stagger text-xs font-extrabold uppercase tracking-[0.24em] text-[#E5C17B] mb-4">
            About {BRAND_PROFILE.name} &middot; {BRAND_PROFILE.serviceArea}
          </p>
          <h1 className="gsap-hero-stagger font-display font-black uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] leading-[0.94] tracking-[-0.03em] max-w-4xl">
            Craftsmanship Built On Direct Accountability.
          </h1>
          <p className="gsap-hero-stagger mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
            {BRAND_PROFILE.legalName} delivers flake quartz, solid epoxy, concrete
            polishing, and commercial flooring systems across {BRAND_PROFILE.serviceArea}.
          </p>
          <div className="gsap-hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <HardCta
              href={OFFICIAL_LINKS.whatsapp}
              external
              tone="gold"
              size="lg"
            >
              Get Your Free Floor Quote
            </HardCta>
            <HardCta
              tone="glass"
              size="lg"
              onClick={() => onNavigate('/our-work')}
            >
              See Our Work &amp; Videos
            </HardCta>
          </div>
        </div>
      </section>

      {/* OWNER PHOTOGRAPH & VERIFIED SERVICES */}
      <OwnerFeatureSection />

      {/* COMPANY STORY & INSTALLATION STANDARDS */}
      <section className="bg-[#F4F7FA] text-[#0D1520] py-20 md:py-28 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 gsap-reveal">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB] mb-3">
                How Avalos Works
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-[0.95] tracking-tight">
                No Shortcuts on Prep. Clean Detailing on Finish.
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-300/80 border-t border-b border-slate-300/80 gsap-reveal">
              {[
                {
                  num: '01.',
                  title: 'Miami & South Florida Coverage',
                  desc: 'Registered in Miami, Florida as Avalos Epoxy Floor, LLC—serving residential garages, private homes, and commercial facilities across South Florida.',
                },
                {
                  num: '02.',
                  title: 'Full Mechanical Preparation',
                  desc: 'Every installation starts with planetary diamond concrete grinding and dust extraction before any primer, base coat, or flake broadcast hits the floor.',
                },
                {
                  num: '03.',
                  title: 'One-Day Installation Option',
                  desc: 'Qualifying garage and residential slabs can be upgraded in as little as one day—ask Avalos directly about eligibility for your project.',
                },
                {
                  num: '04.',
                  title: 'Residential & Commercial Capabilities',
                  desc: 'From seamless solid epoxy living spaces and decorative quartz garages to industrial kitchens and certified cove base detailing.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-display font-black text-2xl text-[#2563EB] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="sm:col-span-4 font-display font-extrabold text-xl uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-slate-300/70 flex flex-wrap items-center justify-between gap-6">
            <p className="text-base font-bold text-[#0D1520]">
              Ready to discuss your slab? Connect directly by phone, WhatsApp, or our quick quote page.
            </p>
            <div className="flex flex-wrap gap-4">
              <HardCta
                tone="cobalt"
                size="lg"
                onClick={() => onNavigate('/contact')}
              >
                Open Contact &amp; Quote Form
              </HardCta>
              <HardCta
                href={OFFICIAL_LINKS.phoneHref}
                tone="dark"
                size="lg"
              >
                Call {OFFICIAL_LINKS.phoneDisplay}
              </HardCta>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
