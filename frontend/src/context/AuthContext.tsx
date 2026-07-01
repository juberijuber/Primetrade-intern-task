import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axiosInstance, { setAccessToken } from '../api/axiosInstance';
import { useToast } from './ToastContext';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'USER';
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { showSuccess, showError } = useToast();

  const logoutLocal = useCallback(() => {
    setUser(null);
    setAccessToken(null);
    setIsLoading(false);
  }, []);

  const checkAuth = useCallback(async () => {
    setIsLoading(true);
    try {
      // Attempt silent refresh
      const response = await axiosInstance.post('/auth/refresh');
      if (response.data && response.data.success) {
        const { user: refreshedUser, accessToken } = response.data.data;
        setUser(refreshedUser);
        setAccessToken(accessToken);
      }
    } catch (error) {
      // Refresh token invalid/expired, do nothing - user remains logged out
      logoutLocal();
    } finally {
      setIsLoading(false);
    }
  }, [logoutLocal]);

  useEffect(() => {
    checkAuth();

    const handleAuthExpired = () => {
      logoutLocal();
      showError('Your session has expired. Please log in again.');
    };

    window.addEventListener('auth-expired', handleAuthExpired);
    return () => {
      window.removeEventListener('auth-expired', handleAuthExpired);
    };
  }, [checkAuth, logoutLocal, showError]);

  const login = async (data: any) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post('/auth/login', data);
      if (response.data && response.data.success) {
        const { user: loggedInUser, accessToken } = response.data.data;
        setUser(loggedInUser);
        setAccessToken(accessToken);
        showSuccess('Welcome back, ' + loggedInUser.name + '!', 'Login Successful');
      }
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Login failed. Please check your credentials.';
      showError(msg);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: any) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post('/auth/register', data);
      if (response.data && response.data.success) {
        const { user: registeredUser, accessToken } = response.data.data;
        setUser(registeredUser);
        setAccessToken(accessToken);
        showSuccess('Account created successfully!', 'Registration Successful');
      }
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Registration failed.';
      showError(msg);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await axiosInstance.post('/auth/logout');
      showSuccess('You have logged out successfully.');
    } catch (error) {
      // Suppress network error on logout
    } finally {
      logoutLocal();
    }
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        login,
        register,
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
export default AuthContext;
