import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, type RefObject } from 'react';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicScroll(containerRef: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const heroItems = root.querySelectorAll('.gsap-hero-stagger');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const reveals = root.querySelectorAll('.gsap-reveal');
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      const parallaxEls = root.querySelectorAll('.gsap-parallax');
      parallaxEls.forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 4,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [containerRef, key]);
}
