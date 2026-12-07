import { chapters } from '../data/chapters';
import type { AttemptRecord } from '../data/types';
import {
  CODE_STORAGE_PREFIX,
  HISTORY_LIMIT,
  HISTORY_STORAGE_KEY,
  PROGRESS_STORAGE_KEY,
  RECORDS_FORMAT,
  RECORDS_VERSION,
} from './storage-keys';

const MAX_CODE_LENGTH = 200_000;

const exerciseToChapter = new Map<string, string>();
for (const chapter of chapters) {
  for (const exercise of chapter.exercises) {
    exerciseToChapter.set(exercise.id, chapter.id);
  }
}

const knownExerciseIds = new Set(exerciseToChapter.keys());

export interface RecordsBundle {
  format: typeof RECORDS_FORMAT;
  version: number;
  exportedAt: string;
  progress: string[];
  history: AttemptRecord[];
  code: Record<string, string>;
}

function makeAttemptId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function readLocalCode(): Record<string, string> {
  const code: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(CODE_STORAGE_PREFIX)) continue;
      const exerciseId = key.slice(CODE_STORAGE_PREFIX.length);
      if (!knownExerciseIds.has(exerciseId)) continue;
      const value = localStorage.getItem(key);
      if (typeof value === 'string' && value.length <= MAX_CODE_LENGTH) {
        code[exerciseId] = value;
      }
    }
  } catch {
    // localStorage may be unavailable.
  }
  return code;
}

export function buildRecordsBundle(
  completed: Set<string>,
  history: AttemptRecord[],
): RecordsBundle {
  return {
    format: RECORDS_FORMAT,
    version: RECORDS_VERSION,
    exportedAt: new Date().toISOString(),
    progress: Array.from(completed).filter((id) => knownExerciseIds.has(id)).sort(),
    history: history.filter((record) => knownExerciseIds.has(record.exerciseId)).slice(0, HISTORY_LIMIT),
    code: readLocalCode(),
  };
}

export function downloadRecordsFile(bundle: RecordsBundle): void {
  const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const date = new Date();
  const stamp = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('');
  link.href = url;
  link.download = `pystruct-records-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parseHistory(value: unknown): AttemptRecord[] {
  if (!Array.isArray(value)) return [];
  const records: AttemptRecord[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Partial<AttemptRecord>;
    if (typeof candidate.exerciseId !== 'string' || !knownExerciseIds.has(candidate.exerciseId)) {
      continue;
    }
    if (typeof candidate.passed !== 'boolean') continue;
    if (typeof candidate.createdAt !== 'string') continue;
    const timestamp = new Date(candidate.createdAt).getTime();
    if (Number.isNaN(timestamp)) continue;
    const total = Math.max(0, Math.floor(Number(candidate.totalCount) || 0));
    const passed = Math.min(total, Math.max(0, Math.floor(Number(candidate.passedCount) || 0)));
    const duration = Number.isFinite(Number(candidate.durationMs))
      ? Math.max(0, Number(candidate.durationMs))
      : 0;
    records.push({
      id:
        typeof candidate.id === 'string' && candidate.id.length > 0
          ? candidate.id.slice(0, 120)
          : makeAttemptId(),
      exerciseId: candidate.exerciseId,
      chapterId: exerciseToChapter.get(candidate.exerciseId) ?? '',
      passed: candidate.passed,
      passedCount: passed,
      totalCount: total,
      createdAt: candidate.createdAt,
      durationMs: duration,
      complexityPassed:
        typeof candidate.complexityPassed === 'boolean'
          ? candidate.complexityPassed
          : undefined,
      complexityPassedCount: Number.isFinite(Number(candidate.complexityPassedCount))
        ? Math.max(0, Math.floor(Number(candidate.complexityPassedCount)))
        : undefined,
      complexityTotalCount: Number.isFinite(Number(candidate.complexityTotalCount))
        ? Math.max(0, Math.floor(Number(candidate.complexityTotalCount)))
        : undefined,
    });
  }
  return records
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, HISTORY_LIMIT);
}

export async function parseRecordsFile(
  file: File,
): Promise<{ ok: true; bundle: RecordsBundle } | { ok: false; error: string }> {
  let raw: unknown;
  try {
    const text = await file.text();
    if (text.length > 5_000_000) {
      return { ok: false, error: '文件太大，无法导入。' };
    }
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: '无法读取这个 JSON 文件。' };
  }

  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: '文件内容不是有效的记录数据。' };
  }
  const data = raw as Partial<RecordsBundle>;
  if (data.format !== RECORDS_FORMAT) {
    return { ok: false, error: '这不是 PyStruct 导出的记录文件。' };
  }
  if (typeof data.version !== 'number' || data.version > RECORDS_VERSION) {
    return { ok: false, error: '记录文件版本不受支持。' };
  }

  const progress = Array.isArray(data.progress)
    ? Array.from(
        new Set(
          data.progress.filter(
            (id): id is string => typeof id === 'string' && knownExerciseIds.has(id),
          ),
        ),
      ).sort()
    : [];

  const history = parseHistory(data.history);

  const code: Record<string, string> = {};
  if (data.code && typeof data.code === 'object' && !Array.isArray(data.code)) {
    for (const [exerciseId, value] of Object.entries(data.code)) {
      if (
        knownExerciseIds.has(exerciseId) &&
        typeof value === 'string' &&
        value.length <= MAX_CODE_LENGTH
      ) {
        code[exerciseId] = value;
      }
    }
  }

  return {
    ok: true,
    bundle: {
      format: RECORDS_FORMAT,
      version: RECORDS_VERSION,
      exportedAt: typeof data.exportedAt === 'string' ? data.exportedAt : new Date().toISOString(),
      progress,
      history,
      code,
    },
  };
}

export function applyRecordsBundle(bundle: RecordsBundle): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(bundle.progress));
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(bundle.history));
    for (let i = localStorage.length - 1; i >= 0; i -= 1) {
      const key = localStorage.key(i);
      if (key?.startsWith(CODE_STORAGE_PREFIX)) {
        localStorage.removeItem(key);
      }
    }
    for (const [exerciseId, code] of Object.entries(bundle.code)) {
      if (knownExerciseIds.has(exerciseId)) {
        localStorage.setItem(`${CODE_STORAGE_PREFIX}${exerciseId}`, code);
      }
    }
  } catch {
    // If storage is full or blocked, the page reload will leave the old data.
  }
}

export function clearAllRecords(): number {
  let removed = 0;
  try {
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    removed += 2;
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key?.startsWith(CODE_STORAGE_PREFIX)) keys.push(key);
    }
    for (const key of keys) {
      localStorage.removeItem(key);
      removed += 1;
    }
  } catch {
    // Ignore unavailable storage.
  }
  return removed;
}
