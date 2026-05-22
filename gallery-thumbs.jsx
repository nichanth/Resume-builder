// Gallery resume thumbnails — each takes {accent, name, role, location}
// All sized to fill the 3:4 parent with absolute positioning.

const GIcon = {
  Search: (p) => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Eye: (p) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M1.5 8C2.8 5 5 3.5 8 3.5s5.2 1.5 6.5 4.5c-1.3 3-3.5 4.5-6.5 4.5S2.8 11 1.5 8z" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  Arrow: (p) => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M3.5 8h9m0 0L8.5 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Chev: (p) => (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Lock: (p) => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
      <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  Cmd: (p) => (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" {...p}>
      <path d="M5 3h6v6m0 0v3a1.5 1.5 0 11-1.5-1.5H11m0 0V9m0 0H5m0 0V3m0 0H3.5A1.5 1.5 0 105 4.5V3z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

/* ---------------- Reusable thumb helpers ---------------- */
const Line = ({ w = '90%', h = 2.5, c = 'rgba(0,0,0,0.14)', mb = 0 }) => (
  <div style={{ width: w, height: h, background: c, borderRadius: h, marginBottom: mb }}/>
);
const Lines = ({ widths, c, gap = 3, mb = 0 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap, marginBottom: mb }}>
    {widths.map((w, i) => <Line key={i} w={w} c={c}/>)}
  </div>
);
const SectionLabel = ({ children, dark, accent, serif }) => (
  <div style={{
    fontFamily: serif ? 'Instrument Serif, serif' : 'Geist Mono',
    fontSize: serif ? 11 : 7.5,
    letterSpacing: serif ? '0' : '0.16em',
    color: dark ? 'rgba(255,255,255,0.55)' : (accent || 'rgba(0,0,0,0.45)'),
    fontWeight: 600,
    textTransform: serif ? 'none' : 'uppercase',
    fontStyle: serif ? 'italic' : 'normal',
    marginBottom: 5,
  }}>{children}</div>
);
const Bullet = ({ widths, c }) => (
  <div style={{ marginBottom: 6 }}>
    {widths.map((w, i) => (
      <div key={i} style={{
        height: 2.5, width: w, borderRadius: 2,
        background: c || 'rgba(0,0,0,0.10)',
        marginBottom: 2.5,
      }}/>
    ))}
  </div>
);

/* ---------------- Variants ---------------- */

// 1. Minimal — large name, single column, hairline rules
const TMinimal = ({ name = 'Eliza Mendoza', role = 'Senior Product Designer', location = 'Brooklyn, NY', accent = '#15171F' }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#FFFFFF', padding: '22px 22px', color: '#1A1D27', fontFamily: 'Geist' }}>
    <div style={{
      fontFamily: 'Bricolage Grotesque', fontWeight: 600,
      fontSize: 22, letterSpacing: '-0.035em', lineHeight: 1,
    }}>{name}</div>
    <div style={{ fontSize: 8.5, color: '#6B6F7E', marginTop: 4 }}>{role} · {location}</div>
    <div style={{ height: 1, background: '#E5E2D9', margin: '14px 0 12px' }}/>
    <SectionLabel accent={accent}>EXPERIENCE</SectionLabel>
    {[
      { c: 'Linear', d: '2023—Present', t: 'Senior Product Designer' },
      { c: 'Stripe', d: '2020—2023', t: 'Product Designer' },
      { c: 'Figma', d: '2018—2020', t: 'Design Engineer' },
    ].map((row, i) => (
      <div key={i} style={{ marginBottom: 9 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontSize: 10, fontWeight: 600 }}>{row.c}</div>
          <div style={{ fontSize: 7.5, color: '#9396A3', fontFamily: 'Geist Mono' }}>{row.d}</div>
        </div>
        <div style={{ fontSize: 8, color: '#5B5F6E', marginTop: 1, marginBottom: 4 }}>{row.t}</div>
        <Lines widths={['92%', '78%']} c="rgba(0,0,0,0.10)"/>
      </div>
    ))}
    <div style={{ marginTop: 8 }}>
      <SectionLabel accent={accent}>EDUCATION</SectionLabel>
      <div style={{ fontSize: 9, fontWeight: 600 }}>RISD</div>
      <div style={{ fontSize: 7.5, color: '#5B5F6E' }}>BFA, Graphic Design · 2014—2018</div>
    </div>
  </div>
);

// 2. Splash — colored top banner with name
const TSplash = ({ name = 'Priya Nair', role = 'Brand Designer', location = 'London, UK', accent = '#15171F' }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#FFFFFF', color: '#1A1D27', fontFamily: 'Geist' }}>
    <div style={{
      height: '30%',
      background: accent,
      padding: '20px 22px',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      color: '#fff',
    }}>
      <div style={{
        fontFamily: 'Bricolage Grotesque', fontSize: 22, fontWeight: 700,
        letterSpacing: '-0.035em', lineHeight: 1,
      }}>{name}</div>
      <div style={{ fontSize: 8.5, opacity: 0.75, marginTop: 4 }}>{role} · {location}</div>
    </div>
    <div style={{ padding: '14px 22px' }}>
      <SectionLabel accent={accent}>EXPERIENCE</SectionLabel>
      {['Pentagram', 'Apple', 'Mother London'].map((c, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 9.5, fontWeight: 600 }}>{c}</div>
          <Lines widths={['88%', '72%']} c="rgba(0,0,0,0.10)" mb={0}/>
        </div>
      ))}
      <div style={{ marginTop: 10 }}>
        <SectionLabel accent={accent}>AWARDS</SectionLabel>
        <Line w="80%" c="rgba(0,0,0,0.10)"/>
      </div>
    </div>
  </div>
);

