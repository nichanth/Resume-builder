// Icons, logos, resume mockup, template thumbnails
const { useState, useEffect, useRef } = React;

/* ---------------- Icons ---------------- */
const Icon = {
  Arrow: (p) => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M3.5 8h9m0 0L8.5 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: (p) => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Dash: (p) => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M4 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Sparkle: (p) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" fill="currentColor"/>
      <path d="M19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6L15.5 18.5l2.6-.9L19 15z" fill="currentColor" opacity="0.7"/>
    </svg>
  ),
  Template: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M3.5 9h17M9 9v11.5" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  Chat: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 6.5C4 5.4 4.9 4.5 6 4.5h12c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2h-7l-4 3.5v-3.5h-1c-1.1 0-2-.9-2-2v-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <circle cx="9" cy="10.5" r="1" fill="currentColor"/>
      <circle cx="12" cy="10.5" r="1" fill="currentColor"/>
      <circle cx="15" cy="10.5" r="1" fill="currentColor"/>
    </svg>
  ),
  Export: (p) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3v12m0 0l-4-4m4 4l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 15v3a2 2 0 002 2h12a2 2 0 002-2v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Github: (p) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.15v3.18c0 .31.21.66.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/>
    </svg>
  ),
};

/* ---------------- Brand wordmarks (text-based, no real logos) ---------------- */
const Wordmark = ({ children, style }) => (
  <span style={{
    fontFamily: 'Bricolage Grotesque, sans-serif',
    fontWeight: 600,
    fontSize: 20,
    letterSpacing: '-0.025em',
    color: 'currentColor',
    ...style,
  }}>{children}</span>
);

const LogoStripItems = () => (
  <>
    {/* Google-like */}
    <Wordmark style={{ letterSpacing: '-0.04em', fontSize: 22 }}>Acme Search</Wordmark>
    {/* Meta-ish — infinity glyph */}
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
        <path d="M2 7c0-2.5 2-4.5 4.5-4.5S11 4.5 11 7s2 4.5 4.5 4.5S20 9.5 20 7s-2-4.5-4.5-4.5S11 4.5 11 7s-2 4.5-4.5 4.5S2 9.5 2 7z" stroke="currentColor" strokeWidth="1.6"/>
      </svg>
      <Wordmark>nova</Wordmark>
    </span>
    {/* Stripe-ish */}
    <Wordmark style={{ letterSpacing: '-0.04em', fontStyle: 'italic' }}>Bridge</Wordmark>
    {/* Linear */}
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2 8L8 2L14 8L8 14L2 8Z" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
      <Wordmark>Vector</Wordmark>
    </span>
    {/* Notion-ish */}
    <Wordmark style={{ fontFamily: 'Geist', fontWeight: 700, letterSpacing: '-0.03em' }}>Quill</Wordmark>
    {/* Airbnb-ish */}
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2L15 14C14 15.5 11 15 9 12C7 15 4 15.5 3 14L9 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
      <Wordmark>Nest</Wordmark>
    </span>
    {/* OpenAI-ish */}
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
      <Wordmark>Cortex</Wordmark>
    </span>
  </>
);

