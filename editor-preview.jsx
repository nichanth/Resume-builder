// Themed resume preview for editor — A4 page rendered at full size,
// scaled in the right panel via CSS transform on the parent.

const THEMES = {
  'classic-black': { accent: '#15171F', paper: '#FBFAF6',  rule: '#E5E2D9', mute: '#6B6F7E', label: 'Classic' },
  'navy':          { accent: '#1E3A8A', paper: '#FFFFFF',  rule: '#E5E5EA', mute: '#5B5F6E', label: 'Navy' },
  'forest':        { accent: '#14532D', paper: '#FBFAF6',  rule: '#E5E2D9', mute: '#5B5F6E', label: 'Forest' },
  'burgundy':      { accent: '#7C2D2D', paper: '#FCFAF7',  rule: '#E8DED4', mute: '#5B5F6E', label: 'Burgundy' },
  'slate':         { accent: '#475569', paper: '#FFFFFF',  rule: '#E5E5EA', mute: '#5B5F6E', label: 'Slate' },
  'ink-blue':      { accent: '#1E40AF', paper: '#FFFFFF',  rule: '#E5E5EA', mute: '#5B5F6E', label: 'Ink Blue' },
};

const FONTS = {
  'modern': { display: '"Bricolage Grotesque", sans-serif', body: '"Geist", sans-serif',  mono: '"Geist Mono", monospace', label: 'Modern' },
  'editorial': { display: '"Instrument Serif", serif',     body: '"Geist", sans-serif',  mono: '"Geist Mono", monospace', label: 'Editorial' },
  'classic': { display: '"Instrument Serif", serif',       body: '"Instrument Serif", serif', mono: '"Geist Mono", monospace', label: 'Classic Serif' },
  'mono':    { display: '"Geist Mono", monospace',         body: '"Geist Mono", monospace', mono: '"Geist Mono", monospace', label: 'Monospace' },
};

const SPACING = {
  compact:  { padTop: 40, padX: 48, gap: 12, sectionGap: 14, bullet: 11, name: 30 },
  normal:   { padTop: 52, padX: 56, gap: 18, sectionGap: 18, bullet: 11.5, name: 34 },
  spacious: { padTop: 60, padX: 62, gap: 24, sectionGap: 24, bullet: 12, name: 38 },
};

