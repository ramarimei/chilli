# Chilli — AI Crisis Signal Detection Demo

A portfolio-quality full-stack web app demonstrating AI-powered crisis signal detection with helpline referral. Showcases responsible AI integration into Trust & Safety workflows.

> **Disclaimer:** This is a proof-of-concept for potential employers, not a production clinical tool. If you or someone you know is in crisis, please contact your local emergency services or a crisis helpline directly.

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│                   Browser                        │
│                                                  │
│  ┌──────────┐  ┌───────────┐  ┌──────────────┐  │
│  │   Chat   │  │ Dashboard │  │    Widget     │  │
│  │  page.tsx │  │  page.tsx │  │   page.tsx    │  │
│  └────┬─────┘  └─────┬─────┘  └──────────────┘  │
│       │               │                          │
│       │        AnalyticsContext                   │
│       │        (localStorage)                    │
│       │                                          │
│  ┌────▼─────────────────────────────────┐        │
│  │         useChat hook                  │        │
│  │  messages[] · detection · analytics   │        │
│  └────┬──────────────────────────────────┘        │
└───────┼──────────────────────────────────────────┘
        │  POST /api/analyze
        ▼
┌───────────────────────────────┐
│   Next.js API Route           │
│   app/api/analyze/route.ts    │
│                               │
│   ┌─────────────────────┐     │
│   │   lib/claude.ts     │     │
│   │   System prompt +   │     │
│   │   context window    │     │
│   └────────┬────────────┘     │
└────────────┼──────────────────┘
             │
             ▼
┌────────────────────────────┐
│   Claude API (Sonnet 4.5)  │
│   Contextual detection     │
│   JSON structured output   │
└────────────────────────────┘
```

## Detection Pipeline

1. **User sends message** → `useChat` hook captures input
2. **API call** → Last 5 messages sent as context to `/api/analyze`
3. **Claude analysis** → System prompt instructs contextual (not keyword) detection
4. **Structured response** → JSON with severity, category, confidence, suggested response
5. **UI update** → Chat shows response; crisis prompt slides up for medium+ severity
6. **Analytics** → Detection event recorded to localStorage, visible on dashboard
7. **Helpline referral** → Relevant resources surface based on detected category

## Pages

| Route | Description |
|-------|-------------|
| `/` | Chat interface with crisis detection |
| `/dashboard` | Trust & Safety analytics dashboard |
| `/widget` | Embeddable helpline widget + integration guide |

## Tech Stack

- **Next.js 14** — App Router, server-side API routes
- **TypeScript** — Full type safety
- **Tailwind CSS** — Warm, non-clinical color palette
- **Claude API** (`@anthropic-ai/sdk`) — Only external dependency
- **localStorage** — Client-side analytics, no database needed

## Setup

```bash
# Clone and install
cd "Chilli"
npm install

# Configure API key
cp .env.local.example .env.local
# Edit .env.local with your Anthropic API key

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app works without an API key (shows a setup message), but crisis detection requires a valid `ANTHROPIC_API_KEY`.

## Ethical Considerations

- **Non-punitive UX** — Language is warm and supportive, never clinical or alarming
- **Contextual detection** — Claude considers conversation context, not keyword matching
- **No surveillance** — No PII stored server-side; analytics are client-only
- **Transparency** — Ethical banner explains the system's purpose
- **Helpline-first** — Detection always leads to support resources, never restriction
- **Dismissable** — Crisis prompts can always be dismissed; user agency is preserved

## Color Palette

| Token | Use | Hex |
|-------|-----|-----|
| `warmth` | User messages, gentle alerts | `#fdf8f0` → `#6e3b24` |
| `calm` | System UI, CTAs, teal accents | `#f0fafa` → `#27444a` |
| `trust` | Neutral text, borders, structure | `#f4f7f7` → `#2e3d3b` |
| `severity-*` | Detection badges | green → red spectrum |

## Project Structure

```
app/
├── layout.tsx              # Root layout + AnalyticsProvider
├── page.tsx                # Chat interface
├── globals.css             # Tailwind + custom styles
├── dashboard/page.tsx      # Analytics dashboard
├── widget/page.tsx         # Widget demo + integration guide
└── api/analyze/route.ts    # Claude detection endpoint
components/
├── chat/                   # ChatInterface, ChatMessage, ChatInput, TypingIndicator
├── crisis/                 # CrisisPrompt, SeverityBadge
├── helpline/               # HelplinePanel, HelplineModal, HelplineCard, HelplineFilters
├── dashboard/              # StatsCards, SeverityChart, CategoryChart, GeoDistribution, DetectionLog
└── layout/                 # Header, Footer, EthicalBanner
lib/
├── types.ts                # TypeScript interfaces
├── constants.ts            # Severity config, labels, colors
├── claude.ts               # Claude API wrapper + system prompt
├── analytics.ts            # localStorage CRUD
└── helplines.ts            # Helpline data + filtering
data/helplines.json         # ~36 helplines across 13 countries
contexts/AnalyticsContext.tsx
hooks/useChat.ts
```
