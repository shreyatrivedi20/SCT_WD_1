import React, { useEffect, useRef } from 'react';
import { ArrowDown, Globe, Zap, TrendingDown } from 'lucide-react';

const StatPill = ({ icon: Icon, value, label, color }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '14px 20px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(94,240,154,0.15)',
    borderRadius: '16px',
    backdropFilter: 'blur(10px)',
    flex: 1,
    minWidth: '160px',
  }}>
    <div style={{
      width: 40, height: 40,
      background: `${color}20`,
      borderRadius: '10px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <Icon size={20} color={color} />
    </div>
    <div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', color: color }}>{value}</div>
      <div style={{ fontSize: '0.75rem', color: 'var(--smoke)', lineHeight: 1.3 }}>{label}</div>
    </div>
  </div>
);

const Particle = ({ style }) => (
  <div style={{
    position: 'absolute',
    width: '4px', height: '4px',
    borderRadius: '50%',
    background: 'var(--lime)',
    animation: 'particle 3s ease-out infinite',
    ...style,
  }} />
);

export default function Hero() {
  const earthRef = useRef(null);

  useEffect(() => {
    const el = earthRef.current;
    if (!el) return;
    let frame;
    let angle = 0;
    const animate = () => {
      angle += 0.003;
      el.style.transform = `rotate(${angle}rad)`;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 40px 80px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background gradient blobs */}
      <div style={{
        position: 'absolute', top: '15%', left: '5%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(45,122,79,0.25) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '5%',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(94,240,154,0.1) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <Particle key={i} style={{
          left: `${10 + i * 12}%`,
          bottom: `${20 + (i % 3) * 15}%`,
          animationDelay: `${i * 0.4}s`,
          animationDuration: `${2.5 + i * 0.3}s`,
          opacity: 0.6,
        }} />
      ))}

      {/* Earth visual */}
      <div style={{
        position: 'absolute',
        right: '-80px', top: '50%',
        transform: 'translateY(-50%)',
        width: '520px', height: '520px',
        opacity: 0.12,
        pointerEvents: 'none',
      }}>
        <Globe size={520} color="#5ef09a" ref={earthRef} />
      </div>

      {/* Badge */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        padding: '8px 18px',
        background: 'rgba(94,240,154,0.1)',
        border: '1px solid rgba(94,240,154,0.3)',
        borderRadius: '100px',
        fontSize: '0.8rem',
        fontWeight: 600,
        color: 'var(--lime)',
        marginBottom: '28px',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
      }}>
        <span style={{
          width: 8, height: 8,
          background: 'var(--lime)',
          borderRadius: '50%',
          animation: 'pulse-glow 2s infinite',
          boxShadow: '0 0 8px var(--lime)',
        }} />
        AI-Powered Climate Action
      </div>

      {/* Headline */}
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
        fontWeight: 800,
        lineHeight: 1.05,
        letterSpacing: '-0.03em',
        textAlign: 'center',
        maxWidth: '900px',
        marginBottom: '24px',
      }}>
        Your carbon footprint,{' '}
        <span style={{
          background: 'linear-gradient(135deg, #5ef09a, #7ecfcf)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          decoded.
        </span>
      </h1>

      {/* Subheadline */}
      <p style={{
        fontSize: 'clamp(1rem, 2vw, 1.25rem)',
        color: 'rgba(240,248,244,0.65)',
        textAlign: 'center',
        maxWidth: '620px',
        marginBottom: '44px',
        lineHeight: 1.7,
      }}>
        Answer 10 questions. Get your real CO₂ score. Then let AI tell you exactly
        what to change — ranked by impact, tailored to your life in India.
      </p>

      {/* CTAs */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '64px' }}>
        <a href="#calculator" style={{
          padding: '16px 36px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, #2d7a4f, #5ef09a)',
          color: '#0d2b1f',
          fontWeight: 700,
          fontSize: '1rem',
          textDecoration: 'none',
          transition: 'all 0.3s ease',
          boxShadow: '0 8px 30px rgba(94,240,154,0.3)',
          animation: 'pulse-glow 3s infinite',
        }}
          onMouseEnter={e => { e.target.style.transform = 'translateY(-3px)'; e.target.style.boxShadow = '0 12px 40px rgba(94,240,154,0.5)'; }}
          onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 8px 30px rgba(94,240,154,0.3)'; }}
        >
          Calculate My Footprint →
        </a>
        <a href="#how" style={{
          padding: '16px 36px',
          borderRadius: '14px',
          background: 'transparent',
          border: '1px solid rgba(94,240,154,0.3)',
          color: 'var(--lime)',
          fontWeight: 600,
          fontSize: '1rem',
          textDecoration: 'none',
          transition: 'all 0.3s ease',
        }}
          onMouseEnter={e => { e.target.style.background = 'rgba(94,240,154,0.08)'; e.target.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.transform = 'translateY(0)'; }}
        >
          See How It Works
        </a>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'flex', gap: '16px', flexWrap: 'wrap',
        justifyContent: 'center', maxWidth: '720px', width: '100%',
      }}>
        <StatPill icon={Globe} value="1.9T kg" label="India's annual CO₂ emissions" color="#7ecfcf" />
        <StatPill icon={TrendingDown} value="2 tonnes" label="Paris target per person/year" color="#5ef09a" />
        <StatPill icon={Zap} value="7.4T" label="Avg Indian carbon footprint (kg/yr)" color="#c8a97e" />
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '40px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        color: 'rgba(240,248,244,0.4)', fontSize: '0.75rem', letterSpacing: '0.1em',
        textTransform: 'uppercase',
        animation: 'float 2s ease-in-out infinite',
      }}>
        <span>Scroll</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
}
