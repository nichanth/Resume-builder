import { ArrowIcon, CheckIcon, DashIcon } from '@/components/shared/Icons';
import { PRICING_PLANS } from '@/lib/constants';

export function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-head" style={{ textAlign: 'center', alignItems: 'center', margin: '0 auto 56px' }}>
          <div className="eyebrow">Pricing</div>
          <h2 className="gradient-text" style={{ textAlign: 'center' }}>Simple, honest, ridiculously&nbsp;fair.</h2>
          <p style={{ textAlign: 'center' }}>Free to start. No credit card. Cancel anytime — though most don&apos;t.</p>
        </div>

        <div className="price-grid">
          {PRICING_PLANS.map(plan => (
            <div key={plan.name} className={`price-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && <div className="price-badge">Most popular</div>}
              <div className="price-name">{plan.name}</div>
              <div className="price-amount">
                {plan.price}
                <span className="unit">{plan.unit}</span>
              </div>
              <div className="price-tag">{plan.tag}</div>
              <ul className="price-list">
                {plan.features.map((f, i) => (
                  <li key={i} className={f.ok ? '' : 'muted'}>
                    {f.ok
                      ? <CheckIcon style={{ color: 'var(--accent)' }} />
                      : <DashIcon style={{ color: 'var(--text-4)' }} />}
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
              <a href="#" className={`btn ${plan.featured ? 'btn-primary' : 'btn-ghost'}`} style={{ width: '100%' }}>
                {plan.cta} {plan.featured && <ArrowIcon />}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
