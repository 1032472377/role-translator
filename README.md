# Role Communication Translation Assistant

An AI-powered tool that bridges communication gaps between Product Managers, Developers, and Operations teams by translating perspectives and automatically supplementing missing context.

## 🚀 Quick Start

### 1. Installation

```bash
npm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```bash
GOOGLE_API_KEY=your_google_gemini_api_key_here
```

Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ✨ Features

### Three Translation Modes

1. **PM → Developer**: Converts business requirements into technical specifications
2. **Developer → PM**: Translates technical achievements into business value
3. **Any → Operations/Management**: Provides strategic, ROI-focused perspective

### Key Capabilities

- **Auto-Supplementation**: AI actively fills in missing information based on target role's needs
- **Real-time Streaming**: See translations appear as they're generated
- **Context-Aware**: Makes reasonable assumptions when information is incomplete
- **Perspective Translation**: Not just language conversion, but true viewpoint transformation

## 📋 Test Cases

### Test Case 1: PM → Developer

**Input:**
```
We need a smart recommendation feature to increase user retention.
```

**Expected Output:**
The AI will supplement with:
- Technical approach (collaborative filtering, content-based, hybrid algorithms)
- Data architecture (user behavior tables, item features, ML model serving)
- Performance requirements (sub-200ms response time, handle 10K+ concurrent users)
- Implementation complexity (2-3 weeks, requires ML pipeline, A/B testing framework)

### Test Case 2: Developer → PM

**Input:**
```
We optimized database queries, QPS increased by 30%.
```

**Expected Output:**
The AI will translate to:
- User experience impact (page load time reduced from 2s to 1.4s)
- Business scalability (can now support 50K+ concurrent users vs 35K)
- Commercial value (reduced server costs by ~$2K/month, improved conversion rate potential)
- Metrics (expected 5-8% improvement in user engagement, lower bounce rate)

## 🎯 Prompt Design Philosophy

### Core Principle: Active Supplementation

The system prompts are designed to **force** the AI to fill gaps, not just translate what's given.

### Key Design Elements

1. **Mandatory Output Structure**: Each prompt defines 4 required sections the AI must address
2. **Assumption Transparency**: AI states when it's making reasonable assumptions
3. **Role-Specific Lenses**: Each direction applies a different professional perspective
4. **Practical Focus**: Outputs are actionable, not theoretical

### Why This Works

- **PM→Dev**: PMs often omit technical details they don't know. AI adds implementation reality.
- **Dev→PM**: Devs focus on "what" they built. AI adds "why it matters" for business.
- **→Ops**: Both roles miss strategic implications. AI adds ROI and operational context.

The prompts use imperative language ("MUST output", "actively supplement") to prevent passive translation.

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **AI**: Vercel AI SDK + Google Gemini 2.0 Flash
- **UI**: React + TailwindCSS
- **Markdown**: react-markdown for formatted output

## 📁 Project Structure

```
role-translator/
├── app/
│   ├── api/chat/route.ts    # Streaming API endpoint
│   └── page.tsx              # Main UI component
├── lib/
│   └── prompts.ts            # System prompts (critical!)
├── .env.local.example        # Environment template
└── README.md                 # This file
```

## 🔧 Customization

Edit `lib/prompts.ts` to adjust translation behavior for your organization's specific needs.

## 📝 License

MIT

