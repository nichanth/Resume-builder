type ThumbVariant = 'monolith' | 'splash' | 'twocol' | 'mono' | 'editorial';

function ThumbBlock({ title, lines, chips, dark, mono, editorial }: {
  title: string;
  lines: number;
  chips?: boolean;
  dark?: boolean;
  mono?: boolean;
  editorial?: boolean;
}) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{
        fontFamily: 'Geist Mono, monospace',
        fontSize: 6.5,
        letterSpacing: '0.15em',
        color: dark ? '#A4ABBC' : '#7a7e8d',
        marginBottom: 5, fontWeight: 600,
      }}>{title}</div>
      {chips ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} style={{
              height: 8, width: 24 + i * 4, borderRadius: 4,
              background: dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.07)',
            }} />
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {Array.from({ length: lines }).map((_, i) => (
            <div key={i}>
              <div style={{
                height: 3, borderRadius: 2, width: '90%',
                background: dark ? 'rgba(255,255,255,0.16)' : (editorial ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.12)'),
              }} />
              <div style={{
                height: 3, borderRadius: 2, width: `${65 + i * 5}%`,
                background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)',
                marginBottom: i === lines - 1 ? 0 : 4,
              }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function TemplateThumb({ variant }: { variant: ThumbVariant | string }) {
  if (variant === 'monolith') {
    return (
      <div style={{
        position: 'absolute', inset: 0,
        background: '#FBFAF6',
        padding: '24px 20px',
        color: '#1a1d27',
        fontFamily: 'Geist, sans-serif',
      }}>
        <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em' }}>
          Marcus Chen
        </div>
        <div style={{ fontSize: 8, color: '#7a7e8d', marginTop: 2, marginBottom: 16 }}>
          Software Engineer · San Francisco
        </div>
        <div style={{ height: 1, background: '#1a1d27', marginBottom: 14 }} />
        <ThumbBlock title="EXPERIENCE" lines={3} />
        <ThumbBlock title="EDUCATION" lines={1} />
        <ThumbBlock title="SKILLS" lines={1} chips />
      </div>
    );
  }
  if (variant === 'splash') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#0E121E', color: '#EEF0F7', fontFamily: 'Geist, sans-serif' }}>
        <div style={{
          height: '32%',
          background: 'linear-gradient(135deg, #67E8F9 0%, #A78BFA 100%)',
          padding: '20px',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          color: '#06070C',
        }}>
          <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 20, fontWeight: 700, letterSpacing: '-0.03em' }}>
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
      <div style={{ position: 'absolute', inset: 0, background: '#FBFAF6', display: 'flex', color: '#1a1d27', fontFamily: 'Geist, sans-serif' }}>
        <div style={{ width: '38%', background: '#0E121E', color: '#EEF0F7', padding: '20px 14px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(135deg, #67E8F9, #A78BFA)', marginBottom: 12,
          }} />
          <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 13, fontWeight: 600, lineHeight: 1.1 }}>
            Jordan Wells
          </div>
          <div style={{ fontSize: 7, color: '#A4ABBC', marginTop: 2, marginBottom: 12 }}>PM</div>
          <div style={{ fontSize: 7, fontFamily: 'Geist Mono, monospace', color: '#67E8F9', letterSpacing: '0.1em', marginBottom: 6 }}>CONTACT</div>
          <div style={{ height: 3, width: '80%', background: 'rgba(255,255,255,0.15)', borderRadius: 2, marginBottom: 4 }} />
          <div style={{ height: 3, width: '60%', background: 'rgba(255,255,255,0.15)', borderRadius: 2, marginBottom: 14 }} />
          <div style={{ fontSize: 7, fontFamily: 'Geist Mono, monospace', color: '#67E8F9', letterSpacing: '0.1em', marginBottom: 6 }}>SKILLS</div>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} style={{ height: 3, width: `${80 - i * 8}%`, background: 'rgba(255,255,255,0.15)', borderRadius: 2, marginBottom: 4 }} />
          ))}
        </div>
        <div style={{ flex: 1, padding: '20px 16px' }}>
          <ThumbBlock title="EXPERIENCE" lines={3} />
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
        fontFamily: 'Geist Mono, monospace',
      }}>
        <div style={{ fontSize: 10, color: '#67E8F9', letterSpacing: '0.1em', marginBottom: 8 }}>$ whoami</div>
        <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: '-0.02em', color: '#fff' }}>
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
  // editorial (default)
  return (
    <div style={{
      position: 'absolute', inset: 0, background: '#F4EEE3',
      padding: '20px', color: '#1a1d27', fontFamily: 'Geist, sans-serif',
    }}>
      <div style={{
        fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 26, fontWeight: 500,
        letterSpacing: '-0.04em', lineHeight: 0.95, fontStyle: 'italic',
      }}>
        Sasha<br />Romano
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
}
