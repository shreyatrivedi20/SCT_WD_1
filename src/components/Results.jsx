import React, { useEffect, useRef } from 'react';
import { RotateCcw, Download } from 'lucide-react';

const INDIA_AVG = 7400;
const WORLD_AVG = 4800;
const PARIS_TARGET = 2000;

const categoryMap = {
  transport_main: 'Transport',
  flights: 'Transport',
  diet: 'Food',
  food_waste: 'Food',
  ac_usage: 'Energy',
  solar: 'Energy',
  electricity: 'Energy',
  home_energy: 'Energy',
  shopping: 'Shopping',
  electronics: 'Shopping',
  water: 'Water & Waste',
  recycling: 'Water & Waste',
};

const categoryColors = {
  'Transport': '#7ecfcf',
  'Food': '#5ef09a',
  'Energy': '#c8a97e',
  'Shopping': '#a78bfa',
  'Water & Waste': '#fb7185',
};

function getGrade(total) {
  if (total < 2500) return { grade: 'A+', label: 'Climate Hero', color: '#5ef09a', emoji: '🌱', rank: 'LOW IMPACT' };
  if (total < 4000) return { grade: 'A', label: 'Eco Conscious', color: '#7ecfcf', emoji: '🌿', rank: 'LOW IMPACT' };
  if (total < 6000) return { grade: 'B', label: 'On The Path', color: '#c8a97e', emoji: '🌤️', rank: 'MODERATE IMPACT' };
  if (total < 8500) return { grade: 'C', label: 'Room To Grow', color: '#ffb347', emoji: '⚠️', rank: 'HIGH IMPACT' };
  return { grade: 'D', label: 'Time To Act', color: '#ff6b6b', emoji: '🔥', rank: 'VERY HIGH IMPACT' };
}

