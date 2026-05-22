'use client';

import { Field } from '@/components/editor/Field';
import { EntryList } from '@/components/editor/EntryList';
import { PlusIcon } from '@/components/shared/Icons';
import type { Resume } from '@/lib/types';

interface ProjectsEditorProps {
  entries: Resume['projects'];
  update: (i: number, field: string, value: string) => void;
  add: () => void;
  remove: (i: number) => void;
  reorder: (from: number, to: number) => void;
}

export function ProjectsEditor({ entries, update, add, remove, reorder }: ProjectsEditorProps) {
  return (
    <>
      <EntryList
        entries={entries}
        reorder={reorder}
        renderEntry={(p, i) => (
          <>
            <div className="field-row">
              <Field label="Project name" value={p.name} onChange={(v) => update(i, 'name', v)} className="title-field" />
              <Field label="Year" value={p.year || ''} onChange={(v) => update(i, 'year', v)} placeholder="2024" />
            </div>
            <Field label="Description" value={p.description || ''} onChange={(v) => update(i, 'description', v)} multiline placeholder="A short description of what it does and your role…" />
          </>
        )}
        onRemove={remove}
      />
      <button className="add-entry" onClick={add}><PlusIcon /> Add project</button>
    </>
  );
}
