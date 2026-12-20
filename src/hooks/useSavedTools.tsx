import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'rsb_saved_tools';

interface SavedToolsContextValue {
  savedSlugs: string[];
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
  removeSaved: (slug: string) => void;
  clearSaved: () => void;
}

const SavedToolsContext = createContext<SavedToolsContextValue | undefined>(undefined);

function readSavedSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return Array.from(new Set(parsed.filter((item): item is string => typeof item === 'string')));
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

export function SavedToolsProvider({ children }: { children: React.ReactNode }) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(readSavedSlugs);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedSlugs]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setSavedSlugs(readSavedSlugs());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  const toggleSaved = useCallback((slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [slug, ...prev]
    );
  }, []);

  const removeSaved = useCallback((slug: string) => {
    setSavedSlugs((prev) => prev.filter((item) => item !== slug));
  }, []);

  const clearSaved = useCallback(() => {
    setSavedSlugs([]);
  }, []);

  return (
    <SavedToolsContext.Provider value={{ savedSlugs, isSaved, toggleSaved, removeSaved, clearSaved }}>
      {children}
    </SavedToolsContext.Provider>
  );
}

export function useSavedTools(): SavedToolsContextValue {
  const ctx = useContext(SavedToolsContext);
  if (!ctx) {
    throw new Error('useSavedTools must be used within a SavedToolsProvider');
  }
  return ctx;
}