// 3. Sidebar dark — left dark column
const TSidebarDark = ({ name = 'Jordan Wells', role = 'PM', location = 'Seattle', accent = '#15171F' }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#FFFFFF', display: 'flex', fontFamily: 'Geist' }}>
    <div style={{ width: '36%', background: accent, color: '#fff', padding: '20px 14px' }}>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        background: 'linear-gradient(135deg, #67E8F9, #A78BFA)', marginBottom: 12,
      }}/>
      <div style={{ fontFamily: 'Bricolage Grotesque', fontSize: 13, fontWeight: 600, lineHeight: 1.1 }}>{name}</div>
      <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.6)', marginTop: 3, marginBottom: 14 }}>{role}</div>
      <SectionLabel dark>CONTACT</SectionLabel>
      <Lines widths={['80%', '60%', '70%']} c="rgba(255,255,255,0.15)" mb={14}/>
      <SectionLabel dark>SKILLS</SectionLabel>
      <Lines widths={['80%', '72%', '64%', '56%']} c="rgba(255,255,255,0.15)" mb={14}/>
      <SectionLabel dark>LANGUAGES</SectionLabel>
      <Lines widths={['70%', '50%']} c="rgba(255,255,255,0.15)"/>
    </div>
    <div style={{ flex: 1, padding: '20px 18px', color: '#1A1D27' }}>
      <SectionLabel accent={accent}>EXPERIENCE</SectionLabel>
      {['Stripe', 'Notion', 'Coinbase'].map((c, i) => (
        <div key={i} style={{ marginBottom: 9 }}>
          <div style={{ fontSize: 9.5, fontWeight: 600 }}>{c}</div>
          <Lines widths={['90%', '75%']} c="rgba(0,0,0,0.10)"/>
        </div>
      ))}
      <SectionLabel accent={accent}>EDUCATION</SectionLabel>
      <Line w="80%" c="rgba(0,0,0,0.10)"/>
    </div>
  </div>
);

