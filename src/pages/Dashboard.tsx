import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { formatCurrency, formatDate, getCurrentMonthKey, CATEGORY_COLORS } from '../utils/storage';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import TransactionForm from '../components/TransactionForm';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

export default function Dashboard() {
  const { transactions } = useData();
  const { user } = useAuth();
  const { currency } = useSettings();
  const [showAdd, setShowAdd] = useState(false);

  const monthKey = getCurrentMonthKey();
  const monthTransactions = transactions.filter((t) => t.date.startsWith(monthKey));

  const { totalIncome, totalExpenses, balance, savings } = useMemo(() => {
    const income = monthTransactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = monthTransactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return {
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
      savings: income - expenses,
    };
  }, [monthTransactions]);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    monthTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => { map[t.category] = (map[t.category] || 0) + t.amount; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [monthTransactions]);

  const monthlyData = useMemo(() => {
    const months: { month: string; income: number; expenses: number }[] = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toISOString().slice(0, 7);
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      const inc = transactions.filter((t) => t.type === 'income' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
      const exp = transactions.filter((t) => t.type === 'expense' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
      months.push({ month: label, income: inc, expenses: exp });
    }
    return months;
  }, [transactions]);

  const recent = [...transactions].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

  const stats = [
    { label: 'Total Balance', value: formatCurrency(balance, currency), icon: Wallet, color: 'bg-primary', textColor: 'text-primary', change: '+12.5%' },
    { label: 'Total Income', value: formatCurrency(totalIncome, currency), icon: TrendingUp, color: 'bg-secondary', textColor: 'text-secondary', change: '+8.2%' },
    { label: 'Total Expenses', value: formatCurrency(totalExpenses, currency), icon: TrendingDown, color: 'bg-error', textColor: 'text-error', change: '-3.1%' },
    { label: 'Savings', value: formatCurrency(savings, currency), icon: PiggyBank, color: 'bg-tertiary', textColor: 'text-tertiary', change: '+15.4%' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋</h1>
          <p className="text-on-surface-variant mt-1">Here's your financial overview for this month</p>
        </div>
        <Button onClick={() => setShowAdd(true)}>
          <Plus size={18} />
          Quick Add Expense
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-11 h-11 rounded-xl ${s.color} flex items-center justify-center`}>
                  <Icon size={22} className="text-white" />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${s.textColor} bg-current/10`}>
                  {s.change}
                </span>
              </div>
              <p className="text-sm text-on-surface-variant">{s.label}</p>
              <p className="text-2xl font-bold text-on-surface mt-1">{s.value}</p>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-on-surface">Expense Categories</h3>
              <p className="text-sm text-on-surface-variant">Spending breakdown this month</p>
            </div>
          </div>
          {categoryData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-on-surface-variant text-sm">No expense data this month</div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={2}>
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#737686'} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => formatCurrency(Number(v), currency)}
                    contentStyle={{ background: '#0b1c30', border: 'none', borderRadius: '0.5rem', color: '#f8f9ff' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-on-surface">Monthly Overview</h3>
              <p className="text-sm text-on-surface-variant">Income vs expenses (6 months)</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#c3c6d7" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#434655' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#434655' }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(v) => formatCurrency(Number(v), currency)}
                  contentStyle={{ background: '#0b1c30', border: 'none', borderRadius: '0.5rem', color: '#f8f9ff' }}
                />
                <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
                <Bar dataKey="income" fill="#006c49" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#004ac6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent transactions */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-on-surface">Recent Transactions</h3>
        </div>
        {recent.length === 0 ? (
          <p className="text-sm text-on-surface-variant py-8 text-center">No transactions yet. Add your first one!</p>
        ) : (
          <div className="space-y-1">
            {recent.map((t) => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container-low transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'income' ? 'bg-secondary/10' : 'bg-primary/10'}`}>
                  {t.type === 'income' ? <ArrowUpRight size={18} className="text-secondary" /> : <ArrowDownRight size={18} className="text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-on-surface truncate">{t.description}</p>
                  <p className="text-xs text-on-surface-variant">{t.category} · {formatDate(t.date)}</p>
                </div>
                <p className={`text-sm font-semibold ${t.type === 'income' ? 'text-secondary' : 'text-on-surface'}`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, currency)}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Transaction">
        <TransactionForm onSuccess={() => setShowAdd(false)} />
      </Modal>
    </div>
  );
}
