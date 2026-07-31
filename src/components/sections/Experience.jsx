import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar } from 'lucide-react';
import { experience } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the timeline line drawing
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power2.out',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 80%',
          },
        }
      );

      // Animate each card
      itemsRef.current.forEach((item, i) => {
        if (!item) return;
        gsap.fromTo(
          item,
          {
            opacity: 0,
            x: i % 2 === 0 ? -60 : 60,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        maxWidth: '1000px',
        margin: '0 auto',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <span className="section-tag">My Journey</span>
        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '800',
            marginTop: '0.75rem',
            letterSpacing: '-0.02em',
          }}
        >
          Work <span className="gradient-text">Experience</span>
        </h2>
      </div>

      {/* Timeline container */}
      <div style={{ position: 'relative' }}>
        {/* Center line */}
        <div
          ref={lineRef}
          className="timeline-line"
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(to bottom, transparent, #8B5CF6 15%, #60A5FA 85%, transparent)',
            transform: 'translateX(-50%)',
          }}
        />

        {/* Timeline items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {experience.map((exp, i) => (
            <div
              key={exp.id}
              ref={(el) => (itemsRef.current[i] = el)}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 60px 1fr',
                alignItems: 'center',
                gap: '0',
              }}
            >
              {/* Left content (even) or empty (odd) */}
              <div style={{ padding: '0 2rem 0 0', display: 'flex', justifyContent: 'flex-end' }}>
                {i % 2 === 0 && <TimelineCard exp={exp} align="right" />}
              </div>

              {/* Center dot */}
              <div style={{ display: 'flex', justifyContent: 'center', zIndex: 1 }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #8B5CF6, #2563EB)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(139,92,246,0.4)',
                    flexShrink: 0,
                  }}
                >
                  <Briefcase size={16} color="#fff" />
                </div>
              </div>

              {/* Right content (odd) or empty (even) */}
              <div style={{ padding: '0 0 0 2rem' }}>
                {i % 2 === 1 && <TimelineCard exp={exp} align="left" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #experience [style*="grid-template-columns: 1fr 60px 1fr"] {
            grid-template-columns: 60px 1fr !important;
          }
          #experience [style*="padding: 0 2rem 0 0"] {
            display: none !important;
          }
          #experience [style*="padding: 0 0 0 2rem"] {
            padding: 0 0 0 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}

function TimelineCard({ exp, align }) {
  return (
    <div
      className="glass"
      style={{
        borderRadius: '1.25rem',
        padding: '1.5rem',
        maxWidth: '400px',
        width: '100%',
        transition: 'all 0.3s ease',
        textAlign: align === 'right' ? 'right' : 'left',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 0 30px rgba(139,92,246,0.15)';
        e.currentTarget.style.borderColor = 'rgba(139,92,246,0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.25rem 0.65rem',
          borderRadius: '999px',
          background: 'rgba(139,92,246,0.12)',
          border: '1px solid rgba(139,92,246,0.25)',
          fontFamily: 'Manrope, sans-serif',
          fontSize: '0.7rem',
          fontWeight: '700',
          color: '#A855F7',
          marginBottom: '0.75rem',
        }}
      >
        <Calendar size={10} /> {exp.type}
      </div>

      <h3
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: '700',
          fontSize: '1.05rem',
          color: '#F1F5F9',
          marginBottom: '0.25rem',
        }}
      >
        {exp.role}
      </h3>

      <div
        style={{
          fontFamily: 'Manrope, sans-serif',
          fontWeight: '600',
          fontSize: '0.85rem',
          color: '#60A5FA',
          marginBottom: '0.25rem',
        }}
      >
        {exp.company}
      </div>

      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.78rem',
          color: '#475569',
          marginBottom: '0.75rem',
        }}
      >
        {exp.duration}
      </div>

      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.85rem',
          color: '#94A3B8',
          lineHeight: 1.7,
          marginBottom: '1rem',
        }}
      >
        {exp.description}
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.35rem',
          justifyContent: align === 'right' ? 'flex-end' : 'flex-start',
        }}
      >
        {exp.skills.map((s) => (
          <span
            key={s}
            style={{
              padding: '0.2rem 0.55rem',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              fontFamily: 'Manrope, sans-serif',
              fontSize: '0.68rem',
              fontWeight: '700',
              color: '#94A3B8',
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
