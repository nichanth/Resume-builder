'use client';

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  multiline?: boolean;
  className?: string;
}

export function Field({ label, value, onChange, type = 'text', placeholder, multiline, className }: FieldProps) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {multiline
        ? <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={4} />
        : <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={className} />
      }
    </label>
  );
}
