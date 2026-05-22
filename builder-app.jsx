// Builder app — scripted conversation drives live resume preview
const { useState, useEffect, useRef, useCallback, useLayoutEffect } = React;

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const STEP_LABELS = {
  3: 'Work Experience', 4: 'Work Experience',
  5: 'Education', 6: 'Skills', 7: 'Summary',
  10: 'Review & Export',
};

const INITIAL_RESUME = {
  name: 'Eliza Mendoza',
  role: 'Senior Product Designer',
  location: 'Brooklyn, NY',
  email: 'eliza@mail.co',
  phone: '+1 (917) 555 0142',
  portfolio: 'elizamen.design',
  summaryState: 'skeleton',
  summary: null,
  experience: [
    { id: 'linear', company: 'Linear', role: 'Senior Product Designer', dates: '2023 — Present', bullets: [], bulletsLoading: false, state: 'partial' },
  ],
  educationState: 'skeleton',
  education: [],
  skillsState: 'skeleton',
  skills: [],
};

/* ---------------- Scripted scenes ---------------- */
const SCENES = [
  // 0: initial
  {
    events: [
      { ai: "Welcome back, Eliza 👋  We're picking up at work experience." },
      { typing: 700 },
      { ai: "I see you're a Senior Product Designer at Linear. What's the biggest project you've shipped there so far?" },
      { chips: ["A design system", "Onboarding redesign", "Mobile app", "Let me describe"], step: 3, progress: 22, focusJob: 'linear' },
    ],
  },
  // 1
  {
    events: [
      { resume: (s) => ({ ...s, experience: s.experience.map(j => j.id === 'linear' ? { ...j, bulletsLoading: true } : j) }) },
      { typing: 950 },
      { ai: "Nice — a design system can be a real flex if you can show its reach." },
      { typing: 700 },
      { ai: "Roughly how many engineers use it day-to-day?" },
      { chips: ["40+", "100+", "Whole company", "Not sure"], step: 3, progress: 28, focusJob: 'linear' },
    ],
  },
  // 2
  {
    events: [
      { typing: 800 },
      { ai: "Perfect. And the impact on shipping time? A rough estimate works." },
      { chips: ["Cut handoff in half", "30% faster", "Hard to measure"], step: 3, progress: 32, focusJob: 'linear' },
    ],
  },
  // 3 — generating + polished bullet
  {
    events: [
      { typing: 600 },
      { ai: "Let me draft a bullet that sells it without overselling…" },
      { generating: 1500, label: "Polishing your bullet" },
      { ai: "Here's how I'd write it:" },
      { suggest: "Designed and shipped a design system used by 40+ engineers, cutting design-to-engineering handoff time by ~50% across product squads." },
      { resume: (s) => ({
          ...s,
          experience: s.experience.map(j => j.id === 'linear' ? {
            ...j, state: 'filled', bulletsLoading: false,
            bullets: ['Designed and shipped a design system used by 40+ engineers, cutting design-to-engineering handoff time by ~50% across product squads.'],
          } : j),
        }) },
      { chips: ["Looks great", "Make it punchier", "Tone down 'shipped'", "Rewrite"], step: 3, progress: 36, focusJob: 'linear' },
    ],
  },
  // 4
  {
    events: [
      { typing: 700 },
      { ai: "Locked in. One more bullet for Linear, or move to Stripe?" },
      { chips: ["Move to Stripe", "Add another Linear bullet", "Skip to Education"], step: 3, progress: 40 },
    ],
  },
  // 5 — Stripe begins
  {
    events: [
      { resume: (s) => ({
          ...s,
          experience: [
            ...s.experience,
            { id: 'stripe', company: 'Stripe', role: 'Product Designer, Payments', dates: '2020 — 2023', bullets: [], bulletsLoading: true, state: 'partial' },
          ],
        }) },
      { typing: 900 },
      { ai: "Onto Stripe — you were on Payments. What's the highlight reel?" },
      { chips: ["Checkout flow", "Subscription billing", "Mobile SDK", "Let me describe"], step: 4, progress: 46, focusJob: 'stripe' },
    ],
  },
  // 6
  {
    events: [
      { typing: 1100 },
      { ai: "Checkout's a big surface. Was it web, mobile, both? And anything quantifiable on the impact side — conversion, latency, anything?" },
      { chips: ["Both, +18% conversion", "Web, faster checkout", "Mobile SDK", "Hard to measure"], step: 4, progress: 50, focusJob: 'stripe' },
    ],
  },
  // 7
  {
    events: [
      { typing: 600 },
      { ai: "Beautiful — that's a real headline number." },
      { generating: 1500, label: "Drafting your Stripe bullet" },
      { ai: "Here's the draft:" },
      { suggest: "Led the redesign of Stripe Checkout across web and mobile — contributed to an 18% lift in conversion and a 220ms reduction in time-to-payment." },
      { resume: (s) => ({
          ...s,
          experience: s.experience.map(j => j.id === 'stripe' ? {
            ...j, state: 'filled', bulletsLoading: false,
            bullets: ['Led the redesign of Stripe Checkout across web and mobile — contributed to an 18% lift in conversion and a 220ms reduction in time-to-payment.'],
          } : j),
        }) },
      { chips: ["Move to Education", "Edit this", "Add another bullet"], step: 4, progress: 56, focusJob: 'stripe' },
    ],
  },
  // 8 — Education
  {
    events: [
      { typing: 800 },
      { ai: "Education's quick. Where'd you study, and what's the degree?" },
      { chips: ["RISD — BFA Graphic Design", "Skip education", "I'm self-taught"], step: 5, progress: 62 },
    ],
  },
  // 9
  {
    events: [
      { resume: (s) => ({
          ...s,
          educationState: 'filled',
          education: [{ school: 'Rhode Island School of Design', degree: 'BFA, Graphic Design', dates: '2014 — 2018' }],
        }) },
      { typing: 700 },
      { ai: "Done. Onto skills — let me pull them from your work history, or you can paste a list." },
      { chips: ["Extract from experience", "Let me paste", "Suggest top skills"], step: 6, progress: 70 },
    ],
  },
  // 10 — Skills
  {
    events: [
      { typing: 600 },
      { generating: 1400, label: "Extracting your skills" },
      { resume: (s) => ({
          ...s,
          skillsState: 'filled',
          skills: ['Figma', 'Design Systems', 'Prototyping', 'Motion', 'SwiftUI', 'React', 'Design Strategy', 'A/B Testing'],
        }) },
      { ai: "Pulled these from your bullets. Tap to remove anything that doesn't fit." },
      { chips: ["These work", "Add a few more", "Remove some"], step: 6, progress: 78 },
    ],
  },
  // 11 — Summary
  {
    events: [
      { typing: 700 },
      { ai: "Last big one — your summary. Want me to draft based on everything so far?" },
      { chips: ["Yes, draft it", "I'll write it", "Skip summary"], step: 7, progress: 84 },
    ],
  },
  // 12
  {
    events: [
      { typing: 700 },
      { generating: 1700, label: "Writing your summary" },
      { ai: "Tone-neutral, no fluff:" },
      { suggest: "Senior product designer with 7+ years across fintech and developer tools. Currently building design systems at Linear; previously shipped Stripe Checkout. Equally comfortable in Figma and in code." },
      { resume: (s) => ({
          ...s,
          summaryState: 'filled',
          summary: "Senior product designer with 7+ years across fintech and developer tools. Currently building design systems at Linear; previously shipped Stripe Checkout. Equally comfortable in Figma and in code.",
        }) },
      { chips: ["Looks great", "More confident", "Less corporate"], step: 7, progress: 92 },
    ],
  },
  // 13
  {
    events: [
      { typing: 800 },
      { ai: "Your resume's looking sharp. Ready to export?" },
      { chips: ["Export PDF", "Preview full size", "Keep refining"], step: 10, progress: 100 },
    ],
  },
  // 14 — end
  {
    events: [
      { typing: 700 },
      { ai: "Exported — copy's headed to your inbox too. Best of luck out there 🚀" },
      { chips: ["Build a cover letter", "Edit the resume", "Done"], step: 10, progress: 100 },
    ],
  },
];

