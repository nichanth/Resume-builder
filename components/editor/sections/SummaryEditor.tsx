'use client';

import { Field } from '@/components/editor/Field';

interface SummaryEditorProps {
  value: string;
  onChange: (v: string) => void;
}

export function SummaryEditor({ value, onChange }: SummaryEditorProps) {
  return (
    <Field
      label="Professional summary"
      value={value || ''}
      onChange={onChange}
      multiline
      placeholder="A short 2–3 sentence positioning statement…"
    />
  );
}
