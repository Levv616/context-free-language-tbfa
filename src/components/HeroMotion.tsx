'use client';

import { ReactNode, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface HeroMotionProps {
  children: ReactNode;
  className?: string;
  animateCards?: boolean;
}

export function HeroMotion({ children, className = '', animateCards = false }: HeroMotionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !containerRef.current) return;

      const tl = gsap.timeline();
      const staggerItems = containerRef.current.querySelectorAll('.hero-stagger');
      if (staggerItems.length > 0) {
        tl.from(staggerItems, {
          y: 22,
          opacity: 0,
          duration: 0.52,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }

      if (animateCards) {
        const cards = containerRef.current.querySelectorAll('.hero-card-stagger');
        if (cards.length > 0) {
          tl.from(
            cards,
            {
              y: 28,
              opacity: 0,
              duration: 0.55,
              stagger: 0.15,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            '-=0.18'
          );
        }
      }

      const orbA = containerRef.current.querySelector('.hero-orb-a');
      if (orbA) {
        gsap.to(orbA, {
          x: 28,
          y: 18,
          scale: 1.07,
          duration: 9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      const orbB = containerRef.current.querySelector('.hero-orb-b');
      if (orbB) {
        gsap.to(orbB, {
          x: -24,
          y: -18,
          scale: 1.09,
          duration: 11,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
