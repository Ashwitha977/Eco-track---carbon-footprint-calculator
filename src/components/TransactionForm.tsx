import { useState, type FormEvent } from 'react';
import type { Transaction, TransactionType } from '../types';
import { useData } from '../context/DataContext';
import { useSettings } from '../context/SettingsContext';
import { CATEGORIES, formatCurrency } from '../utils/storage';
import Input from './Input';
import Select from './Select';
import Button from './Button';

interface TransactionFormProps {
  initial?: Transaction;
  onSuccess?: () => void;
}

export default function TransactionForm({ initial, onSuccess }: TransactionFormProps) {
  const { addTransaction, updateTransaction } = useData();
  const { currency } = useSettings();
  const [type, setType] = useState<TransactionType>(initial?.type || 'expense');
  const [amount, setAmount] = useState(initial?.amount.toString() || '');
  const [category, setCategory] = useState(initial?.category || 'Food & Dining');
  const [description, setDescription] = useState(initial?.description || '');
  const [date, setDate] = useState(initial?.date || new Date().toISOString().slice(0, 10));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!amount || parseFloat(amount) <= 0) e.amount = 'Enter a valid amount';
    if (!description.trim()) e.description = 'Description is required';
    if (!date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const payload = { type, amount: parseFloat(amount), category, description: description.trim(), date };
    if (initial) {
      updateTransaction(initial.id, payload);
    } else {
      addTransaction(payload);
    }
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-2 p-1 bg-surface-container-high rounded-lg">
        {(['expense', 'income'] as TransactionType[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`py-2 rounded-md text-sm font-medium capitalize transition-colors ${
              type === t ? 'bg-surface-container-lowest text-on-surface soft-shadow' : 'text-on-surface-variant'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <Input
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        error={errors.amount}
      />
      {amount && parseFloat(amount) > 0 && (
        <p className="text-xs text-on-surface-variant -mt-2">{formatCurrency(parseFloat(amount), currency)}</p>
      )}

      <Select label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </Select>

      <Input
        label="Description"
        placeholder="e.g. Grocery shopping"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
      />

      <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} error={errors.date} />

      <Button type="submit" className="w-full" size="lg">
        {initial ? 'Update Transaction' : 'Add Transaction'}
      </Button>
    </form>
  );
}
