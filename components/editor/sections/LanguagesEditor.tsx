'use client';

import { Field } from '@/components/editor/Field';
import { PlusIcon } from '@/components/shared/Icons';
import type { Resume } from '@/lib/types';

interface LanguagesEditorProps {
  entries: Resume['languages'];
  update: (i: number, field: string, value: string) => void;
  add: () => void;
  remove: (i: number) => void;
}

export function LanguagesEditor({ entries, update, add, remove }: LanguagesEditorProps) {
  return (
    <>
      {entries.map((l, i) => (
        <div key={l.id} className="field-row">
          <Field label="Language" value={l.name} onChange={(v) => update(i, 'name', v)} className="title-field" />
          <Field label="Level" value={l.level} onChange={(v) => update(i, 'level', v)} placeholder="Native, Fluent, Conversational" />
        </div>
      ))}
      <button className="add-entry" onClick={add}><PlusIcon /> Add language</button>
    </>
  );
}
