import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Transaction, Budget } from '../types';
import { storage, generateId, getCurrentMonthKey } from '../utils/storage';
import toast from 'react-hot-toast';

interface DataContextValue {
  transactions: Transaction[];
  budgets: Budget[];
  addTransaction: (t: Omit<Transaction, 'id' | 'createdAt'>) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  addBudget: (b: Omit<Budget, 'id'>) => void;
  updateBudget: (id: string, updates: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
  getBudgetUsage: (category: string, month: string) => number;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

const seedTransactions = (): Transaction[] => {
  const now = Date.now();
  const day = 86400000;
  return [
    { id: generateId(), type: 'income', amount: 5200, category: 'Salary', description: 'Monthly salary', date: new Date(now - day * 2).toISOString().slice(0, 10), createdAt: now - day * 2 },
    { id: generateId(), type: 'expense', amount: 145.32, category: 'Food & Dining', description: 'Grocery shopping', date: new Date(now - day * 1).toISOString().slice(0, 10), createdAt: now - day * 1 },
    { id: generateId(), type: 'expense', amount: 89.5, category: 'Transportation', description: 'Gas refill', date: new Date(now - day * 3).toISOString().slice(0, 10), createdAt: now - day * 3 },
    { id: generateId(), type: 'expense', amount: 49.99, category: 'Entertainment', description: 'Streaming subscription', date: new Date(now - day * 5).toISOString().slice(0, 10), createdAt: now - day * 5 },
    { id: generateId(), type: 'income', amount: 850, category: 'Freelance', description: 'Design project', date: new Date(now - day * 7).toISOString().slice(0, 10), createdAt: now - day * 7 },
    { id: generateId(), type: 'expense', amount: 1200, category: 'Bills & Utilities', description: 'Rent payment', date: new Date(now - day * 4).toISOString().slice(0, 10), createdAt: now - day * 4 },
    { id: generateId(), type: 'expense', amount: 65.2, category: 'Shopping', description: 'New shoes', date: new Date(now - day * 6).toISOString().slice(0, 10), createdAt: now - day * 6 },
    { id: generateId(), type: 'expense', amount: 32.1, category: 'Food & Dining', description: 'Restaurant dinner', date: new Date(now - day * 8).toISOString().slice(0, 10), createdAt: now - day * 8 },
  ];
};

const seedBudgets = (): Budget[] => {
  return [
    { id: generateId(), category: 'Food & Dining', limit: 400, month: getCurrentMonthKey() },
    { id: generateId(), category: 'Transportation', limit: 200, month: getCurrentMonthKey() },
    { id: generateId(), category: 'Entertainment', limit: 150, month: getCurrentMonthKey() },
    { id: generateId(), category: 'Shopping', limit: 300, month: getCurrentMonthKey() },
    { id: generateId(), category: 'Bills & Utilities', limit: 1500, month: getCurrentMonthKey() },
  ];
};

export function DataProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const existing = storage.getTransactions();
    if (existing.length === 0) {
      const seeded = seedTransactions();
      storage.setTransactions(seeded);
      return seeded;
    }
    return existing;
  });
  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const existing = storage.getBudgets();
    if (existing.length === 0) {
      const seeded = seedBudgets();
      storage.setBudgets(seeded);
      return seeded;
    }
    return existing;
  });

  useEffect(() => storage.setTransactions(transactions), [transactions]);
  useEffect(() => storage.setBudgets(budgets), [budgets]);

  const addTransaction = (t: Omit<Transaction, 'id' | 'createdAt'>) => {
    setTransactions((prev) => [{ ...t, id: generateId(), createdAt: Date.now() }, ...prev]);
    toast.success('Transaction added');
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
    toast.success('Transaction updated');
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    toast.success('Transaction deleted');
  };

  const addBudget = (b: Omit<Budget, 'id'>) => {
    setBudgets((prev) => [...prev, { ...b, id: generateId() }]);
    toast.success('Budget created');
  };

  const updateBudget = (id: string, updates: Partial<Budget>) => {
    setBudgets((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
    toast.success('Budget updated');
  };

  const deleteBudget = (id: string) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id));
    toast.success('Budget deleted');
  };

  const getBudgetUsage = (category: string, month: string) => {
    return transactions
      .filter((t) => t.type === 'expense' && t.category === category && t.date.startsWith(month))
      .reduce((sum, t) => sum + t.amount, 0);
  };

  return (
    <DataContext.Provider value={{ transactions, budgets, addTransaction, updateTransaction, deleteTransaction, addBudget, updateBudget, deleteBudget, getBudgetUsage }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
