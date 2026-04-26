# FairQuote — AI-Powered Repair Estimate Auditor

> **Orion Build Challenge 2026** | Fintech & AI

Stop getting overcharged by mechanics. FairQuote uses AI to audit repair estimates against real-time market data, detect pricing anomalies, and generate data-backed dispute scripts — instantly.

## The Problem

**$70 billion** lost to auto repair overcharges annually. Mechanics weaponize information asymmetry — the average consumer pays **30% more** simply because they don't understand technical jargon.

## The Solution

FairQuote is an enterprise-grade financial auditor, not a chatbot wrapper. Upload a photo of any repair estimate and get:

- **Instant OCR parsing** of handwritten or printed quotes
- **Real-time market rate cross-referencing** for every line item
- **Anomaly detection** flagging overcharges and outright fraud
- **One-tap dispute script generation** ready to send via WhatsApp

## Architecture — Systems Thinking

```
┌─────────────────────────────────────────────────┐
│                  Frontend (Next.js)              │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │  Upload   │→│ Processing│→│   Results     │   │
│  │  State    │  │  State   │  │  Dashboard   │   │
│  └──────────┘  └──────────┘  └──────┬───────┘   │
│                                      │           │
│                              ┌───────▼───────┐   │
│                              │ Dispute Drawer │   │
│                              └───────────────┘   │
├─────────────────────────────────────────────────┤
│              API Route (/api/analyze)            │
├─────────────────────────────────────────────────┤
│          Mock AI Service (aiService.ts)          │
│    ┌─────────┐  ┌──────────┐  ┌────────────┐    │
│    │   OCR   │  │  Market  │  │  Anomaly   │    │
│    │  Engine │  │  Rates   │  │  Detection │    │
│    └─────────┘  └──────────┘  └────────────┘    │
└─────────────────────────────────────────────────┘
```

The frontend is **fully decoupled** from the AI service layer. The mock service (`lib/services/aiService.ts`) can be swapped for real OCR (Google Vision) + LLM (GPT-4o) endpoints without touching a single UI component.

## Design — Liquid Glass

We engineered a premium **Apple VisionOS-inspired** interface using:

- **SVG Fractal Noise + Displacement Mapping** (`feTurbulence` + `feDisplacementMap`) for true optical refraction
- **3-layer glass compositing**: distorted background (z-0), specular highlights (z-10), crisp content (z-20)
- **Spring physics animations** (`stiffness: 300, damping: 30`) on every transition
- **Animated background orbs** (emerald, violet, blue) floating with `framer-motion` for dynamic refraction

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript, React 19 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion (spring physics) |
| Icons | Lucide React |
| Font | Geist (next/font) |

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — mobile viewport recommended (420px).

## Hackathon Domains

- **Fintech** — Financial document auditing, consumer protection
- **AI/ML** — OCR, anomaly detection, market rate analysis
- **Systems Thinking** — Decoupled architecture, production-ready service layer

## Team

Built by **david-mamani** for the Orion Build Challenge 2026.

---

*FairQuote — Returning power to the consumer.*
