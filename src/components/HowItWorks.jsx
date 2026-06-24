import React from 'react';
import { ClipboardList, BarChart3, Bot, Share2 } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: 'Answer 10 Questions',
    desc: 'Tell us about your travel, diet, energy use, and shopping habits. Takes under 3 minutes.',
    color: '#5ef09a',
    num: '01',
  },
  {
    icon: BarChart3,
    title: 'Get Your CO₂ Score',
    desc: 'See your annual carbon footprint in kg, compared to India average and global targets.',
    color: '#7ecfcf',
    num: '02',
  },
  {
    icon: Bot,
    title: 'AI Builds Your Roadmap',
    desc: 'Our AI advisor analyzes your specific habits and generates a ranked, personalized action plan.',
    color: '#c8a97e',
    num: '03',
  },
  {
    icon: Share2,
    title: 'Share & Inspire',
    desc: 'Download your score card and share it. Challenge your friends to beat your score.',
    color: '#a78bfa',
    num: '04',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" style={{
      padding: '100px 40px',
      maxWidth: '1200px',
      margin: '0 auto',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          background: 'rgba(94,240,154,0.1)',
          border: '1px solid rgba(94,240,154,0.2)',
          borderRadius: '100px',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'var(--lime)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: '20px',
        }}>
          Simple Process
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 800,
          letterSpacing: '-0.02em',
          marginBottom: '16px',
        }}>
          From habits to action in{' '}
          <span style={{ color: 'var(--lime)' }}>4 steps</span>
        </h2>
        <p style={{ color: 'var(--smoke)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
          No fluff. No generic tips. Just your data, analyzed by AI, turned into real change.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '24px',
      }}>
        {steps.map((step, i) => (
          <div
            key={step.num}
            style={{
              padding: '32px 28px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '20px',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.border = `1px solid ${step.color}40`;
              e.currentTarget.style.background = `rgba(255,255,255,0.05)`;
              e.currentTarget.style.boxShadow = `0 20px 40px ${step.color}15`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.border = '1px solid rgba(255,255,255,0.07)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Step number watermark */}
            <div style={{
              position: 'absolute',
              top: '-10px', right: '16px',
              fontFamily: 'var(--font-display)',
              fontSize: '5rem',
              fontWeight: 800,
              color: `${step.color}10`,
              lineHeight: 1,
              userSelect: 'none',
            }}>
              {step.num}
            </div>

            {/* Icon */}
            <div style={{
              width: 52, height: 52,
              background: `${step.color}15`,
              borderRadius: '14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '20px',
              border: `1px solid ${step.color}30`,
            }}>
              <step.icon size={24} color={step.color} />
            </div>

            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.15rem',
              marginBottom: '12px',
              letterSpacing: '-0.01em',
            }}>
              {step.title}
            </h3>
            <p style={{
              color: 'var(--smoke)',
              fontSize: '0.9rem',
              lineHeight: 1.65,
            }}>
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
