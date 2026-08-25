import React, { createContext, useContext, useEffect, useState } from 'react';
import Constants from 'expo-constants';

export interface User {
  id: string;
  email: string;
  full_name?: string;
  is_active: boolean;
  email_verified: boolean;
  created_at?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, pass: string) => Promise<{ success: boolean; error?: string; message?: string }>;
  verifyEmail: (token: string) => Promise<{ success: boolean; error?: string; message?: string }>;
  resendVerification: (email: string) => Promise<{ success: boolean; error?: string; message?: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; error?: string; message?: string }>;
  verifyResetCode: (token: string) => Promise<{ success: boolean; error?: string; message?: string }>;
  resetPassword: (token: string, newPass: string) => Promise<{ success: boolean; error?: string; message?: string }>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const getApiBase = (): string => {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }
  const hostUri = Constants.expoConfig?.hostUri || (Constants as any).manifest2?.extra?.expoGo?.debuggerHost;
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    return `http://${ip}:8000/api/v1`;
  }
  return 'http://localhost:8000/api/v1';
};

const API_BASE = getApiBase();

const formatErrorMessage = (detail: any, fallback: string): string => {
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail) && detail.length > 0) {
    return detail[0]?.msg || fallback;
  }
  return fallback;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const checkAuth = async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });
      if (res.ok) {
        const userData: User = await res.json();
        setUser(userData);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch {
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password: pass }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: formatErrorMessage(data.detail, 'Invalid credentials') };
      }

      setUser(data.user);
      setIsAuthenticated(true);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: 'Network error. Please check server connection.' };
    }
  };

  const register = async (
    name: string,
    email: string,
    pass: string
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password: pass, full_name: name }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: formatErrorMessage(data.detail, 'Registration failed') };
      }

      return { success: true, message: data.message };
    } catch (e: any) {
      return { success: false, error: 'Network error. Please check server connection.' };
    }
  };

  const verifyEmail = async (
    token: string
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/verify-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ token }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: formatErrorMessage(data.detail, 'Email verification failed') };
      }
      return { success: true, message: data.message };
    } catch (e: any) {
      return { success: false, error: 'Network error.' };
    }
  };

  const resendVerification = async (
    email: string
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/resend-verification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: formatErrorMessage(data.detail, 'Failed to resend verification code') };
      }
      return { success: true, message: data.message };
    } catch (e: any) {
      return { success: false, error: 'Network error.' };
    }
  };

  const forgotPassword = async (
    email: string
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: formatErrorMessage(data.detail, 'Failed to send reset link') };
      }
      return { success: true, message: data.message };
    } catch (e: any) {
      return { success: false, error: 'Network error.' };
    }
  };

  const verifyResetCode = async (
    token: string
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/verify-reset-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ token }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: formatErrorMessage(data.detail, 'Invalid or expired reset code') };
      }
      return { success: true, message: data.message };
    } catch (e: any) {
      return { success: false, error: 'Network error.' };
    }
  };

  const resetPassword = async (
    token: string,
    newPass: string
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ token, new_password: newPass }),
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: formatErrorMessage(data.detail, 'Password reset failed') };
      }
      return { success: true, message: data.message };
    } catch (e: any) {
      return { success: false, error: 'Network error.' };
    }
  };

  const logout = async () => {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });
    } catch {
      // Ignored
    } finally {
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        user,
        login,
        register,
        verifyEmail,
        resendVerification,
        forgotPassword,
        verifyResetCode,
        resetPassword,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
