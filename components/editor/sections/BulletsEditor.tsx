'use client';

import { PlusIcon, XIcon } from '@/components/shared/Icons';

interface BulletsEditorProps {
  bullets: string[];
  onChange: (bullets: string[]) => void;
}

export function BulletsEditor({ bullets, onChange }: BulletsEditorProps) {
  const set = (idx: number, val: string) => onChange(bullets.map((b, i) => i === idx ? val : b));
  const remove = (idx: number) => onChange(bullets.filter((_, i) => i !== idx));
  const add = () => onChange([...bullets, '']);

  return (
    <div>
      <div className="field-label" style={{ marginBottom: 4 }}>Bullet points</div>
      <div className="bullets-list">
        {bullets.map((b, i) => (
          <div className="bullet-row" key={i}>
            <span className="dot" />
            <input
              value={b}
              onChange={(e) => set(i, e.target.value)}
              placeholder="Designed and shipped…"
              onKeyDown={(e) => {
                if (e.key === 'Enter') { e.preventDefault(); add(); }
                if (e.key === 'Backspace' && !b && bullets.length > 1) { e.preventDefault(); remove(i); }
              }}
            />
            <button className="remove" onClick={() => remove(i)} aria-label="Remove bullet"><XIcon /></button>
          </div>
        ))}
      </div>
      <button className="add-mini" onClick={add} style={{ marginTop: 8 }}>
        <PlusIcon /> Add bullet
      </button>
    </div>
  );
}
