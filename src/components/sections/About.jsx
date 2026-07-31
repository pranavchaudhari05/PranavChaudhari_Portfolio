import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Briefcase, GraduationCap, Zap, Calendar } from 'lucide-react';
import { personalInfo, education, stats } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function InfoChip({ icon, label, value, color }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderRadius: '0.75rem',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `rgba(${color}, 0.08)`;
        e.currentTarget.style.borderColor = `rgba(${color}, 0.25)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          background: `rgba(${color}, 0.15)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: `rgb(${color})`,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '0.7rem',
            fontWeight: '600',
            color: '#64748B',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.9rem',
            fontWeight: '600',
            color: '#E2E8F0',
            marginTop: '0.1rem',
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const avatarRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: cardRef.current, start: 'top 80%' },
        }
      );
      gsap.fromTo(
        avatarRef.current,
        { opacity: 0, scale: 0.8, x: -40 },
        {
          opacity: 1, scale: 1, x: 0, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: avatarRef.current, start: 'top 80%' },
        }
      );
      gsap.fromTo(
        textRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: textRef.current, start: 'top 80%' },
        }
      );
      gsap.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      {/* Section tag */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="section-tag">Who I Am</span>
        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '800',
            marginTop: '0.75rem',
            letterSpacing: '-0.02em',
          }}
        >
          About <span className="gradient-text">Me</span>
        </h2>
      </div>

      {/* Main card */}
      <div
        ref={cardRef}
        className="glass"
        style={{
          borderRadius: '2rem',
          padding: 'clamp(1.5rem, 4vw, 3rem)',
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: '3rem',
          alignItems: 'start',
        }}
      >
        {/* LEFT: Avatar + chips */}
        <div ref={avatarRef} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minWidth: '220px' }}>
          {/* Avatar */}
          <div
            style={{
              width: '160px',
              height: '160px',
              borderRadius: '1.5rem',
              background: 'linear-gradient(135deg, #2563EB 0%, #8B5CF6 50%, #A855F7 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '4rem',
              boxShadow: '0 0 40px rgba(139,92,246,0.4)',
              margin: '0 auto',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: '3px',
                borderRadius: '1.2rem',
                background: '#0B1120',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3.5rem',
              }}
            >
              👨‍💻
            </div>
          </div>

          {/* Info chips */}
          <InfoChip
            icon={<MapPin size={16} />}
            label="Location"
            value={personalInfo.location}
            color="96, 165, 250"
          />
          <InfoChip
            icon={<Zap size={16} />}
            label="Status"
            value={personalInfo.availability}
            color="168, 85, 247"
          />
          <InfoChip
            icon={<Calendar size={16} />}
            label="Experience"
            value="Fresher"
            color="16, 185, 129"
          />
        </div>

        {/* RIGHT: Text content */}
        <div ref={textRef}>
          <h3
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
              fontWeight: '700',
              marginBottom: '1rem',
              color: '#fff',
            }}
          >
            Building{' '}
            <span className="gradient-text">intelligent solutions</span>
            {' '}at the intersection of AI & design
          </h3>

          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.95rem',
              color: '#94A3B8',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}
          >
            I'm a Electronics And Telecommunication Engineer , Pune, driven by a passion for
            building AI-powered applications that make a real impact. My journey spans from
            crafting pixel-perfect frontends to architecting machine learning pipelines.
          </p>

          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.95rem',
              color: '#94A3B8',
              lineHeight: 1.8,
              marginBottom: '2rem',
            }}
          >
            Beyond code, I'm a competitive programmer (solved 600+ LeetCode problems), open-source
            enthusiast. I believe great software is built at the
            intersection of technical excellence and thoughtful design.
          </p>

          {/* Education */}
          <div style={{ marginBottom: '2rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1rem',
              }}
            >
              <GraduationCap size={18} color="#60A5FA" />
              <span
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: '700',
                  fontSize: '0.9rem',
                  color: '#60A5FA',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                Education
              </span>
            </div>
            {education.map((edu, i) => (
              <div
                key={i}
                style={{
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  marginBottom: '0.5rem',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontWeight: '700',
                    fontSize: '0.95rem',
                    color: '#E2E8F0',
                  }}
                >
                  {edu.degree}
                </div>
                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.85rem',
                    color: '#64748B',
                    marginTop: '0.2rem',
                  }}
                >
                  {edu.institution} · {edu.duration} · {edu.grade}
                </div>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div
            ref={statsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
              gap: '1rem',
            }}
          >
            {stats.map(({ label, value, suffix }) => (
              <div
                key={label}
                style={{
                  textAlign: 'center',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  background: 'rgba(139,92,246,0.06)',
                  border: '1px solid rgba(139,92,246,0.15)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '1.8rem',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #60A5FA, #A855F7)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {value}{suffix}
                </div>
                <div
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: '#64748B',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginTop: '0.25rem',
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          #about .glass > div[style*="grid"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
