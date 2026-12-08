'use client';

import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface HeroRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Animates elements marked with `[data-hero-animate]` on mount using
 * GPU-accelerated transform + opacity only, cleaned up via gsap.context().
 */
export function HeroReveal({ children, className }: HeroRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const ctx = gsap.context(() => {
        const targets = container.querySelectorAll('[data-hero-animate]');
        if (!targets.length) return;

        gsap.fromTo(
          targets,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }, container);

      return () => ctx.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerSelector?: string;
}

/**
 * Lightweight IntersectionObserver + GSAP reveal (transform & opacity only).
 * Avoids heavy scroll-scrubbing to preserve Core Web Vitals.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  staggerSelector,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      let hasAnimated = false;
      const ctx = gsap.context(() => {}, el);

      const targets = staggerSelector
        ? Array.from(el.querySelectorAll(staggerSelector))
        : [el];

      if (!targets.length) return;

      gsap.set(targets, { opacity: 0, y: 22 });

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !hasAnimated) {
              hasAnimated = true;
              ctx.add(() => {
                gsap.to(targets, {
                  opacity: 1,
                  y: 0,
                  duration: 0.68,
                  delay,
                  stagger: staggerSelector ? 0.08 : 0,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                });
              });
              observer.disconnect();
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      observer.observe(el);

      return () => {
        observer.disconnect();
        ctx.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