// 4. Sidebar light — left colored column
const TSidebarLight = ({ name = 'Mei Tanaka', role = 'Engineering Manager', location = 'Tokyo', accent = '#15171F' }) => (
  <div style={{ position: 'absolute', inset: 0, background: '#FFFFFF', display: 'flex', fontFamily: 'Geist', color: '#1A1D27' }}>
    <div style={{ width: '36%', background: '#F2EFE7', padding: '20px 14px', borderRight: `2px solid ${accent}` }}>
      <div style={{ fontFamily: 'Bricolage Grotesque', fontSize: 13, fontWeight: 600, lineHeight: 1.1, color: accent }}>{name}</div>
      <div style={{ fontSize: 7, color: '#6B6F7E', marginTop: 3, marginBottom: 14 }}>{role}</div>
      <SectionLabel accent={accent}>DETAILS</SectionLabel>
      <Lines widths={['80%', '60%', '70%', '55%']} c="rgba(0,0,0,0.12)" mb={14}/>
      <SectionLabel accent={accent}>SKILLS</SectionLabel>
      <Lines widths={['80%', '72%', '64%', '70%']} c="rgba(0,0,0,0.12)"/>
    </div>
    <div style={{ flex: 1, padding: '20px 16px' }}>
      <SectionLabel accent={accent}>EXPERIENCE</SectionLabel>
      {['GitHub', 'Mercari', 'Sony'].map((c, i) => (
        <div key={i} style={{ marginBottom: 9 }}>
          <div style={{ fontSize: 9.5, fontWeight: 600 }}>{c}</div>
          <Lines widths={['92%', '76%']} c="rgba(0,0,0,0.10)"/>
        </div>
      ))}
    </div>
  </div>
);

// 5. Mono technical
const TMono = ({ name = 'alex.kim', role = 'ML Engineer', location = 'Toronto', accent = '#15171F' }) => (
  <div style={{
    position: 'absolute', inset: 0, background: '#FFFFFF',
    padding: '22px 22px', color: '#1A1D27', fontFamily: 'Geist Mono',
  }}>
    <div style={{ fontSize: 8, color: accent, marginBottom: 4, letterSpacing: '0.05em' }}>$ whoami</div>
    <div style={{ fontFamily: 'Geist Mono', fontSize: 16, fontWeight: 500, color: '#1A1D27' }}>{name}</div>
    <div style={{ fontSize: 8, color: '#5B5F6E', marginTop: 3, marginBottom: 14 }}>{role} · {location}</div>
    <div style={{ fontSize: 8, color: accent, letterSpacing: '0.05em', marginBottom: 8 }}>// EXPERIENCE</div>
    {['Anthropic', 'Stripe', 'Vector Institute'].map((c, i) => (
      <div key={i} style={{ marginBottom: 9 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 9.5, fontWeight: 500, color: '#1A1D27' }}>{c}</div>
          <div style={{ fontSize: 7, color: '#9396A3' }}>'23—'25</div>
        </div>
        <Lines widths={['88%', '74%']} c="rgba(0,0,0,0.12)"/>
      </div>
    ))}
    <div style={{ fontSize: 8, color: accent, letterSpacing: '0.05em', marginTop: 10, marginBottom: 6 }}>// PUBLICATIONS</div>
    <Lines widths={['82%', '68%']} c="rgba(0,0,0,0.12)"/>
  </div>
);

// 6. Editorial — italic serif, large name
const TEditorial = ({ name = 'Sasha Romano', role = 'Creative Director', location = 'Milano', accent = '#15171F' }) => (
  <div style={{
    position: 'absolute', inset: 0, background: '#F4EEE3',
    padding: '24px 22px', color: '#1A1D27', fontFamily: 'Geist',
  }}>
    <div style={{
      fontFamily: 'Instrument Serif, serif',
      fontSize: 30, fontWeight: 400,
      letterSpacing: '-0.025em', lineHeight: 0.92, fontStyle: 'italic',
      color: accent,
    }}>
      {name.split(' ').map((w, i) => <div key={i}>{w}</div>)}
    </div>
    <div style={{
      fontSize: 7.5, color: '#6B6F7E', marginTop: 10,
      paddingTop: 8, borderTop: `1px solid ${accent}`,
      letterSpacing: '0.08em', textTransform: 'uppercase',
    }}>{role} · {location}</div>
    <div style={{ marginTop: 18 }}>
      <SectionLabel serif accent={accent}>Selected Work</SectionLabel>
      {['Pentagram', 'Bvlgari', 'Vogue Italia'].map((c, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <div style={{
            fontFamily: 'Instrument Serif, serif',
            fontSize: 11, fontStyle: 'italic', color: accent,
          }}>{c}</div>
          <Lines widths={['90%', '74%']} c="rgba(0,0,0,0.16)"/>
        </div>
      ))}
    </div>
  </div>
);

