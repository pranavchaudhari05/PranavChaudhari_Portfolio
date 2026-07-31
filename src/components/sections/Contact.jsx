import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { personalInfo } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!formData.subject.trim()) e.subject = 'Subject is required';
    if (formData.message.length < 20) e.message = 'Message too short (min 20 chars)';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    // Simulate submission
    setSubmitted(true);
    gsap.fromTo('.success-msg', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' });
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '0.85rem 1.1rem',
    borderRadius: '0.75rem',
    background: 'rgba(255,255,255,0.04)',
    border: `1px solid ${errors[field] ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'}`,
    color: '#F1F5F9',
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'all 0.2s ease',
  });

  const contactLinks = [
    { icon: <Mail size={18} />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: '96, 165, 250' },
    { icon: <Phone size={18} />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}`, color: '168, 85, 247' },
    { icon: <MapPin size={18} />, label: 'Location', value: personalInfo.location, href: '#', color: '52, 211, 153' },
    { icon: <GithubIcon size={18} />, label: 'GitHub', value: 'pranavchaudhari', href: personalInfo.github, color: '255, 255, 255' },
    { icon: <LinkedinIcon size={18} />, label: 'LinkedIn', value: 'pranavchaudhari', href: personalInfo.linkedin, color: '10, 102, 194' },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: '8rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="section-tag">Get In Touch</span>
        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: '800',
            marginTop: '0.75rem',
            letterSpacing: '-0.02em',
          }}
        >
          Let's <span className="gradient-text">Connect</span>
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
          Have a project in mind or want to collaborate? I'd love to hear from you.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.5fr',
          gap: '3rem',
          alignItems: 'start',
        }}
        className="contact-grid"
      >
        {/* Left: Contact info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div
            className="glass"
            style={{
              borderRadius: '1.5rem',
              padding: '2rem',
              marginBottom: '0.5rem',
            }}
          >
            <h3
              style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: '700',
                fontSize: '1.1rem',
                color: '#F1F5F9',
                marginBottom: '1.5rem',
              }}
            >
              Contact Details
            </h3>
            {contactLinks.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  marginBottom: '0.5rem',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `rgba(${c.color}, 0.08)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: `rgba(${c.color}, 0.12)`,
                    border: `1px solid rgba(${c.color}, 0.2)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: `rgb(${c.color})`,
                    flexShrink: 0,
                  }}
                >
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontFamily: 'Manrope', fontSize: '0.7rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {c.label}
                  </div>
                  <div style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: '#CBD5E1', marginTop: '0.1rem' }}>
                    {c.value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Availability badge */}
          <div
            className="glass"
            style={{
              borderRadius: '1rem',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#34D399',
                boxShadow: '0 0 12px #34D399',
                animation: 'pulse-glow 2s ease-in-out infinite',
                flexShrink: 0,
              }}
            />
            <div style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: '#CBD5E1' }}>
              <span style={{ color: '#34D399', fontWeight: '700' }}>Available</span> for new projects & opportunities
            </div>
          </div>
        </div>

        {/* Right: Contact form */}
        <div className="glass" style={{ borderRadius: '1.5rem', padding: '2rem' }}>
          {submitted ? (
            <div
              className="success-msg"
              style={{
                textAlign: 'center',
                padding: '3rem',
              }}
            >
              <CheckCircle size={60} color="#34D399" style={{ margin: '0 auto 1rem' }} />
              <h3
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '1.4rem',
                  fontWeight: '700',
                  color: '#F1F5F9',
                  marginBottom: '0.5rem',
                }}
              >
                Message Sent!
              </h3>
              <p style={{ fontFamily: 'Inter', color: '#64748B', fontSize: '0.9rem' }}>
                Thanks for reaching out. I'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontFamily: 'Manrope', fontSize: '0.8rem', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Your Name *
                </label>
                <input
                  type="text"
                  placeholder="Pranav Chaudhari"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={inputStyle('name')}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.5)'; e.target.style.boxShadow = '0 0 20px rgba(139,92,246,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.name ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
                />
                {errors.name && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.25rem', fontFamily: 'Inter' }}>{errors.name}</div>}
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontFamily: 'Manrope', fontSize: '0.8rem', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="hello@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={inputStyle('email')}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.5)'; e.target.style.boxShadow = '0 0 20px rgba(139,92,246,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.email ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
                />
                {errors.email && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.25rem', fontFamily: 'Inter' }}>{errors.email}</div>}
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontFamily: 'Manrope', fontSize: '0.8rem', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Subject *
                </label>
                <input
                  type="text"
                  placeholder="Project collaboration, internship..."
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  style={inputStyle('subject')}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.5)'; e.target.style.boxShadow = '0 0 20px rgba(139,92,246,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.subject ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
                />
                {errors.subject && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.25rem', fontFamily: 'Inter' }}>{errors.subject}</div>}
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontFamily: 'Manrope', fontSize: '0.8rem', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Message *
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{ ...inputStyle('message'), resize: 'vertical', minHeight: '120px' }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(139,92,246,0.5)'; e.target.style.boxShadow = '0 0 20px rgba(139,92,246,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.message ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
                />
                {errors.message && <div style={{ color: '#EF4444', fontSize: '0.75rem', marginTop: '0.25rem', fontFamily: 'Inter' }}>{errors.message}</div>}
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  borderRadius: '0.75rem',
                  border: 'none',
                  color: '#fff',
                  fontSize: '0.95rem',
                  cursor: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Send size={16} /> Send Message
                </span>
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
