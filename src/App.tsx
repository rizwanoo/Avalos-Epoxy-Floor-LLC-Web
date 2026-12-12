import { useCallback, useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PAGE_SEO, type PageRoute } from './data/brandData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FlakeQuartzPage } from './pages/FlakeQuartzPage';
import { HomePage } from './pages/HomePage';
import { OurWorkPage } from './pages/OurWorkPage';
import { SolidEpoxyPage } from './pages/SolidEpoxyPage';

function normalizeRoute(pathname: string): PageRoute {
  if (pathname === '/flake-quartz') return '/flake-quartz';
  if (pathname === '/solid-epoxy') return '/solid-epoxy';
  if (pathname === '/our-work') return '/our-work';
  if (pathname === '/about') return '/about';
  if (pathname === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[route];
    document.title = seo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [route]);

  const handleNavigate = useCallback((nextRoute: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setRoute(nextRoute);

    window.setTimeout(() => {
      if (hash) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#0D1520]">
      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        hasHeroBackdrop={true}
      />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={handleNavigate} />}
        {route === '/flake-quartz' && (
          <FlakeQuartzPage onNavigate={handleNavigate} />
        )}
        {route === '/solid-epoxy' && (
          <SolidEpoxyPage onNavigate={handleNavigate} />
        )}
        {route === '/our-work' && <OurWorkPage onNavigate={handleNavigate} />}
        {route === '/about' && <AboutPage onNavigate={handleNavigate} />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingWhatsApp />
    </div>
  );
}
