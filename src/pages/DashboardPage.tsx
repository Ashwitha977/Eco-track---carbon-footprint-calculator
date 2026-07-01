import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  Download, Share2, RefreshCw, TrendingDown, TreePine, Car,
  Zap, Utensils, Droplets, Recycle, ShoppingBag, Award, ArrowUpRight,
  Leaf,
} from 'lucide-react';
import { CarbonResult, MonthlyData } from '@/types';
import { getLatestReport, generateMonthlyTrend, getNationalAverage, getTreesNeeded } from '@/utils/carbonCalculator';
import { cn } from '@/lib/utils';

const CATEGORY_CONFIG = [
  { key: 'transportation', label: 'Transport', icon: Car, color: '#0f5238' },
  { key: 'electricity', label: 'Energy', icon: Zap, color: '#2d6a4f' },
  { key: 'food', label: 'Food', icon: Utensils, color: '#006c48' },
  { key: 'water', label: 'Water', icon: Droplets, color: '#1c4f51' },
  { key: 'waste', label: 'Waste', icon: Recycle, color: '#366769' },
  { key: 'shopping', label: 'Shopping', icon: ShoppingBag, color: '#75daa8' },
];

const PIE_COLORS = ['#0f5238', '#2d6a4f', '#006c48', '#1c4f51', '#366769', '#75daa8'];

