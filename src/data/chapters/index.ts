import type { Chapter } from '../types';
import { complexityByExercise } from '../complexity';
import arrayChapter from './array';
import stackChapter from './stack';
import queueChapter from './queue';
import linkedListChapter from './linked-list';
import hashChapter from './hash-table';
import binaryTreeChapter from './binary-tree';
import heapChapter from './heap';
import graphChapter from './graph';
import trieChapter from './trie';
import unionFindChapter from './union-find';

const baseChapters: Chapter[] = [
  arrayChapter,
  stackChapter,
  queueChapter,
  linkedListChapter,
  hashChapter,
  binaryTreeChapter,
  heapChapter,
  graphChapter,
  trieChapter,
  unionFindChapter,
];

export const chapters: Chapter[] = baseChapters.map((chapter) => ({
  ...chapter,
  exercises: chapter.exercises.map((exercise) => ({
    ...exercise,
    complexity: complexityByExercise[exercise.id] ?? exercise.complexity,
  })),
}));

export const chapterById: ReadonlyMap<string, Chapter> = new Map(
  chapters.map((chapter) => [chapter.id, chapter]),
);

export const totalExercises = chapters.reduce(
  (sum, chapter) => sum + chapter.exercises.length,
  0,
);

export const exerciseCountByChapter: Record<string, number> = Object.fromEntries(
  chapters.map((chapter) => [chapter.id, chapter.exercises.length]),
);

export function getChapter(id: string): Chapter | undefined {
  return chapterById.get(id);
}

export function getChapterNeighbors(id: string): {
  previous: Chapter | undefined;
  next: Chapter | undefined;
} {
  const index = chapters.findIndex((chapter) => chapter.id === id);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? chapters[index - 1] : undefined,
    next: index < chapters.length - 1 ? chapters[index + 1] : undefined,
  };
}

export function chapterPath(id: string, tab: 'learn' | 'practice' = 'learn'): string {
  return tab === 'practice' ? `/chapter/${id}/practice` : `/chapter/${id}`;
}

export function exercisePath(chapterId: string, exerciseIndex: number): string {
  return `/chapter/${chapterId}/practice/${exerciseIndex + 1}`;
}
