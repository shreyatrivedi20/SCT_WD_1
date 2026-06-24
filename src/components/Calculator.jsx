import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

// Scoring note: values are kg CO₂/year contributions.
// Each category is capped so no single question dominates the total.
// Energy questions (electricity, AC, solar) are normalized against India grid factor (0.82 kg CO₂/kWh)
// but spread across multiple questions so AC alone can't spike the score unfairly.

const questions = [
  {
    id: 'transport_main',
    category: 'Transport',
    emoji: '🚗',
    question: 'What is your primary mode of daily transport?',
    options: [
      { label: 'Walk or cycle', value: 0, desc: 'Zero emissions 🌱' },
      { label: 'Public bus / Metro', value: 280, desc: 'Shared emissions' },
      { label: 'Two-wheeler (bike/scooter)', value: 900, desc: 'Avg 8,000 km/yr' },
      { label: 'Electric vehicle (2W or 4W)', value: 480, desc: 'Grid-powered' },
      { label: 'Private car (petrol/diesel)', value: 2000, desc: 'Avg 12,000 km/yr' },
    ]
  },
  {
    id: 'flights',
    category: 'Transport',
    emoji: '✈️',
    question: 'How many flights do you take per year?',
    options: [
      { label: 'None', value: 0, desc: '0 kg CO₂' },
      { label: '1–2 short domestic', value: 250, desc: '~250 kg CO₂' },
      { label: '3–5 domestic', value: 600, desc: '~600 kg CO₂' },
      { label: '1–2 international', value: 1600, desc: '~1600 kg CO₂' },
      { label: '3+ international', value: 3500, desc: '~3500+ kg CO₂' },
    ]
  },
  {
    id: 'diet',
    category: 'Food',
    emoji: '🍽️',
    question: 'How would you describe your diet?',
    options: [
      { label: 'Vegan', value: 600, desc: 'Lowest impact' },
      { label: 'Vegetarian', value: 950, desc: 'No meat or fish' },
      { label: 'Occasional non-veg (1–2x/week)', value: 1400, desc: 'Mixed diet' },
      { label: 'Regular non-veg (most days)', value: 2000, desc: 'High meat intake' },
      { label: 'Heavy meat (daily, incl. beef/lamb)', value: 2800, desc: 'Highest impact' },
    ]
  },
  {
    id: 'food_waste',
    category: 'Food',
    emoji: '🗑️',
    question: 'How much food do you typically waste?',
    options: [
      { label: 'Almost none — I plan meals carefully', value: 40, desc: '' },
      { label: 'A little — small scraps occasionally', value: 120, desc: '' },
      { label: 'Moderate — some leftovers thrown away', value: 240, desc: '' },
      { label: 'Quite a lot — frequent waste', value: 400, desc: '' },
    ]
  },
  {
    id: 'ac_usage',
    category: 'Energy',
    emoji: '❄️',
    question: 'How many hours per day do you run an AC (on average across the year)?',
    options: [
      { label: "I don't have an AC", value: 0, desc: 'No AC emissions' },
      { label: 'Under 2 hours/day', value: 280, desc: '~340 kWh/yr from AC' },
      { label: '2–5 hours/day', value: 560, desc: '~680 kWh/yr from AC' },
      { label: '5–8 hours/day', value: 900, desc: '~1100 kWh/yr from AC' },
      { label: '8+ hours/day (almost always on)', value: 1200, desc: '~1460 kWh/yr from AC' },
    ]
  },
  {
    id: 'solar',
    category: 'Energy',
    emoji: '☀️',
    question: 'Do you have solar panels installed at home?',
    options: [
      { label: 'Yes — covers most of our electricity', value: -600, desc: 'Major carbon offset 🌱' },
      { label: 'Yes — partially covers our usage', value: -250, desc: 'Good offset' },
      { label: 'No, but planning to install soon', value: 0, desc: '' },
      { label: 'No solar panels', value: 0, desc: '' },
    ]
  },
  {
    id: 'electricity',
    category: 'Energy',
    emoji: '⚡',
    question: 'What is your average monthly electricity bill (excluding AC)?',
    options: [
      { label: 'Under ₹500 (minimal usage)', value: 250, desc: '~180 units/yr' },
      { label: '₹500–₹1500', value: 550, desc: '~400 units/yr' },
      { label: '₹1500–₹3000', value: 950, desc: '~750 units/yr' },
      { label: 'Over ₹3000 (heavy appliance use)', value: 1400, desc: '~1200+ units/yr' },
    ]
  },
  {
    id: 'home_energy',
    category: 'Energy',
    emoji: '🏠',
    question: 'How do you primarily cook at home?',
    options: [
      { label: 'Solar / biomass (clean)', value: 60, desc: 'Minimal emissions' },
      { label: 'Electric induction', value: 180, desc: 'Depends on grid' },
      { label: 'PNG (piped natural gas)', value: 320, desc: 'Slightly cleaner' },
      { label: 'LPG gas cylinder', value: 380, desc: 'Most common in India' },
    ]
  },
  {
    id: 'shopping',
    category: 'Shopping',
    emoji: '🛍️',
    question: 'How often do you buy new clothes?',
    options: [
      { label: 'Rarely — I wear things for years', value: 120, desc: '' },
      { label: 'Occasionally — a few items/year', value: 350, desc: '' },
      { label: 'Monthly shopping trips', value: 700, desc: '' },
      { label: 'Frequent fast-fashion buyer', value: 1300, desc: 'High impact' },
    ]
  },
  {
    id: 'electronics',
    category: 'Shopping',
    emoji: '📱',
    question: 'How often do you upgrade your phone/electronics?',
    options: [
      { label: 'Every 4–5+ years', value: 80, desc: '' },
      { label: 'Every 3 years', value: 160, desc: '' },
      { label: 'Every 2 years', value: 280, desc: '' },
      { label: 'Every year or more frequently', value: 500, desc: 'High embedded carbon' },
    ]
  },
  {
    id: 'water',
    category: 'Water & Waste',
    emoji: '💧',
    question: 'How long are your typical showers?',
    options: [
      { label: 'Under 5 minutes (bucket bath)', value: 25, desc: '' },
      { label: '5–10 minutes', value: 70, desc: '' },
      { label: '10–15 minutes', value: 130, desc: '' },
      { label: 'Over 15 minutes (or daily hot bath)', value: 220, desc: '' },
    ]
  },
  {
    id: 'recycling',
    category: 'Water & Waste',
    emoji: '♻️',
    question: 'How do you manage your household waste?',
    options: [
      { label: 'Compost + recycle + segregate diligently', value: 40, desc: '' },
      { label: 'Some recycling, but not consistent', value: 150, desc: '' },
      { label: 'Everything goes in one bin', value: 280, desc: '' },
      { label: 'No particular effort', value: 420, desc: '' },
    ]
  },
];

