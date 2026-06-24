import React, { useState, useEffect } from 'react';
import { Leaf, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'How It Works', href: '#how' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'AI Advisor', href: '#ai' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? '12px 40px' : '20px 40px',
      background: scrolled
        ? 'rgba(13, 43, 31, 0.95)'
        : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(94,240,154,0.15)' : '1px solid transparent',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 36, height: 36,
          background: 'linear-gradient(135deg, #2d7a4f, #5ef09a)',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Leaf size={20} color="#0d2b1f" strokeWidth={2.5} />
        </div>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '1.2rem',
          letterSpacing: '-0.02em',
          color: 'var(--white)',
        }}>
          Carbon<span style={{ color: 'var(--lime)' }}>Trace</span>
        </span>
      </div>

      {/* Desktop Links */}
      <div style={{
        display: 'flex', gap: '8px',
        '@media (max-width: 768px)': { display: 'none' }
      }} className="nav-links">
        {navLinks.map(link => {
          const id = link.href.replace('#', '');
          const isActive = active === id;
          return (
            <a
              key={link.label}
              href={link.href}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 500,
                textDecoration: 'none',
                color: isActive ? '#0d2b1f' : 'rgba(240,248,244,0.75)',
                background: isActive ? 'var(--lime)' : 'transparent',
                transition: 'all 0.25s ease',
                letterSpacing: '0.01em',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.target.style.color = 'var(--lime)';
                  e.target.style.background = 'rgba(94,240,154,0.1)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.target.style.color = 'rgba(240,248,244,0.75)';
                  e.target.style.background = 'transparent';
                }
              }}
            >
              {link.label}
            </a>
          );
        })}
      </div>

      {/* CTA */}
      <a
        href="#calculator"
        className="nav-cta"
        style={{
          padding: '10px 22px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #2d7a4f, #5ef09a)',
          color: '#0d2b1f',
          fontWeight: 700,
          fontSize: '0.9rem',
          textDecoration: 'none',
          transition: 'all 0.25s ease',
          boxShadow: scrolled ? '0 0 20px rgba(94,240,154,0.3)' : 'none',
        }}
        onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
        onMouseLeave={e => e.target.style.transform = 'scale(1)'}
      >
        Check My Footprint
      </a>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="mobile-menu-btn"
        style={{
          display: 'none',
          background: 'transparent',
          color: 'var(--lime)',
          padding: '8px',
        }}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(13,43,31,0.98)',
          backdropFilter: 'blur(20px)',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
        }}>
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'absolute', top: '24px', right: '24px',
              background: 'transparent', color: 'var(--lime)',
            }}
          >
            <X size={28} />
          </button>
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                fontWeight: 700,
                color: 'var(--white)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--lime)'}
              onMouseLeave={e => e.target.style.color = 'var(--white)'}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-cta { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
