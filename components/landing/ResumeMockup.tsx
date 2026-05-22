import { SparkleIcon, ArrowIcon } from '@/components/shared/Icons';

function ResumeSection({ label, children, style }: {
  label: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div style={style}>
      <div style={{
        fontFamily: 'Geist Mono, monospace', fontSize: 8.5, fontWeight: 600,
        letterSpacing: '0.15em', color: '#9396a3',
        paddingBottom: 5, borderBottom: '1px solid rgba(0,0,0,0.08)',
        marginBottom: 8,
      }}>{label}</div>
      {children}
    </div>
  );
}

function ResumeLine({ width, accent }: { width: string; accent?: boolean }) {
  return (
    <div style={{
      height: 4, borderRadius: 2, width,
      background: accent ? 'rgba(103, 232, 249, 0.6)' : 'rgba(0,0,0,0.10)',
    }} />
  );
}

function ResumeRow({ company, role, dates, highlight, small }: {
  company: string;
  role: string;
  dates: string;
  highlight?: boolean;
  small?: boolean;
}) {
  return (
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
        <div style={{ fontSize: 8.5, color: '#9396a3', fontFamily: 'Geist Mono, monospace' }}>{dates}</div>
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
}

function FloatingPill({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '6px 10px 6px 8px',
      borderRadius: 999,
      background: 'rgba(20, 22, 32, 0.85)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,255,255,0.10)',
      fontSize: 11, fontFamily: 'Geist Mono, monospace', color: '#EEF0F7',
      boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)',
      whiteSpace: 'nowrap' as const,
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: color, boxShadow: `0 0 8px ${color}`,
      }} />
      {children}
    </div>
  );
}

export function ResumeMockup() {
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
        boxShadow: '0 60px 120px -30px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08), 0 0 80px -20px rgba(103, 232, 249, 0.35)',
        transform: 'perspective(1400px) rotateY(-12deg) rotateX(4deg) rotateZ(-1.5deg)',
        transformOrigin: 'center',
        padding: '32px 30px',
        animation: 'float-y 8s ease-in-out infinite',
        color: '#1a1d27',
        fontFamily: 'Geist, sans-serif',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%',
            background: 'linear-gradient(135deg, #67E8F9, #A78BFA)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 600, fontSize: 18,
            fontFamily: 'Bricolage Grotesque, sans-serif',
          }}>EM</div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 600, fontSize: 18,
              letterSpacing: '-0.02em', marginBottom: 4,
            }}>Eliza Mendoza</div>
            <div style={{ fontSize: 10.5, color: '#6b6f7e', letterSpacing: '0.02em' }}>
              Senior Product Designer · Brooklyn, NY
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 22, fontSize: 8.5, color: '#6b6f7e' }}>
          <span>eliza@mail.co</span><span>·</span><span>elizamen.design</span><span>·</span><span>+1 (917) 555 0142</span>
        </div>

        <ResumeSection label="EXPERIENCE">
          <ResumeRow company="Linear" role="Senior Product Designer" dates="2023 — Present" highlight />
          <ResumeRow company="Stripe" role="Product Designer, Payments" dates="2020 — 2023" />
          <ResumeRow company="Figma" role="Design Engineer" dates="2018 — 2020" />
        </ResumeSection>

        <ResumeSection label="EDUCATION" style={{ marginTop: 14 }}>
          <ResumeRow company="RISD" role="BFA, Graphic Design" dates="2014 — 2018" small />
        </ResumeSection>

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
            <SparkleIcon width={12} height={12} />
          </div>
          <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 10, color: '#A4ABBC', letterSpacing: '0.05em' }}>
            VELLUM · SUGGESTION
          </div>
        </div>
        <div style={{ fontSize: 12.5, lineHeight: 1.5, color: '#EEF0F7', marginBottom: 10 }}>
          Strengthen the Linear bullet — quantify the design system impact.
        </div>
        <div style={{
          fontSize: 11, fontFamily: 'Geist Mono, monospace', color: '#67E8F9',
          padding: '8px 10px', borderRadius: 8,
          background: 'rgba(103, 232, 249, 0.08)',
          border: '1px solid rgba(103, 232, 249, 0.18)',
          lineHeight: 1.45,
        }}>
          + &quot;Shipped DS used by 40+ engineers, cutting handoff time 62%.&quot;
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
          <button style={{
            flex: 1, height: 26, fontSize: 11, borderRadius: 7,
            background: '#EEF0F7', color: '#06070C', border: 'none', fontWeight: 500,
            fontFamily: 'Geist, sans-serif', cursor: 'pointer',
          }}>Accept</button>
          <button style={{
            flex: 1, height: 26, fontSize: 11, borderRadius: 7,
            background: 'rgba(255,255,255,0.05)', color: '#A4ABBC',
            border: '1px solid rgba(255,255,255,0.12)', fontFamily: 'Geist, sans-serif',
            cursor: 'pointer',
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
}
