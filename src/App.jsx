import { useState, Suspense, lazy } from 'react';
import { useLenis } from '@/hooks/useLenis';
import CustomCursor from '@/components/ui/CustomCursor';
import LoadingScreen from '@/components/ui/LoadingScreen';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import FeaturedProject from '@/components/sections/FeaturedProject';
import Experience from '@/components/sections/Experience';
import Achievements from '@/components/sections/Achievements';
import Services from '@/components/sections/Services';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useLenis();

  return (
    <>
      {/* Noise overlay */}
      <div className="noise" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Loading screen */}
      <LoadingScreen onComplete={() => setLoaded(true)} />

      {/* Main content */}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease',
          minHeight: '100vh',
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37,99,235,0.08) 0%, transparent 60%)',
        }}
      >
        <Navbar />

        <main>
          <Hero />

          {/* Section separators with gradient orbs */}
          <div style={{ position: 'relative' }}>
            <SectionGlow color="rgba(37,99,235,0.12)" />
            <About />
          </div>

          <div style={{ position: 'relative' }}>
            <SectionGlow color="rgba(139,92,246,0.1)" right />
            <Skills />
          </div>

          <div style={{ position: 'relative' }}>
            <SectionGlow color="rgba(168,85,247,0.08)" />
            <Projects />
          </div>

          <div style={{ position: 'relative', background: 'rgba(11,17,32,0.3)' }}>
            <FeaturedProject />
          </div>

          <div style={{ position: 'relative' }}>
            <SectionGlow color="rgba(96,165,250,0.08)" right />
            <Experience />
          </div>

          <div style={{ position: 'relative', background: 'rgba(11,17,32,0.3)' }}>
            <Achievements />
          </div>

          <div style={{ position: 'relative' }}>
            <SectionGlow color="rgba(139,92,246,0.08)" />
            <Services />
          </div>

          <div style={{ position: 'relative', background: 'rgba(11,17,32,0.3)' }}>
            <Testimonials />
          </div>

          <div style={{ position: 'relative' }}>
            <SectionGlow color="rgba(37,99,235,0.08)" right />
            <Contact />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

// Ambient section glow orb
function SectionGlow({ color, right }) {
  return (
    <div
      style={{
        position: 'absolute',
        [right ? 'right' : 'left']: '-10%',
        top: '20%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: color,
        filter: 'blur(80px)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