function EditorPreview({ resume, theme = 'classic-black', font = 'modern', spacing = 'normal' }) {
  const T = THEMES[theme] || THEMES['classic-black'];
  const F = FONTS[font] || FONTS.modern;
  const S = SPACING[spacing] || SPACING.normal;

  const order = resume.sections.filter(s => !s.hidden && s.type !== 'personal' && !s.collapsed);

  const renderSection = (sec) => {
    switch (sec.type) {
      case 'summary': return resume.summary ? (
        <Block key={sec.id} label="Summary" T={T} F={F} S={S}>
          <div style={{
            fontSize: 12.5, color: '#2F3340', lineHeight: 1.55,
            fontStyle: 'italic',
            paddingLeft: 14,
            borderLeft: `2px solid ${T.rule}`,
            fontFamily: F.body,
          }}>{resume.summary}</div>
        </Block>
      ) : null;
      case 'experience': return resume.experience.length ? (
        <Block key={sec.id} label="Experience" T={T} F={F} S={S}>
          {resume.experience.map(job => (
            <Job key={job.id} job={job} T={T} F={F} S={S}/>
          ))}
        </Block>
      ) : null;
      case 'education': return resume.education.length ? (
        <Block key={sec.id} label="Education" T={T} F={F} S={S}>
          {resume.education.map(ed => (
            <div key={ed.id} style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontFamily: F.body, fontSize: 13.5, fontWeight: 600, color: '#15171F' }}>{ed.school}</div>
                <div style={{ fontFamily: F.mono, fontSize: 10, color: '#9396A3', whiteSpace: 'nowrap' }}>{ed.dates}</div>
              </div>
              <div style={{ fontSize: 11.5, color: T.mute, marginTop: 2 }}>{ed.degree}{ed.field ? ` · ${ed.field}` : ''}</div>
            </div>
          ))}
        </Block>
      ) : null;
      case 'skills': return resume.skills.length ? (
        <Block key={sec.id} label="Skills" T={T} F={F} S={S}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {resume.skills.map(s => (
              <span key={s} style={{
                fontSize: 10.5, padding: '3px 9px',
                background: '#EDEAE0', color: '#3B3F4E',
                borderRadius: 999, fontFamily: F.body,
              }}>{s}</span>
            ))}
          </div>
        </Block>
      ) : null;
      case 'certifications': return resume.certifications.length ? (
        <Block key={sec.id} label="Certifications" T={T} F={F} S={S}>
          {resume.certifications.map(c => (
            <div key={c.id} style={{ marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12.5, fontWeight: 500, color: '#15171F', fontFamily: F.body }}>{c.name}</span>
                <span style={{ fontFamily: F.mono, fontSize: 10, color: '#9396A3' }}>{c.year}</span>
              </div>
              {c.issuer && <div style={{ fontSize: 11, color: T.mute }}>{c.issuer}</div>}
            </div>
          ))}
        </Block>
      ) : null;
      case 'projects': return resume.projects.length ? (
        <Block key={sec.id} label="Projects" T={T} F={F} S={S}>
          {resume.projects.map(p => (
            <div key={p.id} style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#15171F', fontFamily: F.body }}>{p.name}</span>
                <span style={{ fontFamily: F.mono, fontSize: 10, color: '#9396A3' }}>{p.year}</span>
              </div>
              <div style={{ fontSize: 11.5, color: '#3B3F4E', marginTop: 4 }}>{p.description}</div>
            </div>
          ))}
        </Block>
      ) : null;
      case 'achievements': return resume.achievements.length ? (
        <Block key={sec.id} label="Achievements" T={T} F={F} S={S}>
          {resume.achievements.map((a, i) => (
            <div key={i} style={{ fontSize: 11.5, color: '#3B3F4E', marginBottom: 3, position: 'relative', paddingLeft: 12 }}>
              <span style={{ position: 'absolute', left: 0, top: 7, width: 3, height: 3, borderRadius: '50%', background: T.mute }}/>
              {a}
            </div>
          ))}
        </Block>
      ) : null;
      case 'languages': return resume.languages.length ? (
        <Block key={sec.id} label="Languages" T={T} F={F} S={S}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px' }}>
            {resume.languages.map(l => (
              <div key={l.id} style={{ fontSize: 11.5, color: '#3B3F4E' }}>
                <span style={{ fontWeight: 500 }}>{l.name}</span>
                <span style={{ color: T.mute, marginLeft: 6 }}>{l.level}</span>
              </div>
            ))}
          </div>
        </Block>
      ) : null;
      default: return null;
    }
  };

  return (
    <div style={{
      width: 595, height: 842,
      background: T.paper,
      color: '#15171F',
      fontFamily: F.body,
      padding: `${S.padTop}px ${S.padX}px ${S.padTop - 8}px`,
      display: 'flex', flexDirection: 'column',
      boxSizing: 'border-box',
    }}>
      {/* Header */}
      <div>
        <div style={{
          fontFamily: F.display,
          fontWeight: font === 'classic' ? 400 : 600,
          fontSize: S.name,
          letterSpacing: font === 'classic' ? '0.01em' : '-0.035em',
          lineHeight: 1,
          color: T.accent,
          fontStyle: font === 'editorial' ? 'italic' : 'normal',
        }}>{resume.personal.name}</div>
        <div style={{ fontSize: 13, color: T.mute, marginTop: 6 }}>{resume.personal.role}</div>
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '4px 10px',
          fontSize: 10.5, color: '#6B6F7E', marginTop: 10,
          fontFamily: F.mono,
        }}>
          {[resume.personal.location, resume.personal.email, resume.personal.phone, resume.personal.portfolio]
            .filter(Boolean)
            .map((v, i, a) => (
              <React.Fragment key={i}>
                <span>{v}</span>
                {i < a.length - 1 && <span style={{ color: '#C5C8D2' }}>·</span>}
              </React.Fragment>
            ))}
        </div>
      </div>

      <div style={{ height: 1, background: T.rule, margin: `${S.gap}px 0` }}/>

      {/* Sections in user order */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: S.sectionGap }}>
        {order.map(s => renderSection(s))}
      </div>

      {/* Footer */}
      <div style={{
        marginTop: 'auto', paddingTop: 16,
        fontFamily: F.mono,
        fontSize: 8.5, color: '#B4B7C2',
        letterSpacing: '0.16em', textTransform: 'uppercase',
        textAlign: 'right',
      }}>Made with Vellum</div>
    </div>
  );
}

function Block({ label, T, F, S, children }) {
  return (
    <div>
      <div style={{
        fontFamily: F.mono,
        fontSize: 9.5, fontWeight: 600,
        letterSpacing: '0.18em', textTransform: 'uppercase',
        color: T.accent,
        marginBottom: 8,
      }}>{label}</div>
      {children}
    </div>
  );
}

function Job({ job, T, F, S }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
        <div style={{ fontFamily: F.body, fontSize: 13.5, fontWeight: 600, color: '#15171F', letterSpacing: '-0.01em' }}>{job.company}</div>
        <div style={{ fontFamily: F.mono, fontSize: 10, color: '#9396A3', whiteSpace: 'nowrap' }}>{job.dates}</div>
      </div>
      <div style={{ fontSize: 11.5, color: T.mute, marginTop: 2, marginBottom: 6 }}>{job.role}{job.location ? ` · ${job.location}` : ''}</div>
      {(job.bullets || []).filter(Boolean).map((b, i) => (
        <div key={i} style={{
          fontSize: S.bullet,
          color: '#2F3340',
          lineHeight: 1.5,
          marginBottom: 3,
          paddingLeft: 12,
          position: 'relative',
        }}>
          <span style={{
            position: 'absolute', left: 0, top: 8,
            width: 3, height: 3, borderRadius: '50%',
            background: T.mute,
          }}/>
          {b}
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { EditorPreview, THEMES, FONTS });