/* ---------------- Resume mockup (hero) ---------------- */
const ResumeMockup = () => {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
      {/* main resume card */}
      <div style={{
        position: 'absolute',
        right: '8%',
        top: '6%',
        width: 380,
        aspectRatio: '0.77 / 1',
        borderRadius: 14,
        background: 'linear-gradient(180deg, #FDFCF8 0%, #F5F3EC 100%)',
        boxShadow:
          '0 60px 120px -30px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08), 0 0 80px -20px rgba(103, 232, 249, 0.35)',
        transform: 'perspective(1400px) rotateY(-12deg) rotateX(4deg) rotateZ(-1.5deg)',
        transformOrigin: 'center',
        padding: '32px 30px',
        animation: 'float-y 8s ease-in-out infinite',
        color: '#1a1d27',
        fontFamily: 'Geist, sans-serif',
      }}>
        {/* header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%',
            background: 'linear-gradient(135deg, #67E8F9, #A78BFA)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 600, fontSize: 18,
            fontFamily: 'Bricolage Grotesque',
          }}>EM</div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: 'Bricolage Grotesque', fontWeight: 600, fontSize: 18,
              letterSpacing: '-0.02em', marginBottom: 4,
            }}>Eliza Mendoza</div>
            <div style={{ fontSize: 10.5, color: '#6b6f7e', letterSpacing: '0.02em' }}>
              Senior Product Designer · Brooklyn, NY
            </div>
          </div>
        </div>

        {/* contact row */}
        <div style={{
          display: 'flex', gap: 6, marginBottom: 22,
          fontSize: 8.5, color: '#6b6f7e',
        }}>
          <span>eliza@mail.co</span><span>·</span><span>elizamen.design</span><span>·</span><span>+1 (917) 555 0142</span>
        </div>

        {/* section: experience */}
        <ResumeSection label="EXPERIENCE">
          <ResumeRow company="Linear" role="Senior Product Designer" dates="2023 — Present" highlight />
          <ResumeRow company="Stripe" role="Product Designer, Payments" dates="2020 — 2023" />
          <ResumeRow company="Figma" role="Design Engineer" dates="2018 — 2020" />
        </ResumeSection>

        {/* section: education */}
        <ResumeSection label="EDUCATION" style={{ marginTop: 14 }}>
          <ResumeRow company="RISD" role="BFA, Graphic Design" dates="2014 — 2018" small />
        </ResumeSection>

        {/* section: skills */}
        <ResumeSection label="SKILLS" style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 6 }}>
            {['Figma', 'Design Systems', 'Prototyping', 'Motion', 'Swift UI', 'React', 'Strategy'].map(s => (
              <span key={s} style={{
                fontSize: 8.5, padding: '3px 8px', borderRadius: 999,
                background: 'rgba(0,0,0,0.04)', color: '#3b3f4e',
              }}>{s}</span>
            ))}
          </div>
        </ResumeSection>
      </div>

      {/* AI chat bubble overlay */}
      <div style={{
        position: 'absolute',
        left: '0%',
        top: '52%',
        width: 260,
        borderRadius: 14,
        background: 'rgba(20, 22, 32, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        padding: '16px 16px 14px',
        boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(103, 232, 249, 0.2)',
        animation: 'float-y-2 9s ease-in-out infinite',
        animationDelay: '-2s',
        transform: 'rotate(-2deg)',
        zIndex: 2,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{
            width: 22, height: 22, borderRadius: 6,
            background: 'linear-gradient(135deg, #67E8F9, #A78BFA)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#06070C',
          }}>
            <Icon.Sparkle width={12} height={12} />
          </div>
          <div style={{ fontFamily: 'Geist Mono', fontSize: 10, color: '#A4ABBC', letterSpacing: '0.05em' }}>
            VELLUM · SUGGESTION
          </div>
        </div>
        <div style={{ fontSize: 12.5, lineHeight: 1.5, color: '#EEF0F7', marginBottom: 10 }}>
          Strengthen the Linear bullet — quantify the design system impact.
        </div>
        <div style={{
          fontSize: 11, fontFamily: 'Geist Mono', color: '#67E8F9',
          padding: '8px 10px', borderRadius: 8,
          background: 'rgba(103, 232, 249, 0.08)',
          border: '1px solid rgba(103, 232, 249, 0.18)',
          lineHeight: 1.45,
        }}>
          + "Shipped DS used by 40+ engineers, cutting handoff time 62%."
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
          <button style={{
            flex: 1, height: 26, fontSize: 11, borderRadius: 7,
            background: '#EEF0F7', color: '#06070C', border: 'none', fontWeight: 500,
            fontFamily: 'Geist',
          }}>Accept</button>
          <button style={{
            flex: 1, height: 26, fontSize: 11, borderRadius: 7,
            background: 'rgba(255,255,255,0.05)', color: '#A4ABBC',
            border: '1px solid rgba(255,255,255,0.12)', fontFamily: 'Geist',
          }}>Refine</button>
        </div>
      </div>

      {/* floating tag pills */}
      <div style={{
        position: 'absolute', right: '4%', bottom: '8%',
        display: 'flex', gap: 8, flexDirection: 'column',
        animation: 'float-y 7s ease-in-out infinite',
        animationDelay: '-1s',
        zIndex: 3,
      }}>
        <FloatingPill color="#67E8F9">ATS-optimized</FloatingPill>
        <FloatingPill color="#A78BFA">Tone: confident</FloatingPill>
      </div>
    </div>
  );
};