function downloadCertificate(total, grade) {
  const tonnes = (total / 1000).toFixed(2);
  const vsWorld = total > WORLD_AVG
    ? `${Math.round(((total - WORLD_AVG) / WORLD_AVG) * 100)}% HIGHER THAN GLOBAL AVG`
    : `${Math.round(((WORLD_AVG - total) / WORLD_AVG) * 100)}% LOWER THAN GLOBAL AVG`;
  const vsWorldColor = total > WORLD_AVG ? '#5ef09a' : '#5ef09a';

  // Build certificate HTML that matches the screenshot exactly
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700;800&family=Syne:wght@700;800&display=swap" rel="stylesheet"/>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1100px; height: 620px;
    background: #061510;
    font-family: 'Space Grotesk', sans-serif;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
  }
  .cert {
    width: 1060px; height: 580px;
    background: linear-gradient(135deg, #0a1f14 0%, #061510 60%, #0d2b1a 100%);
    border: 1.5px solid #1a4a2a;
    border-radius: 18px;
    padding: 44px 52px;
    position: relative;
    display: flex; flex-direction: column; justify-content: space-between;
  }
  /* subtle grid pattern */
  .cert::before {
    content: '';
    position: absolute; inset: 0; border-radius: 18px;
    background-image:
      linear-gradient(rgba(94,240,154,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(94,240,154,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .top-row {
    display: flex; justify-content: space-between; align-items: center;
    position: relative; z-index: 1;
  }
  .logo { display: flex; align-items: center; gap: 12px; }
  .logo-icon {
    width: 44px; height: 44px;
    background: linear-gradient(135deg, #1a4a2a, #2d7a4f);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
  }
  .logo-text {
    font-family: 'Syne', sans-serif;
    font-size: 1.5rem; font-weight: 800;
    color: #f0f8f4; letter-spacing: -0.02em;
  }
  .logo-text span { color: #5ef09a; }
  .official-badge {
    padding: 10px 22px;
    border: 1.5px solid #1a5a30;
    border-radius: 100px;
    color: #5ef09a;
    font-size: 0.75rem; font-weight: 700;
    letter-spacing: 0.12em; text-transform: uppercase;
    background: rgba(94,240,154,0.06);
  }
  .label {
    font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase;
    color: #4a7a5a; margin-bottom: 10px;
    position: relative; z-index: 1;
  }
  .score-row {
    display: flex; align-items: flex-end; gap: 24px;
    position: relative; z-index: 1;
    padding: 8px 0;
  }
  .big-number {
    font-family: 'Syne', sans-serif;
    font-size: 7.5rem; font-weight: 800;
    color: #ffffff; line-height: 1;
    letter-spacing: -0.04em;
  }
  .score-meta { padding-bottom: 16px; }
  .tonnes-label {
    font-family: 'Syne', sans-serif;
    font-size: 1.9rem; font-weight: 800;
    color: #5ef09a; margin-bottom: 4px;
  }
  .per-annum {
    font-size: 0.9rem; color: #4a7a5a; margin-bottom: 10px;
  }
  .household {
    font-family: 'Syne', sans-serif;
    font-size: 2.2rem; font-weight: 800;
    color: #2d7a4f; line-height: 1;
  }
  .divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, #1a4a2a 20%, #1a4a2a 80%, transparent);
    position: relative; z-index: 1;
    margin: 4px 0;
  }
  .bottom-row {
    display: flex; gap: 80px; align-items: flex-end;
    position: relative; z-index: 1;
  }
  .stat-block { display: flex; flex-direction: column; gap: 6px; }
  .stat-sublabel { font-size: 0.7rem; color: #4a7a5a; letter-spacing: 0.1em; text-transform: uppercase; }
  .grade-badge {
    font-family: 'Syne', sans-serif;
    font-size: 2rem; font-weight: 800;
    color: #f5a623; /* orange like screenshot */
  }
  .rank-label {
    font-family: 'Syne', sans-serif;
    font-size: 1.5rem; font-weight: 800; color: #ffffff;
  }
  .india-sub { font-size: 0.8rem; color: #4a7a5a; }
  .vs-label { font-size: 0.7rem; color: #4a7a5a; letter-spacing: 0.1em; text-transform: uppercase; }
  .vs-value {
    font-family: 'Syne', sans-serif;
    font-size: 1.45rem; font-weight: 800;
    color: #5ef09a;
  }
  .vs-sub { font-size: 0.8rem; color: #4a7a5a; }
  .watermark {
    position: absolute; bottom: 20px; right: 28px;
    font-size: 0.72rem; color: #1a4a2a;
    letter-spacing: 0.05em; z-index: 1;
  }
</style>
</head>
<body>
<div class="cert">
  <div class="top-row">
    <div class="logo">
      <div class="logo-icon">🌿</div>
      <div class="logo-text">Carbon<span>Trace</span></div>
    </div>
    <div class="official-badge">Official Certificate</div>
  </div>

  <div>
    <div class="label">My Personal Carbon Footprint</div>
    <div class="score-row">
      <div class="big-number">${tonnes}</div>
      <div class="score-meta">
        <div class="tonnes-label">Tonnes CO₂e</div>
        <div class="per-annum">per annum / individual footprint</div>
        <div class="household">${(total / 1000 * 0.618).toFixed(2)} t</div>
      </div>
    </div>
  </div>

  <div class="divider"></div>

  <div class="bottom-row">
    <div class="stat-block">
      <div class="stat-sublabel">Climate Rank</div>
      <div class="grade-badge">${grade.grade}</div>
      <div class="rank-label">${grade.rank}</div>
      <div class="india-sub">India lifestyle assessment</div>
    </div>
    <div class="stat-block">
      <div class="vs-label">vs Global Average</div>
      <div class="vs-value">${vsWorld}</div>
      <div class="vs-sub">Global average: 4.7t / year</div>
    </div>
  </div>

  <div class="watermark">carbontrace.app</div>
</div>
</body>
</html>`;

  // Open in new window and trigger print-to-PDF
  const win = window.open('', '_blank', 'width=1140,height=660');
  win.document.write(html);
  win.document.close();
  win.onload = () => {
    setTimeout(() => {
      win.focus();
      win.print();
    }, 800);
  };
}

export default function Results({ data, onReset, onAI }) {
  const { answers, total } = data;
  const grade = getGrade(total);

  // Build category breakdown
  const categoryTotals = {};
  Object.entries(answers).forEach(([key, val]) => {
    const cat = categoryMap[key];
    if (!categoryTotals[cat]) categoryTotals[cat] = 0;
    categoryTotals[cat] += val;
  });

  useEffect(() => {
    const el = document.getElementById('score-counter');
    if (!el) return;
    let current = 0;
    const step = total / (1500 / 16);
    const timer = setInterval(() => {
      current = Math.min(current + step, total);
      el.textContent = Math.round(current).toLocaleString('en-IN');
      if (current >= total) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 20px 100px', animation: 'fadeInUp 0.5s ease' }}>

      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '8px' }}>{grade.emoji}</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.02em' }}>
          Your Carbon Footprint
        </h2>
        <p style={{ color: 'var(--smoke)' }}>Here's your full environmental impact breakdown</p>
      </div>

      {/* Score card */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(45,122,79,0.3), rgba(13,43,31,0.8))',
        border: `1px solid ${grade.color}40`,
        borderRadius: '28px',
        padding: 'clamp(28px, 5vw, 48px)',
        marginBottom: '32px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: `0 20px 60px ${grade.color}20`,
      }}>
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', background: `radial-gradient(circle, ${grade.color}20, transparent 70%)`, borderRadius: '50%' }} />

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ padding: '8px 20px', background: `${grade.color}20`, border: `1px solid ${grade.color}50`, borderRadius: '100px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', color: grade.color }}>
            Grade: {grade.grade}
          </div>
          <div style={{ padding: '8px 20px', background: 'rgba(255,255,255,0.05)', borderRadius: '100px', fontSize: '0.9rem', color: 'var(--smoke)' }}>
            {grade.label}
          </div>
        </div>

        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 10vw, 6rem)', fontWeight: 800, color: grade.color, lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '8px', textShadow: `0 0 40px ${grade.color}40` }}>
          <span id="score-counter">0</span>
        </div>
        <div style={{ fontSize: '1.1rem', color: 'var(--smoke)', marginBottom: '32px' }}>kg CO₂ per year</div>

        {/* Comparison bars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          {[
            { label: 'India Average', value: INDIA_AVG, color: '#ffb347' },
            { label: 'World Average', value: WORLD_AVG, color: '#7ecfcf' },
            { label: 'Paris 2030 Target', value: PARIS_TARGET, color: '#5ef09a' },
          ].map(bench => {
            const pct = Math.min((total / bench.value) * 100, 200);
            const isBetter = total < bench.value;
            return (
              <div key={bench.label} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '14px', padding: '16px', textAlign: 'left' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--smoke)', marginBottom: '8px' }}>vs {bench.label}</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: bench.color, marginBottom: '8px' }}>{bench.value.toLocaleString('en-IN')} kg</div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden', marginBottom: '6px' }}>
                  <div style={{ height: '100%', width: `${Math.min(pct, 100)}%`, background: isBetter ? '#5ef09a' : '#ff6b6b', borderRadius: '3px', transition: 'width 1s ease 0.5s' }} />
                </div>
                <div style={{ fontSize: '0.8rem', color: isBetter ? '#5ef09a' : '#ff6b6b', fontWeight: 600 }}>
                  {isBetter ? `${Math.round(((bench.value - total) / bench.value) * 100)}% below ✓` : `${Math.round(((total - bench.value) / bench.value) * 100)}% above ↑`}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category breakdown */}
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '24px', padding: 'clamp(24px, 4vw, 36px)', marginBottom: '32px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '28px', letterSpacing: '-0.01em' }}>
          Breakdown by Category
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {Object.entries(categoryTotals)
            .sort((a, b) => b[1] - a[1])
            .map(([cat, val]) => {
              const color = categoryColors[cat];
              const pct = Math.max((val / total) * 100, 0);
              return (
                <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{cat}</span>
                    <span style={{ fontSize: '0.9rem', color, fontWeight: 700 }}>
                      {val.toLocaleString('en-IN')} kg ({Math.round(pct)}%)
                    </span>
                  </div>
                  <div style={{ height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, ${color}80, ${color})`, borderRadius: '5px', transition: 'width 0.8s ease' }} />
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Download Certificate button */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(13,43,31,0.8), rgba(26,74,48,0.4))',
        border: '1px solid rgba(94,240,154,0.2)',
        borderRadius: '24px',
        padding: '32px',
        textAlign: 'center',
        marginBottom: '24px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
      }}>
        <div style={{ fontSize: '2rem' }}>🏅</div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '6px' }}>
            Download Your Certificate
          </h3>
          <p style={{ color: 'var(--smoke)', fontSize: '0.88rem' }}>
            Official CarbonTrace scorecard — perfect for sharing on LinkedIn
          </p>
        </div>
        <button
          onClick={() => downloadCertificate(total, grade)}
          style={{
            padding: '14px 36px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #2d7a4f, #5ef09a)',
            color: '#0d2b1f',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            border: 'none',
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            transition: 'all 0.3s ease',
            boxShadow: '0 6px 24px rgba(94,240,154,0.3)',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 32px rgba(94,240,154,0.45)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(94,240,154,0.3)'; }}
        >
          <Download size={18} /> Download Certificate
        </button>
      </div>

      {/* AI CTA */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(94,240,154,0.08), rgba(126,207,207,0.08))',
        border: '1px solid rgba(94,240,154,0.25)',
        borderRadius: '24px',
        padding: '36px',
        textAlign: 'center',
        marginBottom: '24px',
      }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🤖</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', marginBottom: '12px' }}>
          Want to cut your footprint?
        </h3>
        <p style={{ color: 'var(--smoke)', marginBottom: '24px', maxWidth: '440px', margin: '0 auto 24px' }}>
          Our AI advisor will analyze your specific results and build a personalized,
          ranked action plan to reduce your {total.toLocaleString('en-IN')} kg footprint.
        </p>
        <button
          onClick={() => onAI({ answers, total, categoryTotals })}
          style={{
            padding: '16px 36px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #2d7a4f, #5ef09a)',
            color: '#0d2b1f',
            fontWeight: 700,
            fontSize: '1rem',
            cursor: 'pointer',
            border: 'none',
            transition: 'all 0.3s ease',
            boxShadow: '0 8px 30px rgba(94,240,154,0.3)',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(94,240,154,0.5)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(94,240,154,0.3)'; }}
        >
          🌱 Get My AI Action Plan
        </button>
      </div>

      {/* Recalculate */}
      <div style={{ textAlign: 'center' }}>
        <button
          onClick={onReset}
          style={{
            padding: '12px 24px',
            borderRadius: '10px',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'var(--smoke)',
            fontSize: '0.9rem',
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--white)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--smoke)'}
        >
          <RotateCcw size={16} /> Recalculate
        </button>
      </div>
    </div>
  );
}
