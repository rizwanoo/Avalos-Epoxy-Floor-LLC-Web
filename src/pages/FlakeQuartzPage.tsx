import { useRef } from 'react';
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

interface FlakeQuartzPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function FlakeQuartzPage({ onNavigate }: FlakeQuartzPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  useCinematicScroll(rootRef, 'flake-quartz');

  const flakeHero = ARCHITECTURAL_VISUALS[1];
  const garageHero = ARCHITECTURAL_VISUALS[0];
  const prepImg = ARCHITECTURAL_VISUALS[4];
  const splitImg = ARCHITECTURAL_VISUALS[5];

  return (
    <div ref={rootRef}>
      {/* HERO */}
      <section className="relative min-h-[84vh] flex items-end bg-[#0D1520] overflow-hidden">
        <img
          src={flakeHero.src}
          alt={flakeHero.alt}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="gsap-parallax absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1520]/90 via-[#0D1520]/45 to-transparent"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16 md:pb-24">
          <p className="gsap-hero-stagger text-xs font-extrabold uppercase tracking-[0.24em] text-[#E5C17B] mb-4">
            System 01 &middot; Decorative Aggregate Surface
          </p>
          <h1 className="gsap-hero-stagger font-display font-black uppercase text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] leading-[0.94] tracking-[-0.03em] max-w-4xl">
            Epoxy Flake Quartz Flooring.
          </h1>
          <p className="gsap-hero-stagger mt-6 text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed">
            Multi-tone mineral quartz and decorative flake finishes built to turn bare
            garage, residential, and commercial concrete into a textured, cohesive surface.
          </p>
          <div className="gsap-hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <HardCta
              href={OFFICIAL_LINKS.whatsapp}
              external
              tone="gold"
              size="lg"
            >
              Get Your Flake Quartz Quote
            </HardCta>
            <HardCta
              tone="glass"
              size="lg"
              onClick={() => onNavigate('/solid-epoxy')}
            >
              Compare Solid Epoxy
            </HardCta>
          </div>
        </div>
      </section>

      {/* APPLICATIONS SPLIT */}
      <section id="applications" className="bg-[#F4F7FA] text-[#0D1520] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-7 gsap-reveal">
              <EditorialImage
                src={garageHero.src}
                alt={garageHero.alt}
                aspectClass="aspect-[16/10] lg:h-full lg:min-h-[460px]"
                caption={garageHero.caption}
                sourceLabel={garageHero.sourceLabel}
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-8 gsap-reveal">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB] mb-3">
                  Garages &middot; Residential &middot; Commercial
                </p>
                <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-[0.95] tracking-tight">
                  Built for Concrete That Works Hard Every Day.
                </h2>
                <p className="mt-5 text-base text-slate-600 leading-relaxed">
                  Flake quartz blends depth, subtle surface texture, and architectural
                  cleanliness. Whether you are upgrading a residential multi-car garage,
                  patio apron, or busy utility room in {BRAND_PROFILE.serviceArea}, the
                  broadcast texture disguises minor slab imperfections while staying
                  effortless to sweep and clean.
                </p>
              </div>

              <div className="divide-y divide-slate-300/80 border-t border-b border-slate-300/80">
                <div className="py-4">
                  <h3 className="font-display font-extrabold text-lg uppercase text-[#0D1520]">
                    Garage Transformations
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Clean perimeter stem-wall detailing and bright flake texture built
                    for daily parking and home workshops.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="font-display font-extrabold text-lg uppercase text-[#0D1520]">
                    Residential &amp; Commercial Floors
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Slip-conscious aggregate texture tailored for entryways, work
                    bays, and commercial corridors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSTALLATION PROCESS */}
      <section id="process" className="bg-white text-[#0D1520] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 gsap-reveal">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B97953] mb-3">
                Craftsmanship Sequence
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-[0.95] tracking-tight">
                Preparation Determines Every Finish.
              </h2>
              <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                {[
                  {
                    step: '01. Mechanical Concrete Grinding',
                    detail:
                      'Diamond grinding opens the concrete profile and removes surface contaminants before coating.',
                  },
                  {
                    step: '02. Base Coat & Flake Quartz Broadcast',
                    detail:
                      'Even application of pigmented resin followed by full decorative flake or quartz aggregate distribution.',
                  },
                  {
                    step: '03. Seamless Protective Topcoat',
                    detail:
                      'Excess flake is scraped clean and sealed under a uniform clear topcoat for lasting brightness.',
                  },
                ].map((stage) => (
                  <div key={stage.step} className="py-5">
                    <h3 className="font-display font-extrabold text-lg uppercase text-[#0D1520]">
                      {stage.step}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <HardCta
                  href={OFFICIAL_LINKS.whatsapp}
                  external
                  tone="cobalt"
                  size="lg"
                >
                  Message Avalos on WhatsApp
                </HardCta>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-10 gsap-reveal">
              <EditorialImage
                src={prepImg.src}
                alt={prepImg.alt}
                aspectClass="aspect-[16/10]"
                caption={prepImg.caption}
                sourceLabel={prepImg.sourceLabel}
              />
              <EditorialImage
                src={splitImg.src}
                alt={splitImg.alt}
                aspectClass="aspect-[16/9]"
                caption="Visual transformation from bare slab concrete to full decorative flake quartz."
                sourceLabel={splitImg.sourceLabel}
              />
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <QuoteSection defaultFlooringType="Flake Quartz" />
    </div>
  );
}