/* ---------------- Icons ---------------- */
const BIcon = {
  Arrow: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M3.5 8h9m0 0L8.5 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Send: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M2.5 8L13.5 2.5L11 13.5L7.5 9L2.5 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M7.5 9L11 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Back: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M12.5 8h-9m0 0L7.5 4m-4 4l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Sparkle: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>,
  User: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><circle cx="8" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4"/><path d="M3 13c0.5-2.2 2.5-3.5 5-3.5s4.5 1.3 5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Menu: (p) => <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" {...p}><circle cx="4" cy="8" r="1.3"/><circle cx="8" cy="8" r="1.3"/><circle cx="12" cy="8" r="1.3"/></svg>,
  Mic: (p) => <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}><rect x="6" y="2.5" width="4" height="7" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M3.5 7.5a4.5 4.5 0 009 0M8 12v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Attach: (p) => <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}><path d="M10 4l-5 5a2.5 2.5 0 003.5 3.5l5.5-5.5a3.5 3.5 0 00-5-5L3.5 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

/* ---------------- Mini thumb for header ---------------- */
function HeaderThumb() {
  return (
    <div style={{ position: 'relative', width: 32, height: 42, transform: 'scale(0.054)', transformOrigin: 'top left' }}>
      <div style={{ position: 'absolute', width: 595, height: 842, top: 0, left: 0, background: '#FBFAF6', borderRadius: 6, padding: '52px 56px', color: '#1A1D27', fontFamily: 'Geist', boxSizing: 'border-box' }}>
        <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 600, fontSize: 34, letterSpacing: '-0.035em' }}>Eliza Mendoza</div>
        <div style={{ fontSize: 13, color: '#5B5F6E', marginTop: 6 }}>Senior Product Designer</div>
        <div style={{ height: 1, background: '#E5E2D9', margin: '18px 0' }}/>
        <div style={{ height: 10, width: '70%', background: 'rgba(0,0,0,0.08)', borderRadius: 2, marginBottom: 8 }}/>
        <div style={{ height: 10, width: '50%', background: 'rgba(0,0,0,0.08)', borderRadius: 2 }}/>
      </div>
    </div>
  );
}

