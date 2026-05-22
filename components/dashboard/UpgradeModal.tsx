'use client';

import { useState, useEffect, useCallback } from 'react';
import { XIcon } from '@/components/shared/Icons';

// ─── Types ────────────────────────────────────────────────────────────────────

type PlanId = 'onetime' | 'monthly' | 'annual';
type Trigger = 'generation' | 'template';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  trigger?: Trigger;
  templateName?: string;
}

interface Plan {
  id: PlanId;
  name: string;
  desc: string;
  amount: string;
  period: string;
  saving?: string;
  badge?: { label: string; cls: string };
}

// ─── Plan definitions ─────────────────────────────────────────────────────────

const PLANS: Plan[] = [
  {
    id: 'onetime',
    name: 'Generate once',
    desc: 'This resume only · No subscription',
    amount: '$4.99',
    period: 'one-time',
    badge: { label: 'Recommended', cls: 'ubadge-rec' },
  },
  {
    id: 'monthly',
    name: 'Pro Monthly',
    desc: 'Unlimited resumes + all 20+ templates',
    amount: '$12.99',
    period: 'per month',
    badge: { label: 'Most Popular', cls: 'ubadge-pop' },
  },
  {
    id: 'annual',
    name: 'Pro Annual',
    desc: 'Everything in Pro · Best long-term value',
    amount: '$99',
    period: 'per year',
    saving: '$8.25/mo · Save 36%',
    badge: { label: 'Best Value', cls: 'ubadge-val' },
  },
];

const CTA_LABELS: Record<PlanId, string> = {
  onetime: 'Pay $4.99 — Generate Now',
  monthly:  'Start Pro Monthly — $12.99/mo',
  annual:   'Start Pro Annual — $99/yr',
};

// ─── Icons ────────────────────────────────────────────────────────────────────

function CrownIllo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="crown-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#6366F1" />
          <stop offset="45%"  stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#C026D3" />
        </linearGradient>
        <linearGradient id="star-grad" x1="0" y1="0" x2="16" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#F9A8D4" />
          <stop offset="100%" stopColor="#C026D3" />
        </linearGradient>
      </defs>
      {/* Crown body */}
      <path
        d="M6 26h24v-2H6v2zM7 24l3-10 5 6 3-9 3 9 5-6 3 10H7z"
        fill="url(#crown-grad)"
      />
      {/* Crown dots */}
      <circle cx="7"  cy="13.5" r="2" fill="url(#crown-grad)" />
      <circle cx="18" cy="10"   r="2.5" fill="url(#crown-grad)" />
      <circle cx="29" cy="13.5" r="2" fill="url(#crown-grad)" />
      {/* Sparkles */}
      <path d="M28 6l.6 1.8L30.4 8l-1.8.6L28 10.5l-.6-1.9L25.6 8l1.8-.6L28 6z"
        fill="url(#star-grad)" />
      <path d="M8.5 5l.4 1.2 1.1.4-1.1.4L8.5 8.2l-.4-1.2L7 6.6l1.1-.4L8.5 5z"
        fill="#A78BFA" opacity="0.8" />
    </svg>
  );
}

function LockSparkleIllo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient id="lock-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#6366F1" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect x="8" y="16" width="20" height="14" rx="3" fill="url(#lock-grad)" />
      <path d="M12 16v-4a6 6 0 0112 0v4" stroke="url(#lock-grad)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="18" cy="23" r="2.5" fill="white" opacity="0.9" />
      <path d="M26 6l.7 2L28.7 8.7l-2 .7L26 11.5l-.7-2.1L23.3 8.7l2-.7L26 6z"
        fill="#A78BFA" />
      <path d="M9 7l.4 1.2 1.1.4-1.1.4L9 10.2l-.4-1.2L7.5 8.6l1.1-.4L9 7z"
        fill="#C084FC" opacity="0.7" />
    </svg>
  );
}

function CheckmarkIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
      <path d="M2 6.5L4.5 9L10 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────

export function UpgradeModal({ isOpen, onClose, trigger = 'generation', templateName }: UpgradeModalProps) {
  const [selected, setSelected] = useState<PlanId>('monthly');

  // Close on Escape
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKey]);

  if (!isOpen) return null;

  const isTemplate = trigger === 'template';
  const headline   = isTemplate ? 'This is a Pro Template' : "You've used your free resume";
  const subtext    = isTemplate
    ? `Unlock ${templateName ?? 'this template'} and all 20+ premium designs.`
    : 'Generate unlimited resumes and access every pro feature.';

  return (
    <div className="uoverlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="umodal" role="dialog" aria-modal="true" aria-label="Upgrade to Pro">

        {/* Close */}
        <button className="umodal-close" onClick={onClose} aria-label="Close">
          <XIcon />
        </button>

        {/* Icon */}
        <div className="umodal-icon-area">
          <div className="umodal-icon-ring">
            {isTemplate ? <LockSparkleIllo /> : <CrownIllo />}
          </div>
        </div>

        {/* Headline */}
        <h2 className="umodal-headline">{headline}</h2>
        <span className="umodal-sub">{subtext}</span>

        {/* Plan cards */}
        <div className="uplans">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`uplan ${selected === plan.id ? 'uplan-selected' : ''}`}
              onClick={() => setSelected(plan.id)}
              role="radio"
              aria-checked={selected === plan.id}
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(plan.id)}
            >
              {plan.badge && (
                <span className={`uplan-badge ${plan.badge.cls}`}>{plan.badge.label}</span>
              )}
              {/* Radio */}
              <div className="uplan-radio">
                <CheckmarkIcon />
              </div>
              {/* Text */}
              <div className="uplan-body">
                <div className="uplan-name">{plan.name}</div>
                <div className="uplan-desc">{plan.desc}</div>
              </div>
              {/* Price */}
              <div className="uplan-price">
                <span className="uplan-amount">{plan.amount}</span>
                <span className="uplan-period">{plan.period}</span>
                {plan.saving && <span className="uplan-saving">{plan.saving}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button className="umodal-cta" onClick={() => { /* Stripe checkout */ }}>
          {CTA_LABELS[selected]}
        </button>

        {/* Stripe security note */}
        <div className="umodal-secure">
          <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
            <rect x="1" y="5.5" width="9" height="7" rx="1.5" stroke="#A8B0C2" strokeWidth="1.3"/>
            <path d="M3.5 5.5V4a2 2 0 014 0v1.5" stroke="#A8B0C2" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          Secured by Stripe
          <span className="umodal-secure-dot" />
          <span>Cancel anytime</span>
          <span className="umodal-secure-dot" />
          <span>No hidden fees</span>
        </div>

        {/* Maybe later */}
        <button className="umodal-later" onClick={onClose}>
          Maybe later
        </button>
      </div>
    </div>
  );
}
