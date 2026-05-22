'use client';

import { ArrowIcon, EyeIcon, LockIcon, ChevSmIcon } from '@/components/shared/Icons';
import { GalleryThumb } from '@/components/resume/GalleryThumbs';
import { PERSONAS_BY_CATEGORY, colorOf } from '@/lib/constants';
import type { TemplateItem } from '@/lib/types';

interface CardProps {
  template: TemplateItem;
  selected: boolean;
  onSelect: () => void;
}

function Card({ template, selected, onSelect }: CardProps) {
  const persona = PERSONAS_BY_CATEGORY[template.category] ?? PERSONAS_BY_CATEGORY.Minimal;
  return (
    <div className={`card ${selected ? 'selected' : ''}`} onClick={onSelect}>
      <div className="card-thumb-wrap">
        <div className="card-thumb">
          <GalleryThumb
            variant={template.variant}
            accent={colorOf(template.color)}
            name={persona.name}
            role={persona.role}
            location={persona.location}
          />
        </div>

        {template.tier === 'pro'
          ? <div className="badge badge-pro">PRO</div>
          : <div className="badge badge-free">FREE</div>}

        {template.tier === 'pro' && (
          <div className="pro-lock">
            <div className="pro-lock-inner">
              <LockIcon style={{ color: 'var(--gold-2)' }} />
              Unlock for <span className="price">$3.99</span>
            </div>
          </div>
        )}

        <div className="card-overlay">
          <button className="overlay-use" onClick={(e) => { e.stopPropagation(); onSelect(); }}>
            {template.tier === 'pro' ? 'Unlock & Use' : 'Use This Template'} <ArrowIcon />
          </button>
          <button className="overlay-icon" onClick={(e) => e.stopPropagation()} aria-label="Preview">
            <EyeIcon />
          </button>
        </div>
      </div>
      <div className="card-meta">
        <div className="card-name">{template.name}</div>
        <div className="card-sub">
          {template.category}
          <span className="dot" />
          {template.style}
        </div>
      </div>
    </div>
  );
}

interface TemplateGridProps {
  items: TemplateItem[];
  total: number;
  sort: string;
  setSort: (s: string) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function TemplateGrid({ items, total, sort, setSort, selectedId, onSelect }: TemplateGridProps) {
  return (
    <main className="main">
      <div className="main-head">
        <div>
          <h1>Choose your template</h1>
          <div className="count">
            <strong>{items.length}</strong> of {total} templates
          </div>
        </div>
        <div className="sort">
          <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">Most popular</option>
            <option value="new">Newest</option>
            <option value="name">Name (A–Z)</option>
          </select>
          <ChevSmIcon className="chev" />
        </div>
      </div>

      <div className="grid">
        {items.length === 0 && (
          <div className="empty">
            <h3>No templates match those filters</h3>
            <div style={{ fontSize: 14 }}>Try widening the category or clearing the color picker.</div>
          </div>
        )}
        {items.map(t => (
          <Card
            key={t.id}
            template={t}
            selected={selectedId === t.id}
            onSelect={() => onSelect(t.id)}
          />
        ))}
      </div>
    </main>
  );
}
