import { useCallback, useEffect, useState } from 'react';
import type { Exercise } from '../data/types';
import { readText, writeText } from './utils';

const PREFIX = 'pystruct:code:v1:';

export function useExerciseCode(exercise: Exercise) {
  const storageKey = `${PREFIX}${exercise.id}`;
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
