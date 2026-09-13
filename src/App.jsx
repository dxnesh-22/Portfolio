import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PortfolioTransition from './components/PortfolioTransition';
import NotFound from './components/NotFound';

const ProfessionalLayout = lazy(() => import('./professional/ProfessionalLayout'));
const FreeStyleLayout = lazy(() => import('./freestyle/FreeStyleLayout'));

function LoadingFallback({ message }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#020611] text-white select-none">
      <div className="w-8 h-8 rounded-full border-2 border-[#00a6ff] border-t-transparent animate-spin mb-4" />
      <span className="text-xs font-mono tracking-widest text-gray-400 uppercase">
        {message || 'Loading Portfolio...'}
      </span>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Root Selector Page with Polished Transition */}
      <Route path="/" element={<PortfolioTransition />} />

      {/* Professional Portfolio Routes (Lazy-loaded) */}
      <Route
        path="/professional"
        element={
          <Suspense fallback={<LoadingFallback message="Opening Professional Edition..." />}>
            <ProfessionalLayout />
          </Suspense>
        }
      />
      <Route
        path="/professional/:section"
        element={
          <Suspense fallback={<LoadingFallback message="Opening Professional Edition..." />}>
            <ProfessionalLayout />
          </Suspense>
        }
      />
      <Route path="/pro" element={<Navigate to="/professional" replace />} />

      {/* Free Style Portfolio Routes (Lazy-loaded) */}
      <Route
        path="/freestyle"
        element={
          <Suspense fallback={<LoadingFallback message="Opening Creative Edition..." />}>
            <FreeStyleLayout />
          </Suspense>
        }
      />
      <Route
        path="/freestyle/:section"
        element={
          <Suspense fallback={<LoadingFallback message="Opening Creative Edition..." />}>
            <FreeStyleLayout />
          </Suspense>
        }
      />

      {/* 404 Catch-All */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
