'use client';

import { useState, useRef, useCallback, useEffect, useLayoutEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { ChatPanel } from './ChatPanel';
import { PreviewPanel } from './PreviewPanel';
import { useResumeStore, selectBuilderResume } from '@/store/resumeStore';
import { INITIAL_BUILDER_RESUME, BUILDER_STEP_LABELS } from '@/lib/constants';
import type { ChatMessage, GeneratingState, BuilderResume } from '@/lib/types';

const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

const SCENES = [
  {
    events: [
      { ai: "Welcome back, Eliza 👋  We're picking up at work experience." },
      { typing: 700 },
      { ai: "I see you're a Senior Product Designer at Linear. What's the biggest project you've shipped there so far?" },
      { chips: ["A design system", "Onboarding redesign", "Mobile app", "Let me describe"], step: 3, progress: 22, focusJob: 'linear' },
    ],
  },
  {
    events: [
      { resume: (s: BuilderResume) => ({ ...s, experience: s.experience.map(j => j.id === 'linear' ? { ...j, bulletsLoading: true } : j) }) },
      { typing: 950 },
      { ai: "Nice — a design system can be a real flex if you can show its reach." },
      { typing: 700 },
      { ai: "Roughly how many engineers use it day-to-day?" },
      { chips: ["40+", "100+", "Whole company", "Not sure"], step: 3, progress: 28, focusJob: 'linear' },
    ],
  },
  {
    events: [
      { typing: 800 },
      { ai: "Perfect. And the impact on shipping time? A rough estimate works." },
      { chips: ["Cut handoff in half", "30% faster", "Hard to measure"], step: 3, progress: 32, focusJob: 'linear' },
    ],
  },
  {
    events: [
      { typing: 600 },
      { ai: "Let me draft a bullet that sells it without overselling…" },
      { generating: 1500, label: "Polishing your bullet" },
      { ai: "Here's how I'd write it:" },
      { suggest: "Designed and shipped a design system used by 40+ engineers, cutting design-to-engineering handoff time by ~50% across product squads." },
      { resume: (s: BuilderResume) => ({
        ...s,
        experience: s.experience.map(j => j.id === 'linear' ? {
          ...j, state: 'filled' as const, bulletsLoading: false,
          bullets: ['Designed and shipped a design system used by 40+ engineers, cutting design-to-engineering handoff time by ~50% across product squads.'],
        } : j),
      }) },
      { chips: ["Looks great", "Make it punchier", "Tone down 'shipped'", "Rewrite"], step: 3, progress: 36, focusJob: 'linear' },
    ],
  },
  {
    events: [
      { typing: 700 },
      { ai: "Locked in. One more bullet for Linear, or move to Stripe?" },
      { chips: ["Move to Stripe", "Add another Linear bullet", "Skip to Education"], step: 3, progress: 40 },
    ],
  },
  {
    events: [
      { resume: (s: BuilderResume) => ({
        ...s,
        experience: [
          ...s.experience,
          { id: 'stripe', company: 'Stripe', role: 'Product Designer, Payments', dates: '2020 — 2023', bullets: [], bulletsLoading: true, state: 'partial' as const },
        ],
      }) },
      { typing: 900 },
      { ai: "Onto Stripe — you were on Payments. What's the highlight reel?" },
      { chips: ["Checkout flow", "Subscription billing", "Mobile SDK", "Let me describe"], step: 4, progress: 46, focusJob: 'stripe' },
    ],
  },
  {
    events: [
      { typing: 1100 },
      { ai: "Checkout's a big surface. Was it web, mobile, both? And anything quantifiable on the impact side — conversion, latency, anything?" },
      { chips: ["Both, +18% conversion", "Web, faster checkout", "Mobile SDK", "Hard to measure"], step: 4, progress: 50, focusJob: 'stripe' },
    ],
  },
  {
    events: [
      { typing: 600 },
      { ai: "Beautiful — that's a real headline number." },
      { generating: 1500, label: "Drafting your Stripe bullet" },
      { ai: "Here's the draft:" },
      { suggest: "Led the redesign of Stripe Checkout across web and mobile — contributed to an 18% lift in conversion and a 220ms reduction in time-to-payment." },
      { resume: (s: BuilderResume) => ({
        ...s,
        experience: s.experience.map(j => j.id === 'stripe' ? {
          ...j, state: 'filled' as const, bulletsLoading: false,
          bullets: ['Led the redesign of Stripe Checkout across web and mobile — contributed to an 18% lift in conversion and a 220ms reduction in time-to-payment.'],
        } : j),
      }) },
      { chips: ["Move to Education", "Edit this", "Add another bullet"], step: 4, progress: 56, focusJob: 'stripe' },
    ],
  },
  {
    events: [
      { typing: 800 },
      { ai: "Education's quick. Where'd you study, and what's the degree?" },
      { chips: ["RISD — BFA Graphic Design", "Skip education", "I'm self-taught"], step: 5, progress: 62 },
    ],
  },
  {
    events: [
      { resume: (s: BuilderResume) => ({
        ...s,
        educationState: 'filled' as const,
        education: [{ school: 'Rhode Island School of Design', degree: 'BFA, Graphic Design', dates: '2014 — 2018' }],
      }) },
      { typing: 700 },
      { ai: "Done. Onto skills — let me pull them from your work history, or you can paste a list." },
      { chips: ["Extract from experience", "Let me paste", "Suggest top skills"], step: 6, progress: 70 },
    ],
  },
  {
    events: [
      { typing: 600 },
      { generating: 1400, label: "Extracting your skills" },
      { resume: (s: BuilderResume) => ({
        ...s,
        skillsState: 'filled' as const,
        skills: ['Figma', 'Design Systems', 'Prototyping', 'Motion', 'SwiftUI', 'React', 'Design Strategy', 'A/B Testing'],
      }) },
      { ai: "Pulled these from your bullets. Tap to remove anything that doesn't fit." },
      { chips: ["These work", "Add a few more", "Remove some"], step: 6, progress: 78 },
    ],
  },
  {
    events: [
      { typing: 700 },
      { ai: "Last big one — your summary. Want me to draft based on everything so far?" },
      { chips: ["Yes, draft it", "I'll write it", "Skip summary"], step: 7, progress: 84 },
    ],
  },
  {
    events: [
      { typing: 700 },
      { generating: 1700, label: "Writing your summary" },
      { ai: "Tone-neutral, no fluff:" },
      { suggest: "Senior product designer with 7+ years across fintech and developer tools. Currently building design systems at Linear; previously shipped Stripe Checkout. Equally comfortable in Figma and in code." },
      { resume: (s: BuilderResume) => ({
        ...s,
        summaryState: 'filled' as const,
        summary: "Senior product designer with 7+ years across fintech and developer tools. Currently building design systems at Linear; previously shipped Stripe Checkout. Equally comfortable in Figma and in code.",
      }) },
      { chips: ["Looks great", "More confident", "Less corporate"], step: 7, progress: 92 },
    ],
  },
  {
    events: [
      { typing: 800 },
      { ai: "Your resume's looking sharp. Ready to export?" },
      { chips: ["Export PDF", "Preview full size", "Keep refining"], step: 10, progress: 100 },
    ],
  },
  {
    events: [
      { typing: 700 },
      { ai: "Exported — copy's headed to your inbox too. Best of luck out there 🚀" },
      { chips: ["Build a cover letter", "Edit the resume", "Done"], step: 10, progress: 100 },
    ],
  },
];

export function BuilderShell() {
  const builderResume = useResumeStore(selectBuilderResume);
  const setBuilderResume = useResumeStore(s => s.setBuilderResume);
  const resetBuilderResume = useResumeStore(s => s.resetBuilderResume);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [generating, setGenerating] = useState<GeneratingState | null>(null);
  const [chips, setChips] = useState<string[] | null>(null);
  const [step, setStep] = useState({ num: 3, total: 10, progress: 22, label: 'Work Experience' });
  const [input, setInput] = useState('');
  const [zoom, setZoom] = useState<'fit' | '100'>('fit');
  const [focusJob, setFocusJob] = useState('linear');
  const [resetKey, setResetKey] = useState(0);

  const sceneRef = useRef(-1);
  const busyRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping, chips]);

  // Streaming API mutation for real user messages (Phase 2)
  const chatMutation = useMutation({
    mutationFn: async (userMessage: string) => {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, resume: builderResume }),
      });
      if (!res.ok) throw new Error('Chat API error');
      const reader = res.body?.getReader();
      if (!reader) return '';
      let fullText = '';
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                fullText += parsed.text;
                setMessages(m => {
                  const last = m[m.length - 1];
                  if (last?.role === 'ai' && last.streaming) {
                    return [...m.slice(0, -1), { ...last, text: fullText }];
                  }
                  return [...m, { role: 'ai' as const, text: fullText, streaming: true }];
                });
              }
            } catch {}
          }
        }
      }
      return fullText;
    },
    onSuccess: () => {
      setMessages(m => m.map(msg =>
        msg.streaming ? { ...msg, streaming: false } : msg
      ));
      busyRef.current = false;
    },
    onError: () => {
      setMessages(m => [...m, { role: 'ai', text: 'Something went wrong. Please try again.' }]);
      busyRef.current = false;
    },
  });

  const playScene = useCallback(async (idx: number) => {
    const scene = SCENES[idx];
    if (!scene) return;
    busyRef.current = true;
    setChips(null);

    for (const evt of scene.events as Record<string, unknown>[]) {
      if (evt.typing) {
        setIsTyping(true);
        await sleep(evt.typing as number);
        setIsTyping(false);
      } else if (evt.ai) {
        setMessages(m => [...m, { role: 'ai', text: evt.ai as string }]);
        await sleep(120);
      } else if (evt.suggest) {
        setMessages(m => [...m, { role: 'ai', kind: 'suggest', text: evt.suggest as string }]);
        await sleep(140);
      } else if (evt.generating) {
        setGenerating({ label: (evt.label as string) || 'Generating' });
        await sleep(evt.generating as number);
        setGenerating(null);
      } else if (evt.resume) {
        setBuilderResume(prev => (evt.resume as (s: BuilderResume) => BuilderResume)(prev));
        await sleep(80);
      } else if (evt.chips) {
        if (evt.focusJob) setFocusJob(evt.focusJob as string);
        setChips(evt.chips as string[]);
        setStep(prev => ({
          ...prev,
          num: (evt.step as number) ?? prev.num,
          progress: (evt.progress as number) ?? prev.progress,
          label: BUILDER_STEP_LABELS[(evt.step as number) ?? prev.num] || prev.label,
        }));
      }
    }
    sceneRef.current = idx;
    busyRef.current = false;
  }, [setBuilderResume]);

  useEffect(() => {
    sceneRef.current = -1;
    setMessages([]);
    resetBuilderResume();
    setIsTyping(false);
    setGenerating(null);
    setChips(null);
    setStep({ num: 3, total: 10, progress: 22, label: 'Work Experience' });
    setFocusJob('linear');
    busyRef.current = false;
    const t = setTimeout(() => playScene(0), 250);
    return () => clearTimeout(t);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = useCallback((text: string) => {
    if (busyRef.current) return;
    const t = (text || '').trim();
    if (!t) return;
    setMessages(m => [...m, { role: 'user', text: t }]);
    setInput('');
    setChips(null);

    const nextSceneIdx = sceneRef.current + 1;
    if (nextSceneIdx < SCENES.length) {
      setTimeout(() => playScene(nextSceneIdx), 320);
    } else {
      // Real API call for messages beyond scripted scenes
      busyRef.current = true;
      chatMutation.mutate(t);
    }
  }, [playScene, chatMutation]);

  return (
    <div className="builder">
      <ChatPanel
        messages={messages}
        isTyping={isTyping}
        chips={chips}
        step={step}
        input={input}
        setInput={setInput}
        onSubmit={submit}
        scrollRef={scrollRef}
        busy={busyRef}
      />
      <PreviewPanel
        resume={builderResume}
        generating={generating}
        zoom={zoom}
        setZoom={setZoom}
        focusJob={focusJob}
      />
    </div>
  );
}
