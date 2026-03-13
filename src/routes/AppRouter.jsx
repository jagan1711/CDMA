import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import Chat from '../pages/Chat';
import KnowledgeGraph from '../pages/KnowledgeGraph';
import Settings from '../pages/Settings';
import SignIn from '../pages/SignIn';
import Register from '../pages/Register';
import Onboarding from '../pages/Onboarding';
import Landing from '../pages/Landing';
import { ProtectedRoute } from './ProtectedRoute';
import { OnboardingGuard } from './OnboardingGuard';
import { AuthRoute } from './AuthRoute';

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center text-muted bg-bg0">
    404 · Page not found
  </div>
);

export const AppRouter = () => {
  return (
    <Routes>
      {/* Public landing page */}
      <Route path="/landing" element={<Landing />} />

      {/* Auth-only routes (redirect away if already logged in) */}
      <Route element={<AuthRoute />}>
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Onboarding – must be authed */}
      <Route element={<ProtectedRoute />}>
        <Route path="/onboarding" element={<Onboarding />} />
      </Route>

      {/* Main app – must be authed AND onboarded */}
      <Route element={<ProtectedRoute />}>
        <Route element={<OnboardingGuard />}>
          <Route element={<AppShell />}>
            <Route path="/" element={<Chat />} />
            <Route path="/chat/:chatId" element={<Chat />} />
            <Route path="/knowledge-graph" element={<KnowledgeGraph />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};