'use client';

import { PlusIcon, XIcon } from '@/components/shared/Icons';

interface AchievementsEditorProps {
  items: string[];
  onChange: (items: string[]) => void;
}

export function AchievementsEditor({ items, onChange }: AchievementsEditorProps) {
  const set = (idx: number, val: string) => onChange(items.map((b, i) => i === idx ? val : b));
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx));
  const add = () => onChange([...items, '']);

  return (
    <div>
      <div className="field-label" style={{ marginBottom: 4 }}>Achievements &amp; awards</div>
      <div className="bullets-list">
        {items.map((b, i) => (
          <div className="bullet-row" key={i}>
            <span className="dot" />
            <input
              value={b}
              onChange={(e) => set(i, e.target.value)}
              placeholder="Webby Award, 2024"
              onKeyDown={(e) => {
                if (e.key === 'Enter') { e.preventDefault(); add(); }
                if (e.key === 'Backspace' && !b && items.length > 1) { e.preventDefault(); remove(i); }
              }}
            />
            <button className="remove" onClick={() => remove(i)}><XIcon /></button>
          </div>
        ))}
      </div>
      <button className="add-mini" onClick={add} style={{ marginTop: 8 }}>
        <PlusIcon /> Add achievement
      </button>
    </div>
  );
}
