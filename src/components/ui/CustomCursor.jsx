import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const dot = dotRef.current;
    const ringEl = ringRef.current;

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.08,
        ease: 'power3.out',
      });
      gsap.to(ringEl, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: 'power3.out',
      });
    };

    const onEnter = () => {
      ringEl.classList.add('expanded');
      gsap.to(dot, { scale: 0.3, duration: 0.2 });
    };

    const onLeave = () => {
      ringEl.classList.remove('expanded');
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    document.addEventListener('mousemove', onMove);

    // Expand on interactive elements
    const hoverEls = document.querySelectorAll(
      'a, button, [data-cursor="hover"], .skill-card, .project-card, .nav-link'
    );
    hoverEls.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    // Re-query on DOM changes (MutationObserver)
    const observer = new MutationObserver(() => {
      const newEls = document.querySelectorAll(
        'a, button, [data-cursor="hover"], .skill-card, .project-card, .nav-link'
      );
      newEls.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
