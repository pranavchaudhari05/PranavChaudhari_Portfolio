import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Cpu, MessageSquare, FileSearch, GitBranch } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

gsap.registerPlugin(ScrollTrigger);

function LaptopMockup() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      {/* Laptop base */}
      <div
        style={{
          background: 'linear-gradient(180deg, #1E293B 0%, #0F172A 100%)',
          borderRadius: '12px 12px 0 0',
          padding: '12px',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 0 60px rgba(139,92,246,0.2), 0 40px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* Screen bezel */}
        <div
          style={{
            background: '#050816',
            borderRadius: '6px',
            overflow: 'hidden',
            border: '2px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Title bar */}
          <div
            style={{
              background: '#0B1120',
              padding: '8px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {['#FF5F57', '#FFBD2E', '#28C840'].map((c, i) => (
              <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: c }} />
            ))}
            <div
              style={{
                flex: 1,
                height: '16px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '4px',
                marginLeft: '8px',
                display: 'flex',
                alignItems: 'center',
                paddingLeft: '8px',
              }}
            >
              <span style={{ fontSize: '9px', color: '#475569', fontFamily: 'Inter' }}>
                intellihire.ai/dashboard
              </span>
            </div>
          </div>

          {/* Dashboard content */}
          <div style={{ padding: '12px', minHeight: '280px', display: 'flex', gap: '10px' }}>
            {/* Sidebar */}
            <div
              style={{
                width: '120px',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              {['Dashboard', 'Candidates', 'AI Screen', 'Analytics', 'Reports'].map((item, i) => (
                <div
                  key={item}
                  style={{
                    padding: '6px 8px',
                    borderRadius: '5px',
                    background: i === 0 ? 'rgba(139,92,246,0.2)' : 'transparent',
                    border: i === 0 ? '1px solid rgba(139,92,246,0.3)' : '1px solid transparent',
                    fontSize: '8px',
                    fontFamily: 'Manrope',
                    fontWeight: '600',
                    color: i === 0 ? '#A855F7' : '#475569',
                  }}
                >
                  {item}
                </div>
              ))}
            </div>

            {/* Main content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* Stats row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                {[
                  { label: 'Applications', value: '2,847', color: '#60A5FA' },
                  { label: 'Screened', value: '1,203', color: '#A855F7' },
                  { label: 'Shortlisted', value: '89', color: '#34D399' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      padding: '8px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <div style={{ fontSize: '14px', fontWeight: '800', color: stat.color, fontFamily: 'Space Grotesk' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '7px', color: '#475569', fontFamily: 'Manrope', fontWeight: '600' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Candidate list */}
              {['Ananya S. — 94% Match', 'Rahul V. — 88% Match', 'Priya N. — 82% Match'].map((c, i) => (
                <div
                  key={c}
                  style={{
                    padding: '8px',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: ['#8B5CF6', '#3B82F6', '#A855F7'][i],
                      flexShrink: 0,
                      fontSize: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontWeight: '700',
                    }}
                  >
                    {c[0]}
                  </div>
                  <div style={{ flex: 1, fontSize: '8px', color: '#94A3B8', fontFamily: 'Inter' }}>{c}</div>
                  <div
                    style={{
                      padding: '2px 6px',
                      borderRadius: '999px',
                      background: 'rgba(52,211,153,0.15)',
                      border: '1px solid rgba(52,211,153,0.25)',
                      fontSize: '7px',
                      color: '#34D399',
                      fontFamily: 'Manrope',
                      fontWeight: '700',
                    }}
                  >
                    {['Top Pick', 'Shortlist', 'Review'][i]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Laptop hinge/base */}
      <div
        style={{
          background: 'linear-gradient(180deg, #1E293B, #0F172A)',
          height: '16px',
          borderRadius: '0 0 4px 4px',
          border: '1px solid rgba(255,255,255,0.06)',
          borderTop: 'none',
        }}
      />
      <div
        style={{
          background: '#0B1120',
          height: '8px',
          borderRadius: '0 0 12px 12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}
      />
    </div>
  );
}

export default function FeaturedProject() {
  const sectionRef = useRef(null);
  const laptopRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        laptopRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: laptopRef.current, start: 'top 80%' },
        }
      );
      gsap.fromTo(
        contentRef.current?.children || [],
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: contentRef.current, start: 'top 80%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const features = [
    { icon: <Cpu size={16} />, title: 'ATS Resume Analysis', desc: '94% accuracy NLP parsing' },
    { icon: <MessageSquare size={16} />, title: 'AI Chatbot Screening', desc: 'GPT-4 powered interviews' },
    { icon: <FileSearch size={16} />, title: 'Candidate Ranking', desc: 'ML-based scoring system' },
    { icon: <GitBranch size={16} />, title: 'Real-time Dashboard', desc: 'Live HR analytics' },
  ];

  const techStack = ['React', 'Node.js', 'Python', 'NLP', 'OpenAI', 'MongoDB', 'FastAPI', 'Docker'];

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
        <span className="section-tag">Featured Work</span>
        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '800',
            marginTop: '0.75rem',
            letterSpacing: '-0.02em',
          }}
        >
          IntelliHire <span className="gradient-text">Showcase</span>
        </h2>
      </div>

      <div
        className="glass"
        style={{
          borderRadius: '2rem',
          padding: 'clamp(1.5rem, 4vw, 3rem)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          alignItems: 'center',
        }}
      >
        {/* Laptop mockup */}
        <div ref={laptopRef}>
          <LaptopMockup />
        </div>

        {/* Content */}
        <div ref={contentRef}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 0.9rem',
              borderRadius: '999px',
              background: 'rgba(139,92,246,0.12)',
              border: '1px solid rgba(139,92,246,0.3)',
              fontFamily: 'Manrope, sans-serif',
              fontSize: '0.75rem',
              fontWeight: '700',
              color: '#A855F7',
              marginBottom: '1rem',
            }}
          >
            🏆 Featured Project
          </div>

          <h3
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: '800',
              marginBottom: '1rem',
              color: '#fff',
            }}
          >
            AI-Powered Recruitment Platform
          </h3>

          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.9rem',
              color: '#94A3B8',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
            }}
          >
            IntelliHire revolutionizes the hiring process by combining NLP-powered resume analysis,
            AI chatbot screening, and intelligent candidate ranking — reducing time-to-hire by 70%.
          </p>

          {/* Features */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.75rem',
              marginBottom: '1.5rem',
            }}
          >
            {features.map((f) => (
              <div
                key={f.title}
                style={{
                  padding: '0.75rem',
                  borderRadius: '0.75rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex',
                  gap: '0.6rem',
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ color: '#8B5CF6', marginTop: '1px', flexShrink: 0 }}>{f.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Space Grotesk', fontWeight: '700', fontSize: '0.82rem', color: '#E2E8F0' }}>
                    {f.title}
                  </div>
                  <div style={{ fontFamily: 'Inter', fontSize: '0.75rem', color: '#64748B', marginTop: '0.1rem' }}>
                    {f.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tech stack */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontSize: '0.75rem',
                fontWeight: '700',
                color: '#64748B',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '0.6rem',
              }}
            >
              Tech Stack
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {techStack.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: '0.25rem 0.65rem',
                    borderRadius: '999px',
                    background: 'rgba(139,92,246,0.1)',
                    border: '1px solid rgba(139,92,246,0.2)',
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    color: '#A78BFA',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/pranavchaudhari/intellihire"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <button
                className="btn-secondary"
                style={{
                  padding: '0.65rem 1.3rem',
                  borderRadius: '0.6rem',
                  color: '#CBD5E1',
                  fontSize: '0.85rem',
                  cursor: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                  <GithubIcon size={15} /> GitHub
              </button>
            </a>
            <a
              href="https://intellihire.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <button
                className="btn-primary"
                style={{
                  padding: '0.65rem 1.3rem',
                  borderRadius: '0.6rem',
                  border: 'none',
                  color: '#fff',
                  fontSize: '0.85rem',
                  cursor: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ExternalLink size={15} /> Live Preview
                </span>
              </button>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #featured .glass > div[style*="grid"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