/* ---------------- Tweaks ---------------- */
const PALETTES = {
  'cyan-violet':  { a: '#67E8F9', ag: '103, 232, 249', a2: '#A78BFA', a2g: '167, 139, 250', label: 'Cyan × Violet' },
  'lime-violet':  { a: '#BEF264', ag: '190, 242, 100', a2: '#C084FC', a2g: '192, 132, 252', label: 'Lime × Violet' },
  'mint-sky':     { a: '#6EE7B7', ag: '110, 231, 183', a2: '#60A5FA', a2g: '96, 165, 250', label: 'Mint × Sky' },
  'ember':        { a: '#FB923C', ag: '251, 146, 60',  a2: '#F472B6', a2g: '244, 114, 182', label: 'Ember' },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "cyan-violet",
  "speed": 1
}/*EDITMODE-END*/;

/* ---------------- App ---------------- */
function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const pal = PALETTES[tweaks.palette] || PALETTES['cyan-violet'];

  // Apply palette to CSS vars
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', pal.a);
    r.style.setProperty('--accent-glow', pal.ag);
    r.style.setProperty('--accent-2', pal.a2);
    r.style.setProperty('--accent-2-glow', pal.a2g);
  }, [pal]);

  const [messages, setMessages] = useState([]);
  const [resume, setResume] = useState(INITIAL_RESUME);
  const [isTyping, setIsTyping] = useState(false);
  const [generating, setGenerating] = useState(null);
  const [chips, setChips] = useState(null);
  const [step, setStep] = useState({ num: 3, total: 10, progress: 22, label: 'Work Experience' });
  const [input, setInput] = useState('');
  const [zoom, setZoom] = useState('fit');
  const [focusJob, setFocusJob] = useState('linear');
  const [resetKey, setResetKey] = useState(0);

  const sceneRef = useRef(-1);
  const busyRef = useRef(false);
  const scrollRef = useRef(null);

  // Auto-scroll
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping, chips]);

  const playScene = useCallback(async (idx) => {
    const scene = SCENES[idx];
    if (!scene) return;
    busyRef.current = true;
    setChips(null);
    const speedMul = 1 / (tweaks.speed || 1);

    for (const evt of scene.events) {
      if (evt.typing) {
        setIsTyping(true);
        await sleep(evt.typing * speedMul);
        setIsTyping(false);
      } else if (evt.ai) {
        setMessages(m => [...m, { role: 'ai', text: evt.ai }]);
        await sleep(120);
      } else if (evt.suggest) {
        setMessages(m => [...m, { role: 'ai', kind: 'suggest', text: evt.suggest }]);
        await sleep(140);
      } else if (evt.generating) {
        setGenerating({ label: evt.label || 'Generating' });
        await sleep(evt.generating * speedMul);
        setGenerating(null);
      } else if (evt.resume) {
        setResume(prev => evt.resume(prev));
        await sleep(80);
      } else if (evt.chips) {
        if (evt.focusJob) setFocusJob(evt.focusJob);
        setChips(evt.items);
        setStep(prev => ({
          ...prev,
          num: evt.step ?? prev.num,
          progress: evt.progress ?? prev.progress,
          label: STEP_LABELS[evt.step ?? prev.num] || prev.label,
        }));
      }
    }
    sceneRef.current = idx;
    busyRef.current = false;
  }, [tweaks.speed]);

  // Mount: play scene 0
  useEffect(() => {
    sceneRef.current = -1;
    setMessages([]);
    setResume(INITIAL_RESUME);
    setIsTyping(false);
    setGenerating(null);
    setChips(null);
    setStep({ num: 3, total: 10, progress: 22, label: 'Work Experience' });
    setFocusJob('linear');
    busyRef.current = false;
    const t = setTimeout(() => playScene(0), 250);
    return () => clearTimeout(t);
  }, [resetKey]); // eslint-disable-line

  const submit = useCallback((text) => {
    if (busyRef.current) return;
    const t = (text || '').trim();
    if (!t) return;
    setMessages(m => [...m, { role: 'user', text: t }]);
    setInput('');
    setChips(null);
    setTimeout(() => playScene(sceneRef.current + 1), 320);
  }, [playScene]);

  return (
    <>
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
          resume={resume}
          generating={generating}
          zoom={zoom}
          setZoom={setZoom}
          focusJob={focusJob}
        />
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Visuals"/>
        <TweakSelect
          label="Accent"
          value={tweaks.palette}
          onChange={v => setTweak('palette', v)}
          options={Object.entries(PALETTES).map(([k, v]) => ({ value: k, label: v.label }))}
        />
        <TweakSection label="Conversation"/>
        <TweakSelect
          label="Speed"
          value={String(tweaks.speed)}
          onChange={v => setTweak('speed', Number(v))}
          options={[
            { value: '0.5', label: 'Slow' },
            { value: '1',   label: 'Normal' },
            { value: '2',   label: 'Fast' },
            { value: '5',   label: 'Instant' },
          ]}
        />
        <TweakButton onClick={() => setResetKey(k => k + 1)}>
          Reset conversation
        </TweakButton>
      </TweaksPanel>
    </>
  );
}

