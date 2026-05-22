# AI Resume Builder — Complete Architecture & Development Plan

> **Document Version:** 1.2  
> **Target:** Web-first, Mobile-ready SaaS Application  
> **Primary Developer:** Claude-assisted development  
> **Last Updated:** May 2026  
> **AI Provider:** Groq (free tier) → Claude API (production upgrade path)  
> **MVP Cost:** $0/month — see Section 19 for complete free-tier stack

---

## Table of Contents

1. [Product Vision & Core Features](#1-product-vision--core-features)
2. [System Architecture Overview](#2-system-architecture-overview)
3. [Tech Stack Recommendations](#3-tech-stack-recommendations)
4. [Database Schema Design](#4-database-schema-design)
5. [Frontend Architecture](#5-frontend-architecture)
6. [Backend Architecture](#6-backend-architecture)
7. [AI Chat & Resume Generation Flow](#7-ai-chat--resume-generation-flow)
8. [Payment & Monetization Architecture](#8-payment--monetization-architecture)
9. [Resume Template System](#9-resume-template-system)
10. [Resume Editor & Export System](#10-resume-editor--export-system)
11. [Authentication & User Management](#11-authentication--user-management)
12. [Edge Cases & Error Handling](#12-edge-cases--error-handling)
13. [Security Considerations](#13-security-considerations)
14. [Scalability & Performance](#14-scalability--performance)
15. [Mobile Strategy (Phase 2)](#15-mobile-strategy-phase-2)
16. [Development Phases & Milestones](#16-development-phases--milestones)
17. [Infrastructure & Deployment](#17-infrastructure--deployment)
18. [Cost Estimation](#18-cost-estimation)
19. [MVP v1 — Zero Cost Setup](#19-mvp-v1--zero-cost-setup)

---

## 1. Product Vision & Core Features

### 1.1 What We Are Building

A **design-centric AI Resume Builder SaaS** where:

- Users browse and select resume templates (free + paid/pro designs)
- An embedded AI chatbot gathers professional information through conversational Q&A
- The AI drafts a resume populated into the selected template
- Users can inline-edit the generated resume
- Users can export the resume as PDF or DOCX
- **Freemium monetization**: 1 free resume generation per user; subsequent generations require payment

### 1.2 Core User Journey

```
Landing Page
    ↓
Sign Up / Log In
    ↓
Template Gallery → Select Template
    ↓  (if Pro template → Payment Gate)
AI Chat Interface (conversational onboarding)
    ↓
AI Drafts Resume → Preview
    ↓
Inline Editor (edit sections, swap layout, change colors)
    ↓
Export (PDF / DOCX / Share Link)
    ↓
Dashboard (manage all resumes)
```

### 1.3 Monetization Gates

| Gate | Free Tier | Paid |
|------|-----------|------|
| Resume Templates | Basic (5-8 designs) | Pro (20+ premium designs) |
| Generations | 1 per account lifetime | Pay-per-use or subscription |
| Export Formats | PDF only | PDF + DOCX + TXT |
| AI Edits | 1 round | Unlimited revisions |
| Storage | 1 resume | Unlimited |

---

## 2. System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│   Next.js 14 App (Web)  ←→  React Native (Mobile - Phase 2)    │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTPS / WebSocket
┌──────────────────────────────▼──────────────────────────────────┐
│                          API GATEWAY                            │
│              (Next.js API Routes / tRPC)                        │
│         Rate Limiting · Auth Middleware · Logging               │
└──────┬──────────────┬──────────────┬──────────────┬────────────┘
       │              │              │              │
┌──────▼───┐  ┌───────▼──┐  ┌───────▼──┐  ┌───────▼──────────┐
│  Auth    │  │ Resume   │  │  AI Chat │  │  Payment         │
│ Service  │  │ Service  │  │  Service │  │  Service         │
│(NextAuth)│  │          │  │(Anthropic│  │  (Stripe)        │
└──────────┘  └──────────┘  │  Claude) │  └──────────────────┘
                             └──────────┘
┌─────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                               │
│  PostgreSQL (Supabase)  ·  Redis (Cache)  ·  S3 (Files/PDFs)   │
└─────────────────────────────────────────────────────────────────┘
```

### 2.1 Key Architectural Decisions

**Monorepo with Next.js full-stack** — keeps frontend and API in one repo, simplifies Claude-assisted development, reduces operational overhead for a solo/small team.

**Supabase** — Postgres + Auth + Storage + Real-time out of the box; accelerates development.

**Anthropic Claude API** — Powers both the conversational data collection and the resume drafting step.

**Stripe** — Industry standard for payment processing; handles subscriptions and one-time charges.

---

## 3. Tech Stack Recommendations

### 3.1 Frontend

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | **Next.js 14** (App Router) | SSR/SSG for SEO, React Server Components, file-based routing |
| Language | **TypeScript** | Type safety, better Claude-assisted dev experience |
| Styling | **Tailwind CSS + shadcn/ui** | Design-first, utility-based, consistent component library |
| Animation | **Framer Motion** | Smooth template previews, chat animations |
| State Management | **Zustand** | Lightweight, simple; good for resume editor state |
| Data Fetching | **TanStack Query (React Query)** | Caching, background refetch, optimistic updates |
| Forms | **React Hook Form + Zod** | Validation, type-safe schema |
| Rich Text / Editor | **TipTap** | Headless resume editor; extensible prose editor |
| PDF Preview | **react-pdf / PDF.js** | In-browser PDF rendering |
| Drag & Drop | **dnd-kit** | Reorder resume sections in editor |

### 3.2 Backend

| Layer | Technology | Why |
|-------|-----------|-----|
| API | **Next.js API Routes** (with tRPC optional) | Collocated, type-safe APIs |
| Database | **Supabase (PostgreSQL)** | Managed Postgres, built-in auth, row-level security |
| ORM | **Prisma** | Type-safe DB access, migrations |
| Auth | **Supabase Auth** (+ NextAuth adapter) | OAuth (Google, LinkedIn), magic links, JWT |
| AI | **Groq API** (free tier) + provider abstraction layer | Chat & resume generation; swap-ready for Claude/OpenAI |
| Payments | **Stripe** | Checkout, webhooks, subscriptions |
| File Storage | **Supabase Storage / AWS S3** | Store generated PDFs, profile photos |
| PDF Generation | **Puppeteer / Playwright** (server-side) | Pixel-perfect PDF from HTML templates |
| Email | **Resend** | Transactional emails (welcome, receipts, exports) |
| Queue | **Upstash QStash** (or BullMQ + Redis) | Background PDF generation jobs |
| Caching | **Upstash Redis** | Session cache, rate limiting, AI response cache |

### 3.3 Infrastructure & DevOps

| Tool | Purpose |
|------|---------|
| **Vercel** | Next.js hosting, edge functions, CI/CD |
| **Supabase Cloud** | Managed Postgres + Auth + Storage |
| **Upstash** | Serverless Redis for rate limiting & queuing |
| **AWS S3** (optional) | Large file storage fallback |
| **Sentry** | Error monitoring |
| **PostHog** | Product analytics, funnel tracking |
| **GitHub Actions** | CI/CD pipeline |

---

## 4. Database Schema Design

### 4.1 Core Tables

```sql
-- Users (managed by Supabase Auth, extended here)
CREATE TABLE profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id),
  email         TEXT UNIQUE NOT NULL,
  full_name     TEXT,
  avatar_url    TEXT,
  plan          TEXT DEFAULT 'free',       -- 'free' | 'pro' | 'lifetime'
  resume_credits INTEGER DEFAULT 1,        -- free credits remaining
  stripe_customer_id TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Resume Templates
CREATE TABLE templates (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  slug          TEXT UNIQUE NOT NULL,      -- e.g. 'minimal-dark', 'executive-blue'
  category      TEXT,                      -- 'minimal' | 'creative' | 'executive' | 'technical'
  thumbnail_url TEXT NOT NULL,
  preview_url   TEXT NOT NULL,
  is_pro        BOOLEAN DEFAULT FALSE,
  price_usd     DECIMAL(10,2),             -- one-time unlock price (if sold individually)
  sort_order    INTEGER DEFAULT 0,
  is_active     BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- User-owned Pro Templates (individual purchases)
CREATE TABLE user_templates (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES profiles(id) ON DELETE CASCADE,
  template_id UUID REFERENCES templates(id),
  purchased_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, template_id)
);

-- Resumes
CREATE TABLE resumes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES profiles(id) ON DELETE CASCADE,
  template_id     UUID REFERENCES templates(id),
  title           TEXT DEFAULT 'My Resume',
  status          TEXT DEFAULT 'draft',   -- 'draft' | 'generating' | 'ready' | 'exported'
  generation_number INTEGER DEFAULT 1,    -- track 1st free vs subsequent paid
  
  -- Resume content (structured JSON)
  content         JSONB NOT NULL DEFAULT '{}',
  
  -- Customization overrides
  customizations  JSONB DEFAULT '{}',     -- colors, fonts, section order
  
  -- Export tracking
  last_exported_at TIMESTAMPTZ,
  export_count    INTEGER DEFAULT 0,
  
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- AI Chat Sessions (one per resume)
CREATE TABLE chat_sessions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id   UUID REFERENCES resumes(id) ON DELETE CASCADE,
  user_id     UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status      TEXT DEFAULT 'active',     -- 'active' | 'completed' | 'abandoned'
  phase       TEXT DEFAULT 'personal',   -- current data collection phase
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Chat Messages
CREATE TABLE chat_messages (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  UUID REFERENCES chat_sessions(id) ON DELETE CASCADE,
  role        TEXT NOT NULL,             -- 'user' | 'assistant'
  content     TEXT NOT NULL,
  metadata    JSONB DEFAULT '{}',        -- structured data extracted per message
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Payments / Transactions
CREATE TABLE transactions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES profiles(id),
  type                TEXT NOT NULL,     -- 'resume_generation' | 'template_unlock' | 'subscription'
  amount_usd          DECIMAL(10,2),
  stripe_payment_id   TEXT UNIQUE,
  stripe_session_id   TEXT,
  status              TEXT DEFAULT 'pending', -- 'pending' | 'completed' | 'failed' | 'refunded'
  metadata            JSONB DEFAULT '{}', -- {resume_id, template_id, ...}
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Exported Files
CREATE TABLE exports (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resume_id   UUID REFERENCES resumes(id) ON DELETE CASCADE,
  user_id     UUID REFERENCES profiles(id),
  format      TEXT NOT NULL,             -- 'pdf' | 'docx'
  file_url    TEXT NOT NULL,
  expires_at  TIMESTAMPTZ,               -- signed URL expiry
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

### 4.2 Resume Content JSON Structure

```json
{
  "personal": {
    "fullName": "Jane Doe",
    "title": "Senior Software Engineer",
    "email": "jane@example.com",
    "phone": "+1-555-0100",
    "location": "San Francisco, CA",
    "linkedin": "linkedin.com/in/janedoe",
    "github": "github.com/janedoe",
    "website": "janedoe.dev",
    "summary": "Experienced engineer with 8 years..."
  },
  "experience": [
    {
      "id": "exp-1",
      "company": "Acme Corp",
      "role": "Senior Engineer",
      "location": "Remote",
      "startDate": "2021-03",
      "endDate": null,
      "isCurrent": true,
      "bullets": [
        "Led migration of monolith to microservices, reducing latency by 40%",
        "Mentored 3 junior engineers"
      ]
    }
  ],
  "education": [
    {
      "id": "edu-1",
      "institution": "MIT",
      "degree": "B.S. Computer Science",
      "startDate": "2013",
      "endDate": "2017",
      "gpa": "3.8",
      "achievements": ["Dean's List", "Hackathon Winner"]
    }
  ],
  "skills": {
    "technical": ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS"],
    "soft": ["Leadership", "Communication", "Problem Solving"],
    "languages": ["English (Native)", "Tamil (Fluent)"]
  },
  "certifications": [
    {
      "id": "cert-1",
      "name": "AWS Solutions Architect",
      "issuer": "Amazon Web Services",
      "date": "2023-06",
      "credentialUrl": "https://..."
    }
  ],
  "projects": [
    {
      "id": "proj-1",
      "name": "OpenMetrics Dashboard",
      "description": "Real-time analytics platform for 10k+ daily users",
      "tech": ["React", "Go", "ClickHouse"],
      "url": "github.com/jane/openmetrics"
    }
  ],
  "achievements": [
    "Forbes 30 Under 30 (2023)",
    "Patent holder: US20230012345"
  ],
  "interests": ["Open Source", "Machine Learning", "Rock Climbing"],
  "sectionOrder": ["personal", "experience", "education", "skills", "certifications", "projects", "achievements"]
}
```

---

## 5. Frontend Architecture

### 5.1 Route Structure (Next.js App Router)

```
app/
├── (marketing)/
│   ├── page.tsx                  # Landing page
│   ├── pricing/page.tsx          # Pricing plans
│   └── about/page.tsx
├── (auth)/
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   └── callback/page.tsx         # OAuth callback
├── (app)/                        # Protected routes
│   ├── dashboard/page.tsx        # User's resume list
│   ├── templates/
│   │   └── page.tsx              # Template gallery
│   ├── builder/
│   │   └── [resumeId]/
│   │       ├── chat/page.tsx     # AI chat onboarding
│   │       ├── preview/page.tsx  # Generated resume preview
│   │       └── editor/page.tsx   # Inline editor
│   └── settings/page.tsx
├── api/
│   ├── auth/[...nextauth]/
│   ├── chat/route.ts             # Streaming AI chat endpoint
│   ├── resume/
│   │   ├── generate/route.ts     # Trigger generation
│   │   └── [id]/route.ts        # CRUD
│   ├── export/route.ts           # PDF/DOCX generation
│   ├── payment/
│   │   ├── checkout/route.ts
│   │   └── webhook/route.ts      # Stripe webhooks
│   └── templates/route.ts
└── layout.tsx
```

### 5.2 Key UI Components

```
components/
├── templates/
│   ├── TemplateGallery.tsx       # Grid with filter tabs
│   ├── TemplateCard.tsx          # Thumbnail + Pro badge + hover preview
│   ├── TemplatePreviewModal.tsx  # Full preview before selection
│   └── ProGate.tsx               # Payment prompt for pro templates
├── chat/
│   ├── ChatInterface.tsx         # Main chat container
│   ├── ChatMessage.tsx           # Individual message bubble
│   ├── ChatInput.tsx             # Text input + send button
│   ├── ChatProgress.tsx          # Phase progress indicator
│   └── QuickReplySuggestions.tsx # Suggested answers
├── editor/
│   ├── ResumeEditor.tsx          # Main editor layout
│   ├── SectionEditor.tsx         # Edit individual sections
│   ├── DraggableSections.tsx     # Reorder sections
│   ├── StylePanel.tsx            # Colors, fonts, spacing
│   └── LivePreview.tsx           # Right-side rendered preview
├── resume/
│   ├── templates/                # HTML template renderers
│   │   ├── MinimalTemplate.tsx
│   │   ├── ExecutiveTemplate.tsx
│   │   └── CreativeTemplate.tsx  # One per template design
│   └── ResumeRenderer.tsx        # Template switcher component
└── shared/
    ├── PaywallModal.tsx
    ├── ExportButton.tsx
    └── CreditBadge.tsx           # Shows remaining free credits
```

### 5.3 State Management (Zustand)

```typescript
// stores/resumeStore.ts
interface ResumeStore {
  // Current resume being built
  currentResume: Resume | null;
  selectedTemplate: Template | null;
  
  // Editor state
  activeSection: string | null;
  isDirty: boolean;
  isSaving: boolean;
  
  // Chat state
  chatPhase: ChatPhase;
  collectedData: Partial<ResumeContent>;
  
  // Actions
  setTemplate: (template: Template) => void;
  updateSection: (section: string, data: any) => void;
  reorderSections: (newOrder: string[]) => void;
  saveResume: () => Promise<void>;
}

type ChatPhase =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'certifications'
  | 'projects'
  | 'achievements'
  | 'interests'
  | 'review'
  | 'generating';
```

---

## 6. Backend Architecture

### 6.1 API Route Design

```
POST   /api/resume                    # Create new resume draft
GET    /api/resume/:id                # Get resume
PATCH  /api/resume/:id                # Update resume content
DELETE /api/resume/:id                # Delete resume

POST   /api/resume/:id/generate       # Trigger AI generation (checks credits)
GET    /api/resume/:id/status         # Poll generation status

POST   /api/chat/:sessionId/message   # Send chat message (streaming)
GET    /api/chat/:sessionId           # Get chat history

GET    /api/templates                 # List all templates
GET    /api/templates/:id             # Get single template

POST   /api/payment/checkout          # Create Stripe checkout session
POST   /api/payment/webhook           # Stripe webhook handler
GET    /api/payment/status/:sessionId # Check payment status

POST   /api/export                    # Generate PDF/DOCX
GET    /api/export/:id                # Get export download URL
```

### 6.2 Middleware Stack

```typescript
// middleware.ts
export const middleware = chain([
  withAuth,          // Validate JWT, attach user to request
  withRateLimit,     // Per-user rate limiting via Redis
  withCSRF,          // CSRF token validation for mutations
  withLogging,       // Request logging to Sentry/PostHog
]);
```

### 6.3 Credit & Gate Check Logic

```typescript
// lib/credits.ts
export async function checkResumeCredit(userId: string): Promise<{
  canGenerate: boolean;
  reason?: 'has_credits' | 'is_pro' | 'no_credits';
  creditsRemaining: number;
}> {
  const profile = await db.profiles.findUnique({ where: { id: userId } });
  
  if (profile.plan === 'pro') {
    return { canGenerate: true, reason: 'is_pro', creditsRemaining: Infinity };
  }
  
  if (profile.resume_credits > 0) {
    return { canGenerate: true, reason: 'has_credits', creditsRemaining: profile.resume_credits };
  }
  
  return { canGenerate: false, reason: 'no_credits', creditsRemaining: 0 };
}

export async function consumeCredit(userId: string): Promise<void> {
  await db.profiles.update({
    where: { id: userId },
    data: { resume_credits: { decrement: 1 } }
  });
}
```

---

## 7. AI Chat & Resume Generation Flow

> **AI Provider: Groq (Free Tier)**  
> Groq runs open-source models (Llama 3, Mixtral) on custom LPU hardware — delivering **5–10x faster** inference than standard GPU providers. The free tier allows up to **30 requests/min** and **14,400 requests/day**, which is sufficient for development and early users. The abstraction layer below makes switching to Claude or OpenAI a one-line config change when needed.

### 7.0 AI Provider Abstraction Layer

Never call Groq (or any AI provider) directly from route handlers. All AI calls go through a provider-agnostic wrapper so you can swap models without touching business logic.

```typescript
// lib/ai/provider.ts
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIStreamOptions {
  messages: AIMessage[];
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

// ─── Streaming (for chat interface) ───────────────────────────────────────────
export async function streamCompletion(
  options: AIStreamOptions,
  onChunk: (text: string) => void
): Promise<string> {
  const stream = await groq.chat.completions.create({
    model: options.model ?? 'llama-3.3-70b-versatile', // best free model on Groq
    max_tokens: options.maxTokens ?? 1024,
    temperature: options.temperature ?? 0.7,
    messages: options.messages,
    stream: true,
  });

  let fullText = '';
  for await (const chunk of stream) {
    const text = chunk.choices[0]?.delta?.content ?? '';
    if (text) {
      fullText += text;
      onChunk(text);
    }
  }
  return fullText;
}

// ─── Single completion (for resume generation — needs full JSON output) ────────
export async function complete(options: AIStreamOptions): Promise<string> {
  const response = await groq.chat.completions.create({
    model: options.model ?? 'llama-3.3-70b-versatile',
    max_tokens: options.maxTokens ?? 4096,
    temperature: options.temperature ?? 0.3, // lower = more deterministic JSON
    messages: options.messages,
    stream: false,
  });

  return response.choices[0]?.message?.content ?? '';
}
```

```typescript
// lib/ai/models.ts — Central model config, easy to update
export const AI_MODELS = {
  // Groq free tier models
  CHAT:       'llama-3.3-70b-versatile',   // fast chat responses
  GENERATION: 'llama-3.3-70b-versatile',   // resume generation (needs large context)
  FAST:       'llama-3.1-8b-instant',       // quick confirmations / summaries

  // Upgrade path (just change these strings when ready)
  // CHAT:       'claude-haiku-4-5',
  // GENERATION: 'claude-sonnet-4-6',
} as const;
```

### Groq Free Tier Limits & Strategy

| Limit | Value | Our Strategy |
|-------|-------|-------------|
| Requests per minute | 30 | Rate limit per-user to 10 req/min via Redis |
| Requests per day | 14,400 | ~480 full resume sessions/day (plenty for launch) |
| Tokens per minute | 6,000 | Keep system prompts concise; prune chat history |
| Context window | 128K (Llama 3.3) | More than enough for full resume sessions |
| Cost | **$0** | Free until you need to scale |

### 7.1 Conversational Data Collection — Phase System

The chatbot follows a structured phase sequence. Each phase has a set of required and optional fields. The AI should not move to the next phase until required fields are satisfied.

```
Phase 1: Personal Info
  Required: full name, email, phone, job title / target role
  Optional: location, LinkedIn, GitHub, website

Phase 2: Professional Summary
  AI generates a draft summary based on Phase 1 data and asks for approval/edits

Phase 3: Work Experience
  Required: at least 1 job (company, role, dates)
  Optional: multiple jobs, bullet points, achievements
  Loop until user says "done" / "no more"

Phase 4: Education
  Required: at least 1 institution + degree
  Optional: GPA, achievements, relevant coursework

Phase 5: Skills
  Required: at least 3 technical skills
  Optional: soft skills, languages, proficiency levels

Phase 6: Certifications
  Optional phase — ask once, skip if user says no

Phase 7: Projects
  Optional — important for developers/freshers

Phase 8: Achievements & Awards
  Optional

Phase 9: Interests / Hobbies
  Optional

Phase 10: Review & Confirm
  AI summarizes all collected data, user confirms or corrects

→ GENERATE RESUME
```

### 7.2 Chat API Implementation (Streaming with Groq)

```typescript
// app/api/chat/route.ts
import { streamCompletion } from '@/lib/ai/provider';
import { AI_MODELS } from '@/lib/ai/models';

export async function POST(req: Request) {
  const { sessionId, userMessage } = await req.json();

  // Load chat history + current phase + collected data
  const session = await db.chatSessions.findUnique({
    where: { id: sessionId },
    include: { messages: { orderBy: { createdAt: 'asc' } } }
  });

  if (!session) return new Response('Session not found', { status: 404 });

  // Save user message first
  await db.chatMessages.create({
    data: { sessionId, role: 'user', content: userMessage }
  });

  // Build message history (prune to last 20 to stay within token limits)
  const history = session.messages.slice(-20).map(m => ({
    role: m.role as 'user' | 'assistant',
    content: m.content,
  }));

  const systemPrompt = buildSystemPrompt(session.phase, session.collectedData);

  // Stream response back to client via SSE
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      let fullText = '';

      await streamCompletion(
        {
          model: AI_MODELS.CHAT,
          messages: [
            { role: 'system', content: systemPrompt },
            ...history,
            { role: 'user', content: userMessage },
          ],
          maxTokens: 512,  // Keep chat responses concise
          temperature: 0.7,
        },
        (chunk) => {
          fullText += chunk;
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ text: chunk })}\n\n`)
          );
        }
      );

      // Save assistant reply + extract structured data
      const extractedData = await extractStructuredData(fullText, session.phase);
      await db.chatMessages.create({
        data: { sessionId, role: 'assistant', content: fullText, metadata: extractedData }
      });

      // Advance phase if current phase is complete
      await maybeAdvancePhase(sessionId, session.phase, extractedData);

      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      controller.close();
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'X-Accel-Buffering': 'no', // Important for Vercel streaming
    }
  });
}

function buildSystemPrompt(phase: ChatPhase, collectedData: Partial<ResumeContent>): string {
  return `
You are a friendly, professional resume building assistant helping a user build their resume through conversation.

CURRENT PHASE: ${phase}
COLLECTED DATA SO FAR: ${JSON.stringify(collectedData, null, 2)}

PHASE INSTRUCTIONS:
${getPhaseInstructions(phase)}

STRICT RULES:
- Ask ONE question at a time. Never list multiple questions.
- Be warm, encouraging, and professional.
- Keep responses SHORT — this is a chat, not an essay (max 3-4 sentences).
- If user gives vague answers, ask ONE specific follow-up.
- After collecting required info for this phase, confirm with a brief summary.
- When the phase is complete, include this exact marker on its own line: PHASE_COMPLETE:${phase}
- Extract data from user responses and include as a JSON marker: DATA:{"key":"value"}
- Never make up or assume information the user hasn't provided.
- If the user goes off-topic, gently redirect back to the resume.
  `.trim();
}
```

### 7.3 Resume Generation Prompt (Groq)

```typescript
// lib/ai/resumeGenerator.ts
import { complete } from '@/lib/ai/provider';
import { AI_MODELS } from '@/lib/ai/models';

export async function generateResume(
  collectedData: ResumeContent,
  templateId: string
): Promise<ResumeContent> {

  const prompt = `
You are an expert resume writer. Using the information below, create a polished, professional resume.

USER'S RAW DATA:
${JSON.stringify(collectedData, null, 2)}

INSTRUCTIONS:
1. Write a compelling 2-3 sentence professional summary tailored to their target role.
2. Rewrite work experience bullets using strong action verbs (Led, Built, Reduced, Increased...).
3. Quantify achievements wherever the user hinted at numbers or impact.
4. Organize skills by relevance to their target role.
5. Ensure all dates use consistent format: "MMM YYYY" (e.g. "Jan 2022").
6. Do not invent any facts, companies, dates, or metrics not provided by the user.
7. Keep each bullet point to 1 line max (ATS-friendly).

CRITICAL: Return ONLY a valid JSON object. No explanation, no preamble, no markdown code fences.
The JSON must exactly match this structure:
${JSON.stringify(RESUME_CONTENT_SCHEMA, null, 2)}
`;

  let attempts = 0;
  while (attempts < 3) {
    try {
      const raw = await complete({
        model: AI_MODELS.GENERATION,
        messages: [{ role: 'user', content: prompt }],
        maxTokens: 4096,
        temperature: 0.2, // Low temp = consistent structured output
      });

      // Strip any accidental markdown fences Llama might add
      const clean = raw.replace(/```json|```/g, '').trim();
      return JSON.parse(clean) as ResumeContent;

    } catch (err) {
      attempts++;
      if (attempts === 3) throw new Error('Resume generation failed after 3 attempts');
      await new Promise(r => setTimeout(r, 1000 * attempts)); // backoff
    }
  }
  throw new Error('Unreachable');
}
```

> **Llama 3.3 tip:** Llama models sometimes wrap JSON in markdown fences despite being told not to. Always strip ` ```json ` fences before parsing. The retry loop handles the rare case where the JSON is malformed.

---

## 8. Payment & Monetization Architecture

### 8.1 Pricing Model

| Product | Price | Description |
|---------|-------|-------------|
| Free Tier | $0 | 1 resume generation, basic templates, PDF export |
| Pay-per-Generation | $4.99 | Single additional resume generation |
| Pro Monthly | $12.99/mo | Unlimited generations, all templates, PDF + DOCX |
| Pro Annual | $99/yr | Same as monthly, 36% savings |
| Template Unlock | $3.99 each | One-time purchase of individual pro template |

### 8.2 Stripe Integration Flow

```
User hits payment gate
        ↓
Frontend calls POST /api/payment/checkout
        ↓
Server creates Stripe Checkout Session
  {
    line_items: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
    metadata: { userId, type: 'resume_generation' | 'template_unlock', resumeId? },
    success_url: '/builder/{resumeId}/chat?session={CHECKOUT_SESSION_ID}',
    cancel_url: '/templates'
  }
        ↓
Redirect to Stripe Checkout
        ↓
User pays
        ↓
Stripe calls POST /api/payment/webhook
        ↓
Webhook handler:
  - Verify Stripe signature
  - On 'checkout.session.completed':
      - Record transaction in DB
      - If type === 'resume_generation': add credit to user
      - If type === 'template_unlock': add to user_templates
      - If type === 'subscription': update profile.plan = 'pro'
        ↓
User redirected to success URL
        ↓
Frontend checks payment status and unlocks feature
```

### 8.3 Webhook Security

```typescript
// app/api/payment/webhook/route.ts
export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature')!;
  
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    return new Response('Webhook signature verification failed', { status: 400 });
  }
  
  // Idempotency: check if we've processed this event already
  const existing = await db.transactions.findUnique({
    where: { stripePaymentId: event.id }
  });
  if (existing) return new Response('Already processed', { status: 200 });
  
  await handleStripeEvent(event);
  return new Response('OK', { status: 200 });
}
```

---

## 9. Resume Template System

### 9.1 Template Architecture

Each template is an HTML/React component that receives a `ResumeContent` object and renders it into a styled layout. Templates are the single source of truth for both screen preview and PDF generation.

```
templates/
├── minimal-clean/
│   ├── index.tsx          # React component (screen preview)
│   ├── styles.ts          # Template-specific style tokens
│   └── thumbnail.png      # 400x560 preview image
├── executive-navy/
│   ├── index.tsx
│   ├── styles.ts
│   └── thumbnail.png
├── creative-sidebar/
│   ├── index.tsx
│   ├── styles.ts
│   └── thumbnail.png
└── template-registry.ts   # Maps slug → component
```

```typescript
// Template interface contract
interface TemplateProps {
  content: ResumeContent;
  customizations?: {
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
    fontSize?: 'sm' | 'md' | 'lg';
    spacing?: 'compact' | 'normal' | 'spacious';
  };
  isPreview?: boolean;       // Scaled-down for gallery thumbnails
}
```

### 9.2 Template Categories to Build (Launch Set)

**Free Templates (5)**
1. `minimal-clean` — Single column, white background, classic
2. `modern-split` — Two-column with sidebar
3. `timeline-grey` — Left border timeline style
4. `compact-dark-header` — Dark header band, clean body
5. `simple-center` — Center-aligned header, ATS-friendly

**Pro Templates (10+)**
6. `executive-navy` — Navy blue accents, serif header, boardroom feel
7. `creative-gradient` — Gradient sidebar, modern icons
8. `tech-monospace` — Developer-focused, monospace font accents, GitHub link prominent
9. `designer-portfolio` — Photo placeholder, bold color blocks
10. `academic-classic` — For researchers/academics
11. `startup-minimal` — Startup culture, clean, lots of white space
12. `international-euro` — European CV style (includes photo, date of birth fields optional)
13. `two-page-executive` — 2-page layout for senior professionals

---

## 10. Resume Editor & Export System

### 10.1 Editor Architecture

The editor is a split-panel interface:
- **Left panel**: Structured form editors per section (Personal Info, Experience cards, etc.)
- **Right panel**: Live real-time rendered resume preview

```typescript
// Editor component structure
<ResumeEditor resumeId={id}>
  <EditorSidebar>
    <SectionNav />              // Jump to section
    <StyleControls />           // Colors, fonts
  </EditorSidebar>
  
  <EditorMain>
    <DraggableSections>         // Reorder sections via drag
      <SectionEditor type="personal" />
      <SectionEditor type="experience" />
      // ...
    </DraggableSections>
  </EditorMain>
  
  <LivePreview>
    <ResumeRenderer             // Uses the same template component
      template={selectedTemplate}
      content={editedContent}
    />
  </LivePreview>
</ResumeEditor>
```

### 10.2 PDF Generation (Server-Side)

PDF generation is done server-side using Playwright (headless Chromium) which renders the exact same HTML template used for preview and captures it as a pixel-perfect PDF.

```typescript
// lib/pdfGenerator.ts
import { chromium } from 'playwright';

export async function generatePDF(resumeId: string): Promise<Buffer> {
  const resume = await db.resumes.findUnique({
    where: { id: resumeId },
    include: { template: true }
  });

  const html = renderTemplateToHTML(resume.content, resume.template);
  
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  
  const pdf = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 }
  });
  
  await browser.close();
  
  // Upload to S3/Supabase Storage
  const url = await uploadFile(`exports/${resumeId}-${Date.now()}.pdf`, pdf, 'application/pdf');
  
  // Record export
  await db.exports.create({
    data: { resumeId, userId: resume.userId, format: 'pdf', fileUrl: url }
  });
  
  return pdf;
}
```

**Note:** PDF generation is a CPU/memory-heavy operation. Run it as a background job via Upstash QStash or a dedicated worker, not in a Vercel edge function.

### 10.3 DOCX Export

For DOCX export (Pro feature), use the `docx` npm package to programmatically build a Word document from the resume content, matching the template structure as closely as possible.

---

## 11. Authentication & User Management

### 11.1 Auth Flow

```
OAuth (Google / LinkedIn)
  ↓
Supabase Auth → creates auth.users record
  ↓
Database trigger → creates profiles record with default values
  ↓  
JWT issued → stored in HTTP-only cookie
  ↓
All API routes validate JWT via middleware
```

### 11.2 Row-Level Security (RLS)

Supabase RLS ensures users can only access their own data:

```sql
-- Resumes: users can only read/write their own
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users own their resumes" ON resumes
  FOR ALL USING (auth.uid() = user_id);

-- Chat messages: via session ownership
CREATE POLICY "Users own their chat sessions" ON chat_messages
  FOR ALL USING (
    session_id IN (
      SELECT id FROM chat_sessions WHERE user_id = auth.uid()
    )
  );
```

### 11.3 LinkedIn OAuth (Important for Resume)

LinkedIn OAuth is especially valuable because it can pre-populate resume data:

```typescript
// After LinkedIn OAuth callback
async function handleLinkedInCallback(accessToken: string, userId: string) {
  const profile = await fetchLinkedInProfile(accessToken);
  
  // Pre-seed the user's resume data
  const prefilledData: Partial<ResumeContent> = {
    personal: {
      fullName: profile.localizedFirstName + ' ' + profile.localizedLastName,
      headline: profile.headline,
      // ... map LinkedIn fields
    }
  };
  
  await db.profiles.update({
    where: { id: userId },
    data: { linkedinData: prefilledData }
  });
}
```

---

## 12. Edge Cases & Error Handling

### 12.1 AI Chat Edge Cases

| Edge Case | Handling Strategy |
|-----------|------------------|
| User gives empty / very short answers | AI asks for elaboration with specific prompt |
| User enters data in wrong phase | AI gracefully captures it and stores in correct section |
| User wants to go back to a previous phase | "Back" button in UI resets phase, AI acknowledges |
| User abandons mid-chat | Save chat state; resume from last phase on return |
| AI gives incorrect extracted data | User can manually correct in editor post-generation |
| AI generation returns invalid JSON | Retry with stricter prompt; fall back to structured form |
| User enters offensive / irrelevant content | System prompt restricts scope; AI redirects politely |
| Very long work history (10+ jobs) | AI asks to focus on last 3-5 most relevant; user can add more in editor |
| Non-English input | Detect language, respond in same language, generate resume in English (or user's language) |
| User has no work experience (fresher) | Detect and shift emphasis to education, projects, skills |

### 12.2 Payment Edge Cases

| Edge Case | Handling |
|-----------|---------|
| Payment window closed before completion | Stripe session expires; user can restart checkout |
| Webhook received before redirect | Idempotency check handles duplicate events |
| Credit consumed but generation fails | Rollback credit, log error, retry generation |
| Template unlocked but not reflected | Webhook retry + manual status check endpoint |
| Duplicate payment attempts | Stripe's idempotency keys prevent double charge |
| Refund requested | Manual via Stripe dashboard; revoke credit/access |

### 12.3 Resume Generation Edge Cases

| Edge Case | Handling |
|-----------|---------|
| Claude API timeout | Queue retry (max 3), show loading state |
| JSON parse error from AI | Retry with temperature=0, stricter schema prompt |
| Generation takes too long (>30s) | Background job + WebSocket notification when done |
| User navigates away during generation | Background job continues; notify via email when ready |
| Template renders incorrectly for content length | CSS overflow handling; multi-page support |
| Resume too long for template | AI warned in prompt; editor offers "compact" mode |

### 12.4 Export Edge Cases

| Edge Case | Handling |
|-----------|---------|
| PDF generation fails | Retry queue; fallback to browser print |
| File too large | Compress images; strip unnecessary styles |
| Export URL expires | Regenerate on request; show "download expired" UI |
| Special characters in content | Proper UTF-8 encoding in PDF/DOCX generation |
| Emoji in resume content | Strip emojis in DOCX; allow in PDF |

### 12.5 User Account Edge Cases

| Edge Case | Handling |
|-----------|---------|
| User deletes account mid-generation | Cascade delete or orphan job gracefully |
| Same user logs in from multiple tabs | Zustand state sync via React Query invalidation |
| Session expires during editing | Auto-save on change; prompt re-login, restore after |
| User upgrades to Pro mid-chat | Credit check passes; no interruption |
| Free credit used on corrupt generation | Credit refund policy; support ticket flow |

---

## 13. Security Considerations

### 13.1 Key Security Measures

**Authentication & Authorization**
- All routes protected by JWT middleware
- Row-level security on all database tables
- CSRF tokens on all state-modifying API calls
- Rate limiting: 100 requests/min per user (Redis-based)

**Payment Security**
- Never store card data (Stripe tokenizes all payment info)
- Stripe webhook signature verification mandatory
- Idempotency keys on all Stripe API calls
- Transactions recorded atomically

**AI Prompt Injection Prevention**
- User content is never interpolated directly into system prompts
- All user input is passed as user-role messages only
- Output from Claude is validated against schema before storage

**Data Privacy**
- Resume content stored encrypted at rest (Supabase default AES-256)
- No personal data logged in application logs
- GDPR: account deletion removes all personal data
- Generated PDF files signed URLs expire in 7 days

**File Upload Security**
- Profile photos: validate MIME type, max 5MB, store in isolated bucket
- No user-uploaded file ever executed server-side

---

## 14. Scalability & Performance

### 14.1 Performance Strategies

**Frontend**
- Next.js Static generation for marketing pages (instant load)
- React Server Components for dashboard (no client JS for initial data)
- Template thumbnails: optimized WebP, lazy loaded
- Resume preview: virtualized rendering for long resumes
- Code splitting: editor and chat loaded on demand

**Backend**
- PDF generation offloaded to background queue (never blocks API)
- Redis cache for template data (rarely changes)
- Database indexes on `user_id`, `created_at`, `status` columns
- Supabase connection pooling via PgBouncer (built-in)

**AI Cost Optimization**
- Cache generated resume content in DB — never re-call Claude for same content
- Chat history pruning: send last N messages + summary, not full history
- Batch similar requests if applicable

### 14.2 Scaling Path

| Users | Infrastructure | Cost ~|
|-------|---------------|-------|
| 0–1K | Vercel Hobby + Supabase Free + Upstash Free | <$50/mo |
| 1K–10K | Vercel Pro + Supabase Pro + Upstash Pay-as-you-go | ~$150/mo |
| 10K–100K | Vercel Pro + Supabase Pro + Dedicated Redis | ~$500/mo |
| 100K+ | Custom infra, dedicated PDF workers, CDN for exports | $2000+/mo |

---

## 15. Mobile Strategy (Phase 2)

### 15.1 React Native / Expo Approach

Since the web is built with React and TypeScript, the logical mobile path is **Expo (React Native)** with **shared business logic**.

**Shared code between Web and Mobile:**
- API client functions (`lib/api/*`)
- Zustand stores (with hydration)
- Zod validation schemas
- TypeScript types

**Platform-specific implementations:**
- UI components (Web: shadcn/Tailwind → Mobile: NativeWind / Tamagui)
- File export (Web: Blob download → Mobile: `expo-sharing` + `expo-file-system`)
- Payments (Web: Stripe.js → Mobile: `@stripe/stripe-react-native`)
- Chat UI (adapted for mobile keyboard handling)

### 15.2 Mobile-Specific Considerations

- Resume editing on mobile: simplified section-by-section editor (full split-panel doesn't work on small screens)
- PDF preview: use `expo-pdf` for in-app preview
- Camera permission: allow photo upload for profile photo
- Push notifications: notify when resume is generated (especially for slow generations)
- Offline support: cache current resume draft in AsyncStorage

---

## 16. Development Phases & Milestones

### Phase 1 — Foundation (Weeks 1-3)
- [ ] Project setup: Next.js, TypeScript, Tailwind, Supabase, Prisma
- [ ] Authentication: Supabase Auth + Google OAuth
- [ ] Database schema creation + RLS policies
- [ ] Landing page (marketing) design
- [ ] Template gallery UI (hardcoded templates)
- [ ] Basic template renderer components (2-3 templates)

### Phase 2 — AI Chat (Weeks 4-6)
- [ ] Anthropic Claude API integration
- [ ] Chat UI component (streaming responses)
- [ ] Phase-based conversation system
- [ ] Structured data extraction from chat
- [ ] Chat session persistence
- [ ] Phase progress indicator

### Phase 3 — Resume Generation & Editor (Weeks 7-9)
- [ ] Resume generation from collected data
- [ ] Resume editor (TipTap + section forms)
- [ ] Live preview panel
- [ ] Section drag-and-drop reordering
- [ ] Style customization panel (colors, fonts)
- [ ] Auto-save functionality

### Phase 4 — Export & Payments (Weeks 10-12)
- [ ] PDF generation (Playwright server-side)
- [ ] DOCX generation (docx npm package)
- [ ] Stripe integration (checkout + webhooks)
- [ ] Credit system (free/paid tracking)
- [ ] Pro template unlock flow
- [ ] Subscription plan (Pro monthly/annual)

### Phase 5 — Polish & Launch (Weeks 13-15)
- [ ] Expand to 8+ templates (free) + 10+ pro
- [ ] Dashboard UI (resume management)
- [ ] Email notifications (Resend)
- [ ] Error tracking (Sentry)
- [ ] Analytics (PostHog)
- [ ] Performance optimization
- [ ] Beta testing with 10-20 users
- [ ] Production launch

### Phase 6 — Mobile (Weeks 16-22)
- [ ] Expo project setup with shared logic
- [ ] Mobile-adapted UI components
- [ ] App Store + Play Store submission

---

## 17. Infrastructure & Deployment

### 17.1 Environment Variables

```env
# App
NEXT_PUBLIC_APP_URL=https://yourapp.com

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# AI — Groq (free tier)
# Get key at: https://console.groq.com
GROQ_API_KEY=gsk_...

# AI Provider config (change to 'anthropic' or 'openai' when upgrading)
AI_PROVIDER=groq

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRO_MONTHLY_PRICE_ID=
STRIPE_PRO_ANNUAL_PRICE_ID=
STRIPE_GENERATION_PRICE_ID=

# Redis (Upstash)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Storage
SUPABASE_STORAGE_BUCKET=resumes

# Email (Resend)
RESEND_API_KEY=
EMAIL_FROM=noreply@yourapp.com

# Monitoring
SENTRY_DSN=
NEXT_PUBLIC_POSTHOG_KEY=
```

### 17.2 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run type-check
      - run: npm run lint
      - run: npm run test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: vercel/actions/deploy@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 18. Cost Estimation

### 18.1 Operational Costs at Launch (~100 users/month)

| Service | Plan | Monthly Cost |
|---------|------|-------------|
| Vercel | Pro | $20 |
| Supabase | Pro | $25 |
| Groq API | Free tier | **$0** (up to 14,400 req/day) |
| Stripe | 2.9% + $0.30 per transaction | Variable |
| Upstash Redis | Pay-as-you-go | ~$5 |
| Resend Email | Free (100/day) → $20 | $0–$20 |
| Sentry | Free (5K errors) | $0 |
| **Total** | | **~$45–$65/mo** |

### 18.2 Revenue Targets

| Users | Avg Revenue/User | MRR Target |
|-------|-----------------|-----------|
| 100 | $2 | $200 |
| 1,000 | $3 | $3,000 |
| 5,000 | $4 | $20,000 |
| 10,000 | $5 | $50,000 |

---

## 19. MVP v1 — Zero Cost Setup

> **Goal:** Build and validate the full product with real users spending **$0/month** on infrastructure.  
> Every service below has a genuine free tier with no credit card required (except Stripe, which only charges on actual transactions).

---

### 19.1 MVP Free Stack — Service by Service

| Service | Free Plan | Hard Limits | Verdict |
|---------|-----------|-------------|---------|
| **Vercel Hobby** | Free forever | 100GB bandwidth/mo, 6hr build time | ✅ Perfect for MVP |
| **Supabase Free** | Free forever | 500MB DB, 1GB file storage, 50MB uploads, 2 projects | ✅ Fine for hundreds of users |
| **Groq API** | Free forever | 14,400 req/day, 30 req/min, 6K tokens/min | ✅ ~480 full resume sessions/day |
| **Stripe** | No monthly fee | 2.9% + $0.30 per transaction only | ✅ $0 until someone pays |
| **Upstash Redis** | Free forever | 10,000 commands/day, 256MB storage | ✅ Enough for rate limiting |
| **Resend** | Free forever | 100 emails/day, 3,000/month | ✅ Fine for MVP signups + receipts |
| **Sentry** | Free forever | 5,000 errors/month, 10K perf events | ✅ More than enough |
| **html2pdf.js** | Open source | No limits (runs in browser) | ✅ Replaces Playwright for MVP |
| **GitHub** | Free | Unlimited public/private repos | ✅ |
| **Total** | | | **$0 / month** 🎉 |

---

### 19.2 The One MVP Compromise — PDF Generation

The full production stack uses **Playwright** (server-side headless Chrome) for pixel-perfect PDF exports. But Vercel Hobby **does not support Playwright** — Chromium binaries are too large for serverless functions.

**MVP Solution: Browser-side PDF with `html2pdf.js`**

```bash
npm install html2pdf.js
```

```typescript
// lib/export/browserPDF.ts
// Runs entirely in the browser — no server needed

export async function exportToPDF(resumeElementId: string, filename: string): Promise<void> {
  const { default: html2pdf } = await import('html2pdf.js');

  const element = document.getElementById(resumeElementId);
  if (!element) throw new Error('Resume element not found');

  const options = {
    margin:      [0, 0, 0, 0],
    filename:    `${filename}.pdf`,
    image:       { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, letterRendering: true },
    jsPDF:       { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak:   { mode: ['avoid-all', 'css', 'legacy'] },
  };

  await html2pdf().set(options).from(element).save();
}
```

```tsx
// components/editor/ExportButton.tsx
import { exportToPDF } from '@/lib/export/browserPDF';

export function ExportButton({ resumeId }: { resumeId: string }) {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      await exportToPDF(`resume-preview-${resumeId}`, `resume-${resumeId}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleExport} disabled={loading}>
      {loading ? 'Generating PDF...' : 'Export PDF'}
    </button>
  );
}
```

**Trade-offs of browser-side PDF (acceptable for MVP):**

| Aspect | html2pdf.js (MVP) | Playwright (Production) |
|--------|-------------------|------------------------|
| Cost | $0 | Requires Vercel Pro or worker server |
| Quality | Good (95%) | Pixel-perfect (100%) |
| Speed | 2–4s client-side | 3–6s server-side |
| Custom fonts | Limited | Full support |
| Multi-page | Works with config | Flawless |
| Server load | Zero | CPU intensive |

---

### 19.3 MVP Environment Variables (`.env.local`)

```env
# ── App ────────────────────────────────────────────────
NEXT_PUBLIC_APP_URL=http://localhost:3000

# ── Supabase (free tier) ───────────────────────────────
# Get from: https://supabase.com → New Project → Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# ── Groq (free tier) ───────────────────────────────────
# Get from: https://console.groq.com → API Keys → Create
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxx

# ── Stripe (no monthly cost) ───────────────────────────
# Get from: https://dashboard.stripe.com → Developers → API Keys
# Use TEST keys during MVP!
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxx

# ── Upstash Redis (free tier) ──────────────────────────
# Get from: https://console.upstash.com → Create Database → REST API
UPSTASH_REDIS_REST_URL=https://xxx-xxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=AXxxxxxxxxxxxxxxxxxxxxxxxxxx

# ── Resend (free tier) ─────────────────────────────────
# Get from: https://resend.com → API Keys
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
EMAIL_FROM=onboarding@resend.dev   # use this domain on free plan

# ── Sentry (free tier) ─────────────────────────────────
# Get from: https://sentry.io → New Project → DSN
SENTRY_DSN=https://xxxxxxxx@o0.ingest.sentry.io/0

# ── PDF Export ─────────────────────────────────────────
# MVP: browser-side (no env var needed — html2pdf.js is client-only)
PDF_EXPORT_MODE=browser   # switch to 'server' when upgrading to Vercel Pro
```

---

### 19.4 MVP Feature Scope — What to Build vs Defer

Be ruthless about scope. Ship the core loop fast, validate, then add features.

#### ✅ Build in MVP v1
- [ ] Google OAuth login (Supabase — 5 min setup)
- [ ] Template gallery (3 free templates, 0 pro templates initially)
- [ ] AI chat onboarding (all 10 phases via Groq)
- [ ] Resume generation → rendered preview
- [ ] Basic inline editor (edit text fields, no drag-and-drop yet)
- [ ] Browser-side PDF export (html2pdf.js)
- [ ] Credit system (1 free generation tracked in DB)
- [ ] Stripe checkout for 2nd generation ($4.99 pay-per-use)
- [ ] User dashboard (list of resumes)
- [ ] Basic error handling + Sentry

#### ⏳ Defer to v1.1 (Post-MVP)
- [ ] Pro template designs (add after validating willingness to pay)
- [ ] DOCX export (complex, low MVP priority)
- [ ] Drag-and-drop section reorder
- [ ] Style customization panel (colors, fonts)
- [ ] Email notifications (Resend)
- [ ] LinkedIn OAuth pre-fill
- [ ] Subscription plan (add after pay-per-use validates)
- [ ] Server-side PDF (Playwright — needs Vercel Pro)
- [ ] PostHog analytics

#### 🚫 Do Not Build for MVP
- Mobile app (React Native)
- Multi-language support
- Team/enterprise features
- Resume sharing / public links
- Cover letter generation
- ATS score checker

---

### 19.5 MVP Local Development Setup

```bash
# 1. Clone and install
git clone https://github.com/yourname/ai-resume-builder
cd ai-resume-builder
npm install

# 2. Copy env template
cp .env.example .env.local
# Fill in the values from 19.3 above

# 3. Set up database
npx prisma generate
npx prisma db push        # pushes schema to Supabase free DB

# 4. Run locally
npm run dev               # http://localhost:3000

# 5. Test Stripe webhooks locally
npm install -g stripe
stripe login
stripe listen --forward-to localhost:3000/api/payment/webhook
```

---

### 19.6 MVP Supabase Free Tier — Usage Projections

| Resource | Free Limit | MVP Usage (50 users) | Headroom |
|----------|-----------|----------------------|----------|
| Database size | 500 MB | ~5 MB | 99% free |
| File storage | 1 GB | ~50 MB (PDFs) | 95% free |
| Auth users | 50,000 | 50 | ✅ |
| API requests | Unlimited | — | ✅ |
| Realtime connections | 200 concurrent | ~5 | ✅ |

You can comfortably run **500+ users** before hitting Supabase free limits.

---

### 19.7 MVP → Production Upgrade Triggers

Track these metrics. When you hit a trigger, upgrade that specific service.

| Trigger | Action | Cost Added |
|---------|--------|-----------|
| 10 paying users | Upgrade Vercel Hobby → Pro (enables Playwright) | +$20/mo |
| Supabase DB > 400MB | Upgrade Supabase Free → Pro | +$25/mo |
| Groq > 10,000 req/day consistently | Add Groq paid tier or switch to Claude Haiku | ~$10–30/mo |
| Resend > 2,500 emails/month | Upgrade Resend Free → $20 plan | +$20/mo |
| Redis > 8,000 commands/day | Upgrade Upstash Free → Pay-as-you-go | ~$1–5/mo |
| First enterprise user inquiry | Evaluate dedicated infra | TBD |

**Bottom line:** You can realistically reach **$500+ MRR before spending a single dollar on infrastructure.** Every service above scales gracefully — no sudden "upgrade cliff" that breaks the bank.

---

### 19.8 MVP Checklist — Ready to Ship?

```
Pre-launch checklist:

Auth
  [ ] Google OAuth works end-to-end
  [ ] Auth state persists across page refreshes
  [ ] Logged-out users redirected to login on protected routes

AI Chat
  [ ] All 10 phases complete without errors
  [ ] Phase advancement works correctly
  [ ] Chat history saved to DB
  [ ] Handles empty / very short user answers gracefully

Resume Generation
  [ ] Generated resume populates the selected template correctly
  [ ] JSON parse errors are caught and retried
  [ ] Credit is consumed only on successful generation

Editor
  [ ] Text fields are editable
  [ ] Changes auto-save (debounced, 2s)
  [ ] No data loss on page refresh (loads from DB)

Export
  [ ] PDF exports correctly in Chrome, Firefox, Safari
  [ ] Filename is sanitized (no special characters)

Payments
  [ ] Stripe TEST mode checkout completes
  [ ] Webhook receives event and adds credit
  [ ] User can generate 2nd resume after payment
  [ ] Free users blocked from 2nd generation before paying

General
  [ ] Sentry capturing errors in production
  [ ] No console errors in production build
  [ ] Mobile-responsive layout (basic — editor may be desktop-only)
  [ ] 404 and error pages exist
```

---

## Appendix A: Folder Structure

```
ai-resume-builder/
├── app/                          # Next.js App Router
├── components/                   # Shared UI components
├── lib/                          # Business logic
│   ├── ai/                       # Groq/AI provider wrappers
│   ├── db/                       # Prisma client + queries
│   ├── payments/                 # Stripe helpers
│   ├── export/                   # PDF export (html2pdf MVP → Playwright prod)
│   └── utils/                    # Shared utilities
├── templates/                    # Resume template components
├── stores/                       # Zustand stores
├── hooks/                        # Custom React hooks
├── types/                        # TypeScript types
├── prisma/                       # Schema + migrations
├── public/                       # Static assets
│   └── templates/thumbnails/     # Template preview images
└── scripts/                      # Build/dev scripts
```

---

## Appendix B: AI Provider Upgrade Path

The abstraction layer in `lib/ai/provider.ts` makes switching AI providers a config change, not a code rewrite.

### Current: Groq (Free)
```env
GROQ_API_KEY=gsk_...
```
Models: `llama-3.3-70b-versatile` (chat + generation), `llama-3.1-8b-instant` (fast tasks)

### Upgrade to Anthropic Claude
```typescript
// lib/ai/provider.ts — swap implementation
import Anthropic from '@anthropic-ai/sdk';
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Update AI_MODELS in models.ts:
CHAT:       'claude-haiku-4-5',       // ~$0.01-0.02 per session
GENERATION: 'claude-sonnet-4-6',      // ~$0.03-0.05 per resume
```

### Upgrade to OpenAI
```typescript
import OpenAI from 'openai';
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

CHAT:       'gpt-4o-mini',
GENERATION: 'gpt-4o',
```

### When to Upgrade from Groq
- Groq free tier is hitting daily limits (14,400 req/day = ~480 users/day)
- JSON output reliability needs improvement (Claude is more consistent)
- Resume quality needs to be higher for premium positioning
- Moving to production with paying users

### Recommended Prompting for Claude-assisted Development

**For component generation:**
> "Build a React component `TemplateCard.tsx` using TypeScript and Tailwind CSS. It receives a `Template` type (see types/index.ts) and should show: thumbnail image, template name, a Pro badge if `is_pro=true`, a hover overlay with 'Use This Template' button, and a lock icon on Pro templates for free users."

**For API routes:**
> "Write a Next.js App Router API route at `app/api/resume/generate/route.ts`. It should: (1) validate the user JWT, (2) check if user has credits using `lib/credits.ts`, (3) call `lib/ai/resumeGenerator.ts` to generate the resume, (4) consume one credit on success, (5) save the result to the DB. Handle errors with proper HTTP status codes."

**For debugging:**
> Always paste the error message, the relevant code file, and the expected vs actual behavior.

---

*End of Architecture Document*
*This document is intended to be a living reference — update it as the application evolves.*
