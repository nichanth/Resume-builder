'use client';

import {
  DragIcon, ChevIcon, TrashIcon,
  UserSectionIcon, DocIcon, BriefIcon, CapIcon, BoltIcon, AwardIcon, CertIcon, GlobeIcon,
} from '@/components/shared/Icons';
import type { ResumeSection } from '@/lib/types';
import type { SVGProps, ReactElement } from 'react';

type IconComponent = (p: SVGProps<SVGSVGElement>) => ReactElement;

export const SECTION_TYPES: Record<string, { label: string; icon: IconComponent; removable: boolean }> = {
  personal:      { label: 'Personal Info',   icon: UserSectionIcon, removable: false },
  summary:       { label: 'Summary',          icon: DocIcon,         removable: true },
  experience:    { label: 'Experience',       icon: BriefIcon,       removable: true },
  education:     { label: 'Education',        icon: CapIcon,         removable: true },
  skills:        { label: 'Skills',           icon: BoltIcon,        removable: true },
  certifications:{ label: 'Certifications',   icon: CertIcon,        removable: true },
  projects:      { label: 'Projects',         icon: DocIcon,         removable: true },
  achievements:  { label: 'Achievements',     icon: AwardIcon,       removable: true },
  languages:     { label: 'Languages',        icon: GlobeIcon,       removable: true },
};

interface SectionCardProps {
  section: ResumeSection;
  isActive?: boolean;
  isDragging?: boolean;
  isDragOver?: boolean;
  children: React.ReactNode;
  onToggle: () => void;
  onDelete: () => void;
  onDragStart: () => void;
  onDragOver: () => void;
  onDragEnd: () => void;
  onDrop: () => void;
  onClick: () => void;
  idRef?: (el: HTMLDivElement | null) => void;
}

export function SectionCard({
  section, isDragging, isDragOver,
  children, onToggle, onDelete, onDragStart, onDragOver, onDragEnd, onDrop, onClick, idRef,
}: SectionCardProps) {
  const sectionInfo = SECTION_TYPES[section.type];
  const expanded = !section.collapsed;
  const IconComp = sectionInfo.icon;

  return (
    <div
      ref={idRef}
      data-section-id={section.id}
      className={`card ${expanded ? 'expanded' : ''} ${isDragging ? 'dragging' : ''} ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={(e) => { e.preventDefault(); onDragOver(); }}
      onDrop={(e) => { e.preventDefault(); onDrop(); }}
      onClick={onClick}
    >
      <div className="card-header" onClick={(e) => { if ((e.target as HTMLElement).closest('button')) return; onToggle(); }}>
        <span
          className="drag"
          draggable
          onDragStart={(e) => {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', section.id);
            onDragStart();
          }}
          onDragEnd={onDragEnd}
          aria-label="Drag to reorder"
        >
          <DragIcon />
        </span>
        <span style={{ display: 'inline-flex', color: 'var(--ink-3)' }}><IconComp /></span>
        <span className="title">{section.name || sectionInfo.label}</span>
        <span className="meta">{(section as { meta?: string }).meta || ''}</span>
        <div className="card-actions">
          {sectionInfo.removable && (
            <button className="icon-btn" onClick={(e) => { e.stopPropagation(); onDelete(); }} aria-label="Delete section">
              <TrashIcon />
            </button>
          )}
          <button
            className="icon-btn"
            onClick={(e) => { e.stopPropagation(); onToggle(); }}
            aria-label={expanded ? 'Collapse' : 'Expand'}
            style={{ transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform .15s' }}
          >
            <ChevIcon />
          </button>
        </div>
      </div>
      {expanded && <div className="card-body">{children}</div>}
    </div>
  );
}
