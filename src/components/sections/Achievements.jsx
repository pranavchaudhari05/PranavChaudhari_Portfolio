import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { achievements, certificates } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({ target, suffix, isVisible }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!isVisible || started.current) return;
    started.current = true;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      ease: 'power2.out',
      onUpdate() {
        setCount(Math.round(obj.val));
      },
    });
  }, [isVisible, target]);

  return (
    <span>
      {count}{suffix}
    </span>
  );
}

export default function Achievements() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => setVisible(true),
      });

      gsap.fromTo(
        '.achievement-card',
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.cert-card',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cert-card',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="section-tag">Recognition</span>
        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '800',
            marginTop: '0.75rem',
            letterSpacing: '-0.02em',
          }}
        >
          Achievements &amp; <span className="gradient-text">Certifications</span>
        </h2>
      </div>

      {/* Stats counters */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '4rem',
        }}
      >
        {achievements.map((ach) => (
          <div
            key={ach.label}
            className="achievement-card glass"
            style={{
              borderRadius: '1.5rem',
              padding: '2rem',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 40px rgba(139,92,246,0.2)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{ach.icon}</div>
            <div
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '3rem',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #60A5FA, #A855F7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1,
                marginBottom: '0.5rem',
              }}
            >
              <AnimatedCounter target={ach.value} suffix={ach.suffix} isVisible={visible} />
            </div>
            <div
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontSize: '0.85rem',
                fontWeight: '600',
                color: '#64748B',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {ach.label}
            </div>
          </div>
        ))}
      </div>

      {/* Certificates */}
      <div>
        <h3
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.3rem',
            fontWeight: '700',
            marginBottom: '1.5rem',
            color: '#E2E8F0',
          }}
        >
          🎓 Certifications
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1rem',
          }}
        >
          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="cert-card glass"
              style={{
                borderRadius: '1rem',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(96,165,250,0.25)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(96,165,250,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, rgba(37,99,235,0.3), rgba(139,92,246,0.3))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  flexShrink: 0,
                }}
              >
                🏅
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                    color: '#E2E8F0',
                  }}
                >
                  {cert.title}
                </div>
                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.78rem',
                    color: '#64748B',
                    marginTop: '0.15rem',
                  }}
                >
                  {cert.issuer} · {cert.year}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
