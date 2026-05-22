'use client';

import { useState } from 'react';
import { DragIcon, XIcon } from '@/components/shared/Icons';

interface EntryListProps<T extends { id: string }> {
  entries: T[];
  reorder: (from: number, to: number) => void;
  renderEntry: (entry: T, i: number) => React.ReactNode;
  onRemove: (i: number) => void;
}

export function EntryList<T extends { id: string }>({ entries, reorder, renderEntry, onRemove }: EntryListProps<T>) {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {entries.map((entry, i) => (
        <div
          key={entry.id}
          className={`entry ${dragIdx === i ? 'dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            if (dragIdx === null || dragIdx === i) return;
            reorder(dragIdx, i);
            setDragIdx(i);
          }}
        >
          <div className="entry-header">
            <span
              className="drag"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', String(i));
                setDragIdx(i);
              }}
              onDragEnd={() => setDragIdx(null)}
            >
              <DragIcon />
            </span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
              #{(i + 1).toString().padStart(2, '0')}
            </span>
            <button className="delete" onClick={() => onRemove(i)} aria-label="Delete entry">
              <XIcon />
            </button>
          </div>
          {renderEntry(entry, i)}
        </div>
      ))}
    </div>
  );
}
