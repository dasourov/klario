import React, { createContext, useContext, useState } from 'react';

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, pass: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>({
    name: 'Shishir Sharma',
    email: 'shishir@example.com',
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const login = async (email: string, pass: string): Promise<boolean> => {
    // Simulate login network delay
    await new Promise((resolve) => setTimeout(resolve, 600));
    setUser({
      name: email.split('@')[0] ? email.split('@')[0]!.toUpperCase() : 'Shishir Sharma',
      email: email || 'shishir@example.com',
    });
    setIsAuthenticated(true);
    return true;
  };

  const register = async (name: string, email: string, pass: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setUser({
      name: name || 'Shishir Sharma',
      email: email || 'shishir@example.com',
    });
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout }}>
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
