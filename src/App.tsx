import { lazy, Suspense, useEffect } from 'react';
import { AppShell } from './components/layout/AppShell';
import { CheatsheetPage } from './pages/CheatsheetPage';
import { HomePage } from './pages/HomePage';
import { RecordsPage } from './pages/RecordsPage';
import { chapterById } from './data/chapters';
import { useRoute, routeKey, type Route } from './lib/router';

const ChapterPage = lazy(() =>
  import('./pages/ChapterPage').then((module) => ({ default: module.ChapterPage })),
);

function RouteLoading() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center">
      <div className="flex items-center gap-2.5 font-mono text-[10px] text-mist-500">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" />
        正在打开章节…
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[62vh] flex-col items-center justify-center text-center">
      <div className="font-mono text-[10px] tracking-[0.2em] text-mist-600">
        404
      </div>
      <h1 className="display mt-4 text-[34px] text-mist-50 sm:text-[42px]">没有找到这个页面</h1>
      <p className="mt-2 max-w-[400px] text-[13px] leading-relaxed text-mist-500">
        你访问的地址不存在。
      </p>
      <div className="mt-7 flex gap-2">
        <a href="#/" className="btn btn-primary">
          回到首页
        </a>
        <a href="#/chapter/array/practice" className="btn btn-secondary">
          去练习
        </a>
      </div>
    </div>
  );
}

function Page({ route }: { route: Route }) {
  if (route.name === 'home') return <HomePage />;
  if (route.name === 'cheatsheet') return <CheatsheetPage />;
  if (route.name === 'records') return <RecordsPage />;
  if (route.name === 'chapter') {
    return (
      <Suspense fallback={<RouteLoading />}>
        <ChapterPage
          chapterId={route.chapterId}
          tab={route.tab}
          exerciseIndex={route.exerciseIndex}
        />
      </Suspense>
    );
  }
  return <NotFoundPage />;
}

function scrollKey(route: Route): string {
  if (route.name === 'chapter') return `chapter:${route.chapterId}:${route.tab}`;
  if (route.name === 'not-found') return `not-found:${route.path}`;
  return route.name;
}

export default function App() {
  const route = useRoute();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [scrollKey(route)]);

  useEffect(() => {
    if (route.name === 'chapter') {
      const chapter = chapterById.get(route.chapterId);
      document.title = chapter
        ? `${chapter.title} · PyStruct`
        : '未找到章节 · PyStruct';
    } else if (route.name === 'cheatsheet') {
      document.title = '复杂度速查表 · PyStruct';
    } else if (route.name === 'records') {
      document.title = '学习记录 · PyStruct';
    } else {
      document.title = 'PyStruct · Python 数据结构练习';
    }
  }, [routeKey(route)]);

  return (
    <AppShell route={route}>
      <Page route={route} />
    </AppShell>
  );
}
