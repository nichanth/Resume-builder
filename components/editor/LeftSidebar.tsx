'use client';

import { useState, useRef, useEffect } from 'react';
import { DragIcon, PlusIcon } from '@/components/shared/Icons';
import { SECTION_TYPES } from './SectionCard';
import { THEMES, FONTS } from '@/lib/constants';
import type { ResumeSection, SectionType } from '@/lib/types';

interface LeftSidebarProps {
  sections: ResumeSection[];
  activeId: string;
  dragId: string | null;
  theme: string;
  font: string;
  spacing: string;
  onNavClick: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: (type: SectionType) => void;
  onDragStart: (id: string) => void;
  onDragOver: (id: string) => void;
  onDragEnd: () => void;
  setStyle: (key: string, value: string) => void;
}

export function LeftSidebar({
  sections, activeId, dragId, theme, font, spacing,
  onNavClick, onDelete, onAdd, onDragStart, onDragOver, onDragEnd, setStyle,
}: LeftSidebarProps) {
  const [addMenu, setAddMenu] = useState(false);
  const usedTypes = new Set<string>(sections.map(s => s.type));
  const closableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!addMenu) return;
    const click = (e: MouseEvent) => {
      if (closableRef.current && !closableRef.current.contains(e.target as Node)) setAddMenu(false);
    };
    setTimeout(() => document.addEventListener('mousedown', click), 0);
    return () => document.removeEventListener('mousedown', click);
  }, [addMenu]);

  return (
    <aside className="left">
      <div className="left-section">
        <div className="left-label">Sections</div>
        <div className="section-list">
          {sections.map((sec) => {
            const info = SECTION_TYPES[sec.type];
            const IconComp = info.icon;
            return (
              <div
                key={sec.id}
                className={`section-row ${activeId === sec.id ? 'active' : ''} ${dragId === sec.id ? 'dragging' : ''}`}
                onClick={() => onNavClick(sec.id)}
                onDragOver={(e) => { e.preventDefault(); onDragOver(sec.id); }}
                onDrop={(e) => { e.preventDefault(); }}
              >
                <span
                  className="drag"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', sec.id);
                    onDragStart(sec.id);
                  }}
                  onDragEnd={onDragEnd}
                  onClick={(e) => e.stopPropagation()}
                >
                  <DragIcon />
                </span>
                <span className="icon"><IconComp /></span>
                <span className="label">{sec.name}</span>
                {sec.collapsed && <span className="badge">hidden</span>}
              </div>
            );
          })}
        </div>
        <div className="add-section-wrap" ref={closableRef}>
          <button className="add-section" onClick={() => setAddMenu(v => !v)}>
            <PlusIcon /> Add section
          </button>
          {addMenu && (
            <div className="add-section-menu">
              {Object.entries(SECTION_TYPES)
                .filter(([k, v]) => v.removable && !usedTypes.has(k))
                .map(([k, v]) => {
                  const IconComp = v.icon;
                  return (
                    <button key={k} onClick={() => { onAdd(k as SectionType); setAddMenu(false); }}>
                      <IconComp /> {v.label}
                    </button>
                  );
                })}
              {Object.entries(SECTION_TYPES).filter(([k, v]) => v.removable && !usedTypes.has(k)).length === 0 && (
                <div className="empty">All sections added.</div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="left-section">
        <div className="left-label">Theme</div>
        <div className="theme-grid">
          {Object.entries(THEMES).map(([k, t]) => (
            <button
              key={k}
              className={`theme-swatch ${theme === k ? 'active' : ''}`}
              onClick={() => setStyle('theme', k)}
              title={t.label}
              aria-label={t.label}
            >
              <span className="theme-swatch-strip" style={{ background: t.accent }} />
              <span style={{ position: 'absolute', top: '40%', bottom: 0, left: 0, right: 0, background: t.paper }} />
              <span className="theme-swatch-line shorter" />
              <span className="theme-swatch-line" />
            </button>
          ))}
        </div>
      </div>

      <div className="left-section">
        <div className="left-label">Font</div>
        <div className="style-row">
          <select className="styled" value={font} onChange={(e) => setStyle('font', e.target.value)}>
            {Object.entries(FONTS).map(([k, f]) => (
              <option key={k} value={k}>{f.label}</option>
            ))}
          </select>
        </div>
        <div className="style-row" style={{ marginBottom: 0 }}>
          <div className="style-row-label">Spacing</div>
          <div className="spacing-toggle">
            {['compact', 'normal', 'spacious'].map(s => (
              <button
                key={s}
                className={spacing === s ? 'active' : ''}
                onClick={() => setStyle('spacing', s)}
              >{s[0].toUpperCase() + s.slice(1)}</button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
