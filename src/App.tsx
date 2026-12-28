import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { HomePage } from './pages/HomePage/HomePage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { UsStatesPage } from './pages/UsStatesPage/UsStatesPage';

// Loaded on demand, because it carries the outlines of all 50 states.
const GuessTheStatePage = lazy(() =>
  import('./pages/GuessTheStatePage/GuessTheStatePage').then((module) => ({
    default: module.GuessTheStatePage,
  })),
);

export function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Suspense>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="us-states" element={<UsStatesPage />} />
        <Route
          path="us-states/guess-the-state"
          element={<GuessTheStatePage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
