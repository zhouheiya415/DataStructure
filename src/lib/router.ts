import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'cheatsheet' }
  | { name: 'records' }
  | {
      name: 'chapter';
      chapterId: string;
      tab: 'learn' | 'practice';
      exerciseIndex: number | null;
    }
  | { name: 'not-found'; path: string };

export function parseRoute(hash: string): Route {
  const raw = hash.replace(/^#/, '').split('?')[0].replace(/\/+$/, '');
  if (!raw || raw === '/') return { name: 'home' };

  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'cheatsheet') return { name: 'cheatsheet' };
  if (parts[0] === 'records') return { name: 'records' };

  if (parts[0] === 'chapter' && parts[1]) {
    const chapterId = decodeURIComponent(parts[1]);
    const isPractice = parts[2] === 'practice';
    if (parts[2] && parts[2] !== 'practice' && parts[2] !== 'learn') {
      return { name: 'not-found', path: raw };
    }
    if (isPractice) {
      const rawIndex = parts[3];
      const parsed = rawIndex ? Number.parseInt(rawIndex, 10) : NaN;
      return {
        name: 'chapter',
        chapterId,
        tab: 'practice',
        exerciseIndex: Number.isFinite(parsed) && parsed > 0 ? parsed - 1 : null,
      };
    }
    return { name: 'chapter', chapterId, tab: 'learn', exerciseIndex: null };
  }

  return { name: 'not-found', path: raw };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function navigate(path: string): void {
  const target = path.startsWith('#') ? path : `#${path}`;
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = target;
}

export function hrefFor(path: string): string {
  return path.startsWith('#') ? path : `#${path}`;
}

export function routeKey(route: Route): string {
  if (route.name === 'chapter') {
    return `chapter:${route.chapterId}:${route.tab}:${route.exerciseIndex ?? 'auto'}`;
  }
  if (route.name === 'not-found') return `not-found:${route.path}`;
  return route.name;
}
