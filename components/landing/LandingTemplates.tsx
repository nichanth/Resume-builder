import Link from 'next/link';
import { ArrowIcon } from '@/components/shared/Icons';
import { TemplateThumb } from './TemplateThumb';
import { LANDING_TEMPLATES } from '@/lib/constants';

export function LandingTemplates() {
  return (
    <section className="templates" id="templates">
      <div className="container">
        <div className="section-head" style={{
          display: 'flex', flexDirection: 'row',
          justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: 'none',
        }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Templates</div>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(36px, 4.4vw, 56px)' }}>
              Designed to be read.<br />Engineered to pass ATS.
            </h2>
          </div>
          <Link href="/templates" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            color: 'var(--accent)', fontSize: 14, fontWeight: 500,
          }}>
            Browse all 24 templates <ArrowIcon />
          </Link>
        </div>

        <div className="template-row">
          {LANDING_TEMPLATES.map(item => (
            <div className="template-card" key={item.name}>
              <div className="template-thumb">
                <TemplateThumb variant={item.variant} />
              </div>
              <div className="template-meta">
                <span className="name">{item.name}</span>
                <span className="tag">{item.tag}</span>
              </div>
            </div>
          ))}
          <div className="template-card" style={{
            background: 'transparent',
            borderStyle: 'dashed',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-3)',
            flex: '0 0 200px',
          }}>
            <div style={{ textAlign: 'center', padding: 24 }}>
              <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 24, marginBottom: 4 }}>+19</div>
              <div style={{ fontSize: 12 }}>more templates</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
