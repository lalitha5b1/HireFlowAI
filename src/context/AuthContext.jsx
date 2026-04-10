import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS } from '../utils/constants';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const mockUser = {
      id: 'u1',
      email,
      name: email.split('@')[0],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      token: 'mock-jwt-token'
    };
    setUser(mockUser);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
    return { success: true };
  };

  const loginWithGoogle = () => {
    // Simulated Google OAuth Flow
    const mockUser = {
      id: 'u_google',
      email: 'john.doe@gmail.com',
      name: 'John Doe',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      token: 'mock-google-token'
    };
    setUser(mockUser);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
    return { success: true };
  };

  const register = (email, password, name) => {
    const mockUser = {
      id: Date.now().toString(),
      email,
      name,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      token: 'mock-jwt-token'
    };
    setUser(mockUser);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loginWithGoogle, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
