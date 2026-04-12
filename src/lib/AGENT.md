# AGENT.md - Project Context & Developer Guidelines

## 🤖 System Directive
You are an expert Next.js, React, and TypeScript developer. You are building **"The Financial Flight Simulator"** — a modern, zero-guilt, highly interactive financial web application. 
Read this entire document before generating code to understand the project philosophy, tech stack, and strict development constraints.

---

## 🎯 Project Philosophy: The Real-World Use Case
Traditional financial apps fail because they use abstract math (spreadsheets, jargon) and induce guilt (red text, strict tracking). 
**Our solution is a "Financial Sandbox."** It translates invisible financial concepts (debt, inflation, investing) into tactile sliders and instant visual feedback (animations). 

**The Core Goal:** Allow users to see the future impact of their money decisions *before* they make them, in a completely frictionless, guilt-free environment.

---

## 🏗️ Architecture & Tech Stack
*   **Framework:** Next.js (App Router)
*   **Styling:** Tailwind CSS
*   **Animations:** Framer Motion (Crucial for visual feedback loops)
*   **State Management:** Zustand + `localStorage` (Zero-login required)
*   **Core Logic:** Pure TypeScript (Deterministic math, entirely client-side)
*   **AI Extensions:** Google Gemini / OpenAI (via Next.js Serverless API Routes)
*   **Deployment:** Dockerized for Google Cloud Run

---

## 🛑 STRICT Development Rules (CRITICAL)

### 1. UI/UX & Design Rules
*   **NEVER** use "Error Red" for debt or negative numbers. Use calming, neutral, and empowering tones (soft mint greens, oceanic blues, warm sand off-whites, slate grays).
*   **NEVER** build traditional spreadsheets, pie charts, or complex amortization tables.
*   **ALWAYS** use the **"Two-Step Interaction Rule"**:
    *   *Step 1 (Setup):* Minimal, friendly text inputs at the top for baseline facts (e.g., "I owe $4,000"). Inputs MUST auto-format currency and percentages.
    *   *Step 2 (Play):* The rest of the screen uses tactile HTML range inputs (sliders) and large Toggle switches. The user plays with scenarios here.

### 2. Math & Logic Rules (Zero Latency)
*   **NEVER** use an LLM API to calculate financial math.
*   **ALWAYS** write pure, deterministic TypeScript functions in a `lib/math/` directory for Amortization, Compound Interest, and Inflation.
*   Math functions MUST return arrays of data points (timelines) so Framer Motion can animate the journey over time, not just the final number.

### 3. AI & Backend Constraints
*   The core interactive sandbox runs **100% Client-Side** (`"use client"`).
*   There is NO database (No Postgres, No MongoDB). Use `localStorage` via Zustand to persist data across sessions.
*   LLM integrations are strictly relegated to Next.js Server API routes (`app/api/...`) to hide API keys. AI is ONLY used for:
    *   Natural language input parsing at the start (e.g., translating a sentence into a JSON state object).
    *   Personalized text generation at the end (e.g., generating a negotiation script).

---

## 🗺️ Roadmap & Pillars

When prompted, you will be building the app in these distinct modules:

1.  **Pillar 1: The Debt Drain** (Amortization sandbox). Visual: Draining a water tank via an "Extra Payment" slider.
2.  **Pillar 2: The Idle Cash Trap** (Inflation vs. HYSA). Visual: Melting ice block vs. growing coin stack via an "Interest Rate" toggle.
3.  **Pillar 3: Guilt-Free Spending** (Sinking Funds). Visual: Calendar filling up via a "Weekly Savings" slider.
4.  **Pillar 4: The Time Machine** (Investing). Visual: Snowball growing down a mountain via a "Change Starting Age" slider.

---

## 🚀 Deployment Target (Google Cloud Run)
The application will be deployed as a container. 
*   Ensure all builds are optimized as Next.js standalone builds.
*   You will be expected to generate a multi-stage `Dockerfile` optimized for Node.js Alpine environments, exposing port `8080`.
*   All LLM API keys must be read from environment variables (`process.env`) securely on the server-side only.

---
**End of Context.** Await specific phase instructions from the user before generating code.