import type { Transaction, Budget, User } from '../types';

const KEYS = {
  transactions: 'expense_tracker_transactions',
  budgets: 'expense_tracker_budgets',
  users: 'expense_tracker_users',
  currentUser: 'expense_tracker_current_user',
  settings: 'expense_tracker_settings',
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Failed to write to localStorage', err);
  }
}

export const storage = {
  getTransactions: () => read<Transaction[]>(KEYS.transactions, []),
  setTransactions: (t: Transaction[]) => write(KEYS.transactions, t),

  getBudgets: () => read<Budget[]>(KEYS.budgets, []),
  setBudgets: (b: Budget[]) => write(KEYS.budgets, b),

  getUsers: () => read<User[]>(KEYS.users, []),
  setUsers: (u: User[]) => write(KEYS.users, u),

  getCurrentUser: () => read<User | null>(KEYS.currentUser, null),
  setCurrentUser: (u: User | null) => write(KEYS.currentUser, u),

  getSettings: () => read<{ darkMode: boolean; currency: string }>(KEYS.settings, { darkMode: false, currency: 'USD' }),
  setSettings: (s: { darkMode: boolean; currency: string }) => write(KEYS.settings, s),
};

export function formatCurrency(amount: number, currency = 'USD'): string {
  const symbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', INR: '₹' };
  const symbol = symbols[currency] || '$';
  return `${symbol}${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getMonthKey(dateStr: string): string {
  return dateStr.slice(0, 7);
}

export function getCurrentMonthKey(): string {
  return new Date().toISOString().slice(0, 7);
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Other',
];

export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Other'];

export const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': '#004ac6',
  Transportation: '#006c49',
  Shopping: '#784b00',
  Entertainment: '#ba1a1a',
  'Bills & Utilities': '#737686',
  Healthcare: '#996100',
  Education: '#0053db',
  Travel: '#4edea3',
  Salary: '#006c49',
  Freelance: '#004ac6',
  Investment: '#784b00',
  Other: '#c3c6d7',
};
