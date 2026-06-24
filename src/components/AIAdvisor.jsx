import React, { useState, useEffect, useRef } from 'react';
import { Bot, Leaf, Copy, Check, AlertCircle } from 'lucide-react';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_MODEL = import.meta.env.VITE_GROQ_MODEL;

function buildPrompt(data) {
  const { answers, total, categoryTotals } = data;
  const cats = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([cat, val]) => `  - ${cat}: ${val.toLocaleString()} kg CO₂ (${Math.round((val / total) * 100)}%)`)
    .join('\n');

  const labelMap = {
    transport_main: 'Daily transport',
    flights: 'Annual flights',
    diet: 'Diet type',
    food_waste: 'Food waste',
    ac_usage: 'AC usage',
    solar: 'Solar panels',
    electricity: 'Electricity bill',
    home_energy: 'Cooking fuel',
    shopping: 'Clothes shopping',
    electronics: 'Electronics upgrades',
    water: 'Shower duration',
    recycling: 'Waste management',
  };

  const answerDetails = Object.entries(answers)
    .map(([key, val]) => `  - ${labelMap[key] || key}: ${val} kg CO₂/yr`)
    .join('\n');

  return `You are CarbonTrace AI, a climate action advisor specialized in helping Indians reduce their carbon footprint.
Be specific, practical, India-focused, empathetic, and never generic.

USER'S CARBON FOOTPRINT DATA:
- Total Annual Footprint: ${total.toLocaleString()} kg CO₂
- India Average: 7,400 kg | World Average: 4,800 kg | Paris 2030 Target: 2,000 kg

Category Breakdown (sorted highest to lowest):
${cats}

Detailed answers:
${answerDetails}

Please provide a personalized action plan with these exact sections:

🌍 YOUR FOOTPRINT SNAPSHOT
2-3 honest, encouraging sentences about where they stand. Be specific to their numbers.

🎯 TOP 5 HIGH-IMPACT ACTIONS
For each action, include:
- Action title (bold)
- Estimated CO₂ saved per year in kg
- Why it matters specifically for their profile
- One concrete first step available in India this week (name specific apps, schemes, markets — e.g. FAME II subsidy, KSEB solar scheme, bigbasket organic, IRCTC train booking)

⚡ 3 QUICK WINS (low effort, do this week)
Short bullet points with immediate small changes.

🌱 YOUR POTENTIAL
If they implement all top actions: what could their new footprint be? End with a motivating sentence.

Keep tone warm, direct, and India-aware. Avoid vague advice like "reduce emissions" — always say exactly what to do.`;
}

