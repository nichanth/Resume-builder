'use client';

import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { Topbar } from './Topbar';
import { LeftSidebar } from './LeftSidebar';
import { CenterEditor } from './CenterEditor';
import { RightPanel } from './RightPanel';
import { useResumeStore, selectEditorResume } from '@/store/resumeStore';
import { deepSet, formatSavedAgo, uid } from '@/lib/utils';
import { SECTION_TYPES } from './SectionCard';
import type { Resume } from '@/lib/types';

export function EditorShell() {
  const resume = useResumeStore(selectEditorResume);
  const setEditorResume = useResumeStore(s => s.setEditorResume);
  const undo = useResumeStore(s => s.undoEditor);
  const redo = useResumeStore(s => s.redoEditor);
  const canUndo = useResumeStore(s => s.canUndoEditor());
  const canRedo = useResumeStore(s => s.canRedoEditor());

  const [activeId, setActiveId] = useState('sec-personal');
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  const [lastEditAt, setLastEditAt] = useState(Date.now());
  const [savedTick, setSavedTick] = useState(0);
  const [saving, setSaving] = useState(false);
  const savingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSaving(true);
    if (savingTimer.current) clearTimeout(savingTimer.current);
    savingTimer.current = setTimeout(() => {
      setSaving(false);
      setLastEditAt(Date.now());
    }, 700);
  }, [resume]);

  useEffect(() => {
    const t = setInterval(() => setSavedTick(s => s + 1), 5000);
    return () => clearInterval(t);
  }, []);

  const savedAgo = useMemo(
    () => formatSavedAgo(lastEditAt, saving),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [savedTick, saving, lastEditAt]
  );

  const setField = useCallback((path: (string | number)[], value: unknown) => {
    setEditorResume(r => deepSet(r, path, value) as Resume);
  }, [setEditorResume]);

  const setTitle = useCallback((t: string) => {
    setEditorResume(r => ({ ...r, title: t }));
  }, [setEditorResume]);

  const toggleSection = useCallback((id: string) => {
    setEditorResume(r => ({
      ...r,
      sections: r.sections.map(s => s.id === id ? { ...s, collapsed: !s.collapsed } : s),
    }));
  }, [setEditorResume]);

  const deleteSection = useCallback((id: string) => {
    setEditorResume(r => ({ ...r, sections: r.sections.filter(s => s.id !== id) }));
  }, [setEditorResume]);

  const addSection = useCallback((type: import('@/lib/types').SectionType) => {
    const info = SECTION_TYPES[type];
    setEditorResume(r => ({
      ...r,
      sections: [
        ...r.sections,
        { id: `sec-${type}-${uid()}`, type, name: info.label, collapsed: false },
      ],
    }));
  }, [setEditorResume]);

  const sectionDragStart = useCallback((id: string) => setDragId(id), []);
  const sectionDragOver = useCallback((newOverId: string) => {
    if (!dragId || dragId === newOverId) return;
    setEditorResume(r => {
      const arr = r.sections.slice();
      const from = arr.findIndex(s => s.id === dragId);
      const to = arr.findIndex(s => s.id === newOverId);
      if (from < 0 || to < 0 || from === to) return r;
      if (arr[from].type === 'personal' || arr[to].type === 'personal') return r;
      const [m] = arr.splice(from, 1);
      arr.splice(to, 0, m);
      return { ...r, sections: arr };
    });
    setOverId(newOverId);
  }, [dragId, setEditorResume]);
  const sectionDragEnd = useCallback(() => { setDragId(null); setOverId(null); }, []);

  const updateEntry = useCallback((key: string, i: number, field: string, value: unknown) => {
    setEditorResume(r => ({
      ...r,
      [key]: (r[key as keyof Resume] as object[]).map((e, idx) => idx === i ? { ...(e as object), [field]: value } : e),
    }));
  }, [setEditorResume]);

  const addEntry = useCallback((key: string, template: object) => {
    setEditorResume(r => ({
      ...r,
      [key]: [...(r[key as keyof Resume] as object[]), { id: uid(), ...template }],
    }));
  }, [setEditorResume]);

  const removeEntry = useCallback((key: string, i: number) => {
    setEditorResume(r => ({
      ...r,
      [key]: (r[key as keyof Resume] as object[]).filter((_, idx) => idx !== i),
    }));
  }, [setEditorResume]);

  const reorderEntry = useCallback((key: string, from: number, to: number) => {
    setEditorResume(r => {
      const arr = (r[key as keyof Resume] as object[]).slice();
      const [m] = arr.splice(from, 1);
      arr.splice(to, 0, m);
      return { ...r, [key]: arr };
    });
  }, [setEditorResume]);

  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const onNavClick = (id: string) => {
    setActiveId(id);
    const node = sectionRefs.current[id];
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      else if ((e.metaKey || e.ctrlKey) && ((e.key === 'z' && e.shiftKey) || e.key === 'y')) { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo]);

  return (
    <>
      <Topbar
        title={resume.title}
        setTitle={setTitle}
        savedAgo={savedAgo}
        saving={saving}
        undo={undo} redo={redo}
        canUndo={canUndo} canRedo={canRedo}
      />
      <div className="shell">
        <LeftSidebar
          sections={resume.sections}
          activeId={activeId}
          dragId={dragId}
          theme={resume.theme}
          font={resume.font}
          spacing={resume.spacing}
          onNavClick={onNavClick}
          onDelete={deleteSection}
          onAdd={addSection}
          onDragStart={sectionDragStart}
          onDragOver={sectionDragOver}
          onDragEnd={sectionDragEnd}
          setStyle={(k, v) => setEditorResume(r => ({ ...r, [k]: v }))}
        />
        <CenterEditor
          resume={resume}
          sectionRefs={sectionRefs}
          dragId={dragId}
          overId={overId}
          onDragStart={sectionDragStart}
          onDragOver={sectionDragOver}
          onDragEnd={sectionDragEnd}
          onToggle={toggleSection}
          onDelete={deleteSection}
          setField={setField}
          setResume={setEditorResume}
          updateEntry={updateEntry}
          addEntry={addEntry}
          removeEntry={removeEntry}
          reorderEntry={reorderEntry}
          activeId={activeId}
          setActiveId={setActiveId}
        />
        <RightPanel resume={resume} />
      </div>
    </>
  );
}
