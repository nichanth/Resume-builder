'use client';

import { create } from 'zustand';
import { BuilderResume, Resume } from '@/lib/types';
import { INITIAL_BUILDER_RESUME, INITIAL_EDITOR_RESUME } from '@/lib/constants';
import { deepSet } from '@/lib/utils';

// ─── Builder slice ─────────────────────────────────────────────────────────

interface BuilderSlice {
  builderResume: BuilderResume;
  setBuilderResume: (updater: (prev: BuilderResume) => BuilderResume) => void;
  resetBuilderResume: () => void;
}

// ─── Editor slice ──────────────────────────────────────────────────────────

interface HistoryState {
  past: Resume[];
  present: Resume;
  future: Resume[];
}

interface EditorSlice {
  history: HistoryState;
  setEditorResume: (updater: (prev: Resume) => Resume) => void;
  undoEditor: () => void;
  redoEditor: () => void;
  canUndoEditor: () => boolean;
  canRedoEditor: () => boolean;
  // Convenience: set a nested field by path
  setField: (path: (string | number)[], value: unknown) => void;
}

// ─── Combined store ────────────────────────────────────────────────────────

export type ResumeStore = BuilderSlice & EditorSlice;

export const useResumeStore = create<ResumeStore>((set, get) => ({
  // ── Builder ──────────────────────────────────────────────────────────────
  builderResume: INITIAL_BUILDER_RESUME,

  setBuilderResume: (updater) =>
    set((s) => ({ builderResume: updater(s.builderResume) })),

  resetBuilderResume: () => set({ builderResume: INITIAL_BUILDER_RESUME }),

  // ── Editor ───────────────────────────────────────────────────────────────
  history: {
    past: [],
    present: INITIAL_EDITOR_RESUME,
    future: [],
  },

  setEditorResume: (updater) =>
    set((s) => {
      const next = updater(s.history.present);
      if (next === s.history.present) return s;
      return {
        history: {
          past: [...s.history.past, s.history.present].slice(-80),
          present: next,
          future: [],
        },
      };
    }),

  undoEditor: () =>
    set((s) => {
      if (!s.history.past.length) return s;
      return {
        history: {
          past: s.history.past.slice(0, -1),
          present: s.history.past[s.history.past.length - 1],
          future: [s.history.present, ...s.history.future],
        },
      };
    }),

  redoEditor: () =>
    set((s) => {
      if (!s.history.future.length) return s;
      return {
        history: {
          past: [...s.history.past, s.history.present],
          present: s.history.future[0],
          future: s.history.future.slice(1),
        },
      };
    }),

  canUndoEditor: () => get().history.past.length > 0,
  canRedoEditor: () => get().history.future.length > 0,

  setField: (path, value) =>
    get().setEditorResume((r) => deepSet(r, path, value) as Resume),
}));

// ─── Convenience selectors ─────────────────────────────────────────────────

export const selectEditorResume = (s: ResumeStore) => s.history.present;
export const selectBuilderResume = (s: ResumeStore) => s.builderResume;
