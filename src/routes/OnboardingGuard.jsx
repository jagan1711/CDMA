import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const OnboardingGuard = () => {
  const { user } = useAuth();

  if (!user) {
    // Just in case, but in practice ProtectedRoute should prevent this.
    return <Navigate to="/sign-in" replace />;
  }

  if (!user.onboardingComplete) {
    return <Navigate to="/onboarding" replace />;
  }

  return <Outlet />;
};