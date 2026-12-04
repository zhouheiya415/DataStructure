import { useCallback, useEffect, useState } from 'react';
import type { Exercise } from '../data/types';
import { CODE_STORAGE_PREFIX } from './storage-keys';
import { readText, writeText } from './utils';

export function useExerciseCode(exercise: Exercise) {
  const storageKey = `${CODE_STORAGE_PREFIX}${exercise.id}`;
  const [code, setCode] = useState<string>(() => readText(storageKey, exercise.starter));
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(false);
    const timer = window.setTimeout(() => {
      writeText(storageKey, code);
      setSaved(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [code, storageKey]);

  const reset = useCallback(() => {
    setCode(exercise.starter);
    writeText(storageKey, exercise.starter);
    setSaved(true);
  }, [exercise.starter, storageKey]);

  return { code, setCode, reset, saved };
}