/* ---------------- Chat panel ---------------- */
function ChatPanel({ messages, isTyping, chips, step, input, setInput, onSubmit, scrollRef, busy }) {
  return (
    <section className="chat">
      <header className="chat-header">
        <a href="Templates.html" className="back" title="Back to templates"><BIcon.Back/></a>
        <div className="chat-header-thumb"><HeaderThumb/></div>
        <div className="chat-header-info">
          <div className="chat-header-name">Monolith template</div>
          <div className="chat-header-meta">Editorial · Single column · Free</div>
        </div>
        <div className="chat-header-progress">
          <div className="chat-header-progress-label">
            <span>Step <strong>{step.num}</strong> of {step.total} · {step.label}</span>
            <span>{Math.round(step.progress)}%</span>
          </div>
          <div className="progressbar">
            <div style={{ width: `${step.progress}%` }}/>
          </div>
        </div>
        <button className="chat-header-menu"><BIcon.Menu/></button>
      </header>

      <div className="chat-scroll" ref={scrollRef}>
        <div className="chat-inner">
          <div className="day-label">Today · 4:12 PM</div>

          {messages.map((m, i) => (
            <Message key={i} msg={m}/>
          ))}

          {isTyping && (
            <div className="msg ai">
              <div className="msg-avatar"><BIcon.Sparkle/></div>
              <div className="typing"><span/><span/><span/></div>
            </div>
          )}

          {chips && !isTyping && (
            <div className="chips-wrap">
              {chips.map((c, i) => (
                <button
                  key={i}
                  className="chip"
                  onClick={() => onSubmit(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="chat-input">
        <form
          className="chat-input-inner"
          onSubmit={(e) => { e.preventDefault(); onSubmit(input); }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer…"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                onSubmit(input);
              }
            }}
          />
          <div className="input-actions">
            <button type="button" className="input-icon-btn" aria-label="Attach"><BIcon.Attach/></button>
            <button type="button" className="input-icon-btn" aria-label="Voice"><BIcon.Mic/></button>
            <button type="submit" className="input-send" disabled={!input.trim()}>
              <BIcon.Send/>
            </button>
          </div>
        </form>
        <div className="input-hint">
          <kbd>Enter</kbd> to send · <kbd>Shift</kbd>+<kbd>Enter</kbd> for newline · Vellum can make mistakes
        </div>
      </div>
    </section>
  );
}

function Message({ msg }) {
  if (msg.kind === 'suggest') {
    return (
      <div className="msg ai">
        <div className="msg-avatar"><BIcon.Sparkle/></div>
        <div style={{ flex: 1 }}>
          <div className="bubble-suggest">
            <div className="bubble-suggest-label">
              <BIcon.Sparkle width={11} height={11}/>
              Suggested bullet
            </div>
            <div className="bubble-suggest-text">"{msg.text}"</div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`msg ${msg.role}`}>
      <div className="msg-avatar">
        {msg.role === 'ai' ? <BIcon.Sparkle/> : <BIcon.User/>}
      </div>
      <div className="bubble">{msg.text}</div>
    </div>
  );
}

/* ---------------- Preview panel ---------------- */
function PreviewPanel({ resume, generating, zoom, setZoom, focusJob }) {
  const stageRef = useRef(null);
  const [scale, setScale] = useState(0.8);

  // Recompute scale to "fit"
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const compute = () => {
      if (zoom === '100') { setScale(1); return; }
      const w = el.clientWidth - 56;
      const h = el.clientHeight - 56;
      const s = Math.min(w / 595, h / 842, 1);
      setScale(s);
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, [zoom]);

  return (
    <section className="preview">
      <div className="preview-toolbar">
        <div className="preview-toolbar-l">
          <span className="preview-label">Preview</span>
          <span className="preview-live">
            <span className="pulse"/> Live
          </span>
        </div>
        <div className="zoom-controls">
          <button className={zoom === 'fit' ? 'active' : ''} onClick={() => setZoom('fit')}>Fit</button>
          <button className={zoom === '100' ? 'active' : ''} onClick={() => setZoom('100')}>100%</button>
        </div>
      </div>

      <div className="preview-stage" ref={stageRef}>
        <div className="paper-wrap" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
          <div className="paper">
            <ResumePreview data={resume} focusJobId={focusJob}/>
          </div>
        </div>

        <div className={`gen-overlay ${generating ? 'show' : ''}`}>
          {generating && (
            <div className="gen-card">
              <div className="spinner"/>
              {generating.label}…
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Mount ---------------- */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
