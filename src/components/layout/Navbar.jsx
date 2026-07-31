import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const nav = navRef.current;

    // Initial animation
    gsap.fromTo(
      nav,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 2.8, ease: 'power3.out' }
    );

    // Scroll listener
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active link detection
      navLinks.forEach(({ href }) => {
        const el = document.querySelector(href);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(href);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setActive(href);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: 'fixed',
          top: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9000,
          width: 'min(900px, calc(100% - 2rem))',
          padding: '0.75rem 1.5rem',
          borderRadius: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'all 0.4s ease',
          background: scrolled
            ? 'rgba(5, 8, 22, 0.85)'
            : 'rgba(5, 8, 22, 0.5)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: scrolled
            ? '0 8px 32px rgba(0,0,0,0.4)'
            : '0 4px 16px rgba(0,0,0,0.2)',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => handleNavClick('#home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            background: 'none',
            border: 'none',
            cursor: 'none',
          }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #2563EB, #8B5CF6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.85rem',
              fontWeight: '800',
              fontFamily: 'Space Grotesk, sans-serif',
              color: '#fff',
              boxShadow: '0 0 16px rgba(139,92,246,0.3)',
            }}
          >
            PC
          </div>
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: '700',
              fontSize: '0.95rem',
              color: '#fff',
            }}
          >
            Pranav<span style={{ color: '#8B5CF6' }}>.</span>
          </span>
        </button>

        {/* Desktop links */}
        <ul
          style={{
            display: 'flex',
            gap: '0.25rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
          className="hidden-mobile"
        >
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => handleNavClick(href)}
                className="nav-link"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'none',
                  padding: '0.4rem 0.85rem',
                  borderRadius: '0.5rem',
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  color: active === href ? '#60A5FA' : '#CBD5E1',
                  transition: 'all 0.2s ease',
                  background:
                    active === href
                      ? 'rgba(96,165,250,0.1)'
                      : 'transparent',
                }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <a
            href="/resume.pdf"
            download
            style={{
              display: 'none',
            }}
            className="desktop-only"
          >
            <button
              className="btn-primary"
              style={{
                padding: '0.4rem 1.1rem',
                borderRadius: '0.5rem',
                border: 'none',
                color: '#fff',
                fontSize: '0.8rem',
                cursor: 'none',
              }}
            >
              <span>Resume</span>
            </button>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              background: 'none',
              border: 'none',
              color: '#CBD5E1',
              cursor: 'none',
              padding: '0.25rem',
            }}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '5rem',
            left: '1rem',
            right: '1rem',
            zIndex: 8999,
            background: 'rgba(5, 8, 22, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '1rem',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          {navLinks.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleNavClick(href)}
              style={{
                background: active === href ? 'rgba(96,165,250,0.1)' : 'transparent',
                border: 'none',
                cursor: 'none',
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: '600',
                fontSize: '1rem',
                color: active === href ? '#60A5FA' : '#CBD5E1',
                textAlign: 'left',
                transition: 'all 0.2s ease',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
