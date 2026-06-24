import React, { useState, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Calculator from './components/Calculator';
import Results from './components/Results';
import AIAdvisor from './components/AIAdvisor';
import Footer from './components/Footer';

export default function App() {
  const [result, setResult] = useState(null);
  const [aiData, setAiData] = useState(null);
  const [apiKey, setApiKey] = useState('');
  const resultsRef = useRef(null);
  const aiRef = useRef(null);

  const handleResult = (data) => {
    setResult(data);
    setAiData(null);
    // Scroll to results after render
    setTimeout(() => {
      const el = document.getElementById('results-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleAI = (data) => {
    setAiData(data);
    setTimeout(() => {
      const el = document.getElementById('ai');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleReset = () => {
    setResult(null);
    setAiData(null);
    const el = document.getElementById('calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <HowItWorks />

      {/* Calculator / Results section */}
      {!result ? (
        <Calculator onResult={handleResult} />
      ) : (
        <div id="results-section" style={{ paddingTop: '80px' }}>
          <Results data={result} onReset={handleReset} onAI={handleAI} />
        </div>
      )}

      {/* AI Advisor — always visible after results */}
      {result && (
        <AIAdvisor
          data={aiData || result}
          apiKey={apiKey}
          onApiKeyChange={setApiKey}
        />
      )}

      {/* If no result yet, still show the AI section as a teaser */}
      {!result && (
        <section id="ai" style={{
          padding: '100px 40px',
          textAlign: 'center',
          background: 'linear-gradient(180deg, transparent, rgba(45,122,79,0.08), transparent)',
        }}>
          <div style={{
            maxWidth: '600px', margin: '0 auto',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(94,240,154,0.15)',
            borderRadius: '28px',
            padding: '48px',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🤖</div>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '16px',
            }}>
              AI-Powered Action Plans
            </h2>
            <p style={{ color: 'var(--smoke)', marginBottom: '28px', lineHeight: 1.7 }}>
              Complete the calculator first, then our AI advisor — powered by Groq's lightning-fast
              Llama 3 or Google Gemini — will generate a personalized roadmap to cut your footprint,
              with India-specific tips and resources.
            </p>
            <a href="#calculator" style={{
              display: 'inline-block',
              padding: '14px 32px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #2d7a4f, #5ef09a)',
              color: '#0d2b1f',
              fontWeight: 700,
              fontSize: '0.95rem',
              textDecoration: 'none',
              transition: 'all 0.3s',
            }}
              onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
            >
              Start the Calculator First →
            </a>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
