import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { SiteFooter } from './components';
import { BasicArithmeticPage } from './pages/BasicArithmeticPage/BasicArithmeticPage';
import { HomePage } from './pages/HomePage/HomePage';
import { LearnTheLettersPage } from './pages/LearnTheLettersPage/LearnTheLettersPage';
import { LettersAndWritingPage } from './pages/LettersAndWritingPage/LettersAndWritingPage';
import { MathPage } from './pages/MathPage/MathPage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { UsStatesPage } from './pages/UsStatesPage/UsStatesPage';
import styles from './App.module.css';

// These load on demand, because they carry the outlines of all 50 states.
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
const LearningModePage = lazy(() =>
  import('./pages/LearningModePage/LearningModePage').then((module) => ({
    default: module.LearningModePage,
  })),
);
// This carries a picture for every word.
const LearnTheWordsPage = lazy(() =>
  import('./pages/LearnTheWordsPage/LearnTheWordsPage').then((module) => ({
    default: module.LearnTheWordsPage,
  })),
);

export function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Suspense>
      <div className={styles.layout}>
        <div className={styles.page}>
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
            <Route
              path="us-states/learning-mode"
              element={<LearningModePage />}
            />
            <Route path="math" element={<MathPage />} />
            <Route
              path="math/basic-arithmetic"
              element={<BasicArithmeticPage />}
            />
            <Route
              path="letters-and-writing"
              element={<LettersAndWritingPage />}
            />
            <Route
              path="letters-and-writing/learn-the-letters"
              element={<LearnTheLettersPage />}
            />
            <Route
              path="letters-and-writing/learn-the-words"
              element={<LearnTheWordsPage />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
        <SiteFooter />
      </div>
    </Suspense>
  );
}
