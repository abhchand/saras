import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { HomePage } from './pages/HomePage/HomePage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { UsStatesPage } from './pages/UsStatesPage/UsStatesPage';

// The games load on demand, because they carry the outlines of all 50 states.
const FillInTheMapPage = lazy(() =>
  import('./pages/FillInTheMapPage/FillInTheMapPage').then((module) => ({
    default: module.FillInTheMapPage,
  })),
);
const GuessTheCapitalsPage = lazy(() =>
  import('./pages/GuessTheCapitalsPage/GuessTheCapitalsPage').then(
    (module) => ({ default: module.GuessTheCapitalsPage }),
  ),
);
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
        <Route
          path="us-states/fill-in-the-map"
          element={<FillInTheMapPage />}
        />
        <Route
          path="us-states/guess-the-capitals"
          element={<GuessTheCapitalsPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
