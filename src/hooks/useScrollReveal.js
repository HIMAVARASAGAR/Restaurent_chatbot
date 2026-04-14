import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates children with a staggered fade-up on scroll entry.
 * @param {string} selector  - CSS selector of children to animate
 * @param {object} opts      - gsap.fromTo vars override
 */
export function useScrollReveal(selector = '[data-reveal]', opts = {}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = containerRef.current?.querySelectorAll(selector);
      if (!els?.length) return;

      gsap.fromTo(
        els,
        { opacity: 0, y: 48, ...opts.from },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
          ...opts.to,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return containerRef;
}
