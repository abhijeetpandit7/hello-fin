# Financial Sandbox: The Flight Simulator for Your Money

A modern, zero-guilt, highly interactive financial web application designed to help users visualize the future impact of their money decisions.

## 🚀 Project Philosophy
Traditional financial tools often induce guilt or hide behind complex spreadsheets. The **Financial Sandbox** translates invisible concepts (debt, inflation, investing) into tactile sliders and instant visual feedback loops.

## 🛠️ Tech Stack
- **Framework:** Next.js 15+ (App Router)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **State Management:** Zustand + `localStorage` (Zero-login required)
- **AI Core:** Google Gemini (via Next.js API Routes)
- **Deployment:** Docker / Google Cloud Run Ready

## 🏗️ Architecture
1. **Foundation:** A calming, neutral design system (Mints, Oceans, Sands) that avoids "Banking Red."
2. **The Math Engine:** Pure, deterministic TypeScript formulas for zero-latency projections.
3. **The 4 Pillars:**
    - **Debt Drain:** Interactive water-tank visualization for amortization.
    - **Idle Cash Trap:** Inflation vs. Growth comparison (Coming Soon).
    - **Guilt-Free Spending:** Sinking funds calendar (Coming Soon).
    - **The Time Machine:** Compound interest snowball (Coming Soon).
4. **LLM Edge Extensions:** AI strictly for lowering entry friction (NLP onboarding) and providing personalized coaching (Negotiation scripts).

## 🛠️ Setup & Installation

### 1. Clone & Install
```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file in the root directory and add your Google AI Studio key:
```env
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key_here
```

### 3. Run Locally
```bash
npm run dev
```

---
*Built with ❤️ for a frictionless financial future.*
