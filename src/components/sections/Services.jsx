import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current?.children || [],
        { opacity: 0, y: 50, rotateX: 15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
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
        <span className="section-tag">What I Offer</span>
        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '800',
            marginTop: '0.75rem',
            letterSpacing: '-0.02em',
          }}
        >
          My <span className="gradient-text">Services</span>
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '1rem',
            color: '#64748B',
            marginTop: '1rem',
            maxWidth: '500px',
            margin: '1rem auto 0',
          }}
        >
          From concept to deployment — I deliver end-to-end solutions that drive impact.
        </p>
      </div>

      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
          perspective: '1000px',
        }}
      >
        {services.map((service, i) => (
          <div
            key={service.title}
            className="glass"
            style={{
              borderRadius: '1.5rem',
              padding: '2rem',
              transition: 'all 0.4s ease',
              cursor: 'none',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, {
                y: -6,
                boxShadow: `0 20px 50px ${service.color}20`,
                borderColor: `${service.color}30`,
                duration: 0.3,
              });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, {
                y: 0,
                boxShadow: 'none',
                borderColor: 'rgba(255,255,255,0.08)',
                duration: 0.4,
              });
            }}
          >
            {/* Background glow */}
            <div
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: `${service.color}10`,
                pointerEvents: 'none',
              }}
            />

            {/* Icon */}
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                background: `${service.color}15`,
                border: `1px solid ${service.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                marginBottom: '1.25rem',
              }}
            >
              {service.icon}
            </div>

            <h3
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: '700',
                fontSize: '1.05rem',
                color: '#F1F5F9',
                marginBottom: '0.75rem',
              }}
            >
              {service.title}
            </h3>

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.88rem',
                color: '#64748B',
                lineHeight: 1.75,
              }}
            >
              {service.description}
            </p>

            {/* Bottom accent bar */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
                opacity: 0.4,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
