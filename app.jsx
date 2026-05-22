// Vellum landing — main app
const PALETTES = {
  'cyan-violet': {
    accent: '#67E8F9', accentGlow: '103, 232, 249',
    accent2: '#A78BFA', accent2Glow: '167, 139, 250',
    label: 'Cyan × Violet',
  },
  'lime-violet': {
    accent: '#BEF264', accentGlow: '190, 242, 100',
    accent2: '#C084FC', accent2Glow: '192, 132, 252',
    label: 'Lime × Violet',
  },
  'orange-pink': {
    accent: '#FB923C', accentGlow: '251, 146, 60',
    accent2: '#F472B6', accent2Glow: '244, 114, 182',
    label: 'Ember',
  },
  'mint-blue': {
    accent: '#6EE7B7', accentGlow: '110, 231, 183',
    accent2: '#60A5FA', accent2Glow: '96, 165, 250',
    label: 'Mint × Sky',
  },
};

const HEADLINES = {
  hired: { label: 'Hired by Humans', text: 'Your Resume.\nDesigned by AI.\nHired by Humans.' },
  draft: { label: 'First draft, last edit', text: 'The first draft.\nThe last edit.\nFinally, both.' },
  offer: { label: 'Next offer', text: 'Your next offer\nstarts with a\nbetter résumé.' },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "cyan-violet",
  "grain": 0.06,
  "headlineKey": "hired"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const palette = PALETTES[t.palette] || PALETTES['cyan-violet'];
  const headline = (HEADLINES[t.headlineKey] || HEADLINES.hired).text;

  // apply palette to CSS vars
  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', palette.accent);
    r.style.setProperty('--accent-glow', palette.accentGlow);
    r.style.setProperty('--accent-2', palette.accent2);
    r.style.setProperty('--accent-2-glow', palette.accent2Glow);
    r.style.setProperty('--grain', String(t.grain));
  }, [palette, t.grain]);

  return (
    <>
      <Nav/>
      <Hero headline={headline}/>
      <Logos/>
      <HowItWorks/>
      <Templates/>
      <Pricing/>
      <FinalCTA/>
      <Footer/>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Visuals" />
        <TweakSelect
          label="Accent palette"
          value={t.palette}
          onChange={v => setTweak('palette', v)}
          options={Object.entries(PALETTES).map(([k, v]) => ({ value: k, label: v.label }))}
        />
        <TweakSlider
          label="Film grain"
          value={Math.round(t.grain * 100)}
          min={0} max={20} step={1} unit="%"
          onChange={v => setTweak('grain', v / 100)}
        />
        <TweakSection label="Copy" />
        <TweakSelect
          label="Hero headline"
          value={t.headlineKey}
          onChange={v => setTweak('headlineKey', v)}
          options={Object.entries(HEADLINES).map(([k, v]) => ({ value: k, label: v.label }))}
        />
      </TweaksPanel>
    </>
  );
}

/* ---------------- Nav ---------------- */
function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#" className="brand">
          <span className="brand-mark"></span>
          Vellum
        </a>
        <div className="nav-links">
          <a href="Templates.html">Templates</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#">Changelog</a>
        </div>
        <div className="nav-cta">
          <a href="#" className="btn btn-sm" style={{ background: 'transparent', color: 'var(--text-2)' }}>Sign in</a>
          <a href="#" className="btn btn-primary btn-sm">Get started <Icon.Arrow/></a>
        </div>
      </div>
    </nav>
  );
}

