'use client';

import { Field } from '@/components/editor/Field';
import { EntryList } from '@/components/editor/EntryList';
import { PlusIcon } from '@/components/shared/Icons';
import type { Resume } from '@/lib/types';

interface CertificationsEditorProps {
  entries: Resume['certifications'];
  update: (i: number, field: string, value: string) => void;
  add: () => void;
  remove: (i: number) => void;
  reorder: (from: number, to: number) => void;
}

export function CertificationsEditor({ entries, update, add, remove, reorder }: CertificationsEditorProps) {
  return (
    <>
      <EntryList
        entries={entries}
        reorder={reorder}
        renderEntry={(c, i) => (
          <div className="field-row three">
            <Field label="Name" value={c.name} onChange={(v) => update(i, 'name', v)} className="title-field" />
            <Field label="Issuer" value={c.issuer || ''} onChange={(v) => update(i, 'issuer', v)} />
            <Field label="Year" value={c.year || ''} onChange={(v) => update(i, 'year', v)} placeholder="2024" />
          </div>
        )}
        onRemove={remove}
      />
      <button className="add-entry" onClick={add}><PlusIcon /> Add certification</button>
    </>
  );
}
