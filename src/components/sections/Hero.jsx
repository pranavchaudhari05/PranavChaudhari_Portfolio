import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Download, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import Scene from '@/components/three/Scene';
import { personalInfo } from '@/data/portfolioData';

const ROLES = personalInfo.roles;

export default function Hero() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null);
  const btnsRef = useRef(null);
  const badgeRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const [roleIndex, setRoleIndex] = useState(0);

  // Mouse tracking for 3D parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Role cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // GSAP hero reveal
  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.2 });
    tl.fromTo(badgeRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' })
      .fromTo(headingRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2')
      .fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo(descRef.current, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2')
      .fromTo(btnsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2');
    return () => tl.kill();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        padding: '0 4rem',
        paddingTop: '5rem',
        position: 'relative',
        overflow: 'hidden',
        gap: '2rem',
      }}
      className="hero-section"
    >
      {/* Radial glow background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 60% 80% at 60% 50%, rgba(139,92,246,0.12) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 20% 60%, rgba(37,99,235,0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── LEFT CONTENT ── */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Badge */}
        <div ref={badgeRef} style={{ opacity: 0, marginBottom: '1.5rem' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1rem',
              borderRadius: '999px',
              background: 'rgba(139,92,246,0.12)',
              border: '1px solid rgba(139,92,246,0.3)',
              fontFamily: 'Manrope, sans-serif',
              fontWeight: '700',
              fontSize: '0.75rem',
              color: '#A855F7',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                background: '#A855F7',
                borderRadius: '50%',
                animation: 'pulse-glow 2s ease-in-out infinite',
                boxShadow: '0 0 8px #A855F7',
              }}
            />
            Available for Work
          </span>
        </div>

        {/* Greeting */}
        <p
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '1.1rem',
            color: '#60A5FA',
            fontWeight: '600',
            marginBottom: '0.5rem',
            letterSpacing: '0.05em',
          }}
        >
          Hello, I'm
        </p>

        {/* Main heading */}
        <h1
          ref={headingRef}
          style={{
            opacity: 0,
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2.8rem, 5vw, 5rem)',
            fontWeight: '800',
            lineHeight: 1.05,
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}
        >
          <span className="gradient-text">Pranav</span>
          <br />
          <span style={{ color: '#FFFFFF' }}>Chaudhari</span>
        </h1>

        {/* Animated role */}
        <div
          ref={subtitleRef}
          style={{
            opacity: 0,
            height: '2.5rem',
            marginBottom: '1.5rem',
            overflow: 'hidden',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={roleIndex}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
                fontWeight: '600',
                color: '#CBD5E1',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <span style={{ color: '#8B5CF6' }}>→</span>
              {ROLES[roleIndex]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Description */}
        <p
          ref={descRef}
          style={{
            opacity: 0,
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
            color: '#94A3B8',
            lineHeight: 1.8,
            maxWidth: '500px',
            marginBottom: '2.5rem',
          }}
        >
          {personalInfo.description}
        </p>

        {/* Buttons */}
        <div
          ref={btnsRef}
          style={{
            opacity: 0,
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          <button
            className="btn-primary"
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '0.85rem 2rem',
              borderRadius: '0.75rem',
              border: 'none',
              color: '#fff',
              fontSize: '0.9rem',
              cursor: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span>View Projects</span>
            <ChevronDown size={16} style={{ transform: 'rotate(-90deg)' }} />
          </button>

          <a href="/resume.pdf" download>
            <button
              className="btn-secondary"
              style={{
                padding: '0.85rem 2rem',
                borderRadius: '0.75rem',
                color: '#CBD5E1',
                fontSize: '0.9rem',
                cursor: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <Download size={16} />
              <span>Resume</span>
            </button>
          </a>

          <button
            className="btn-secondary"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '0.85rem 2rem',
              borderRadius: '0.75rem',
              color: '#CBD5E1',
              fontSize: '0.9rem',
              cursor: 'none',
            }}
          >
            Contact Me
          </button>
        </div>

        {/* Social links */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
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
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#CBD5E1',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(139,92,246,0.15)';
                e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)';
                e.currentTarget.style.color = '#A855F7';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(139,92,246,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.color = '#CBD5E1';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* ── RIGHT: 3D SCENE ── */}
      <div
        style={{
          position: 'relative',
          height: 'clamp(400px, 55vh, 700px)',
          borderRadius: '2rem',
          overflow: 'hidden',
        }}
      >
        {/* Gradient border effect */}
        <div
          style={{
            position: 'absolute',
            inset: '-1px',
            borderRadius: '2rem',
            background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(37,99,235,0.2), rgba(168,85,247,0.3))',
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '1px',
            borderRadius: '2rem',
            background: 'rgba(5,8,22,0.6)',
            backdropFilter: 'blur(10px)',
            zIndex: 1,
            overflow: 'hidden',
          }}
        >
          <Scene mousePos={mousePos} />
        </div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          zIndex: 5,
        }}
      >
        <div
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '0.7rem',
            color: '#475569',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}
        >
          Scroll Down
        </div>
        <div
          style={{
            width: '26px',
            height: '42px',
            border: '2px solid rgba(255,255,255,0.15)',
            borderRadius: '13px',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px',
          }}
        >
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '4px',
              height: '8px',
              background: 'linear-gradient(to bottom, #60A5FA, #8B5CF6)',
              borderRadius: '2px',
            }}
          />
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 900px) {
          .hero-section {
            grid-template-columns: 1fr !important;
            padding: 6rem 1.5rem 3rem !important;
            text-align: center;
          }
          .hero-section > div:last-child {
            height: 300px !important;
          }
          .hero-section p[style*="maxWidth"] {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-section > div:first-child > div[style*="flex"] {
            justify-content: center;
          }
        }
        @media (max-width: 480px) {
          .hero-section {
            padding: 5rem 1rem 2rem !important;
          }
        }
        .hidden-mobile {
          display: flex !important;
        }
        @media (max-width: 700px) {
          .hidden-mobile {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
