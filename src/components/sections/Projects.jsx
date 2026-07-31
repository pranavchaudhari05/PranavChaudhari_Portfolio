import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import { projects } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  // Spotlight effect
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--x', `${x}%`);
    card.style.setProperty('--y', `${y}%`);
  };

  return (
    <div
      ref={cardRef}
      className="project-card spotlight-card"
      onMouseMove={handleMouseMove}
      style={{
        borderRadius: '1.5rem',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
        overflow: 'hidden',
        transition: 'all 0.4s ease',
        cursor: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={(e) => {
        gsap.to(e.currentTarget, {
          y: -8,
          boxShadow: `0 20px 60px ${project.color}25, 0 0 0 1px ${project.color}30`,
          duration: 0.3,
          ease: 'power2.out',
        });
      }}
      onMouseLeave={(e) => {
        gsap.to(e.currentTarget, {
          y: 0,
          boxShadow: 'none',
          duration: 0.4,
          ease: 'power2.out',
        });
      }}
    >
      {/* Image / Preview area */}
      <div
        style={{
          height: '180px',
          background: `linear-gradient(135deg, ${project.color}20 0%, rgba(5,8,22,0.8) 100%)`,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Mock browser window */}
        <div
          style={{
            width: '80%',
            height: '80%',
            borderRadius: '8px',
            background: 'rgba(11,17,32,0.9)',
            border: '1px solid rgba(255,255,255,0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Browser chrome */}
          <div
            style={{
              height: '24px',
              background: 'rgba(255,255,255,0.05)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: '0 8px',
            }}
          >
            {['#FF5F57', '#FFBD2E', '#28C840'].map((c, j) => (
              <div
                key={j}
                style={{ width: '7px', height: '7px', borderRadius: '50%', background: c }}
              />
            ))}
          </div>
          {/* Content preview */}
          <div
            style={{
              padding: '10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            {[100, 70, 85, 50].map((w, k) => (
              <div
                key={k}
                style={{
                  height: '6px',
                  width: `${w}%`,
                  borderRadius: '3px',
                  background: k === 0 ? project.color : 'rgba(255,255,255,0.08)',
                  opacity: k === 0 ? 0.7 : 1,
                }}
              />
            ))}
          </div>
        </div>

        {/* Glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 50%, ${project.color}15, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          padding: '1.5rem',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        <h3
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: '700',
            fontSize: '1.15rem',
            color: '#F1F5F9',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.85rem',
            color: '#64748B',
            lineHeight: 1.7,
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              style={{
                padding: '0.2rem 0.6rem',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                fontFamily: 'Manrope, sans-serif',
                fontSize: '0.7rem',
                fontWeight: '700',
                color: '#94A3B8',
              }}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span
              style={{
                padding: '0.2rem 0.6rem',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.05)',
                fontFamily: 'Manrope, sans-serif',
                fontSize: '0.7rem',
                color: '#64748B',
              }}
            >
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Links live demo and github */}        
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current?.children || [],
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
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
      id="projects"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="section-tag">What I've Built</span>
        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '800',
            marginTop: '0.75rem',
            letterSpacing: '-0.02em',
          }}
        >
          Featured <span className="gradient-text">Projects</span>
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
          A selection of projects that showcase my technical breadth and creative problem-solving.
        </p>
      </div>

      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