function CircularProgress({ score }: { score: number }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-36 h-36">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#edeeef" strokeWidth="12" />
        <circle
          cx="60" cy="60" r={radius}
          fill="none"
          stroke="#006c48"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.2s ease-in-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-[#191c1d]">{score}</span>
        <span className="text-xs text-[#707973]">/100</span>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colorMap: Record<string, string> = {
    Low: 'bg-green-100 text-green-700 border border-green-200',
    Moderate: 'bg-[#92f7c3] text-[#00734d] border border-[#75daa8]',
    High: 'bg-red-100 text-red-700 border border-red-200',
  };
  return (
    <span className={cn('px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider', colorMap[status] || colorMap['Moderate'])}>
      {status}
    </span>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-xl p-3 text-xs border border-white/50 shadow-lg">
        <p className="font-semibold text-[#191c1d] mb-1">{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.dataKey} style={{ color: entry.color }}>
            {entry.name}: {entry.value} kg
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export default function DashboardPage() {
  const location = useLocation();
  const [result, setResult] = useState<CarbonResult | null>(null);
  const [trendData, setTrendData] = useState<MonthlyData[]>([]);

  useEffect(() => {
    const fromState = location.state?.result as CarbonResult;
    if (fromState) {
      setResult(fromState);
      setTrendData(generateMonthlyTrend(fromState.totalCarbon));
    } else {
      const saved = getLatestReport();
      if (saved) {
        setResult(saved.result);
        setTrendData(generateMonthlyTrend(saved.result.totalCarbon));
      } else {
        // Default demo data
        const demo: CarbonResult = {
          totalCarbon: 640,
          transportation: 280,
          electricity: 180,
          food: 140,
          water: 15,
          waste: 15,
          shopping: 10,
          score: 68,
          status: 'Moderate',
        };
        setResult(demo);
        setTrendData(generateMonthlyTrend(demo.totalCarbon));
      }
    }
  }, [location.state]);

  if (!result) return null;

  const nationalAvg = getNationalAverage();
  const trees = getTreesNeeded(result.totalCarbon);

  const pieData = CATEGORY_CONFIG.map(({ key, label }) => ({
    name: label,
    value: result[key as keyof CarbonResult] as number,
  }));

  const handleDownload = () => {
    const data = JSON.stringify({ result, date: new Date().toISOString() }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ecotrack-report.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: 'My EcoTrack Carbon Footprint',
        text: `My carbon footprint is ${result.totalCarbon} kg CO₂e/month (${result.status}). Eco Score: ${result.score}/100`,
      });
    } else {
      navigator.clipboard.writeText(
        `My carbon footprint is ${result.totalCarbon} kg CO₂e/month. Eco Score: ${result.score}/100 - EcoTrack`
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-20 pb-16 px-4 md:px-12">
      <div className="max-w-7xl mx-auto mt-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-[#191c1d]">Environmental Impact</h1>
            <p className="text-[#404943] text-lg mt-1">Real-time breakdown of your ecological footprint.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#edeeef] rounded-xl text-sm font-medium text-[#404943] hover:bg-[#f3f4f5] transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              Download Report
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#edeeef] rounded-xl text-sm font-medium text-[#404943] hover:bg-[#f3f4f5] transition-colors shadow-sm"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>

        {/* Top row cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-5">
          {/* Summary */}
          <div className="md:col-span-5 glass-card rounded-3xl p-7 flex flex-col justify-between min-h-[200px]">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#92f7c3]/40 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-[#006c48]" />
              </div>
              <StatusBadge status={result.status} />
            </div>
            <div>
              <p className="text-sm text-[#707973] mb-1">Total Footprint Summary</p>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold text-[#0f5238]">{result.totalCarbon.toLocaleString()}</span>
                <span className="text-lg text-[#707973] mb-1">kg CO₂e/mo</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#edeeef]">
              <div className="flex -space-x-1.5">
                {['#0f5238', '#006c48'].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white" style={{ backgroundColor: c }}>
                    {['EJ', 'AM'][i]}
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#707973]">
                You're in the top <span className="font-bold text-[#006c48]">15%</span> of EcoTrackers this month.
              </p>
            </div>
          </div>

          {/* Eco Score */}
          <div className="md:col-span-3 glass-card rounded-3xl p-7 flex flex-col items-center justify-center text-center">
            <CircularProgress score={result.score} />
            <h3 className="text-lg font-bold text-[#191c1d] mt-4">Eco Score</h3>
            <p className="text-xs text-[#707973] mt-1">
              {result.score > 50 ? `+${Math.round((result.score - 50) / 50 * 4)}% vs last month` : 'Room to improve!'}
            </p>
          </div>

          {/* Offset insight */}
          <div className="md:col-span-4 glass-card rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-8">
              <TreePine className="w-32 h-32 text-[#0f5238]/10" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#191c1d] mb-2">Offset Insight</h3>
              <p className="text-sm text-[#404943]">
                You need to plant <strong className="text-[#0f5238]">{trees} trees</strong> to offset this month's emissions.
              </p>
            </div>
            <a
              href="https://onetreeplanted.org"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full bg-[#00734d] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#0f5238] transition-colors flex items-center justify-center gap-2"
            >
              <TreePine className="w-4 h-4" />
              Plant Trees Now
            </a>
          </div>
        </div>

        {/* Category Breakdown + Trend */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-5">
          {/* Bar chart */}
          <div className="md:col-span-7 glass-card rounded-3xl p-7">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-[#191c1d]">Category Breakdown</h3>
              <button className="text-[#0f5238] text-xs font-semibold hover:underline">View All</button>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={CATEGORY_CONFIG.map(({ key, label, color }) => ({
                name: label,
                value: result[key as keyof CarbonResult] as number,
                fill: color,
              }))} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#edeeef" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#707973' }} />
                <YAxis tick={{ fontSize: 11, fill: '#707973' }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {CATEGORY_CONFIG.map(({ color }, index) => (
                    <Cell key={index} fill={color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Trend */}
          <div className="md:col-span-5 glass-card rounded-3xl p-7">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-[#191c1d]">Monthly Trend</h3>
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#0f5238]" />
                <span className="w-2 h-2 rounded-full bg-[#edeeef]" />
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#edeeef" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#707973' }} />
                <YAxis tick={{ fontSize: 11, fill: '#707973' }} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="total" stroke="#0f5238" strokeWidth={2.5} dot={{ fill: '#0f5238', r: 4 }} name="Total" />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-xs text-[#707973] italic mt-3">
              "Trend: {trendData.length > 1 && trendData[0].total > trendData[trendData.length - 1].total ? '-' : '+'}
              {Math.abs(Math.round(((trendData[trendData.length - 1]?.total || 0) - (trendData[0]?.total || 0)) / (trendData[0]?.total || 1) * 100))}% overall change over {trendData.length} months."
            </p>
          </div>
        </div>

        {/* Pie chart + Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-5">
          {/* Pie */}
          <div className="md:col-span-5 glass-card rounded-3xl p-7">
            <h3 className="text-lg font-bold text-[#191c1d] mb-4">Emissions Breakdown</h3>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={2} dataKey="value">
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => [`${val} kg`, '']} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {pieData.map(({ name, value }, i) => (
                  <div key={name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                      <span className="text-[#404943]">{name}</span>
                    </div>
                    <span className="font-semibold text-[#191c1d]">{value}kg</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Comparison */}
          <div className="md:col-span-7 glass-card rounded-3xl p-7">
            <h3 className="text-lg font-bold text-[#191c1d] mb-5">Comparison</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-[#404943] font-medium">Your Footprint</span>
                  <span className="font-bold text-[#0f5238]">{result.totalCarbon} kg/mo</span>
                </div>
                <div className="h-3 bg-[#edeeef] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0f5238] rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min(100, (result.totalCarbon / (nationalAvg * 1.5)) * 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-[#404943] font-medium">National Average</span>
                  <span className="font-bold text-[#707973]">{nationalAvg} kg/mo</span>
                </div>
                <div className="h-3 bg-[#edeeef] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#707973]/40 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min(100, (nationalAvg / (nationalAvg * 1.5)) * 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-[#404943] font-medium">Climate Target (Paris)</span>
                  <span className="font-bold text-green-600">167 kg/mo</span>
                </div>
                <div className="h-3 bg-[#edeeef] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-400 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min(100, (167 / (nationalAvg * 1.5)) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 p-4 bg-[#f3f4f5] rounded-2xl">
              <div className="flex items-center gap-2 mb-1">
                <TrendingDown className="w-4 h-4 text-[#0f5238]" />
                <span className="text-sm font-semibold text-[#191c1d]">
                  {result.totalCarbon < nationalAvg
                    ? `You emit ${Math.round(((nationalAvg - result.totalCarbon) / nationalAvg) * 100)}% less than average!`
                    : `${Math.round(((result.totalCarbon - nationalAvg) / nationalAvg) * 100)}% above national average`
                  }
                </span>
              </div>
              <p className="text-xs text-[#707973]">Trees needed to offset: <strong>{trees}</strong> per month</p>
            </div>
          </div>
        </div>

        {/* Category detail cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-5">
          {CATEGORY_CONFIG.map(({ key, label, icon: Icon, color }) => {
            const val = result[key as keyof CarbonResult] as number;
            const pct = result.totalCarbon > 0 ? Math.round((val / result.totalCarbon) * 100) : 0;
            return (
              <div key={key} className="glass-card rounded-2xl p-4 text-center hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="text-xl font-bold text-[#191c1d]">{val}</div>
                <div className="text-xs text-[#707973] mt-0.5">kg/mo</div>
                <div className="text-xs font-semibold mt-1" style={{ color }}>{pct}%</div>
                <div className="text-xs text-[#707973] mt-0.5">{label}</div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="bg-[#2d6a4f] rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <RefreshCw className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Time for a check-in?</h3>
              <p className="text-[#a8e7c5] text-sm mt-0.5">Update your habits to see how your score changed this week.</p>
            </div>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link
              to="/tips"
              className="flex items-center gap-2 px-5 py-3 bg-white/10 text-white rounded-full text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              <Award className="w-4 h-4" />
              View Tips
            </Link>
            <Link
              to="/calculator"
              className="flex items-center gap-2 px-6 py-3 bg-white text-[#0f5238] rounded-full text-sm font-bold hover:bg-[#92f7c3] transition-colors"
            >
              Recalculate Now
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
