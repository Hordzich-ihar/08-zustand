'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { NoteCreation, NoteTag } from '@/types/note';

export const initialDraft: NoteCreation = {
  title: '',
  content: '',
  tag: 'Todo',
};

type Draft = {
  title: string;
  content: string;
  tag: NoteTag;
};

type NoteStore = {
  draft: Draft;
  setDraft: (note: Partial<NoteCreation>) => void;
  clearDraft: () => void;
};

export const useNoteStore = create<NoteStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note) =>
        set((state) => ({
          draft: { ...state.draft, ...note },
        })),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: 'notehub-draft',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ draft: state.draft }),
    },
  ),
);