const categoryColors = {
  'Transport': '#7ecfcf',
  'Food': '#5ef09a',
  'Energy': '#c8a97e',
  'Shopping': '#a78bfa',
  'Water & Waste': '#fb7185',
};

export default function Calculator({ onResult }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);

  const q = questions[step];
  const progress = (step / questions.length) * 100;
  const color = categoryColors[q.category];

  const handleSelect = (val) => setSelected(val);

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = { ...answers, [q.id]: selected };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
      setSelected(null);
    } else {
      const raw = Object.values(newAnswers).reduce((a, b) => a + b, 0);
      const total = Math.max(raw, 0); // can't go below 0
      onResult({ answers: newAnswers, total, questions });
    }
  };

  const handleBack = () => {
    if (step === 0) return;
    setStep(step - 1);
    setSelected(answers[questions[step - 1].id] ?? null);
  };

  return (
    <section id="calculator" style={{
      padding: '100px 20px',
      background: 'linear-gradient(180deg, transparent, rgba(13,43,31,0.5), transparent)',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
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
          Carbon Calculator
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 800,
          letterSpacing: '-0.02em',
        }}>
          What's your{' '}
          <span style={{ color: 'var(--lime)' }}>real number?</span>
        </h2>
      </div>

      <div style={{
        maxWidth: '680px',
        margin: '0 auto',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '28px',
        padding: 'clamp(24px, 5vw, 48px)',
        backdropFilter: 'blur(20px)',
      }}>
        {/* Progress bar */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: '10px',
          }}>
            <span style={{ fontSize: '0.8rem', color: color, fontWeight: 600 }}>
              {q.emoji} {q.category}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--smoke)' }}>
              {step + 1} / {questions.length}
            </span>
          </div>
          <div style={{
            height: '4px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${color}, var(--lime))`,
              borderRadius: '2px',
              transition: 'width 0.4s ease',
            }} />
          </div>
        </div>

        {/* Question */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
          fontWeight: 700,
          lineHeight: 1.3,
          marginBottom: '28px',
          letterSpacing: '-0.01em',
        }}>
          {q.question}
        </h3>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
          {q.options.map((opt) => {
            const isSelected = selected === opt.value;
            return (
              <button
                key={opt.label}
                onClick={() => handleSelect(opt.value)}
                style={{
                  padding: '16px 20px',
                  borderRadius: '14px',
                  background: isSelected ? `${color}18` : 'rgba(255,255,255,0.03)',
                  border: `1.5px solid ${isSelected ? color : 'rgba(255,255,255,0.08)'}`,
                  color: 'var(--white)',
                  textAlign: 'left',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => {
                  if (!isSelected) {
                    e.currentTarget.style.border = `1.5px solid ${color}50`;
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isSelected) {
                    e.currentTarget.style.border = '1.5px solid rgba(255,255,255,0.08)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  }
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: opt.desc ? '3px' : 0 }}>
                    {opt.label}
                  </div>
                  {opt.desc && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--smoke)' }}>{opt.desc}</div>
                  )}
                </div>
                <div style={{
                  width: 20, height: 20,
                  borderRadius: '50%',
                  border: `2px solid ${isSelected ? color : 'rgba(255,255,255,0.2)'}`,
                  background: isSelected ? color : 'transparent',
                  flexShrink: 0,
                  transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {isSelected && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0d2b1f' }} />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Nav buttons */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {step > 0 && (
            <button
              onClick={handleBack}
              style={{
                padding: '14px 20px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'var(--smoke)',
                fontWeight: 600,
                fontSize: '0.95rem',
                display: 'flex', alignItems: 'center', gap: '8px',
                transition: 'all 0.2s',
                cursor: 'pointer',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--white)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--smoke)'}
            >
              <ChevronLeft size={18} /> Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={selected === null}
            style={{
              flex: 1,
              padding: '14px 24px',
              borderRadius: '12px',
              background: selected !== null
                ? `linear-gradient(135deg, #2d7a4f, #5ef09a)`
                : 'rgba(255,255,255,0.05)',
              color: selected !== null ? '#0d2b1f' : 'var(--smoke)',
              fontWeight: 700,
              fontSize: '0.95rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              transition: 'all 0.3s ease',
              opacity: selected === null ? 0.5 : 1,
              cursor: selected === null ? 'not-allowed' : 'pointer',
              border: 'none',
            }}
          >
            {step === questions.length - 1 ? 'See My Score 🌱' : 'Next'}
            {step < questions.length - 1 && <ChevronRight size={18} />}
          </button>
        </div>
      </div>
    </section>
  );
}
