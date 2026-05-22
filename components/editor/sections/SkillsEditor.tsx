'use client';

import { useState } from 'react';
import { XIcon } from '@/components/shared/Icons';

interface SkillsEditorProps {
  skills: string[];
  onChange: (skills: string[]) => void;
}

export function SkillsEditor({ skills, onChange }: SkillsEditorProps) {
  const [draft, setDraft] = useState('');

  const add = () => {
    const v = draft.trim();
    if (!v) return;
    if (skills.includes(v)) { setDraft(''); return; }
    onChange([...skills, v]);
    setDraft('');
  };
  const remove = (s: string) => onChange(skills.filter(x => x !== s));

  return (
    <div>
      <div className="field-label" style={{ marginBottom: 4 }}>Skills</div>
      <div className="chips-edit">
        {skills.map(s => (
          <span key={s} className="chip-edit">
            {s}
            <button className="remove" onClick={() => remove(s)} aria-label={`Remove ${s}`}><XIcon /></button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
            if (e.key === 'Backspace' && !draft && skills.length) { remove(skills[skills.length - 1]); }
          }}
          onBlur={add}
          placeholder={skills.length ? 'Add a skill…' : 'Type a skill and press Enter'}
        />
      </div>
    </div>
  );
}
