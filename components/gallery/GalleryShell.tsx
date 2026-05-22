'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { GallerySidebar } from './GallerySidebar';
import { TemplateGrid } from './TemplateGrid';
import { SelectionBar } from './SelectionBar';
import { BrandMark } from '@/components/shared/BrandMark';
import { ArrowIcon } from '@/components/shared/Icons';
import {
  TEMPLATES, GALLERY_CATEGORIES, PERSONAS_BY_CATEGORY, colorOf,
} from '@/lib/constants';
import type { TemplateItem } from '@/lib/types';

function GalleryTopbar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <Link href="/" className="brand">
            <BrandMark />
            Vellum
          </Link>
          <div className="topbar-nav">
            <Link href="/templates" className="active">Templates</Link>
            <a href="/#how">How it works</a>
            <a href="/#pricing">Pricing</a>
            <a href="#">Examples</a>
          </div>
        </div>
        <div className="topbar-actions">
          <a href="#" className="btn btn-ghost btn-sm">Sign in</a>
          <a href="#" className="btn btn-primary btn-sm">Get started <ArrowIcon /></a>
        </div>
      </div>
    </div>
  );
}

export function GalleryShell() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [stylesSel, setStylesSel] = useState<Set<string>>(new Set());
  const [colors, setColors] = useState<Set<string>>(new Set());
  const [tier, setTier] = useState('All');
  const [sort, setSort] = useState('popular');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let r = TEMPLATES.slice();
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      r = r.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.style.toLowerCase().includes(q)
      );
    }
    if (category !== 'All') r = r.filter(t => t.category === category);
    if (stylesSel.size) r = r.filter(t => stylesSel.has(t.style));
    if (colors.size) r = r.filter(t => colors.has(t.color));
    if (tier !== 'All') r = r.filter(t => t.tier === tier.toLowerCase());

    if (sort === 'popular') r.sort((a, b) => b.popularity - a.popularity);
    else if (sort === 'name') r.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'new') r.reverse();
    return r;
  }, [query, category, stylesSel, colors, tier, sort]);

  const selected = TEMPLATES.find(t => t.id === selectedId) ?? null;

  const counts = useMemo(() => {
    const byCat: Record<string, number> = { All: TEMPLATES.length };
    GALLERY_CATEGORIES.slice(1).forEach(c => {
      byCat[c] = TEMPLATES.filter(t => t.category === c).length;
    });
    return byCat;
  }, []);

  const toggleSet = (setter: React.Dispatch<React.SetStateAction<Set<string>>>, value: string) => {
    setter(prev => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value); else next.add(value);
      return next;
    });
  };

  return (
    <>
      <GalleryTopbar />
      <div className="shell">
        <GallerySidebar
          query={query} setQuery={setQuery}
          category={category} setCategory={setCategory}
          counts={counts}
          stylesSel={stylesSel} toggleStyle={(v) => toggleSet(setStylesSel, v)}
          colors={colors} toggleColor={(v) => toggleSet(setColors, v)}
          tier={tier} setTier={setTier}
        />
        <TemplateGrid
          items={filtered}
          total={TEMPLATES.length}
          sort={sort} setSort={setSort}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
      <SelectionBar selected={selected} onClose={() => setSelectedId(null)} />
    </>
  );
}
