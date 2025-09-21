'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

type DocumentSidebarContext = {
  state: 'expanded' | 'collapsed';
  open: boolean;
  toggle: () => void;
};

const Context = createContext<DocumentSidebarContext | null>(null);

export function DocumentSidebarProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const toggle = useCallback(() => setOpen((prev) => !prev), []);

  const state: 'expanded' | 'collapsed' = open ? 'expanded' : 'collapsed';

  const value: DocumentSidebarContext = useMemo(
    () => ({
      state,
      open,
      toggle,
    }),
    [state, open, toggle]
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useDocumentSidebar() {
  const ctx = useContext(Context);
  if (!ctx) {
    throw new Error('useDocumentSidebar must be used inside DocumentSidebarProvider');
  }
  return ctx;
}
