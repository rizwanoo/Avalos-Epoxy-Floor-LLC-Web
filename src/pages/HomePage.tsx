import { useRef } from 'react';
import { BeforeAfterReveal } from '../components/BeforeAfterReveal';
import { EditorialImage } from '../components/EditorialImage';
import { HardCta } from '../components/HardCta';
import { OwnerFeatureSection } from '../components/OwnerFeatureSection';
import { QuoteSection } from '../components/QuoteSection';
import { VideoShowcase } from '../components/VideoShowcase';
import {
  ARCHITECTURAL_VISUALS,
  BRAND_PROFILE,
  OFFICIAL_LINKS,
  type PageRoute,
} from '../data/brandData';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  useCinematicScroll(rootRef, 'home');

  const heroImg = BRAND_PROFILE.heroVisual;
  const garageAfterImg = ARCHITECTURAL_VISUALS[0];
  const flakeImg = ARCHITECTURAL_VISUALS[1];
  const solidImg = ARCHITECTURAL_VISUALS[2];
  const residentialImg = ARCHITECTURAL_VISUALS[3];
  const prepImg = ARCHITECTURAL_VISUALS[4];
  const splitImg = ARCHITECTURAL_VISUALS[5];

  return (
    <div ref={rootRef}>
      {/* 1. FULL-WIDTH CINEMATIC HERO */}
      <section className="relative min-h-[92vh] lg:min-h-[96vh] flex items-end bg-[#0D1520] overflow-hidden">
        <img
          src={heroImg.src}
          alt={heroImg.alt}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="gsap-parallax absolute inset-0 w-full h-full object-cover object-[72%_20%] md:object-center"
        />

        {/* Measured lower-left architectural scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1520]/90 via-[#0D1520]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D1520]/80 via-[#0D1520]/25 to-transparent"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16 md:pb-24">
          <p className="gsap-hero-stagger text-xs font-extrabold uppercase tracking-[0.24em] text-[#E5C17B] mb-4">
            {BRAND_PROFILE.serviceArea} &middot; Flake Quartz &amp; Solid Epoxy
          </p>

          <h1 className="gsap-hero-stagger font-display font-black uppercase text-white text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.93] tracking-[-0.03em] max-w-4xl">
            Your Floor.
            <br />
            Our Specialty.
            <br />
            Total Transformation.
          </h1>

          <p className="gsap-hero-stagger mt-6 text-base sm:text-lg md:text-xl text-slate-200 max-w-xl leading-relaxed font-normal">
            Professional flake quartz and solid epoxy flooring installations designed to
            transform your space with beautiful finishes and lasting craftsmanship.
          </p>

          <div className="gsap-hero-stagger mt-9 flex flex-wrap items-center gap-4">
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
              See Our Transformations
            </HardCta>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION & CORE CAPABILITIES */}
      <section className="bg-[#F4F7FA] text-[#0D1520] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 gsap-reveal">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB] mb-3">
                Upgrade Your Concrete. Change Your Space.
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-[0.96] tracking-tight">
                Architectural Surfaces Built for Real Living.
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed">
                Serving homeowners, garages, and commercial properties across{' '}
                {BRAND_PROFILE.serviceArea}, {BRAND_PROFILE.name} turns raw concrete
                slabs into seamless, high-impact flooring systems.
              </p>
              <div className="mt-8">
                <HardCta
                  tone="cobalt"
                  size="lg"
                  onClick={() => onNavigate('/', 'quote')}
                >
                  Start Your Floor Transformation
                </HardCta>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-300/80 border-t border-b border-slate-300/80 gsap-reveal">
              {[
                {
                  num: '01.',
                  title: 'Epoxy Flake Quartz Flooring',
                  desc: 'Multi-tone decorative quartz and flake systems delivering textured grip, architectural depth, and bright garage appeal.',
                },
                {
                  num: '02.',
                  title: 'Solid Epoxy Flooring',
                  desc: 'Seamless monolithic color finishes tailored for clean modern garages, contemporary residences, and commercial floors.',
                },
                {
                  num: '03.',
                  title: 'Professional Concrete Preparation',
                  desc: 'Mechanical diamond grinding and thorough slab preparation so every coating bonds cleanly to concrete.',
                },
                {
                  num: '04.',
                  title: 'One-Day Installation Options',
                  desc: 'Fast, streamlined turnaround available on qualifying projects—ask Avalos during your WhatsApp estimate.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-display font-black text-2xl text-[#2563EB] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="sm:col-span-4 font-display font-extrabold text-xl uppercase tracking-tight text-[#0D1520]">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FLAKE QUARTZ FLOORING SHOWCASE */}
      <section className="bg-white text-[#0D1520] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 gsap-reveal">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B97953] mb-3">
                  Signature System &middot; Flake Quartz
                </p>
                <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-[3.5rem] uppercase leading-[0.95] tracking-tight">
                  Epoxy Flake Quartz Built for Depth &amp; Grip.
                </h2>
                <p className="mt-6 text-base md:text-lg text-slate-600 leading-relaxed">
                  Decorative flake quartz transforms dusty concrete into a rich,
                  multi-dimensional surface. Ideal for multi-bay garages, workshops,
                  and high-traffic residential concrete looking for refined texture and
                  effortless upkeep.
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-col items-start gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                  Garage &middot; Residential &middot; Commercial
                </p>
                <HardCta
                  tone="dark"
                  size="lg"
                  onClick={() => onNavigate('/flake-quartz')}
                >
                  Discover Our Flake Quartz Floors
                </HardCta>
              </div>
            </div>

            <div className="lg:col-span-7 gsap-reveal">
              <EditorialImage
                src={flakeImg.src}
                alt={flakeImg.alt}
                aspectClass="aspect-[4/3] lg:h-full lg:min-h-[460px]"
                caption={flakeImg.caption}
                sourceLabel={flakeImg.sourceLabel}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. SOLID EPOXY FLOORING SHOWCASE */}
      <section className="bg-[#0D1520] text-white py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-7 order-2 lg:order-1 gsap-reveal">
              <EditorialImage
                src={solidImg.src}
                alt={solidImg.alt}
                aspectClass="aspect-[16/10] lg:h-full lg:min-h-[460px]"
                caption={solidImg.caption}
                sourceLabel={solidImg.sourceLabel}
                captionTone="light"
              />
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between gap-8 gsap-reveal">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E5C17B] mb-3">
                  Monolithic System &middot; Solid Epoxy
                </p>
                <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-[3.5rem] uppercase leading-[0.95] tracking-tight text-white">
                  Sleek Solid Epoxy. Seamless Reflections.
                </h2>
                <p className="mt-6 text-base md:text-lg text-slate-300 leading-relaxed">
                  Clean, continuous, and modern. Our solid epoxy installations give
                  garages, showrooms, and interior concrete slabs an uncluttered
                  architectural finish that brightens the entire room.
                </p>
              </div>

              <div className="pt-6 border-t border-white/15 flex flex-col items-start gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                  Continuous Surface &middot; Modern Garages &amp; Commercial Spaces
                </p>
                <HardCta
                  tone="gold"
                  size="lg"
                  onClick={() => onNavigate('/solid-epoxy')}
                >
                  Choose Your Epoxy Finish
                </HardCta>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ONE-DAY INSTALLATION MARKETING */}
      <section className="bg-[#FAF8F2] text-[#0D1520] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 gsap-reveal">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB] mb-3">
                Speed Without Shortcuts
              </p>
              <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-[4.25rem] uppercase leading-[0.93] tracking-tight">
                A New Floor.
                <br />
                In As Little As One Day.
              </h2>
              <p className="mt-6 text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
                Ask Avalos about its one-day installation option for qualifying projects.
                After inspecting your concrete slab condition and project location, our
                crew confirms whether your space qualifies for streamlined one-day
                turnaround.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <HardCta
                  href={OFFICIAL_LINKS.whatsapp}
                  external
                  tone="cobalt"
                  size="lg"
                >
                  One Day. A New Floor.
                </HardCta>
                <HardCta
                  tone="dark"
                  size="lg"
                  onClick={() => onNavigate('/flake-quartz', 'process')}
                >
                  See Surface Prep
                </HardCta>
              </div>
            </div>

            <div className="lg:col-span-6 gsap-reveal">
              <EditorialImage
                src={prepImg.src}
                alt={prepImg.alt}
                aspectClass="aspect-[4/3]"
                caption={prepImg.caption}
                sourceLabel={prepImg.sourceLabel}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. BEFORE & AFTER TRANSFORMATION REVEAL */}
      <section className="bg-white text-[#0D1520] py-20 md:py-28 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 gsap-reveal">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB] mb-3">
                Concrete Transformation
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-[0.96] tracking-tight">
                From Bare Dusty Slab to Finished Epoxy.
              </h2>
            </div>
            <HardCta
              href={OFFICIAL_LINKS.whatsapp}
              external
              tone="cobalt"
              size="lg"
            >
              Let&rsquo;s Transform Your Garage
            </HardCta>
          </div>

          <div className="gsap-reveal">
            <BeforeAfterReveal
              beforeSrc={splitImg.src}
              beforeAlt={splitImg.alt}
              afterSrc={garageAfterImg.src}
              afterAlt={garageAfterImg.alt}
            />
          </div>
        </div>
      </section>

      {/* 7. OWNER SPOTLIGHT & VERIFIED CREDENTIALS */}
      <OwnerFeatureSection />

      {/* 8. OFFICIAL VIDEO SHOWCASE (TIKTOK, FACEBOOK, INSTAGRAM) */}
      <VideoShowcase />

      {/* 9. RESIDENTIAL & COMMERCIAL SHOWCASE */}
      <section className="bg-[#F4F7FA] text-[#0D1520] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-7 gsap-reveal">
              <EditorialImage
                src={residentialImg.src}
                alt={residentialImg.alt}
                aspectClass="aspect-[4/3] lg:h-full lg:min-h-[460px]"
                caption={residentialImg.caption}
                sourceLabel={residentialImg.sourceLabel}
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-8 gsap-reveal">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B97953] mb-3">
                  Why Choose Avalos Epoxy Floor
                </p>
                <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-[0.96] tracking-tight">
                  Garages, Residences &amp; Commercial Kitchens.
                </h2>
                <p className="mt-5 text-base text-slate-600 leading-relaxed">
                  From residential two-car garages and concrete polishing to certified
                  cove base and commercial kitchens across {BRAND_PROFILE.serviceArea},
                  every floor receives thorough mechanical preparation and clean detailing.
                </p>

                <ul className="mt-6 space-y-3 text-sm font-bold text-[#0D1520]">
                  <li>&mdash; Epoxy Flake, Quartz &amp; Solid Epoxy Systems</li>
                  <li>&mdash; Concrete Polishing, Grinder &amp; Sealer Work</li>
                  <li>&mdash; Industrial &amp; Commercial Kitchen Cove Base</li>
                  <li>&mdash; Direct Estimates: {OFFICIAL_LINKS.phoneDisplay} &amp; WhatsApp</li>
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-300/70 flex flex-wrap items-center gap-4">
                <HardCta
                  tone="cobalt"
                  size="lg"
                  onClick={() => onNavigate('/our-work')}
                >
                  Explore Portfolio &amp; Reels
                </HardCta>
                <HardCta
                  href={OFFICIAL_LINKS.instagram}
                  external
                  tone="dark"
                  size="lg"
                >
                  Instagram {BRAND_PROFILE.instagramHandle}
                </HardCta>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. QUOTE & DIRECT WHATSAPP CONVERSION */}
      <QuoteSection />
    </div>
  );
}
