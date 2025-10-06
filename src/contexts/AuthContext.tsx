import { createContext, useContext, useState, ReactNode } from 'react';

type UserRole = 'user' | 'admin' | null;

interface AuthContextType {
  userRole: UserRole;
  userName: string | null;
  login: (role: UserRole, name: string) => void;
  logout: () => void;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState<string | null>(null);

  const login = (role: UserRole, name: string) => {
    setUserRole(role);
    setUserName(name);
  };

  const logout = () => {
    setUserRole(null);
    setUserName(null);
  };

  const isLoggedIn = userRole !== null;

  return (
    <AuthContext.Provider value={{ userRole, userName, login, logout, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