export default function AIAdvisor({ data }) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const responseRef = useRef(null);

  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [response]);

  const callGroq = async () => {
    setError('');
    setResponse('');
    setLoading(true);
    setStreaming(true);

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: GROQ_MODEL,
          messages: [{ role: 'user', content: buildPrompt(data) }],
          temperature: 0.75,
          max_tokens: 1800,
          stream: true,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error?.message || `API error ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(l => l.startsWith('data: ') && !l.includes('[DONE]'));
        for (const line of lines) {
          try {
            const json = JSON.parse(line.replace('data: ', ''));
            const delta = json.choices?.[0]?.delta?.content || '';
            fullText += delta;
            setResponse(fullText);
          } catch { /* skip malformed chunks */ }
        }
      }
    } catch (e) {
      setError(`Something went wrong: ${e.message}`);
    } finally {
      setLoading(false);
      setStreaming(false);
    }
  };

  const copyResponse = () => {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatResponse = (text) => {
    if (!text) return '';
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#a8ffcb">$1</strong>')
      .replace(/^### (.*$)/gm, '<h4 style="font-family:var(--font-display);font-size:1rem;font-weight:700;color:#5ef09a;margin:18px 0 8px;">$1</h4>')
      .replace(/^## (.*$)/gm, '<h3 style="font-family:var(--font-display);font-size:1.15rem;font-weight:800;color:#7ecfcf;margin:22px 0 10px;">$1</h3>')
      .replace(/^# (.*$)/gm, '<h2 style="font-family:var(--font-display);font-size:1.3rem;font-weight:800;color:#a8ffcb;margin:26px 0 12px;">$1</h2>')
      .replace(/^(🌍|🎯|⚡|🌱|💡|🔥|✅|🚗|✈️|🍽️|❄️|☀️|⚡|🛍️|📱|💧|♻️|🏠) (.*$)/gm,
        '<div style="font-family:var(--font-display);font-size:1.1rem;font-weight:800;color:#a8ffcb;margin:24px 0 10px;">$1 $2</div>')
      .replace(/^- (.*$)/gm, '<div style="display:flex;gap:8px;margin:5px 0;align-items:flex-start;"><span style="color:#5ef09a;margin-top:4px;flex-shrink:0;">•</span><span>$1</span></div>')
      .replace(/^(\d+)\. (.*$)/gm,
        '<div style="display:flex;gap:10px;margin:10px 0;align-items:flex-start;"><span style="background:rgba(94,240,154,0.15);color:#5ef09a;border-radius:6px;padding:2px 8px;font-weight:700;font-size:0.78rem;flex-shrink:0;margin-top:3px;">$1</span><span>$2</span></div>')
      .replace(/\n\n/g, '<div style="height:10px"></div>')
      .replace(/\n/g, '<br/>');
  };

  return (
    <section id="ai" style={{ padding: '80px 20px 100px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{
            width: 64, height: 64,
            background: 'linear-gradient(135deg, rgba(94,240,154,0.2), rgba(126,207,207,0.2))',
            border: '1px solid rgba(94,240,154,0.3)',
            borderRadius: '20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px',
            animation: 'pulse-glow 3s infinite',
          }}>
            <Bot size={32} color="#5ef09a" />
          </div>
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
            Powered by Llama 3 · Groq
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: '16px',
          }}>
            Your Personal{' '}
            <span style={{ color: 'var(--lime)' }}>Climate AI</span>
          </h2>
          <p style={{ color: 'var(--smoke)', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>
            Get a personalized, India-specific action plan built from your exact footprint data —
            ranked by impact, with concrete first steps you can take this week.
          </p>
        </div>

        {/* Generate button */}
        {!response && (
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            {error && (
              <div style={{
                padding: '14px 18px',
                background: 'rgba(255,107,107,0.1)',
                border: '1px solid rgba(255,107,107,0.3)',
                borderRadius: '12px',
                color: '#ff6b6b',
                fontSize: '0.9rem',
                marginBottom: '20px',
                display: 'flex', gap: '10px', alignItems: 'flex-start',
                textAlign: 'left',
              }}>
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                {error}
              </div>
            )}
            <button
              onClick={callGroq}
              disabled={loading}
              style={{
                padding: '18px 48px',
                borderRadius: '16px',
                background: loading ? 'rgba(94,240,154,0.1)' : 'linear-gradient(135deg, #2d7a4f, #5ef09a)',
                color: loading ? 'var(--lime)' : '#0d2b1f',
                fontWeight: 700,
                fontSize: '1.05rem',
                display: 'inline-flex', alignItems: 'center', gap: '12px',
                transition: 'all 0.3s ease',
                cursor: loading ? 'not-allowed' : 'pointer',
                border: loading ? '1px solid rgba(94,240,154,0.3)' : 'none',
                boxShadow: loading ? 'none' : '0 8px 30px rgba(94,240,154,0.3)',
              }}
              onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 40px rgba(94,240,154,0.45)'; }}}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = loading ? 'none' : '0 8px 30px rgba(94,240,154,0.3)'; }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: 22, height: 22,
                    border: '2.5px solid rgba(94,240,154,0.3)',
                    borderTop: '2.5px solid #5ef09a',
                    borderRadius: '50%',
                    animation: 'spin-slow 0.8s linear infinite',
                  }} />
                  AI is building your roadmap...
                </>
              ) : (
                <><Bot size={22} /> Generate My AI Action Plan</>
              )}
            </button>
          </div>
        )}

        {/* Streaming / response panel */}
        {(response || streaming) && (
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(94,240,154,0.2)',
            borderRadius: '24px',
            overflow: 'hidden',
          }}>
            {/* Panel header */}
            <div style={{
              padding: '16px 24px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: 'rgba(94,240,154,0.05)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Leaf size={18} color="#5ef09a" />
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--lime)' }}>
                  Personalized Climate Action Plan
                </span>
                {streaming && (
                  <span style={{
                    fontSize: '0.7rem', color: 'var(--lime)',
                    padding: '2px 10px',
                    background: 'rgba(94,240,154,0.1)',
                    borderRadius: '100px',
                    display: 'flex', alignItems: 'center', gap: '5px',
                  }}>
                    <span style={{ width: 6, height: 6, background: 'var(--lime)', borderRadius: '50%', animation: 'pulse-glow 1s infinite' }} />
                    Live
                  </span>
                )}
              </div>
              {response && !streaming && (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={copyResponse}
                    style={{
                      background: 'transparent',
                      color: copied ? 'var(--lime)' : 'var(--smoke)',
                      display: 'flex', alignItems: 'center', gap: '6px',
                      fontSize: '0.8rem', cursor: 'pointer', border: 'none',
                      padding: '6px 10px', borderRadius: '8px', transition: 'all 0.2s',
                    }}
                  >
                    {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy</>}
                  </button>
                  <button
                    onClick={callGroq}
                    style={{
                      background: 'rgba(94,240,154,0.08)',
                      border: '1px solid rgba(94,240,154,0.2)',
                      color: 'var(--lime)',
                      display: 'flex', alignItems: 'center', gap: '6px',
                      fontSize: '0.8rem', cursor: 'pointer',
                      padding: '6px 12px', borderRadius: '8px', transition: 'all 0.2s',
                      fontWeight: 600,
                    }}
                  >
                    ↺ Regenerate
                  </button>
                </div>
              )}
            </div>

            {/* Response text */}
            <div
              ref={responseRef}
              style={{
                padding: '28px',
                fontSize: '0.93rem',
                lineHeight: 1.78,
                color: 'rgba(240,248,244,0.85)',
                maxHeight: '640px',
                overflowY: 'auto',
              }}
              dangerouslySetInnerHTML={{ __html: formatResponse(response) }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
