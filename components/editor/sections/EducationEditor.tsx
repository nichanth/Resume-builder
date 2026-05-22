'use client';

import { Field } from '@/components/editor/Field';
import { EntryList } from '@/components/editor/EntryList';
import { PlusIcon } from '@/components/shared/Icons';
import type { Resume } from '@/lib/types';

interface EducationEditorProps {
  entries: Resume['education'];
  update: (i: number, field: string, value: string) => void;
  add: () => void;
  remove: (i: number) => void;
  reorder: (from: number, to: number) => void;
}

export function EducationEditor({ entries, update, add, remove, reorder }: EducationEditorProps) {
  return (
    <>
      <EntryList
        entries={entries}
        reorder={reorder}
        renderEntry={(ed, i) => (
          <>
            <div className="field-row">
              <Field label="School" value={ed.school} onChange={(v) => update(i, 'school', v)} className="title-field" />
              <Field label="Degree" value={ed.degree} onChange={(v) => update(i, 'degree', v)} />
            </div>
            <div className="field-row">
              <Field label="Field of study" value={ed.field || ''} onChange={(v) => update(i, 'field', v)} />
              <Field label="Dates" value={ed.dates || ''} onChange={(v) => update(i, 'dates', v)} placeholder="2014 — 2018" />
            </div>
          </>
        )}
        onRemove={remove}
      />
      <button className="add-entry" onClick={add}>
        <PlusIcon /> Add another education
      </button>
    </>
  );
}
