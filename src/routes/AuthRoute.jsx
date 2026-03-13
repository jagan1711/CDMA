import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const AuthRoute = () => {
  const { isAuthenticated, initializing, user } = useAuth();

  if (initializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg0 text-muted">
        Loading…
      </div>
    );
  }

  if (isAuthenticated && user?.onboardingComplete) {
    return <Navigate to="/" replace />;
  }

  if (isAuthenticated && !user?.onboardingComplete) {
    return <Navigate to="/onboarding" replace />;
  }

  return <Outlet />;
};