const ResumeSection = ({ label, children, style }) => (
  <div style={style}>
    <div style={{
      fontFamily: 'Geist Mono', fontSize: 8.5, fontWeight: 600,
      letterSpacing: '0.15em', color: '#9396a3',
      paddingBottom: 5, borderBottom: '1px solid rgba(0,0,0,0.08)',
      marginBottom: 8,
    }}>{label}</div>
    {children}
  </div>
);

const ResumeRow = ({ company, role, dates, highlight, small }) => (
  <div style={{
    marginBottom: small ? 4 : 10,
    padding: highlight ? '6px 8px' : 0,
    margin: highlight ? '0 -8px 10px' : (small ? '0 0 4px' : '0 0 10px'),
    borderRadius: highlight ? 6 : 0,
    background: highlight ? 'rgba(103, 232, 249, 0.10)' : 'transparent',
    borderLeft: highlight ? '2px solid #5cc5d4' : 'none',
    paddingLeft: highlight ? 8 : 0,
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: '#1a1d27' }}>{company}</div>
      <div style={{ fontSize: 8.5, color: '#9396a3', fontFamily: 'Geist Mono' }}>{dates}</div>
    </div>
    <div style={{ fontSize: 10, color: '#5b5f6e', marginTop: 2 }}>{role}</div>
    {!small && (
      <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <ResumeLine width="92%" />
        <ResumeLine width="86%" />
        {highlight && <ResumeLine width="74%" accent />}
      </div>
    )}
  </div>
);

const ResumeLine = ({ width, accent }) => (
  <div style={{
    height: 4, borderRadius: 2, width,
    background: accent ? 'rgba(103, 232, 249, 0.6)' : 'rgba(0,0,0,0.10)',
  }}/>
);

const FloatingPill = ({ color, children }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '6px 10px 6px 8px',
    borderRadius: 999,
    background: 'rgba(20, 22, 32, 0.85)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.10)',
    fontSize: 11, fontFamily: 'Geist Mono', color: '#EEF0F7',
    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)',
    whiteSpace: 'nowrap',
  }}>
    <span style={{
      width: 6, height: 6, borderRadius: '50%',
      background: color, boxShadow: `0 0 8px ${color}`,
    }}/>
    {children}
  </div>
);

