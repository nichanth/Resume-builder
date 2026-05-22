function Wordmark({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <span style={{
      fontFamily: 'Bricolage Grotesque, sans-serif',
      fontWeight: 600,
      fontSize: 20,
      letterSpacing: '-0.025em',
      color: 'currentColor',
      ...style,
    }}>{children}</span>
  );
}

function LogoStripItems() {
  return (
    <>
      <Wordmark style={{ letterSpacing: '-0.04em', fontSize: 22 }}>Acme Search</Wordmark>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
          <path d="M2 7c0-2.5 2-4.5 4.5-4.5S11 4.5 11 7s2 4.5 4.5 4.5S20 9.5 20 7s-2-4.5-4.5-4.5S11 4.5 11 7s-2 4.5-4.5 4.5S2 9.5 2 7z" stroke="currentColor" strokeWidth="1.6"/>
        </svg>
        <Wordmark>nova</Wordmark>
      </span>
      <Wordmark style={{ letterSpacing: '-0.04em', fontStyle: 'italic' }}>Bridge</Wordmark>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2 8L8 2L14 8L8 14L2 8Z" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        <Wordmark>Vector</Wordmark>
      </span>
      <Wordmark style={{ fontFamily: 'Geist, sans-serif', fontWeight: 700, letterSpacing: '-0.03em' }}>Quill</Wordmark>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 2L15 14C14 15.5 11 15 9 12C7 15 4 15.5 3 14L9 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        </svg>
        <Wordmark>Nest</Wordmark>
      </span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        <Wordmark>Cortex</Wordmark>
      </span>
    </>
  );
}

export function Logos() {
  return (
    <section className="logos">
      <div className="container">
        <div className="logos-label">Our users got hired at</div>
        <div className="logo-strip">
          <LogoStripItems />
        </div>
      </div>
    </section>
  );
}
