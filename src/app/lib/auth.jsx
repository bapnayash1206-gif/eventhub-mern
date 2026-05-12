import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from './api.js';

const AuthContext = createContext(null);
const USER_KEY = 'user';
const TOKEN_KEY = 'token';
const AUTH_VERSION_KEY = 'auth_version';
const CURRENT_AUTH_VERSION = '1.0'; // Keep stable version

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check auth version and clear cache if outdated
    const storedVersion = localStorage.getItem(AUTH_VERSION_KEY);
    if (!storedVersion) {
      // First time, just set version
      localStorage.setItem(AUTH_VERSION_KEY, CURRENT_AUTH_VERSION);
    } else if (storedVersion !== CURRENT_AUTH_VERSION) {
      // Version mismatch, clear cache
      console.log('Auth version updated, clearing cache...');
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(TOKEN_KEY);
      localStorage.setItem(AUTH_VERSION_KEY, CURRENT_AUTH_VERSION);
      setLoading(false);
      return;
    }

    const storedUser = localStorage.getItem(USER_KEY);
    const storedToken = localStorage.getItem(TOKEN_KEY);

    if (!storedUser) {
      setLoading(false);
      return;
    }

    try {
      setUser(JSON.parse(storedUser));
    } catch {
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
      setToken(null);
      setLoading(false);
      return;
    }

    if (!storedToken) {
      setLoading(false);
      return;
    }

    // Validate token and refresh user from backend if available.
    apiRequest('/api/auth/me', { token: storedToken })
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
          localStorage.setItem(USER_KEY, JSON.stringify(data.user));
        }
      })
      .catch(() => {
        // Token invalid / backend unavailable: clear token, keep UI usable.
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    try {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      });

      if (data?.token && data?.user) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
        localStorage.setItem(TOKEN_KEY, data.token);
        return { success: true };
      }
      
      throw new Error('Invalid response from server');
    } catch (error) {
      // Provide helpful error message
      const errorMessage = error.message || 'Login failed';
      
      // Check if it's a network error (backend down)
      if (errorMessage.includes('fetch failed') || errorMessage.includes('Failed to fetch') || errorMessage.includes('NetworkError')) {
        throw new Error('Cannot connect to server. Please make sure the backend is running.');
      }
      
      throw error;
    }
  };

  const signup = async (name, email, password, role) => {
    try {
      const data = await apiRequest('/api/auth/signup', {
        method: 'POST',
        body: { name, email, password, role },
      });

      if (data?.token && data?.user) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
        localStorage.setItem(TOKEN_KEY, data.token);
        return { success: true };
      }
      
      throw new Error('Invalid response from server');
    } catch (error) {
      // Provide helpful error message
      const errorMessage = error.message || 'Signup failed';
      
      // Check if it's a network error (backend down)
      if (errorMessage.includes('fetch failed') || errorMessage.includes('Failed to fetch') || errorMessage.includes('NetworkError')) {
        throw new Error('Cannot connect to server. Please make sure the backend is running.');
      }
      
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setToken(null);
  };

  const updateProfile = async (updates) => {
    if (!token) {
      // If we're in mock mode, just update local user.
      if (user) {
        const updated = { ...user, ...updates };
        setUser(updated);
        localStorage.setItem(USER_KEY, JSON.stringify(updated));
      }
      return;
    }

    const data = await apiRequest('/api/auth/me', { method: 'PUT', token, body: updates });
    const updated = data?.user;
    if (updated) {
      setUser(updated);
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

