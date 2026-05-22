'use client';

import { Field } from '@/components/editor/Field';
import type { Resume } from '@/lib/types';

interface PersonalEditorProps {
  data: Resume['personal'];
  update: (key: string, value: string) => void;
}

export function PersonalEditor({ data, update }: PersonalEditorProps) {
  return (
    <>
      <div className="field-row">
        <Field label="Full name" value={data.name} onChange={(v) => update('name', v)} className="title-field" />
        <Field label="Role" value={data.role} onChange={(v) => update('role', v)} />
      </div>
      <div className="field-row three">
        <Field label="Location" value={data.location} onChange={(v) => update('location', v)} />
        <Field label="Email" value={data.email} onChange={(v) => update('email', v)} type="email" />
        <Field label="Phone" value={data.phone} onChange={(v) => update('phone', v)} />
      </div>
      <div className="field-row">
        <Field label="Portfolio / website" value={data.portfolio || ''} onChange={(v) => update('portfolio', v)} placeholder="elizamen.design" />
        <Field label="LinkedIn" value={data.linkedin || ''} onChange={(v) => update('linkedin', v)} placeholder="linkedin.com/in/eliza" />
      </div>
    </>
  );
}
