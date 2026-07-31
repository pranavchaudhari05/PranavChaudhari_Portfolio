import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { personalInfo, navLinks } from '@/data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        position: 'relative',
        padding: '4rem 2rem 2rem',
        overflow: 'hidden',
      }}
    >
      {/* Gradient top border */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '1px',
          background:
            'linear-gradient(90deg, transparent, #8B5CF6, #60A5FA, #A855F7, transparent)',
          opacity: 0.5,
        }}
      />

      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '200px',
          background:
            'radial-gradient(ellipse at center, rgba(139,92,246,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: '2rem',
            marginBottom: '3rem',
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '1.5rem',
                fontWeight: '800',
                marginBottom: '0.5rem',
              }}
            >
              <span className="gradient-text">Pranav</span>
              <span style={{ color: '#fff' }}> Chaudhari</span>
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.85rem',
                color: '#475569',
                lineHeight: 1.6,
                maxWidth: '280px',
              }}
            >
              AI Engineer & Full Stack Developer building the future, one commit at a time.
            </div>
          </div>

          {/* Nav links */}
          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'none',
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: '600',
                  fontSize: '0.82rem',
                  color: '#64748B',
                  padding: '0.25rem 0.5rem',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#60A5FA'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#64748B'; }}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Social links */}
          <div
            style={{
              display: 'flex',
              gap: '0.75rem',
              justifyContent: 'flex-end',
            }}
          >
            {[
              { icon: <GithubIcon size={18} />, href: personalInfo.github },
              { icon: <LinkedinIcon size={18} />, href: personalInfo.linkedin },
              { icon: <Mail size={18} />, href: `mailto:${personalInfo.email}` },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#64748B',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(139,92,246,0.12)';
                  e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
                  e.currentTarget.style.color = '#A855F7';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  e.currentTarget.style.color = '#64748B';
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            paddingTop: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              color: '#334155',
            }}
          >
            © {year} Pranav Chaudhari. All rights reserved.
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              color: '#334155',
            }}
          >
            Built with{' '}
            <span style={{ color: '#8B5CF6' }}>React</span> +{' '}
            <span style={{ color: '#60A5FA' }}>Three.js</span> +{' '}
            <span style={{ color: '#A855F7' }}>GSAP</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .footer-grid > div:last-child {
            justify-content: center !important;
          }
          .footer-grid > nav {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
}