// 7. Classic — traditional, centered, serif
const TClassic = ({ name = 'Henry Whitford', role = 'VP Finance', location = 'New York', accent = '#15171F' }) => (
  <div style={{
    position: 'absolute', inset: 0, background: '#FFFFFF',
    padding: '24px 22px', color: '#1A1D27', fontFamily: 'Geist',
  }}>
    <div style={{ textAlign: 'center', marginBottom: 14 }}>
      <div style={{
        fontFamily: 'Instrument Serif, serif',
        fontSize: 22, fontWeight: 400, letterSpacing: '0.02em',
        color: accent,
      }}>{name}</div>
      <div style={{ fontSize: 7.5, color: '#6B6F7E', marginTop: 4, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
        {role}
      </div>
    </div>
    <div style={{ height: 1, background: accent, marginBottom: 4 }}/>
    <div style={{ height: 1, background: accent, marginBottom: 12 }}/>
    {['EXPERIENCE', 'EDUCATION'].map((label, idx) => (
      <div key={label} style={{ marginBottom: 12 }}>
        <div style={{
          fontFamily: 'Geist Mono', fontSize: 7.5, letterSpacing: '0.18em',
          textAlign: 'center', color: accent, fontWeight: 600, marginBottom: 8,
        }}>{label}</div>
        {(idx === 0 ? ['Goldman Sachs', 'JP Morgan', 'McKinsey'] : ['Wharton MBA']).map((c, i) => (
          <div key={i} style={{ marginBottom: 7, textAlign: 'center' }}>
            <div style={{
              fontFamily: 'Instrument Serif, serif',
              fontSize: 11, fontStyle: 'italic', color: accent,
            }}>{c}</div>
            <Lines widths={['80%']} c="rgba(0,0,0,0.10)"/>
          </div>
        ))}
      </div>
    ))}
  </div>
);

// 8. Two column — balanced
const TTwoCol = ({ name = 'Marcus Chen', role = 'Software Engineer', location = 'San Francisco', accent = '#15171F' }) => (
  <div style={{
    position: 'absolute', inset: 0, background: '#FFFFFF',
    padding: '20px 22px', color: '#1A1D27', fontFamily: 'Geist',
  }}>
    <div style={{
      fontFamily: 'Bricolage Grotesque', fontWeight: 600,
      fontSize: 18, letterSpacing: '-0.03em', lineHeight: 1, color: accent,
    }}>{name}</div>
    <div style={{ fontSize: 8, color: '#6B6F7E', marginTop: 3, marginBottom: 14 }}>{role} · {location}</div>
    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
      <div>
        <SectionLabel accent={accent}>EXPERIENCE</SectionLabel>
        {['Vercel', 'Stripe', 'Google'].map((c, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 9, fontWeight: 600 }}>{c}</div>
            <Lines widths={['92%', '78%']} c="rgba(0,0,0,0.10)"/>
          </div>
        ))}
        <SectionLabel accent={accent}>PROJECTS</SectionLabel>
        <Lines widths={['90%', '70%']} c="rgba(0,0,0,0.10)"/>
      </div>
      <div>
        <SectionLabel accent={accent}>SKILLS</SectionLabel>
        <Lines widths={['80%', '72%', '64%', '70%']} c="rgba(0,0,0,0.10)" mb={10}/>
        <SectionLabel accent={accent}>EDUCATION</SectionLabel>
        <Lines widths={['80%', '60%']} c="rgba(0,0,0,0.10)" mb={10}/>
        <SectionLabel accent={accent}>LINKS</SectionLabel>
        <Lines widths={['76%', '64%']} c="rgba(0,0,0,0.10)"/>
      </div>
    </div>
  </div>
);

