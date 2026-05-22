import type { Resume } from './types';

export function deepSet(obj: unknown, path: (string | number)[], value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(obj)) {
    const arr = [...(obj as unknown[])];
    arr[head as number] = deepSet(arr[head as number], rest, value);
    return arr;
  }
  const rec = obj as Record<string, unknown>;
  return { ...rec, [head]: deepSet(rec[head] ?? {}, rest, value) };
}

export function formatSavedAgo(lastEditAt: number, saving: boolean): string {
  const secs = Math.floor((Date.now() - lastEditAt) / 1000);
  if (saving) return 'Saving…';
  if (secs < 5) return 'Saved just now';
  if (secs < 60) return `Saved ${secs}s ago`;
  if (secs < 3600) return `Saved ${Math.floor(secs / 60)}m ago`;
  return `Saved ${Math.floor(secs / 3600)}h ago`;
}

let _uidCounter = 200;
export const uid = (): string => `e${++_uidCounter}`;

export function getSectionMeta(resume: Resume, type: string): string {
  switch (type) {
    case 'experience':
      return resume.experience.length ? `${resume.experience.length} jobs` : '';
    case 'education':
      return resume.education.length ? `${resume.education.length} entries` : '';
    case 'skills':
      return resume.skills.length ? `${resume.skills.length} skills` : '';
    case 'certifications':
      return resume.certifications.length ? `${resume.certifications.length}` : '';
    case 'projects':
      return resume.projects.length ? `${resume.projects.length}` : '';
    case 'languages':
      return resume.languages.length ? `${resume.languages.length}` : '';
    default:
      return '';
  }
}
