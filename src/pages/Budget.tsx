import { useMemo, useState, type FormEvent } from 'react';
import { useData } from '../context/DataContext';
import { useSettings } from '../context/SettingsContext';
import { formatCurrency, getCurrentMonthKey, EXPENSE_CATEGORIES, CATEGORY_COLORS } from '../utils/storage';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import Modal from '../components/Modal';
import type { Budget } from '../types';
import { Plus, Pencil, Trash2, Wallet, TrendingUp, AlertTriangle, Check } from 'lucide-react';

export default function BudgetPage() {
  const { budgets, addBudget, updateBudget, deleteBudget, getBudgetUsage } = useData();
  const { currency } = useSettings();
  const [month, setMonth] = useState(getCurrentMonthKey());
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Budget | null>(null);
  const [deleting, setDeleting] = useState<Budget | null>(null);
  const [formCategory, setFormCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [formLimit, setFormLimit] = useState('');
  const [formMonth, setFormMonth] = useState(getCurrentMonthKey());
  const [error, setError] = useState('');

  const monthBudgets = useMemo(() => budgets.filter((b) => b.month === month), [budgets, month]);

  const totalBudget = monthBudgets.reduce((s, b) => s + b.limit, 0);
  const totalUsed = monthBudgets.reduce((s, b) => s + getBudgetUsage(b.category, b.month), 0);
  const totalRemaining = totalBudget - totalUsed;
  const overallPercent = totalBudget > 0 ? Math.min((totalUsed / totalBudget) * 100, 100) : 0;

  const openAdd = () => {
    setEditing(null);
    setFormCategory(EXPENSE_CATEGORIES[0]);
    setFormLimit('');
    setFormMonth(month);
    setError('');
    setShowForm(true);
  };

  const openEdit = (b: Budget) => {
    setEditing(b);
    setFormCategory(b.category);
    setFormLimit(b.limit.toString());
    setFormMonth(b.month);
    setError('');
    setShowForm(true);
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const limit = parseFloat(formLimit);
    if (!limit || limit <= 0) {
      setError('Enter a valid budget limit');
      return;
    }
    const existing = budgets.find((b) => b.category === formCategory && b.month === formMonth && b.id !== editing?.id);
    if (existing) {
      setError('A budget for this category already exists for this month');
      return;
    }
    if (editing) {
      updateBudget(editing.id, { category: formCategory, limit, month: formMonth });
    } else {
      addBudget({ category: formCategory, limit, month: formMonth });
    }
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">Budget</h1>
          <p className="text-on-surface-variant mt-1">Set monthly spending limits and track your progress</p>
        </div>
        <div className="flex items-center gap-3">
          <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-auto" />
          <Button onClick={openAdd}>
            <Plus size={18} />
            New Budget
          </Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Wallet size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-on-surface-variant">Total Budget</p>
              <p className="text-xl font-bold text-on-surface">{formatCurrency(totalBudget, currency)}</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-error" />
            </div>
            <div>
              <p className="text-sm text-on-surface-variant">Total Spent</p>
              <p className="text-xl font-bold text-on-surface">{formatCurrency(totalUsed, currency)}</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${totalRemaining >= 0 ? 'bg-secondary/10' : 'bg-error/10'}`}>
              {totalRemaining >= 0 ? <Check size={20} className="text-secondary" /> : <AlertTriangle size={20} className="text-error" />}
            </div>
            <div>
              <p className="text-sm text-on-surface-variant">Remaining</p>
              <p className={`text-xl font-bold ${totalRemaining >= 0 ? 'text-secondary' : 'text-error'}`}>{formatCurrency(totalRemaining, currency)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Overall progress */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-on-surface">Overall Progress</h3>
          <span className="text-sm font-medium text-on-surface-variant">{overallPercent.toFixed(0)}%</span>
        </div>
        <div className="h-3 bg-surface-container-high rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${overallPercent >= 100 ? 'bg-error' : overallPercent >= 80 ? 'bg-tertiary' : 'bg-primary'}`}
            style={{ width: `${overallPercent}%` }}
          />
        </div>
        <p className="text-sm text-on-surface-variant mt-2">
          {formatCurrency(totalUsed, currency)} of {formatCurrency(totalBudget, currency)} used
        </p>
      </Card>

      {/* Budget list */}
      <div className="grid sm:grid-cols-2 gap-4">
        {monthBudgets.length === 0 ? (
          <Card className="p-8 sm:col-span-2 text-center">
            <p className="text-on-surface-variant">No budgets for this month yet</p>
            <Button onClick={openAdd} className="mt-4">
              <Plus size={18} />
              Create your first budget
            </Button>
          </Card>
        ) : (
          monthBudgets.map((b) => {
            const used = getBudgetUsage(b.category, b.month);
            const remaining = b.limit - used;
            const percent = Math.min((used / b.limit) * 100, 100);
            const over = used > b.limit;
            return (
              <Card key={b.id} className="p-5 group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${CATEGORY_COLORS[b.category] || '#737686'}20` }}>
                      <Wallet size={20} style={{ color: CATEGORY_COLORS[b.category] || '#737686' }} />
                    </div>
                    <div>
                      <p className="font-semibold text-on-surface">{b.category}</p>
                      <p className="text-xs text-on-surface-variant">Limit: {formatCurrency(b.limit, currency)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(b)} className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-primary">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => setDeleting(b)} className="p-1.5 rounded-lg text-on-surface-variant hover:bg-error-container hover:text-error">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-1.5 text-sm">
                  <span className="text-on-surface-variant">{formatCurrency(used, currency)} spent</span>
                  <span className={over ? 'text-error font-medium' : 'text-on-surface-variant'}>
                    {over ? 'Over by ' : 'Remaining '}
                    {formatCurrency(Math.abs(remaining), currency)}
                  </span>
                </div>
                <div className="h-2.5 bg-surface-container-high rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${over ? 'bg-error' : percent >= 80 ? 'bg-tertiary' : 'bg-primary'}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="text-xs text-on-surface-variant mt-1.5">{percent.toFixed(0)}% used</p>
              </Card>
            );
          })
        )}
      </div>

      {/* Form modal */}
      <Modal open={showForm} onClose={() => setShowForm(false)} title={editing ? 'Edit Budget' : 'Create Budget'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select label="Category" value={formCategory} onChange={(e) => setFormCategory(e.target.value)}>
            {EXPENSE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Input
            label="Monthly Limit"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formLimit}
            onChange={(e) => setFormLimit(e.target.value)}
            error={error}
          />
          <Input label="Month" type="month" value={formMonth} onChange={(e) => setFormMonth(e.target.value)} />
          <Button type="submit" className="w-full" size="lg">
            {editing ? 'Update Budget' : 'Create Budget'}
          </Button>
        </form>
      </Modal>

      {/* Delete modal */}
      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete Budget">
        {deleting && (
          <div>
            <p className="text-on-surface-variant mb-6">
              Delete the budget for "<span className="font-medium text-on-surface">{deleting.category}</span>"? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setDeleting(null)}>Cancel</Button>
              <Button variant="danger" onClick={() => { deleteBudget(deleting.id); setDeleting(null); }}>Delete</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
