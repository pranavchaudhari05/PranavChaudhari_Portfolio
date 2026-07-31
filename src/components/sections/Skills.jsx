import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function SkillCard({ skill, index }) {
  const cardRef = useRef(null);

  // Mouse tilt effect
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = -(y / rect.height) * 15;
    const rotY = (x / rect.width) * 15;
    gsap.to(card, {
      rotateX: rotX,
      rotateY: rotY,
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  return (
    <div
      ref={cardRef}
      className="skill-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        padding: '1.5rem 1rem',
        borderRadius: '1rem',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.75rem',
        cursor: 'none',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${skill.color}40`;
        e.currentTarget.style.boxShadow = `0 0 30px ${skill.color}20, 0 0 60px ${skill.color}10`;
      }}
      data-cursor="hover"
    >
      {/* Icon */}
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '14px',
          background: `${skill.color}15`,
          border: `1px solid ${skill.color}30`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.6rem',
        }}
      >
        {skill.icon}
      </div>

      {/* Name */}
      <div
        style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: '700',
          fontSize: '0.9rem',
          color: '#E2E8F0',
          textAlign: 'center',
        }}
      >
        {skill.name}
      </div>

      {/* Category badge */}
      <span
        style={{
          padding: '0.2rem 0.6rem',
          borderRadius: '999px',
          background: `${skill.color}15`,
          border: `1px solid ${skill.color}25`,
          fontFamily: 'Manrope, sans-serif',
          fontSize: '0.65rem',
          fontWeight: '700',
          color: skill.color,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {skill.category}
      </span>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current?.children || [],
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Group by category
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      {/* Section header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="section-tag">What I Know</span>
        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '800',
            marginTop: '0.75rem',
            letterSpacing: '-0.02em',
          }}
        >
          Skills &amp; <span className="gradient-text">Technologies</span>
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
          A curated toolkit built over years of building real-world products.
        </p>
      </div>

      {/* Skills grid */}
      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
          gap: '1rem',
        }}
      >
        {skills.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>

      {/* Category pills */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          marginTop: '3rem',
        }}
      >
        {categories.map((cat) => (
          <span
            key={cat}
            style={{
              padding: '0.4rem 1rem',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              fontFamily: 'Manrope, sans-serif',
              fontSize: '0.8rem',
              fontWeight: '600',
              color: '#94A3B8',
            }}
          >
            {cat}
          </span>
        ))}
      </div>
    </section>
  );
}
