import { CheckCircle2, Phone } from 'lucide-react';
import { BRAND_PROFILE, OFFICIAL_LINKS } from '../data/brandData';
import { HardCta } from './HardCta';

export function OwnerFeatureSection() {
  return (
    <section
      id="owner"
      aria-labelledby="owner-heading"
      className="bg-white text-[#0D1520] py-20 md:py-28 border-t border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Verified Square Owner Card / Portrait */}
          <div className="lg:col-span-6 gsap-reveal">
            <figure className="m-0">
              <div className="w-full max-w-[580px] mx-auto overflow-hidden rounded-2xl shadow-[0_24px_60px_-15px_rgba(13,21,32,0.22)] bg-[#0D1520]">
                <img
                  src={BRAND_PROFILE.ownerPhoto.src}
                  alt={BRAND_PROFILE.ownerPhoto.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover block"
                />
              </div>
              <figcaption className="mt-4 text-center lg:text-left text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                {BRAND_PROFILE.ownerPhoto.caption}
              </figcaption>
            </figure>
          </div>

          {/* Direct Owner Credentials & Verified Services */}
          <div className="lg:col-span-6 flex flex-col gap-6 gsap-reveal">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#2563EB]">
              Meet The Master Installer &middot; {BRAND_PROFILE.serviceArea}
            </p>
            <h2
              id="owner-heading"
              className="font-display font-black text-4xl sm:text-5xl lg:text-[3.5rem] uppercase leading-[0.95] tracking-tight"
            >
              Direct Craftsmanship. Backed by Hands-On Pride.
            </h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              When you message or call {BRAND_PROFILE.name}, you work directly with the
              installer behind the work—from planetary concrete grinding and moisture-conscious
              prep to final flake quartz, solid epoxy, and commercial cove base detailing.
            </p>

            {/* Verified Service List from Official Owner Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 border-t border-b border-slate-200">
              {BRAND_PROFILE.verifiedOfferings.map((service) => (
                <div key={service} className="flex items-center gap-2.5 text-sm font-bold text-[#0D1520]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  <span>{service}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <HardCta
                href={OFFICIAL_LINKS.whatsapp}
                external
                tone="cobalt"
                size="lg"
              >
                WhatsApp Free Estimate
              </HardCta>

              <a
                href={OFFICIAL_LINKS.phoneHref}
                className="cta-hard-box bg-[#0D1520] hover:bg-[#1E293B] text-white px-7 py-4 text-sm sm:text-[15px] shadow-[0_12px_28px_-8px_rgba(13,21,32,0.45)]"
              >
                <Phone className="w-4 h-4 text-[#E5C17B] shrink-0" aria-hidden="true" />
                <span>Call {OFFICIAL_LINKS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
