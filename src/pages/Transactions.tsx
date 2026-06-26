import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { useSettings } from '../context/SettingsContext';
import { formatCurrency, formatDate, CATEGORIES, CATEGORY_COLORS } from '../utils/storage';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import Modal from '../components/Modal';
import TransactionForm from '../components/TransactionForm';
import type { Transaction } from '../types';
import { Plus, Search, Pencil, Trash2, ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';

type SortKey = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';

export default function Transactions() {
  const { transactions, deleteTransaction } = useData();
  const { currency } = useSettings();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterDate, setFilterDate] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('date-desc');
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleting, setDeleting] = useState<Transaction | null>(null);

  const filtered = useMemo(() => {
    let result = [...transactions];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    if (filterType !== 'all') result = result.filter((t) => t.type === filterType);
    if (filterCategory !== 'all') result = result.filter((t) => t.category === filterCategory);
    if (filterDate) result = result.filter((t) => t.date === filterDate);
    switch (sortBy) {
      case 'date-asc': result.sort((a, b) => a.date.localeCompare(b.date)); break;
      case 'date-desc': result.sort((a, b) => b.date.localeCompare(a.date)); break;
      case 'amount-asc': result.sort((a, b) => a.amount - b.amount); break;
      case 'amount-desc': result.sort((a, b) => b.amount - a.amount); break;
    }
    return result;
  }, [transactions, search, filterType, filterCategory, filterDate, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setFilterType('all');
    setFilterCategory('all');
    setFilterDate('');
    setSortBy('date-desc');
  };

  const hasFilters = search || filterType !== 'all' || filterCategory !== 'all' || filterDate || sortBy !== 'date-desc';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">Transactions</h1>
          <p className="text-on-surface-variant mt-1">Manage and track all your financial activity</p>
        </div>
        <Button onClick={() => setShowAdd(true)}>
          <Plus size={18} />
          Add Transaction
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-2">
            <Input
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search size={18} />}
            />
          </div>
          <Select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>
          <Select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
          <Input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-on-surface-variant" />
            <Select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortKey)} className="w-auto">
              <option value="date-desc">Newest first</option>
              <option value="date-asc">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </Select>
          </div>
          {hasFilters && (
            <button onClick={clearFilters} className="text-sm text-primary hover:underline">Clear filters</button>
          )}
        </div>
      </Card>

      {/* List */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-on-surface-variant">{filtered.length} transaction{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-on-surface-variant">No transactions found</p>
            <p className="text-sm text-on-surface-variant mt-1">Try adjusting your filters or add a new transaction</p>
          </div>
        ) : (
          <div className="space-y-1">
            {filtered.map((t) => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container-low transition-colors group">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'income' ? 'bg-secondary/10' : 'bg-primary/10'}`}>
                  {t.type === 'income' ? <ArrowUpRight size={18} className="text-secondary" /> : <ArrowDownRight size={18} className="text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-on-surface truncate">{t.description}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full text-white"
                      style={{ background: CATEGORY_COLORS[t.category] || '#737686' }}
                    >
                      {t.category}
                    </span>
                    <span className="text-xs text-on-surface-variant">{formatDate(t.date)}</span>
                  </div>
                </div>
                <p className={`text-sm font-semibold ${t.type === 'income' ? 'text-secondary' : 'text-on-surface'}`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, currency)}
                </p>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditing(t)}
                    className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
                    aria-label="Edit"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => setDeleting(t)}
                    className="p-2 rounded-lg text-on-surface-variant hover:bg-error-container hover:text-error"
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Transaction">
        <TransactionForm onSuccess={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Transaction">
        {editing && <TransactionForm initial={editing} onSuccess={() => setEditing(null)} />}
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete Transaction">
        {deleting && (
          <div>
            <p className="text-on-surface-variant mb-6">
              Are you sure you want to delete "<span className="font-medium text-on-surface">{deleting.description}</span>"? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setDeleting(null)}>Cancel</Button>
              <Button
                variant="danger"
                onClick={() => {
                  deleteTransaction(deleting.id);
                  setDeleting(null);
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