// 9. Academic — name big, dense rows
const TAcademic = ({ name = 'Dr. Naomi Ridley', role = 'Postdoctoral Researcher', location = 'Cambridge', accent = '#15171F' }) => (
  <div style={{
    position: 'absolute', inset: 0, background: '#FFFFFF',
    padding: '22px 22px', color: '#1A1D27', fontFamily: 'Geist',
  }}>
    <div style={{
      fontFamily: 'Bricolage Grotesque', fontWeight: 600,
      fontSize: 17, letterSpacing: '-0.025em', color: accent,
    }}>{name}</div>
    <div style={{ fontSize: 7.5, color: '#6B6F7E', marginTop: 3, marginBottom: 4 }}>{role}</div>
    <div style={{ fontSize: 7.5, color: '#9396A3', marginBottom: 12 }}>{location} · n.ridley@cam.ac.uk</div>
    <div style={{ height: 1, background: '#E5E2D9', marginBottom: 10 }}/>
    {[
      { l: 'EDUCATION', items: ['PhD, Neuroscience — Cambridge', 'MSc, Cognitive Science — UCL'] },
      { l: 'PUBLICATIONS', items: ['Ridley, N. et al. (2024). Nature', 'Ridley, N. (2023). Cell Reports', 'Ridley, N. (2022). Neuron'] },
      { l: 'TEACHING', items: ['Cognitive Neuroscience, undergrad'] },
    ].map(s => (
      <div key={s.l} style={{ marginBottom: 10 }}>
        <SectionLabel accent={accent}>{s.l}</SectionLabel>
        {s.items.map((it, i) => (
          <div key={i} style={{ fontSize: 8, color: '#3B3F4E', marginBottom: 2 }}>{it}</div>
        ))}
      </div>
    ))}
  </div>
);

// 10. Block — bold geometric
const TBlock = ({ name = 'Avery Cole', role = 'Director of Design', location = 'Berlin', accent = '#15171F' }) => (
  <div style={{
    position: 'absolute', inset: 0, background: '#FFFFFF',
    padding: '22px 22px', color: '#1A1D27', fontFamily: 'Geist',
  }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 14 }}>
      <div style={{ width: 24, height: 24, background: accent, borderRadius: 2 }}/>
      <div>
        <div style={{
          fontFamily: 'Bricolage Grotesque', fontWeight: 700,
          fontSize: 19, letterSpacing: '-0.03em', lineHeight: 1,
        }}>{name}</div>
        <div style={{ fontSize: 8, color: '#6B6F7E', marginTop: 2 }}>{role}</div>
      </div>
    </div>
    <div style={{ height: 4, background: accent, marginBottom: 12 }}/>
    <SectionLabel accent={accent}>EXPERIENCE</SectionLabel>
    {[
      { c: 'IDEO', d: '2021—Present' },
      { c: 'Frog Design', d: '2017—2021' },
      { c: 'R/GA', d: '2014—2017' },
    ].map((row, i) => (
      <div key={i} style={{ marginBottom: 9 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 10, fontWeight: 600 }}>{row.c}</div>
          <div style={{ fontSize: 7.5, color: '#9396A3', fontFamily: 'Geist Mono' }}>{row.d}</div>
        </div>
        <Lines widths={['92%', '76%']} c="rgba(0,0,0,0.10)"/>
      </div>
    ))}
  </div>
);

const THUMBS = {
  minimal: TMinimal,
  splash: TSplash,
  'sidebar-dark': TSidebarDark,
  'sidebar-light': TSidebarLight,
  mono: TMono,
  editorial: TEditorial,
  classic: TClassic,
  twocol: TTwoCol,
  academic: TAcademic,
  block: TBlock,
};

const Thumb = ({ variant, ...props }) => {
  const C = THUMBS[variant] || TMinimal;
  return <C {...props}/>;
};

Object.assign(window, { GIcon, Thumb, THUMBS });
