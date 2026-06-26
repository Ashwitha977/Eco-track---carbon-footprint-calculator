import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { useSettings } from '../context/SettingsContext';
import { formatCurrency, CATEGORY_COLORS } from '../utils/storage';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, LineChart, Line } from 'recharts';
import { Download, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import jsPDF from 'jspdf';
import toast from 'react-hot-toast';

export default function Reports() {
  const { transactions } = useData();
  const { currency } = useSettings();
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));

  const monthTransactions = useMemo(() => transactions.filter((t) => t.date.startsWith(month)), [transactions, month]);

  const { income, expenses, balance } = useMemo(() => {
    const inc = monthTransactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const exp = monthTransactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { income: inc, expenses: exp, balance: inc - exp };
  }, [monthTransactions]);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    monthTransactions.filter((t) => t.type === 'expense').forEach((t) => { map[t.category] = (map[t.category] || 0) + t.amount; });
    return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, [monthTransactions]);

  const dailyData = useMemo(() => {
    const [y, m] = month.split('-').map(Number);
    const days = new Date(y, m, 0).getDate();
    const data: { day: string; income: number; expenses: number }[] = [];
    for (let d = 1; d <= days; d++) {
      const key = `${month}-${String(d).padStart(2, '0')}`;
      const inc = transactions.filter((t) => t.type === 'income' && t.date === key).reduce((s, t) => s + t.amount, 0);
      const exp = transactions.filter((t) => t.type === 'expense' && t.date === key).reduce((s, t) => s + t.amount, 0);
      if (inc || exp) data.push({ day: String(d), income: inc, expenses: exp });
    }
    return data;
  }, [transactions, month]);

  const trendData = useMemo(() => {
    const months: { month: string; balance: number; expenses: number }[] = [];
    const now = new Date();
    let running = 0;
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toISOString().slice(0, 7);
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      const inc = transactions.filter((t) => t.type === 'income' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
      const exp = transactions.filter((t) => t.type === 'expense' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
      running += inc - exp;
      months.push({ month: label, balance: running, expenses: exp });
    }
    return months;
  }, [transactions]);

  const handleDownload = () => {
    try {
      const doc = new jsPDF();
      const monthLabel = new Date(month + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

      doc.setFillColor(0, 74, 198);
      doc.rect(0, 0, 210, 30, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text('FinTrack - Monthly Report', 14, 18);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text(monthLabel, 14, 26);

      doc.setTextColor(11, 28, 48);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Summary', 14, 45);

      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text(`Total Income:    ${formatCurrency(income, currency)}`, 14, 55);
      doc.text(`Total Expenses:  ${formatCurrency(expenses, currency)}`, 14, 62);
      doc.text(`Net Balance:     ${formatCurrency(balance, currency)}`, 14, 69);
      doc.text(`Transactions:    ${monthTransactions.length}`, 14, 76);

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Expenses by Category', 14, 92);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      let y = 102;
      categoryData.forEach((c) => {
        const pct = expenses > 0 ? ((c.value / expenses) * 100).toFixed(1) : '0';
        doc.text(`${c.name}: ${formatCurrency(c.value, currency)} (${pct}%)`, 14, y);
        y += 7;
      });

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      y += 5;
      doc.text('Recent Transactions', 14, y);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      y += 7;
      monthTransactions.slice(0, 20).forEach((t) => {
        if (y > 280) { doc.addPage(); y = 20; }
        const sign = t.type === 'income' ? '+' : '-';
        doc.text(`${t.date}  ${sign}${formatCurrency(t.amount, currency)}  ${t.description} (${t.category})`, 14, y);
        y += 6;
      });

      doc.setFontSize(9);
      doc.setTextColor(115, 118, 134);
      doc.text(`Generated on ${new Date().toLocaleDateString('en-US')} by FinTrack`, 14, 290);

      doc.save(`fintrack-report-${month}.pdf`);
      toast.success('Report downloaded');
    } catch {
      toast.error('Failed to generate PDF');
    }
  };

  const stats = [
    { label: 'Total Income', value: formatCurrency(income, currency), icon: TrendingUp, color: 'bg-secondary', textColor: 'text-secondary' },
    { label: 'Total Expenses', value: formatCurrency(expenses, currency), icon: TrendingDown, color: 'bg-error', textColor: 'text-error' },
    { label: 'Net Balance', value: formatCurrency(balance, currency), icon: Wallet, color: 'bg-primary', textColor: 'text-primary' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">Reports</h1>
          <p className="text-on-surface-variant mt-1">Analyze your financial data and export reports</p>
        </div>
        <div className="flex items-center gap-3">
          <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-auto" />
          <Button onClick={handleDownload}>
            <Download size={18} />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-5">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl ${s.color} flex items-center justify-center`}>
                  <Icon size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-on-surface-variant">{s.label}</p>
                  <p className={`text-2xl font-bold ${s.textColor}`}>{s.value}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <h3 className="text-lg font-semibold text-on-surface mb-1">Expense Distribution</h3>
          <p className="text-sm text-on-surface-variant mb-4">Spending by category</p>
          {categoryData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-on-surface-variant text-sm">No expense data for this month</div>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={(e) => `${e.name}`}>
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#737686'} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => formatCurrency(Number(v), currency)} contentStyle={{ background: '#0b1c30', border: 'none', borderRadius: '0.5rem', color: '#f8f9ff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card className="p-5">
          <h3 className="text-lg font-semibold text-on-surface mb-1">Daily Activity</h3>
          <p className="text-sm text-on-surface-variant mb-4">Income vs expenses per day</p>
          {dailyData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-on-surface-variant text-sm">No activity this month</div>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#c3c6d7" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#434655' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#434655' }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(v) => formatCurrency(Number(v), currency)} contentStyle={{ background: '#0b1c30', border: 'none', borderRadius: '0.5rem', color: '#f8f9ff' }} />
                  <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
                  <Bar dataKey="income" fill="#006c49" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" fill="#004ac6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="text-lg font-semibold text-on-surface mb-1">6-Month Trend</h3>
        <p className="text-sm text-on-surface-variant mb-4">Cumulative balance and monthly expenses</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#c3c6d7" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#434655' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#434655' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => formatCurrency(Number(v), currency)} contentStyle={{ background: '#0b1c30', border: 'none', borderRadius: '0.5rem', color: '#f8f9ff' }} />
              <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
              <Line type="monotone" dataKey="balance" stroke="#004ac6" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="expenses" stroke="#ba1a1a" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
