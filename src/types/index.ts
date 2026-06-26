export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: number;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  month: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface ProfileSettings {
  darkMode: boolean;
  currency: string;
}
