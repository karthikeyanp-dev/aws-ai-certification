import { useState, useCallback, useEffect } from 'react';
import modules from '../data/modules';

const STORAGE_KEY = 'aws-ai-learning-progress';

const getStoredProgress = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

export function useProgress() {
  const [completedItems, setCompletedItems] = useState(getStoredProgress);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedItems));
  }, [completedItems]);

  const toggleItem = useCallback((itemId) => {
    setCompletedItems((prev) => {
      const next = { ...prev };
      if (next[itemId]) {
        delete next[itemId];
      } else {
        next[itemId] = true;
      }
      return next;
    });
  }, []);

  const isCompleted = useCallback(
    (itemId) => !!completedItems[itemId],
    [completedItems]
  );

  const getModuleProgress = useCallback(
    (moduleId) => {
      const mod = modules.find((m) => m.id === moduleId);
      if (!mod) return { completed: 0, total: 0, percentage: 0 };
      const total = mod.checklist.length;
      const completed = mod.checklist.filter((item) => completedItems[item.id]).length;
      return {
        completed,
        total,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
      };
    },
    [completedItems]
  );

  const getPhaseProgress = useCallback(
    (phaseId) => {
      const phaseModules = modules.filter((m) => m.phase === phaseId);
      const allItems = phaseModules.flatMap((m) => m.checklist);
      const total = allItems.length;
      const completed = allItems.filter((item) => completedItems[item.id]).length;
      return {
        completed,
        total,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
      };
    },
    [completedItems]
  );

  const getOverallProgress = useCallback(() => {
    const allItems = modules.flatMap((m) => m.checklist);
    const total = allItems.length;
    const completed = allItems.filter((item) => completedItems[item.id]).length;
    return {
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [completedItems]);

  const resetProgress = useCallback(() => {
    setCompletedItems({});
  }, []);

  return {
    completedItems,
    toggleItem,
    isCompleted,
    getModuleProgress,
    getPhaseProgress,
    getOverallProgress,
    resetProgress,
  };
}
