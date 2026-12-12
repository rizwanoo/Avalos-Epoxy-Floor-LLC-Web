import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { PageRoute } from '../data/brandData';
import { AvalosLogo } from './AvalosLogo';
import { HardCta } from './HardCta';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  hasHeroBackdrop?: boolean;
}

export function Navbar({
  currentRoute,
  onNavigate,
  hasHeroBackdrop = true,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'flake' | 'solid' | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = hasHeroBackdrop && !scrolled && !mobileOpen;

  const scheduleClose = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 160);
  };

  const cancelClose = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#0D1520]/80 via-[#0D1520]/35 to-transparent text-white'
          : 'bg-white/95 backdrop-blur-xl text-[#0D1520] border-b border-slate-200/80 shadow-[0_8px_30px_rgba(13,21,32,0.06)]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 md:h-24 flex items-center justify-between gap-8">
        {/* Zone 1: Upgraded Large 2027 Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] shrink-0"
          aria-label="Avalos Epoxy Floor Home"
        >
          <AvalosLogo tone={isTransparent ? 'light' : 'dark'} size="nav" />
        </a>

        {/* Zone 2: Single-line Dedicated Page Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[13px] font-bold tracking-[0.06em] uppercase"
        >
          <a
            href="/"
            data-active={currentRoute === '/'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB]"
          >
            Home
          </a>

          {/* Flake Quartz Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu('flake');
            }}
            onMouseLeave={scheduleClose}
          >
            <a
              href="/flake-quartz"
              data-active={currentRoute === '/flake-quartz'}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/flake-quartz');
              }}
              aria-expanded={openMenu === 'flake'}
              className="nav-link-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB]"
            >
              <span>Flake Quartz</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </a>

            {openMenu === 'flake' && (
              <div
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className="absolute left-0 top-full pt-2 w-64 z-50"
              >
                <div className="bg-white text-[#0D1520] border border-slate-200 rounded-2xl py-3 px-4 flex flex-col gap-1 shadow-xl">
                  <a
                    href="/flake-quartz"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/flake-quartz');
                    }}
                    className="py-2 text-xs font-bold tracking-wider uppercase hover:text-[#2563EB] whitespace-nowrap"
                  >
                    Flake Quartz Overview
                  </a>
                  <a
                    href="/flake-quartz#applications"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/flake-quartz', 'applications');
                    }}
                    className="py-2 text-xs font-semibold tracking-wide text-[#64748B] hover:text-[#2563EB] whitespace-nowrap"
                  >
                    Garage &amp; Residential Finishes
                  </a>
                  <a
                    href="/flake-quartz#process"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/flake-quartz', 'process');
                    }}
                    className="py-2 text-xs font-semibold tracking-wide text-[#64748B] hover:text-[#2563EB] whitespace-nowrap"
                  >
                    Surface Prep &amp; Broadcast
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Solid Epoxy Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu('solid');
            }}
            onMouseLeave={scheduleClose}
          >
            <a
              href="/solid-epoxy"
              data-active={currentRoute === '/solid-epoxy'}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/solid-epoxy');
              }}
              aria-expanded={openMenu === 'solid'}
              className="nav-link-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB]"
            >
              <span>Solid Epoxy</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </a>

            {openMenu === 'solid' && (
              <div
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className="absolute left-0 top-full pt-2 w-64 z-50"
              >
                <div className="bg-white text-[#0D1520] border border-slate-200 rounded-2xl py-3 px-4 flex flex-col gap-1 shadow-xl">
                  <a
                    href="/solid-epoxy"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/solid-epoxy');
                    }}
                    className="py-2 text-xs font-bold tracking-wider uppercase hover:text-[#2563EB] whitespace-nowrap"
                  >
                    Solid Epoxy Overview
                  </a>
                  <a
                    href="/solid-epoxy#spaces"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/solid-epoxy', 'spaces');
                    }}
                    className="py-2 text-xs font-semibold tracking-wide text-[#64748B] hover:text-[#2563EB] whitespace-nowrap"
                  >
                    Modern Garages &amp; Showrooms
                  </a>
                  <a
                    href="/solid-epoxy#transformation"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/solid-epoxy', 'transformation');
                    }}
                    className="py-2 text-xs font-semibold tracking-wide text-[#64748B] hover:text-[#2563EB] whitespace-nowrap"
                  >
                    Concrete Transformation
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="/our-work"
            data-active={currentRoute === '/our-work'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/our-work');
            }}
            className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB]"
          >
            Our Work
          </a>

          <a
            href="/about"
            data-active={currentRoute === '/about'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB]"
          >
            About
          </a>

          <a
            href="/contact"
            data-active={currentRoute === '/contact'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="nav-link-underline whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB]"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Hard Rounded Primary Action */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:block">
            <HardCta
              tone={isTransparent ? 'gold' : 'cobalt'}
              size="sm"
              onClick={() => handleLinkClick('/contact')}
            >
              Get Free Quote
            </HardCta>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 border border-current/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#0D1520] border-t border-slate-200 px-6 py-8 flex flex-col gap-2 shadow-2xl">
          {[
            { label: 'Home', route: '/' as PageRoute },
            { label: 'Flake Quartz', route: '/flake-quartz' as PageRoute },
            { label: 'Solid Epoxy', route: '/solid-epoxy' as PageRoute },
            { label: 'Our Work', route: '/our-work' as PageRoute },
            { label: 'About', route: '/about' as PageRoute },
            { label: 'Contact', route: '/contact' as PageRoute },
          ].map((item) => (
            <a
              key={item.label}
              href={item.route}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.route);
              }}
              className="py-3 text-lg font-display font-extrabold uppercase tracking-tight border-b border-slate-200 hover:text-[#2563EB]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-5">
            <HardCta
              tone="cobalt"
              size="lg"
              className="w-full"
              onClick={() => handleLinkClick('/contact')}
            >
              Get Your Free Quote
            </HardCta>
          </div>
        </div>
      )}
    </header>
  );
}