/* ---------------- Template thumbnails ---------------- */
const TemplateThumb = ({ variant }) => {
  // 5 distinct templates
  if (variant === 'monolith') {
    return (
      <div style={{
        position: 'absolute', inset: 0,
        background: '#FBFAF6',
        padding: '24px 20px',
        color: '#1a1d27',
        fontFamily: 'Geist',
      }}>
        <div style={{ fontFamily: 'Bricolage Grotesque', fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em' }}>
          Marcus Chen
        </div>
        <div style={{ fontSize: 8, color: '#7a7e8d', marginTop: 2, marginBottom: 16 }}>
          Software Engineer · San Francisco
        </div>
        <div style={{ height: 1, background: '#1a1d27', marginBottom: 14 }}/>
        <ThumbBlock title="EXPERIENCE" lines={3}/>
        <ThumbBlock title="EDUCATION" lines={1} />
        <ThumbBlock title="SKILLS" lines={1} chips />
      </div>
    );
  }
  if (variant === 'splash') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#0E121E', color: '#EEF0F7', fontFamily: 'Geist' }}>
        <div style={{
          height: '32%',
          background: 'linear-gradient(135deg, #67E8F9 0%, #A78BFA 100%)',
          padding: '20px',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          color: '#06070C',
        }}>
          <div style={{ fontFamily: 'Bricolage Grotesque', fontSize: 20, fontWeight: 700, letterSpacing: '-0.03em' }}>
            Priya Nair
          </div>
          <div style={{ fontSize: 8, opacity: 0.7, marginTop: 2 }}>Brand Designer · London</div>
        </div>
        <div style={{ padding: '14px 20px' }}>
          <ThumbBlock title="EXPERIENCE" lines={2} dark />
          <ThumbBlock title="AWARDS" lines={1} dark />
        </div>
      </div>
    );
  }
  if (variant === 'twocol') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#FBFAF6', display: 'flex', color: '#1a1d27', fontFamily: 'Geist' }}>
        <div style={{ width: '38%', background: '#0E121E', color: '#EEF0F7', padding: '20px 14px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(135deg, #67E8F9, #A78BFA)', marginBottom: 12,
          }}/>
          <div style={{ fontFamily: 'Bricolage Grotesque', fontSize: 13, fontWeight: 600, lineHeight: 1.1 }}>
            Jordan Wells
          </div>
          <div style={{ fontSize: 7, color: '#A4ABBC', marginTop: 2, marginBottom: 12 }}>PM</div>
          <div style={{ fontSize: 7, fontFamily: 'Geist Mono', color: '#67E8F9', letterSpacing: '0.1em', marginBottom: 6 }}>CONTACT</div>
          <div style={{ height: 3, width: '80%', background: 'rgba(255,255,255,0.15)', borderRadius: 2, marginBottom: 4 }}/>
          <div style={{ height: 3, width: '60%', background: 'rgba(255,255,255,0.15)', borderRadius: 2, marginBottom: 14 }}/>
          <div style={{ fontSize: 7, fontFamily: 'Geist Mono', color: '#67E8F9', letterSpacing: '0.1em', marginBottom: 6 }}>SKILLS</div>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} style={{ height: 3, width: `${80 - i * 8}%`, background: 'rgba(255,255,255,0.15)', borderRadius: 2, marginBottom: 4 }}/>
          ))}
        </div>
        <div style={{ flex: 1, padding: '20px 16px' }}>
          <ThumbBlock title="EXPERIENCE" lines={3}/>
          <ThumbBlock title="EDUCATION" lines={1} />
        </div>
      </div>
    );
  }
  if (variant === 'mono') {
    return (
      <div style={{
        position: 'absolute', inset: 0,
        background: '#06070C', color: '#EEF0F7',
        padding: '24px 22px',
        fontFamily: 'Geist Mono',
      }}>
        <div style={{ fontSize: 10, color: '#67E8F9', letterSpacing: '0.1em', marginBottom: 8 }}>$ whoami</div>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 18, fontWeight: 500, letterSpacing: '-0.02em', color: '#fff' }}>
          alex.kim
        </div>
        <div style={{ fontSize: 9, color: '#A4ABBC', marginTop: 4, marginBottom: 16 }}>
          ML Engineer · Toronto
        </div>
        <ThumbBlock title="// EXPERIENCE" lines={3} dark mono />
        <ThumbBlock title="// PROJECTS" lines={2} dark mono />
      </div>
    );
  }
  // editorial
  return (
    <div style={{
      position: 'absolute', inset: 0, background: '#F4EEE3',
      padding: '20px', color: '#1a1d27', fontFamily: 'Geist',
    }}>
      <div style={{
        fontFamily: 'Bricolage Grotesque', fontSize: 26, fontWeight: 500,
        letterSpacing: '-0.04em', lineHeight: 0.95, fontStyle: 'italic',
      }}>
        Sasha<br/>Romano
      </div>
      <div style={{
        fontSize: 8, color: '#7a7e8d', marginTop: 8,
        paddingTop: 8, borderTop: '1px solid #1a1d27',
      }}>
        Creative Director · Milano
      </div>
      <div style={{ marginTop: 16 }}>
        <ThumbBlock title="SELECTED WORK" lines={3} editorial />
        <ThumbBlock title="RECOGNITION" lines={1} editorial />
      </div>
    </div>
  );
};

const ThumbBlock = ({ title, lines, chips, dark, mono, editorial }) => (
  <div style={{ marginBottom: 10 }}>
    <div style={{
      fontFamily: mono ? 'Geist Mono' : 'Geist Mono',
      fontSize: 6.5,
      letterSpacing: '0.15em',
      color: dark ? '#A4ABBC' : (editorial ? '#7a7e8d' : '#7a7e8d'),
      marginBottom: 5, fontWeight: 600,
    }}>{title}</div>
    {chips ? (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} style={{
            height: 8, width: 24 + i * 4, borderRadius: 4,
            background: dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.07)',
          }}/>
        ))}
      </div>
    ) : (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {Array.from({ length: lines }).map((_, i) => (
          <React.Fragment key={i}>
            <div style={{
              height: 3, borderRadius: 2, width: '90%',
              background: dark ? 'rgba(255,255,255,0.16)' : (editorial ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.12)'),
            }}/>
            <div style={{
              height: 3, borderRadius: 2, width: `${65 + i * 5}%`,
              background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)',
              marginBottom: i === lines - 1 ? 0 : 4,
            }}/>
          </React.Fragment>
        ))}
      </div>
    )}
  </div>
);

