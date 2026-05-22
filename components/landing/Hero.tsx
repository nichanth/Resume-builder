import { ArrowIcon } from '@/components/shared/Icons';
import { ResumeMockup } from './ResumeMockup';

interface HeroProps {
  headline: string;
}

export function Hero({ headline }: HeroProps) {
  const lines = (headline || '').split('\n');
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <div className="hero-badge">
            <span className="dot" />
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
              Get started — it&apos;s free
              <ArrowIcon />
            </a>
            <a href="#templates" className="btn btn-ghost btn-lg">
              View templates
            </a>
          </div>

          <div className="hero-trust">
            <div className="avatar-stack">
              <div /><div /><div /><div />
            </div>
            <div>
              <span style={{ color: 'var(--text-2)' }}>62,400+</span> resumes built this month
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <ResumeMockup />
        </div>
      </div>
    </section>
  );
}
