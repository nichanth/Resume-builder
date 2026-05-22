import { ArrowIcon } from '@/components/shared/Icons';

export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <div className="cta-panel">
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(circle at 50% 100%, rgba(var(--accent-glow), 0.25), transparent 50%)',
          }} />
          <div className="eyebrow" style={{ marginBottom: 18 }}>Ready when you are</div>
          <h2 className="gradient-text">
            The next job offer<br />starts with a better résumé.
          </h2>
          <p>
            Join 62,400 candidates who let Vellum write the first draft —
            then made it theirs.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="btn btn-primary btn-lg">
              Start writing — it&apos;s free
              <ArrowIcon />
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
