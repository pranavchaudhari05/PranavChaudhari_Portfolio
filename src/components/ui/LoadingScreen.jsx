import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function LoadingScreen({ onComplete }) {
  const screenRef = useRef(null);
  const barRef = useRef(null);
  const percentRef = useRef(null);
  const logoRef = useRef(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate logo in
    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.5, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'back.out(1.7)' }
    );

    // Count progress
    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate() {
        const v = Math.round(obj.val);
        setPercent(v);
        if (barRef.current) {
          barRef.current.style.width = `${v}%`;
        }
      },
    }, '-=0.2');

    // Fade out
    tl.to(screenRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: () => {
        if (onComplete) onComplete();
        if (screenRef.current) screenRef.current.style.display = 'none';
      },
    }, '+=0.3');

    return () => tl.kill();
  }, []);

  return (
    <div ref={screenRef} className="loading-screen">
      {/* Radial gradient backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Logo */}
      <div ref={logoRef} style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #2563EB, #8B5CF6, #A855F7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            boxShadow: '0 0 40px rgba(139,92,246,0.4)',
            fontSize: '1.8rem',
            fontWeight: '800',
            fontFamily: 'Space Grotesk, sans-serif',
            color: '#fff',
          }}
        >
          PC
        </div>
        <div
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.1rem',
            fontWeight: '600',
            color: '#CBD5E1',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          Pranav Chaudhari
        </div>
        <div
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '0.75rem',
            color: '#8B5CF6',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginTop: '0.3rem',
          }}
        >
          AI Engineer · Full Stack Developer
        </div>
      </div>

      {/* Loading bar */}
      <div className="loading-bar">
        <div
          ref={barRef}
          className="loading-bar-fill"
          style={{ width: '0%' }}
        />
      </div>

      {/* Percentage */}
      <div
        style={{
          marginTop: '1rem',
          fontFamily: 'Manrope, sans-serif',
          fontSize: '0.8rem',
          color: '#60A5FA',
          letterSpacing: '0.1em',
        }}
      >
        {percent}%
      </div>
    </div>
  );
}
