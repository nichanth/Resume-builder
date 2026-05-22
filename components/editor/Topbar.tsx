'use client';

import Link from 'next/link';
import { BrandMark } from '@/components/shared/BrandMark';
import { UndoIcon, RedoIcon } from '@/components/shared/Icons';

interface TopbarProps {
  title: string;
  setTitle: (t: string) => void;
  savedAgo: string;
  saving: boolean;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export function Topbar({ title, setTitle, savedAgo, saving, undo, redo, canUndo, canRedo }: TopbarProps) {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <Link href="/templates" className="brand"><BrandMark /></Link>
        <Link href="/templates" className="btn btn-ghost" style={{ height: 28, padding: '0 8px', fontSize: 12.5 }}>
          ← All templates
        </Link>
      </div>
      <div className="topbar-center">
        <input
          className="title-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          spellCheck={false}
        />
        <div className={`autosave ${saving ? 'saving' : ''}`}>
          <span className="dot" />
          {savedAgo}
        </div>
      </div>
      <div className="topbar-right">
        <div className="topbar-actions">
          <button className="icon-btn" onClick={undo} disabled={!canUndo} aria-label="Undo (⌘Z)"><UndoIcon /></button>
          <button className="icon-btn" onClick={redo} disabled={!canRedo} aria-label="Redo (⌘⇧Z)"><RedoIcon /></button>
        </div>
      </div>
    </div>
  );
}
