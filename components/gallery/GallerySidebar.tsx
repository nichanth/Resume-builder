'use client';

import { SearchIcon, ArrowIcon } from '@/components/shared/Icons';
import { GALLERY_COLORS, GALLERY_CATEGORIES, GALLERY_STYLES, GALLERY_TIERS } from '@/lib/constants';

interface GallerySidebarProps {
  query: string;
  setQuery: (q: string) => void;
  category: string;
  setCategory: (c: string) => void;
  counts: Record<string, number>;
  stylesSel: Set<string>;
  toggleStyle: (s: string) => void;
  colors: Set<string>;
  toggleColor: (c: string) => void;
  tier: string;
  setTier: (t: string) => void;
}

export function GallerySidebar({
  query, setQuery, category, setCategory, counts,
  stylesSel, toggleStyle, colors, toggleColor, tier, setTier,
}: GallerySidebarProps) {
  return (
    <aside className="sidebar">
      <div className="search">
        <SearchIcon />
        <input
          placeholder="Search templates..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <kbd>⌘K</kbd>
      </div>

      <div className="filter-section">
        <div className="filter-label">Category</div>
        <div className="filter-options">
          {GALLERY_CATEGORIES.map(c => (
            <button
              key={c}
              className={`filter-opt ${category === c ? 'active' : ''}`}
              onClick={() => setCategory(c)}
            >
              <span>{c}</span>
              <span className="filter-count">{counts[c]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-label">Style</div>
        <div className="style-row">
          {GALLERY_STYLES.map(s => (
            <button
              key={s}
              className={`pill ${stylesSel.has(s) ? 'active' : ''}`}
              onClick={() => toggleStyle(s)}
            >{s}</button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-label">
          <span>Color</span>
          {colors.size > 0 && (
            <button
              onClick={() => Array.from(colors).forEach(c => toggleColor(c))}
              style={{
                background: 'none', border: 'none', padding: 0, font: 'inherit',
                color: 'var(--ink-3)', cursor: 'pointer', textTransform: 'none',
                letterSpacing: 0, fontSize: 11, fontFamily: 'Geist, sans-serif',
              }}
            >
              Clear
            </button>
          )}
        </div>
        <div className="color-row">
          {GALLERY_COLORS.map(c => (
            <button
              key={c.key}
              className={`color-dot ${colors.has(c.key) ? 'active' : ''}`}
              style={{ background: c.value }}
              onClick={() => toggleColor(c.key)}
              title={c.label}
              aria-label={c.label}
            />
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-label">Tier</div>
        <div className="tier-row">
          {GALLERY_TIERS.map(t => (
            <button
              key={t}
              className={`pill ${tier === t ? 'active' : ''}`}
              onClick={() => setTier(t)}
            >{t}</button>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: 32, padding: 14,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.5,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <div style={{ width: 14, height: 14, borderRadius: 4, background: 'linear-gradient(135deg, var(--gold-1), var(--gold-2))' }} />
          <span style={{ fontWeight: 500, color: 'var(--ink)' }}>Vellum Pro</span>
        </div>
        Unlock all 18 Pro templates plus AI tailoring for any job posting.
        <a href="/#pricing" style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          marginTop: 8, color: 'var(--ink)', fontWeight: 500, fontSize: 12.5,
        }}>
          See plans <ArrowIcon />
        </a>
      </div>
    </aside>
  );
}
