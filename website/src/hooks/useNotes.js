import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'aws-ai-learning-notes';

const getStoredNotes = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

export function useNotes() {
  const [notes, setNotes] = useState(getStoredNotes);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const getNote = useCallback(
    (moduleId) => notes[moduleId] || '',
    [notes]
  );

  const setNote = useCallback((moduleId, text) => {
    setNotes((prev) => ({ ...prev, [moduleId]: text }));
  }, []);

  const clearNote = useCallback((moduleId) => {
    setNotes((prev) => {
      const next = { ...prev };
      delete next[moduleId];
      return next;
    });
  }, []);

  return { notes, getNote, setNote, clearNote };
}
