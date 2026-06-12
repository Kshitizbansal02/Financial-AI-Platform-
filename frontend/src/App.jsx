import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import { FullPageLoader } from './components/ui/LoadingSpinner';
import PageTransition from './components/layout/PageTransition';

// Lazy-loaded pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const PredictionsPage = lazy(() => import('./pages/PredictionsPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const WatchlistPage = lazy(() => import('./pages/WatchlistPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));

export default function App() {
  return (
    <Suspense fallback={<FullPageLoader />}>
      <PageTransition>
        <Routes>
          {/* Landing Page — full-width, no sidebar */}
          <Route path="/" element={<LandingPage />} />

          {/* Dashboard Layout — sidebar + topnav */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/predictions" element={<PredictionsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageTransition>
    </Suspense>
  );
}
