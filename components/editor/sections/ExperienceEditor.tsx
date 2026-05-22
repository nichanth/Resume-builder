'use client';

import { Field } from '@/components/editor/Field';
import { EntryList } from '@/components/editor/EntryList';
import { BulletsEditor } from './BulletsEditor';
import { PlusIcon } from '@/components/shared/Icons';
import type { Resume } from '@/lib/types';

interface ExperienceEditorProps {
  entries: Resume['experience'];
  update: (i: number, field: string, value: unknown) => void;
  add: () => void;
  remove: (i: number) => void;
  reorder: (from: number, to: number) => void;
}

export function ExperienceEditor({ entries, update, add, remove, reorder }: ExperienceEditorProps) {
  return (
    <>
      <EntryList
        entries={entries}
        reorder={reorder}
        renderEntry={(job, i) => (
          <>
            <div className="field-row">
              <Field label="Company" value={job.company} onChange={(v) => update(i, 'company', v)} className="title-field" />
              <Field label="Role" value={job.role} onChange={(v) => update(i, 'role', v)} />
            </div>
            <div className="field-row three">
              <Field label="Location" value={job.location || ''} onChange={(v) => update(i, 'location', v)} />
              <Field label="Start" value={job.start || ''} onChange={(v) => update(i, 'start', v)} placeholder="2020" />
              <Field label="End" value={job.end || ''} onChange={(v) => update(i, 'end', v)} placeholder="2023 or Present" />
            </div>
            <BulletsEditor
              bullets={job.bullets || []}
              onChange={(bullets) => update(i, 'bullets', bullets)}
            />
          </>
        )}
        onRemove={remove}
      />
      <button className="add-entry" onClick={add}>
        <PlusIcon /> Add another experience
      </button>
    </>
  );
}