/* ---------------- Hero ---------------- */
function Hero({ headline }) {
  const lines = (headline || '').split('\n');
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <div className="hero-badge">
            <span className="dot"></span>
            <span>Now with cover letters</span>
            <span className="pill">v2.0</span>
          </div>

          <h1 className="hero-title">
            {lines.map((line, i) => {
              const isLast = i === lines.length - 1;
              return (
                <span key={i} style={{ display: 'block' }}>
                  {isLast
                    ? <span className="accent-text">{line}</span>
                    : <span className="gradient-text">{line}</span>}
                </span>
              );
            })}
          </h1>

          <p className="hero-sub">
            Vellum drafts, polishes and tailors your resume in minutes — using the
            same patterns that get candidates through real recruiters and ATS bots alike.
          </p>

          <div className="hero-ctas">
            <a href="#" className="btn btn-primary btn-lg">
              Get started — it's free
              <Icon.Arrow/>
            </a>
            <a href="#templates" className="btn btn-ghost btn-lg">
              View templates
            </a>
          </div>

          <div className="hero-trust">
            <div className="avatar-stack">
              <div></div><div></div><div></div><div></div>
            </div>
            <div>
              <span style={{ color: 'var(--text-2)' }}>62,400+</span> resumes built this month
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <ResumeMockup/>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Logos ---------------- */
function Logos() {
  return (
    <section className="logos">
      <div className="container">
        <div className="logos-label">Our users got hired at</div>
        <div className="logo-strip">
          <LogoStripItems/>
        </div>
      </div>
    </section>
  );
}

/* ---------------- How it works ---------------- */
function HowItWorks() {
  const steps = [
    {
      n: '01',
      icon: <Icon.Template/>,
      title: 'Choose a template',
      desc: 'Start from 24 hand-crafted templates designed by ex-Apple, Linear and Stripe designers. All ATS-safe.',
      illo: 'template',
    },
    {
      n: '02',
      icon: <Icon.Chat/>,
      title: 'Chat with AI',
      desc: 'Describe your role, paste a job posting, or just talk. Vellum drafts, rewrites and tightens every line.',
      illo: 'chat',
    },
    {
      n: '03',
      icon: <Icon.Export/>,
      title: 'Export & apply',
      desc: 'Download as PDF, DOCX, or a public link. One-click tailoring for every job you apply to.',
      illo: 'export',
    },
  ];

  return (
    <section className="how" id="how">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">How it works</div>
          <h2 className="gradient-text">From blank page to interview-ready in&nbsp;under five minutes.</h2>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step-card" key={s.n}>
              <div className="step-num">
                <span>STEP</span>
                <span className="step-num-big">{s.n}</span>
              </div>
              <div className="step-icon">{s.icon}</div>
              <div className="step-title">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
              <StepIllustration variant={s.illo}/>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Templates ---------------- */
function Templates() {
  const items = [
    { name: 'Monolith', tag: 'Editorial', variant: 'monolith' },
    { name: 'Splash', tag: 'Bold', variant: 'splash' },
    { name: 'Atlas', tag: 'Two-column', variant: 'twocol' },
    { name: 'Console', tag: 'Technical', variant: 'mono' },
    { name: 'Romano', tag: 'Creative', variant: 'editorial' },
  ];
  return (
    <section className="templates" id="templates">
      <div className="container">
        <div className="section-head" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: 'none' }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Templates</div>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(36px, 4.4vw, 56px)' }}>Designed to be read.<br/>Engineered to pass ATS.</h2>
          </div>
          <a href="Templates.html" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            color: 'var(--accent)', fontSize: 14, fontWeight: 500,
          }}>
            Browse all 24 templates <Icon.Arrow/>
          </a>
        </div>

        <div className="template-row">
          {items.map(item => (
            <div className="template-card" key={item.name}>
              <div className="template-thumb">
                <TemplateThumb variant={item.variant}/>
              </div>
              <div className="template-meta">
                <span className="name">{item.name}</span>
                <span className="tag">{item.tag}</span>
              </div>
            </div>
          ))}
          {/* tail card */}
          <div className="template-card" style={{
            background: 'transparent',
            borderStyle: 'dashed',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-3)',
            flex: '0 0 200px',
          }}>
            <div style={{ textAlign: 'center', padding: 24 }}>
              <div style={{ fontFamily: 'Bricolage Grotesque', fontSize: 24, marginBottom: 4 }}>+19</div>
              <div style={{ fontSize: 12 }}>more templates</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Pricing ---------------- */
function Pricing() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      unit: '/forever',
      tag: 'Get your first resume out the door.',
      features: [
        { ok: true, text: '1 resume, 3 templates' },
        { ok: true, text: 'AI drafting (50 messages/mo)' },
        { ok: true, text: 'PDF export with watermark' },
        { ok: false, text: 'Cover letters' },
        { ok: false, text: 'Job tailoring' },
      ],
      cta: 'Start free',
    },
    {
      name: 'Pay-per-use',
      price: '$4.99',
      unit: '/resume',
      tag: 'Pay only when you actually apply.',
      features: [
        { ok: true, text: 'Unlimited templates' },
        { ok: true, text: 'Unlimited AI per resume' },
        { ok: true, text: 'No watermark · all formats' },
        { ok: true, text: '1 cover letter included' },
        { ok: false, text: 'Job-posting tailoring' },
      ],
      cta: 'Buy a credit',
    },
    {
      name: 'Pro',
      price: '$12.99',
      unit: '/month',
      tag: 'For active job-seekers and career-switchers.',
      features: [
        { ok: true, text: 'Unlimited resumes & cover letters' },
        { ok: true, text: 'Auto-tailor for any job posting' },
        { ok: true, text: 'Linkedin & portfolio sync' },
        { ok: true, text: 'Priority AI · advanced models' },
        { ok: true, text: 'Recruiter-ready public link' },
      ],
      cta: 'Start 7-day trial',
      featured: true,
    },
  ];

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'center', alignItems: 'center', margin: '0 auto 56px' }}>
          <div className="eyebrow">Pricing</div>
          <h2 className="gradient-text" style={{ textAlign: 'center' }}>Simple, honest, ridiculously&nbsp;fair.</h2>
          <p style={{ textAlign: 'center' }}>Free to start. No credit card. Cancel anytime — though most don't.</p>
        </div>

        <div className="price-grid">
          {plans.map(plan => (
            <div key={plan.name} className={`price-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && <div className="price-badge">Most popular</div>}
              <div className="price-name">{plan.name}</div>
              <div className="price-amount">
                {plan.price}
                <span className="unit">{plan.unit}</span>
              </div>
              <div className="price-tag">{plan.tag}</div>
              <ul className="price-list">
                {plan.features.map((f, i) => (
                  <li key={i} className={f.ok ? '' : 'muted'}>
                    {f.ok
                      ? <Icon.Check style={{ color: 'var(--accent)' }}/>
                      : <Icon.Dash style={{ color: 'var(--text-4)' }}/>}
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className={`btn ${plan.featured ? 'btn-primary' : 'btn-ghost'}`} style={{ width: '100%' }}>
                {plan.cta} {plan.featured && <Icon.Arrow/>}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <div className="cta-panel">
          {/* decorative orb behind */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(circle at 50% 100%, rgba(var(--accent-glow), 0.25), transparent 50%)',
          }}/>
          <div className="eyebrow" style={{ marginBottom: 18 }}>Ready when you are</div>
          <h2 className="gradient-text">
            The next job offer<br/>starts with a better résumé.
          </h2>
          <p>
            Join 62,400 candidates who let Vellum write the first draft —
            then made it theirs.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="btn btn-primary btn-lg">
              Start writing — it's free
              <Icon.Arrow/>
            </a>
            <a href="#" className="btn btn-ghost btn-lg">
              Talk to a career coach
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div className="brand">
          <span className="brand-mark"></span>
          Vellum
        </div>
        <div className="footer-links">
          <a href="#">Templates</a>
          <a href="#">Examples</a>
          <a href="#">Guides</a>
          <a href="#">Changelog</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
        <div className="footer-copy">© 2026 Vellum Labs, Inc.</div>
      </div>
    </footer>
  );
}

/* ---------------- Mount ---------------- */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
