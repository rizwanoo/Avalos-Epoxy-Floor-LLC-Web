import { BRAND_PROFILE, OFFICIAL_LINKS, type PageRoute } from '../data/brandData';
import { AvalosLogo } from './AvalosLogo';
import { HardCta } from './HardCta';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0D1520] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="Avalos Epoxy Floor Home"
            >
              <AvalosLogo tone="light" size="footer" />
            </a>
            <p className="text-slate-300 text-base leading-relaxed max-w-md">
              Professional epoxy flake quartz and solid epoxy flooring installations in{' '}
              {BRAND_PROFILE.serviceArea}, engineered for garages, residences, and
              commercial interiors.
            </p>
            <HardCta href={OFFICIAL_LINKS.whatsapp} external tone="gold" size="lg">
              Message Avalos on WhatsApp
            </HardCta>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h2 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#E5C17B] mb-2">
              Flooring Systems
            </h2>
            {[
              { label: 'Home', route: '/' as PageRoute },
              { label: 'Flake Quartz Flooring', route: '/flake-quartz' as PageRoute },
              { label: 'Solid Epoxy Flooring', route: '/solid-epoxy' as PageRoute },
              { label: 'Our Work & Videos', route: '/our-work' as PageRoute },
              { label: 'About Avalos', route: '/about' as PageRoute },
              { label: 'Contact & Free Quote', route: '/contact' as PageRoute },
            ].map((item) => (
              <a
                key={item.label}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className="text-sm font-semibold text-slate-200 hover:text-[#E5C17B] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Official Channels Column */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h2 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#E5C17B] mb-2">
              Official Channels
            </h2>
            <a
              href={OFFICIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-slate-200 hover:text-[#E5C17B] transition-colors py-1"
            >
              WhatsApp Business &mdash; Direct Project Quotes
            </a>
            <a
              href={OFFICIAL_LINKS.phoneHref}
              className="text-sm font-semibold text-slate-200 hover:text-[#E5C17B] transition-colors py-1"
            >
              Phone / Free Estimate &mdash; {OFFICIAL_LINKS.phoneDisplay}
            </a>
            <a
              href={OFFICIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-slate-200 hover:text-[#E5C17B] transition-colors py-1"
            >
              Instagram &mdash; {BRAND_PROFILE.instagramHandle}
            </a>
            <a
              href={OFFICIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-slate-200 hover:text-[#E5C17B] transition-colors py-1"
            >
              Facebook &mdash; Avalos Epoxy Floor
            </a>
            <a
              href={OFFICIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-slate-200 hover:text-[#E5C17B] transition-colors py-1"
            >
              TikTok &mdash; {BRAND_PROFILE.tiktokHandle}
            </a>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Primary WhatsApp enquiry prompt: &ldquo;{BRAND_PROFILE.whatsappPrompt}&rdquo;
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_PROFILE.legalName} &middot;{' '}
            {BRAND_PROFILE.serviceArea}
          </p>
          <p>
            Epoxy Flake Quartz &middot; Solid Epoxy &middot; One-Day Installation Options
          </p>
        </div>
      </div>
    </footer>
  );
}
