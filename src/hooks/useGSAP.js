import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const {
      from = { opacity: 0, y: 60 },
      to = { opacity: 1, y: 0 },
      duration = 0.8,
      delay = 0,
      ease = 'power3.out',
      start = 'top 85%',
      stagger = 0,
      children = null,
    } = options;

    const targets = children ? el.querySelectorAll(children) : el;

    gsap.fromTo(targets, from, {
      ...to,
      duration,
      delay,
      ease,
      stagger: stagger || 0,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return ref;
}

export { gsap, ScrollTrigger };
