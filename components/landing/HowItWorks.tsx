import { TemplateIcon, ChatIcon, ExportIcon } from '@/components/shared/Icons';
import { StepIllustration } from './StepIllustration';
import type { StepIlloVariant } from '@/lib/types';

interface Step {
  n: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  illo: StepIlloVariant;
}

const steps: Step[] = [
  {
    n: '01',
    icon: <TemplateIcon />,
    title: 'Choose a template',
    desc: 'Start from 24 hand-crafted templates designed by ex-Apple, Linear and Stripe designers. All ATS-safe.',
    illo: 'template',
  },
  {
    n: '02',
    icon: <ChatIcon />,
    title: 'Chat with AI',
    desc: 'Describe your role, paste a job posting, or just talk. Vellum drafts, rewrites and tightens every line.',
    illo: 'chat',
  },
  {
    n: '03',
    icon: <ExportIcon />,
    title: 'Export & apply',
    desc: 'Download as PDF, DOCX, or a public link. One-click tailoring for every job you apply to.',
    illo: 'export',
  },
];

export function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">How it works</div>
          <h2 className="gradient-text">From blank page to interview-ready in&nbsp;under five minutes.</h2>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div className="step-card" key={s.n}>
              <div className="step-num">
                <span>STEP</span>
                <span className="step-num-big">{s.n}</span>
              </div>
              <div className="step-icon">{s.icon}</div>
              <div className="step-title">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
              <StepIllustration variant={s.illo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
