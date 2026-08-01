# 🌿 CarbonTrace

**A Personal Carbon Footprint Tracker with an AI-Powered Action Roadmap**

CarbonTrace turns your daily habits — commute, meals, energy use, and shopping — into a real annual CO₂ number, then ranks the exact swaps that would reduce it the most. Built with React + Vite, using India-specific emission factors and real baseline data sourced from Our World in Data and the Global Carbon Budget 2025.

---

## ✨ Features

- **Interactive lifestyle quiz** — five questions across transport, diet, energy, and shopping
- **Live animated score** — a dot-field visualization grows denser in real time as each answer is submitted, making carbon weight feel tangible
- **AI-powered action roadmap** — Groq's Llama 3 70B generates personalized, ranked swaps with actual kg CO₂e/year savings in real time (e.g. *"Switching your daily commute to public transport saves 1,440 kg/year"*)
- **Comparison context** — your score vs India average (2,050 kg), global average (4,760 kg), and the Paris Agreement 2030 target (2,300 kg)
- **Downloadable score card** — a branded PNG certificate comparing your footprint to all three baselines, ready to share on LinkedIn

---

## 🛠️ Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React 18 + Vite | Fast HMR, clean JSX, no config overhead |
| Styling | Plain CSS Modules | Scoped per-component, no runtime, tokens via `:root` |
| Fonts | Fraunces (display) · Inter (body) · JetBrains Mono (data) | Display weight + legible data readability |
| AI | Groq API · Llama 3 70B | Streaming real-time roadmap generation |
| Visualization | Canvas API (custom) | Particle animation with physics-lite dot drift |
| Share card export | html2canvas | PNG download without a backend |
| Scroll tracking | IntersectionObserver | Native, no library |

---

## 📊 Data & Methodology

Emission factors are derived from peer-reviewed sources. Numbers are annual per-capita kg CO₂e:

| Source | Used for |
|---|---|
| Poore & Nemecek, *Science* (2018) | Food lifecycle emissions (diet quiz) |
| Our World in Data / Global Carbon Budget 2025 | India avg (2,050 kg), global avg (4,760 kg) |
| Oxfam / IEEP / SEI (2024) | Paris-aligned 2030 target (2,300 kg/person) |
| IPCC AR6 · IEA · DEFRA | Transport and energy conversion factors |

---

## 🚀 Getting Started

```bash
# 1. Clone
git clone https://github.com/shreyatrivedi20/carbontrace.git
cd carbontrace

# 2. Install
npm install

# 3. Add your Groq API key
echo "VITE_GROQ_API_KEY=your_key_here" > .env

# 4. Run dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔮 Possible Extensions

- **User accounts + history** — track footprint change month over month and see progress over time
- **Household mode** — split emissions across multiple people living together
- **Regional grid factors** — per-state electricity emission intensity (India's grid varies sharply by state)
- **Offset marketplace integration** — link ranked swaps to verified offset projects the user can act on directly

---

## 📄 License

MIT — free to use, fork, and build on.

---

*Built by [Shreya Trivedi](https://linkedin.com/in/shreya-it24) · [GitHub](https://github.com/shreyatrivedi20) · [LeetCode](https://leetcode.com/u/S_hreya_2)*