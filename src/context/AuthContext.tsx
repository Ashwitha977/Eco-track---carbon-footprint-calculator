import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '../types';
import { storage, generateId } from '../utils/storage';
import toast from 'react-hot-toast';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, remember: boolean) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<Pick<User, 'name' | 'email'>>) => void;
  changePassword: (current: string, next: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => storage.getCurrentUser());

  useEffect(() => {
    storage.setCurrentUser(user);
  }, [user]);

  const login = async (email: string, password: string, _remember: boolean): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 600));
    const users = storage.getUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) {
      toast.error('Invalid email or password');
      return false;
    }
    setUser(found);
    toast.success(`Welcome back, ${found.name.split(' ')[0]}!`);
    return true;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 700));
    const users = storage.getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      toast.error('An account with this email already exists');
      return false;
    }
    const newUser: User = { id: generateId(), name, email, password, createdAt: Date.now() };
    storage.setUsers([...users, newUser]);
    setUser(newUser);
    toast.success('Account created successfully!');
    return true;
  };

  const logout = () => {
    setUser(null);
    toast.success('Signed out successfully');
  };

  const updateProfile = (updates: Partial<Pick<User, 'name' | 'email'>>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    const users = storage.getUsers().map((u) => (u.id === user.id ? updated : u));
    storage.setUsers(users);
    toast.success('Profile updated');
  };

  const changePassword = (current: string, next: string): boolean => {
    if (!user) return false;
    if (user.password !== current) {
      toast.error('Current password is incorrect');
      return false;
    }
    const updated = { ...user, password: next };
    setUser(updated);
    const users = storage.getUsers().map((u) => (u.id === user.id ? updated : u));
    storage.setUsers(users);
    toast.success('Password changed');
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
