import { useRef, useState } from 'react';
import { BeforeAfterReveal } from '../components/BeforeAfterReveal';
import { EditorialImage } from '../components/EditorialImage';
import { HardCta } from '../components/HardCta';
import { VideoShowcase } from '../components/VideoShowcase';
import {
  ARCHITECTURAL_VISUALS,
  OFFICIAL_LINKS,
  type ArchitecturalVisual,
  type PageRoute,
} from '../data/brandData';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

interface OurWorkPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

type CategoryFilter = 'All' | ArchitecturalVisual['category'];

const FILTER_OPTIONS: CategoryFilter[] = [
  'All',
  'Garage Transformations',
  'Flake Quartz',
  'Solid Epoxy',
  'Residential',
  'Installation Process',
];

export function OurWorkPage({ onNavigate }: OurWorkPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  useCinematicScroll(rootRef, 'our-work');

  const filteredVisuals =
    activeCategory === 'All'
      ? ARCHITECTURAL_VISUALS
      : ARCHITECTURAL_VISUALS.filter((item) => item.category === activeCategory);

  const heroImg = ARCHITECTURAL_VISUALS[0];
  const splitImg = ARCHITECTURAL_VISUALS[5];

  return (
    <div ref={rootRef}>
      {/* HEADER BAND — PURELY WORK & TRANSFORMATIONS */}
      <section className="bg-[#0D1520] text-white pt-36 pb-20 md:pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="gsap-hero-stagger text-xs font-extrabold uppercase tracking-[0.24em] text-[#E5C17B] mb-4">
            Our Work &middot; Project Videos &amp; Floor Portfolio
          </p>
          <h1 className="gsap-hero-stagger font-display font-black uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] leading-[0.94] tracking-[-0.03em] max-w-4xl">
            Floor Transformations &amp; Official Video Showcase.
          </h1>
          <p className="gsap-hero-stagger mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
            Watch live jobsite installations on TikTok, Facebook, and Instagram, and
            explore curated epoxy flake quartz and solid epoxy finish studies.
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
              onClick={() => onNavigate('/contact')}
            >
              Go To Contact Form
            </HardCta>
          </div>
        </div>
      </section>

      {/* OFFICIAL VIDEO THEATER */}
      <VideoShowcase />

      {/* OPEN ARCHITECTURAL GALLERY */}
      <section className="bg-[#F4F7FA] text-[#0D1520] py-20 md:py-28 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-300/70">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB] mb-2">
                Conceptual Architectural Studies
              </p>
              <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight">
                Curated Finish Showcase
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTER_OPTIONS.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                    activeCategory === category
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-200 hover:text-[#0D1520]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 space-y-20 md:space-y-28">
            {filteredVisuals.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={item.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center gsap-reveal"
                >
                  <div
                    className={`lg:col-span-8 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <EditorialImage
                      src={item.src}
                      alt={item.alt}
                      aspectClass="aspect-[16/10]"
                      sourceLabel={item.sourceLabel}
                    />
                  </div>

                  <div
                    className={`lg:col-span-4 flex flex-col items-start gap-4 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B97953]">
                      {item.category}
                    </span>
                    <h3 className="font-display font-black text-3xl sm:text-4xl uppercase leading-[0.96] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed">
                      {item.caption}
                    </p>
                    <div className="pt-2">
                      <HardCta
                        href={OFFICIAL_LINKS.whatsapp}
                        external
                        tone="cobalt"
                        size="md"
                      >
                        Request This Finish
                      </HardCta>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER INTERACTIVE COMPARISON */}
      <section className="bg-white text-[#0D1520] py-20 md:py-28 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 gsap-reveal">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB] mb-2">
                Transformation Study
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight">
                Before &amp; After Concrete Upgrade
              </h2>
            </div>
            <HardCta
              href={OFFICIAL_LINKS.whatsapp}
              external
              tone="cobalt"
              size="lg"
            >
              Transform Your Floor Now
            </HardCta>
          </div>

          <BeforeAfterReveal
            beforeSrc={splitImg.src}
            beforeAlt={splitImg.alt}
            afterSrc={heroImg.src}
            afterAlt={heroImg.alt}
          />
        </div>
      </section>
    </div>
  );
}