/* ---------------- Step illustrations ---------------- */
const StepIllustration = ({ variant }) => {
  if (variant === 'template') {
    return (
      <div style={{
        marginTop: 'auto', position: 'relative',
        height: 120, display: 'flex', gap: 8, alignItems: 'flex-end',
      }}>
        {[1,2,3].map(i => (
          <div key={i} style={{
            flex: 1, aspectRatio: '3/4',
            background: i === 2
              ? 'linear-gradient(180deg, rgba(103,232,249,0.18), rgba(167,139,250,0.12))'
              : 'rgba(255,255,255,0.04)',
            border: `1px solid ${i === 2 ? 'rgba(103,232,249,0.4)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: 8,
            padding: 8,
            transform: i === 2 ? 'translateY(-8px)' : 'none',
            display: 'flex', flexDirection: 'column', gap: 3,
            boxShadow: i === 2 ? '0 12px 30px -8px rgba(103,232,249,0.35)' : 'none',
          }}>
            <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.20)', width: '60%' }}/>
            <div style={{ height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.10)', width: '90%' }}/>
            <div style={{ height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.10)', width: '70%' }}/>
            <div style={{ height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.10)', width: '80%' }}/>
          </div>
        ))}
      </div>
    );
  }
  if (variant === 'chat') {
    return (
      <div style={{
        marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <div style={{
          alignSelf: 'flex-end', maxWidth: '78%',
          padding: '8px 12px', borderRadius: '14px 14px 4px 14px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)',
          fontSize: 12, color: '#A4ABBC',
        }}>
          Make my Stripe bullet sound more impactful
        </div>
        <div style={{
          alignSelf: 'flex-start', maxWidth: '85%',
          padding: '8px 12px', borderRadius: '14px 14px 14px 4px',
          background: 'linear-gradient(135deg, rgba(103,232,249,0.15), rgba(167,139,250,0.08))',
          border: '1px solid rgba(103,232,249,0.25)',
          fontSize: 12, color: '#EEF0F7',
          display: 'flex', alignItems: 'flex-start', gap: 8,
        }}>
          <Icon.Sparkle width={12} height={12} style={{ color: '#67E8F9', flexShrink: 0, marginTop: 2 }}/>
          <span>Drafted 3 variants. The strongest cites payment volume + team size.</span>
        </div>
      </div>
    );
  }
  // export
  return (
    <div style={{
      marginTop: 'auto', position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 16, height: 120,
    }}>
      <div style={{
        width: 70, aspectRatio: '3/4',
        background: '#FBFAF6', borderRadius: 6,
        padding: 6, display: 'flex', flexDirection: 'column', gap: 2,
        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.6)',
        transform: 'rotate(-4deg)',
      }}>
        <div style={{ height: 4, background: '#1a1d27', width: '60%', borderRadius: 1 }}/>
        <div style={{ height: 1.5, background: 'rgba(0,0,0,0.2)', width: '90%' }}/>
        <div style={{ height: 1.5, background: 'rgba(0,0,0,0.2)', width: '80%' }}/>
        <div style={{ height: 1.5, background: 'rgba(0,0,0,0.2)', width: '85%' }}/>
        <div style={{ marginTop: 'auto', fontSize: 6, color: '#7a7e8d', fontFamily: 'Geist Mono' }}>.PDF</div>
      </div>
      <Icon.Arrow width={20} height={20} style={{ color: '#67E8F9' }}/>
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 6,
      }}>
        {['Resume.pdf', 'Resume.docx', 'cover-letter.pdf'].map(f => (
          <div key={f} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            fontFamily: 'Geist Mono', fontSize: 10,
            padding: '4px 8px', borderRadius: 5,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#EEF0F7',
          }}>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#67E8F9' }}/>
            {f}
          </div>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, {
  Icon, LogoStripItems, ResumeMockup, TemplateThumb, StepIllustration,
});
