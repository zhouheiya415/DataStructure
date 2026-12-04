import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { readJson, writeJson } from './utils';

const STORAGE_KEY = 'pystruct:progress:v1';

interface ProgressContextValue {
  completed: Set<string>;
  isComplete: (exerciseId: string) => boolean;
  markComplete: (exerciseId: string) => void;
  completedIn: (exerciseIds: string[]) => number;
  totalCompleted: number;
  resetAll: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Set<string>>(() => {
    const stored = readJson<string[]>(STORAGE_KEY, []);
    return new Set(Array.isArray(stored) ? stored : []);
  });

  useEffect(() => {
    writeJson(STORAGE_KEY, Array.from(completed));
  }, [completed]);

  const markComplete = useCallback((exerciseId: string) => {
    setCompleted((prev) => {
      if (prev.has(exerciseId)) return prev;
      const next = new Set(prev);
      next.add(exerciseId);
      return next;
    });
  }, []);

  const isComplete = useCallback(
    (exerciseId: string) => completed.has(exerciseId),
    [completed],
  );

  const completedIn = useCallback(
    (exerciseIds: string[]) => exerciseIds.filter((id) => completed.has(id)).length,
    [completed],
  );

  const resetAll = useCallback(() => setCompleted(new Set()), []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completed,
      isComplete,
      markComplete,
      completedIn,
      totalCompleted: completed.size,
      resetAll,
    }),
    [completed, isComplete, markComplete, completedIn, resetAll],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress must be used inside ProgressProvider');
  return value;
}
