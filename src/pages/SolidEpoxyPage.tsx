import { useRef } from 'react';
import { BeforeAfterReveal } from '../components/BeforeAfterReveal';
import { EditorialImage } from '../components/EditorialImage';
import { HardCta } from '../components/HardCta';
import { QuoteSection } from '../components/QuoteSection';
import {
  ARCHITECTURAL_VISUALS,
  BRAND_PROFILE,
  OFFICIAL_LINKS,
  type PageRoute,
} from '../data/brandData';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

interface SolidEpoxyPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function SolidEpoxyPage({ onNavigate }: SolidEpoxyPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  useCinematicScroll(rootRef, 'solid-epoxy');

  const solidHero = ARCHITECTURAL_VISUALS[2];
  const residentialImg = ARCHITECTURAL_VISUALS[3];
  const splitImg = ARCHITECTURAL_VISUALS[5];

  return (
    <div ref={rootRef}>
      {/* HERO */}
      <section className="relative min-h-[84vh] flex items-end bg-[#0D1520] overflow-hidden">
        <img
          src={solidHero.src}
          alt={solidHero.alt}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="gsap-parallax absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1520]/90 via-[#0D1520]/40 to-transparent"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16 md:pb-24">
          <p className="gsap-hero-stagger text-xs font-extrabold uppercase tracking-[0.24em] text-[#E5C17B] mb-4">
            System 02 &middot; Seamless Monolithic Finish
          </p>
          <h1 className="gsap-hero-stagger font-display font-black uppercase text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] leading-[0.94] tracking-[-0.03em] max-w-4xl">
            Solid Epoxy Flooring.
          </h1>
          <p className="gsap-hero-stagger mt-6 text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed">
            Clean, uninterrupted solid-color epoxy surfaces crafted for modern
            garages, sunlit residences, and commercial showrooms across{' '}
            {BRAND_PROFILE.serviceArea}.
          </p>
          <div className="gsap-hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <HardCta
              href={OFFICIAL_LINKS.whatsapp}
              external
              tone="gold"
              size="lg"
            >
              Upgrade Your Concrete Today
            </HardCta>
            <HardCta
              tone="glass"
              size="lg"
              onClick={() => onNavigate('/flake-quartz')}
            >
              Explore Flake Quartz
            </HardCta>
          </div>
        </div>
      </section>

      {/* MODERN GARAGES, RESIDENCES & COMMERCIAL */}
      <section id="spaces" className="bg-[#FAF8F2] text-[#0D1520] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 gsap-reveal">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB] mb-3">
                  Uninterrupted Architectural Plane
                </p>
                <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-[0.95] tracking-tight">
                  Minimalist Continuity Across Every Square Foot.
                </h2>
                <p className="mt-5 text-base text-slate-600 leading-relaxed">
                  Solid epoxy eliminates grout lines and dust-trapping expansion joints
                  in favor of a smooth, continuous surface. Reflect natural light across
                  your garage or interior living floor while keeping maintenance simple.
                </p>
              </div>

              <div className="divide-y divide-slate-300/80 border-t border-b border-slate-300/80">
                <div className="py-5">
                  <h3 className="font-display font-extrabold text-lg uppercase">
                    Modern Garage &amp; Studio Floors
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Sleek single-tone finish that transforms utilitarian parking bays
                    into showroom-caliber spaces.
                  </p>
                </div>
                <div className="py-5">
                  <h3 className="font-display font-extrabold text-lg uppercase">
                    Residential &amp; Commercial Interiors
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Tailored solid-color possibilities discussed directly during your
                    project consultation with Avalos.
                  </p>
                </div>
              </div>

              <div>
                <HardCta
                  href={OFFICIAL_LINKS.whatsapp}
                  external
                  tone="cobalt"
                  size="lg"
                >
                  Choose Your Epoxy Finish
                </HardCta>
              </div>
            </div>

            <div className="lg:col-span-7 gsap-reveal">
              <EditorialImage
                src={residentialImg.src}
                alt={residentialImg.alt}
                aspectClass="aspect-[4/3] lg:h-full lg:min-h-[480px]"
                caption={residentialImg.caption}
                sourceLabel={residentialImg.sourceLabel}
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRANSFORMATION COMPARISON */}
      <section
        id="transformation"
        className="bg-[#0D1520] text-white py-20 md:py-28 border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 gsap-reveal">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E5C17B] mb-3">
                Raw Concrete vs. Coated Surface
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-[0.96] tracking-tight">
                See the Architectural Shift.
              </h2>
            </div>
            <HardCta
              href={OFFICIAL_LINKS.whatsapp}
              external
              tone="gold"
              size="lg"
            >
              Upgrade Your Concrete Today
            </HardCta>
          </div>

          <div className="gsap-reveal">
            <BeforeAfterReveal
              beforeSrc={splitImg.src}
              beforeAlt={splitImg.alt}
              afterSrc={solidHero.src}
              afterAlt={solidHero.alt}
            />
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <QuoteSection defaultFlooringType="Solid Epoxy" />
    </div>
  );
}
