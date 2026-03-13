import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { createUser } from '../types/user';
import { getToken, setToken, clearToken } from '../utils/tokenManager';

const AuthContext = createContext(undefined);

const STORAGE_KEY = 'cdma_auth_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const rawUser = window.localStorage.getItem(STORAGE_KEY);
    const token = getToken();

    if (rawUser && token) {
      try {
        const parsed = JSON.parse(rawUser);
        setUser(parsed);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
        clearToken();
      }
    }
    setInitializing(false);
  }, []);

  const persistUser = useCallback((nextUser, token) => {
    setUser(nextUser);
    if (nextUser) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      if (token) setToken(token);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
      clearToken();
    }
  }, []);

  const login = async ({ email }) => {
    // TODO: replace with real API call
    const mockUser = createUser({
      id: '1',
      email,
      name: 'Jagan',
      onboardingComplete: false,
    });
    const mockToken = 'mock-token';
    persistUser(mockUser, mockToken);
    return mockUser;
  };

  const register = async ({ email }) => {
    // TODO: replace with real API call
    const mockUser = createUser({
      id: '2',
      email,
      name: 'New user',
      onboardingComplete: false,
    });
    const mockToken = 'mock-token';
    persistUser(mockUser, mockToken);
    return mockUser;
  };

  const logout = () => {
    persistUser(null, null);
  };

  const completeOnboarding = () => {
    if (!user) return;
    const updated = { ...user, onboardingComplete: true };
    persistUser(updated, getToken());
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    initializing,
    login,
    register,
    logout,
    completeOnboarding,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return ctx;
};