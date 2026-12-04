import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AttemptRecord } from '../data/types';
import { HISTORY_LIMIT, HISTORY_STORAGE_KEY, PROGRESS_STORAGE_KEY } from './storage-keys';
import { readJson, writeJson } from './utils';

interface ProgressContextValue {
  completed: Set<string>;
  history: AttemptRecord[];
  isComplete: (exerciseId: string) => boolean;
  markComplete: (exerciseId: string) => void;
  recordAttempt: (attempt: Omit<AttemptRecord, 'id'>) => void;
  completedIn: (exerciseIds: string[]) => number;
  totalCompleted: number;
  resetAll: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function isAttemptRecord(value: unknown): value is AttemptRecord {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<AttemptRecord>;
  return (
    typeof item.id === 'string' &&
    typeof item.exerciseId === 'string' &&
    typeof item.chapterId === 'string' &&
    typeof item.passed === 'boolean' &&
    typeof item.passedCount === 'number' &&
    typeof item.totalCount === 'number' &&
    typeof item.createdAt === 'string' &&
    !Number.isNaN(new Date(item.createdAt).getTime()) &&
    typeof item.durationMs === 'number'
  );
}

function loadHistory(): AttemptRecord[] {
  const stored = readJson<unknown>(HISTORY_STORAGE_KEY, []);
  if (!Array.isArray(stored)) return [];
  return stored.filter(isAttemptRecord).slice(0, HISTORY_LIMIT);
}

function makeAttemptId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Set<string>>(() => {
    const stored = readJson<string[]>(PROGRESS_STORAGE_KEY, []);
    return new Set(Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : []);
  });
  const [history, setHistory] = useState<AttemptRecord[]>(loadHistory);

  useEffect(() => {
    writeJson(PROGRESS_STORAGE_KEY, Array.from(completed));
  }, [completed]);

  useEffect(() => {
    writeJson(HISTORY_STORAGE_KEY, history);
  }, [history]);

  const markComplete = useCallback((exerciseId: string) => {
    setCompleted((prev) => {
      if (prev.has(exerciseId)) return prev;
      const next = new Set(prev);
      next.add(exerciseId);
      return next;
    });
  }, []);

  const recordAttempt = useCallback((attempt: Omit<AttemptRecord, 'id'>) => {
    setHistory((prev) =>
      [{ ...attempt, id: makeAttemptId() }, ...prev].slice(0, HISTORY_LIMIT),
    );
  }, []);

  const isComplete = useCallback(
    (exerciseId: string) => completed.has(exerciseId),
    [completed],
  );

  const completedIn = useCallback(
    (exerciseIds: string[]) => exerciseIds.filter((id) => completed.has(id)).length,
    [completed],
  );

  const resetAll = useCallback(() => {
    setCompleted(new Set());
    setHistory([]);
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completed,
      history,
      isComplete,
      markComplete,
      recordAttempt,
      completedIn,
      totalCompleted: completed.size,
      resetAll,
    }),
    [
      completed,
      history,
      isComplete,
      markComplete,
      recordAttempt,
      completedIn,
      resetAll,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress must be used inside ProgressProvider');
  return value;
}
