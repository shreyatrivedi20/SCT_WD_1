import React from 'react';
import { Leaf, Github, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <>
      {/* About section */}
      <section id="about" style={{
        padding: '80px 40px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        maxWidth: '900px',
        margin: '0 auto',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '48px',
          alignItems: 'start',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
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
              }}>
                Carbon<span style={{ color: 'var(--lime)' }}>Trace</span>
              </span>
            </div>
            <p style={{ color: 'var(--smoke)', fontSize: '0.9rem', lineHeight: 1.7 }}>
              A tool built to help Indians understand, measure, and reduce their
              carbon footprint — with real AI-powered action plans, not generic advice.
            </p>
            <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
              <a href="https://github.com" target="_blank" rel="noreferrer" style={{
                width: 40, height: 40,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--smoke)',
                transition: 'all 0.2s',
                textDecoration: 'none',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--lime)'; e.currentTarget.style.border = '1px solid rgba(94,240,154,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--smoke)'; e.currentTarget.style.border = '1px solid rgba(255,255,255,0.1)'; }}
              >
                <Github size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{
                width: 40, height: 40,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--smoke)',
                transition: 'all 0.2s',
                textDecoration: 'none',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = '#0a66c2'; e.currentTarget.style.border = '1px solid rgba(10,102,194,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--smoke)'; e.currentTarget.style.border = '1px solid rgba(255,255,255,0.1)'; }}
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--smoke)',
              marginBottom: '16px',
            }}>
              Data Sources
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                'Ministry of Environment, India (MoEFCC)',
                'International Energy Agency (IEA)',
                'IPCC Climate Reports (2023)',
                'India GHG Platform',
                'Climate Transparency Reports',
              ].map(s => (
                <li key={s} style={{ fontSize: '0.85rem', color: 'var(--smoke)', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--lime)', marginTop: '4px', fontSize: '0.6rem' }}>●</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--smoke)',
              marginBottom: '16px',
            }}>
              Key Context
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'India Paris Commitment', val: 'Net zero by 2070' },
                { label: 'Renewables target', val: '500 GW by 2030' },
                { label: 'EV adoption target', val: '30% by 2030' },
              ].map(item => (
                <div key={item.label} style={{
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '10px',
                }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--smoke)', marginBottom: '3px' }}>{item.label}</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--lime)' }}>{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '24px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        maxWidth: '900px',
        margin: '0 auto',
      }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--smoke)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          Built with <Heart size={13} color="#ff6b6b" fill="#ff6b6b" /> for the planet · CarbonTrace 2024
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--smoke)' }}>
          Footprint data is estimated. For exact calculations, consult a certified assessor.
        </div>
      </div>
    </>
  );
}
