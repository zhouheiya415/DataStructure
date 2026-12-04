import type { CSSProperties } from 'react';
import type { Accent, Difficulty, Level } from '../data/types';

export const accentHex: Record<Accent, string> = {
  mint: '#74f2c0',
  amber: '#ffcf7a',
  sky: '#8ab8ff',
  rose: '#ff9a9a',
  violet: '#c3a6ff',
  lime: '#d7f77a',
};

export const accentSoft: Record<Accent, string> = {
  mint: 'rgba(116, 242, 192, 0.12)',
  amber: 'rgba(255, 207, 122, 0.12)',
  sky: 'rgba(138, 184, 255, 0.12)',
  rose: 'rgba(255, 154, 154, 0.12)',
  violet: 'rgba(195, 166, 255, 0.12)',
  lime: 'rgba(215, 247, 122, 0.12)',
};

export const difficultyLabel: Record<Difficulty, string> = {
  1: '热身',
  2: '进阶',
  3: '挑战',
};

export const difficultyColor: Record<Difficulty, string> = {
  1: '#8ab8ff',
  2: '#ffcf7a',
  3: '#ff9a9a',
};

export const levelOrder: Level[] = ['基础', '核心', '进阶'];

export function chapterAccentStyle(accent: Accent) {
  const hex = accentHex[accent];
  return {
    '--accent': hex,
    '--accent-soft': accentSoft[accent],
  } as CSSProperties;
}
