import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { PageTransition } from './components/Layout';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ArchivePage = lazy(() => import('./pages/ArchivePage'));
const ExhibitionPage = lazy(() => import('./pages/ExhibitionPage'));
const FootprintPage = lazy(() => import('./pages/FootprintPage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const AdminPage = import.meta.env.DEV ? lazy(() => import('./pages/AdminPage')) : null;

export default function App() {
  return (
    <PageTransition>
      <Suspense fallback={<div className="route-loading" aria-label="页面加载中" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<ExhibitionPage />} />
          <Route path="/project" element={<ArchivePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/map" element={<FootprintPage />} />
          {AdminPage ? <Route path="/admin" element={<AdminPage />} /> : null}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </PageTransition>
  );
}
