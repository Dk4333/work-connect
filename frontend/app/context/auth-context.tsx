'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient, ApiError } from '@/lib/api-client';
import { getCookie, setCookie, deleteCookie } from '@/lib/utils';
import { useApp } from './app-context';

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  credits?: number;
  department?: string;
  kpiScore?: number;
  companyId: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (
    email: string,
    password: string,
    companyName: string
  ) => Promise<void>;
  updateUserCredits: (newBalance: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [appContextReady, setAppContextReady] = useState(false);

  // Restore session from cookie on mount
  useEffect(() => {
    const savedUser = getCookie('workconnect_user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Failed to restore session:', error);
        deleteCookie('workconnect_user');
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await apiClient.auth.login({ email, password });

      const newUser: User = {
        id: response.id,
        email: response.email,
        name: response.fullName,
        isAdmin: response.role === 'ADMIN',
        credits: response.walletBalance,
        department: response.department || undefined,
        kpiScore: response.kpiScore,
        companyId: response.companyId,
      };

      setUser(newUser);
      setIsLoggedIn(true);
      setCookie('workconnect_user', JSON.stringify(newUser), {
        days: 7,
      });
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(error.message);
      }
      throw new Error('Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (
    email: string,
    password: string,
    companyName: string
  ) => {
    setIsLoading(true);
    try {
      const response = await apiClient.auth.signup({
        companyName,
        email,
        password,
      });

      const newUser: User = {
        id: response.id,
        email: response.email,
        name: response.fullName,
        isAdmin: response.role === 'ADMIN',
        credits: response.walletBalance,
        department: response.department || undefined,
        kpiScore: response.kpiScore,
        companyId: response.companyId,
      };

      setUser(newUser);
      setIsLoggedIn(true);
      setCookie('workconnect_user', JSON.stringify(newUser), {
        days: 7,
      });
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(error.message);
      }
      throw new Error('Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    deleteCookie('workconnect_user');

    // Reset app state and navigate to root
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('auth:logout'));
      // Force navigation to root to clear any deep URLs
      window.location.href = '/';
    }
  };

  const updateUserCredits = (newBalance: number) => {
    if (user) {
      const updatedUser = { ...user, credits: newBalance };
      setUser(updatedUser);
      setCookie('workconnect_user', JSON.stringify(updatedUser), {
        days: 7,
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        isLoading,
        login,
        logout,
        signup,
        updateUserCredits,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
