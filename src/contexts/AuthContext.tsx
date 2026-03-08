import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockUser, mockAccount, mockWorkspaces, type User, type Account, type Workspace } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  account: Account | null;
  workspaces: Workspace[];
  currentWorkspace: Workspace | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  setCurrentWorkspace: (workspace: Workspace) => void;
  completeOnboarding: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [account, setAccount] = useState<Account | null>(null);
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [currentWorkspace, setCurrentWorkspace] = useState<Workspace | null>(null);
  const [isOnboarded, setIsOnboarded] = useState(false);

  const login = useCallback(async (_email: string, _password: string) => {
    setUser(mockUser);
    setAccount(mockAccount);
    setWorkspaces(mockWorkspaces);
    setCurrentWorkspace(mockWorkspaces[0]);
    setIsOnboarded(true);
  }, []);

  const register = useCallback(async (_email: string, _password: string, _name: string) => {
    setUser(mockUser);
    setIsOnboarded(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setAccount(null);
    setWorkspaces([]);
    setCurrentWorkspace(null);
    setIsOnboarded(false);
  }, []);

  const completeOnboarding = useCallback(() => {
    setAccount(mockAccount);
    setWorkspaces(mockWorkspaces);
    setCurrentWorkspace(mockWorkspaces[0]);
    setIsOnboarded(true);
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      account,
      workspaces,
      currentWorkspace,
      isAuthenticated: !!user,
      isOnboarded,
      login,
      register,
      logout,
      setCurrentWorkspace,
      completeOnboarding,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
