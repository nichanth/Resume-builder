'use client';

import { useState, useEffect } from 'react';
import { ArrowIcon } from '@/components/shared/Icons';
import { GalleryThumb } from '@/components/resume/GalleryThumbs';
import { PERSONAS_BY_CATEGORY, colorOf } from '@/lib/constants';
import type { TemplateItem } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface SelectionBarProps {
  selected: TemplateItem | null;
  onClose: () => void;
}

export function SelectionBar({ selected, onClose }: SelectionBarProps) {
  const router = useRouter();
  const [last, setLast] = useState<TemplateItem | null>(selected);

  useEffect(() => {
    if (selected) setLast(selected);
  }, [selected]);

  const t = selected ?? last;
  if (!t) return null;

  const persona = PERSONAS_BY_CATEGORY[t.category] ?? PERSONAS_BY_CATEGORY.Minimal;

  return (
    <div className={`bottombar ${selected ? 'show' : ''}`}>
      <div className="bottombar-info">
        <div className="bottombar-thumb">
          <div style={{ position: 'relative', width: 32, height: 42, transform: 'scale(0.08)', transformOrigin: 'top left' }}>
            <div style={{ position: 'absolute', width: 400, height: 525, top: 0, left: 0 }}>
              <GalleryThumb
                variant={t.variant}
                accent={colorOf(t.color)}
                name={persona.name}
                role={persona.role}
                location={persona.location}
              />
            </div>
          </div>
        </div>
        <div className="bottombar-text">
          <div className="label">Selected</div>
          <div className="name">
            {t.name}
            <span style={{
              fontFamily: 'Geist Mono, monospace', fontSize: 10, marginLeft: 8,
              padding: '2px 6px', borderRadius: 4,
              background: t.tier === 'pro'
                ? 'linear-gradient(135deg, var(--gold-1), var(--gold-2))'
                : 'rgba(255,255,255,0.10)',
              color: t.tier === 'pro' ? '#2A1F08' : 'rgba(255,255,255,0.7)',
              letterSpacing: '0.12em', verticalAlign: 'middle',
              textTransform: 'uppercase',
            }}>{t.tier}</span>
          </div>
        </div>
      </div>
      <div className="bottombar-actions">
        <button className="btn btn-ghost" onClick={onClose}>Clear</button>
        <button className="btn btn-primary btn-lg" onClick={() => router.push('/builder')}>
          Continue with this template <ArrowIcon />
        </button>
      </div>
    </div>
  );
}
