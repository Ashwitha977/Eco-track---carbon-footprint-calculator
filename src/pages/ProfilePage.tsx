import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Settings, Bell, Moon, Globe, Award, Target,
  TrendingDown, Calendar, FileText, Trash2, Edit3, Camera,
  CheckCircle, Star, Flame, ChevronRight, BarChart3,
} from 'lucide-react';
import { getSavedReports } from '@/utils/carbonCalculator';
import { cn } from '@/lib/utils';

const BADGES = [
  { id: '1', name: 'First Step', icon: Star, desc: 'Completed first calculation', earned: true },
  { id: '2', name: '7-Day Streak', icon: Flame, desc: 'Logged for 7 consecutive days', earned: true },
  { id: '3', name: 'Green Champion', icon: Award, desc: 'Reduced footprint by 20%', earned: false },
  { id: '4', name: 'Tree Planter', icon: Target, desc: 'Offset 12 trees worth of CO₂', earned: false },
];

export default function ProfilePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('en');
  const [editingName, setEditingName] = useState(false);
  const [name, setName] = useState('Alex Chen');

  const reports = getSavedReports();

  const handleDarkMode = (val: boolean) => {
    setDarkMode(val);
    document.documentElement.classList.toggle('dark', val);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-20 pb-16 px-4 md:px-12">
      <div className="max-w-5xl mx-auto mt-8 space-y-6">
        {/* Profile Card */}
        <div className="glass-card rounded-3xl p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 rounded-full bg-[#2d6a4f] flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                {name.charAt(0)}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#f3f4f5] transition-colors border border-[#edeeef]">
                <Camera className="w-4 h-4 text-[#404943]" />
              </button>
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                {editingName ? (
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => setEditingName(false)}
                    autoFocus
                    className="text-2xl font-bold text-[#191c1d] bg-transparent border-b-2 border-[#0f5238] outline-none"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-[#191c1d]">{name}</h2>
                )}
                <button
                  onClick={() => setEditingName(!editingName)}
                  className="text-[#707973] hover:text-[#0f5238] transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[#707973] text-sm mb-4">Member since January 2024</p>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <div className="flex items-center gap-2 bg-[#92f7c3]/30 px-4 py-2 rounded-full">
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span className="text-sm font-semibold text-[#191c1d]">14 day streak</span>
                </div>
                <div className="flex items-center gap-2 bg-[#b9ecee]/30 px-4 py-2 rounded-full">
                  <BarChart3 className="w-4 h-4 text-[#1c4f51]" />
                  <span className="text-sm font-semibold text-[#191c1d]">{reports.length} reports</span>
                </div>
                <div className="flex items-center gap-2 bg-[#f3f4f5] px-4 py-2 rounded-full">
                  <TrendingDown className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-semibold text-[#191c1d]">-12% this month</span>
                </div>
              </div>
            </div>

            <Link
              to="/calculator"
              className="flex items-center gap-2 px-5 py-3 bg-[#0f5238] text-white rounded-full text-sm font-semibold hover:bg-[#0d4530] transition-colors"
            >
              New Calculation
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Badges */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold text-[#191c1d] mb-5 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#0f5238]" />
              Achievements
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {BADGES.map(({ id, name, icon: Icon, desc, earned }) => (
                <div
                  key={id}
                  className={cn(
                    'p-4 rounded-2xl text-center transition-all',
                    earned ? 'bg-[#92f7c3]/30 border border-[#75daa8]/50' : 'bg-[#f3f4f5] opacity-50'
                  )}
                >
                  <div className={cn(
                    'w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center',
                    earned ? 'bg-[#2d6a4f]' : 'bg-[#edeeef]'
                  )}>
                    <Icon className={cn('w-5 h-5', earned ? 'text-white' : 'text-[#707973]')} />
                  </div>
                  <div className="text-xs font-bold text-[#191c1d]">{name}</div>
                  <div className="text-xs text-[#707973] mt-0.5">{desc}</div>
                  {earned && <CheckCircle className="w-3 h-3 text-green-500 mx-auto mt-1.5" />}
                </div>
              ))}
            </div>
          </div>

          {/* Goals */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold text-[#191c1d] mb-5 flex items-center gap-2">
              <Target className="w-5 h-5 text-[#0f5238]" />
              Goals
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Reduce monthly footprint', current: 68, target: 500, unit: 'kg/mo', color: '#0f5238' },
                { label: 'Use public transport', current: 3, target: 5, unit: 'days/wk', color: '#006c48' },
                { label: 'Reduce plastic use', current: 70, target: 100, unit: '% achieved', color: '#1c4f51' },
              ].map(({ label, current, target, unit, color }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-[#404943] font-medium">{label}</span>
                    <span className="text-[#707973]">{current}/{target} {unit}</span>
                  </div>
                  <div className="h-2.5 bg-[#edeeef] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, (current / target) * 100)}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Reports */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold text-[#191c1d] mb-5 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#0f5238]" />
              Saved Reports
              <span className="ml-auto text-xs bg-[#edeeef] px-2 py-1 rounded-full text-[#707973]">{reports.length}</span>
            </h3>
            {reports.length === 0 ? (
              <div className="text-center py-8">
                <BarChart3 className="w-10 h-10 text-[#bfc9c1] mx-auto mb-3" />
                <p className="text-sm text-[#707973]">No reports yet</p>
                <Link to="/calculator" className="text-xs text-[#0f5238] font-semibold mt-1 hover:underline block">
                  Run your first calculation →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {reports.slice(0, 4).map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-3 rounded-xl bg-[#f3f4f5] hover:bg-[#edeeef] transition-colors">
                    <div>
                      <div className="text-sm font-semibold text-[#191c1d]">
                        {report.result.totalCarbon} kg CO₂e
                        <span className={cn(
                          'ml-2 text-xs px-2 py-0.5 rounded-full',
                          report.result.status === 'Low' ? 'bg-green-100 text-green-700' :
                          report.result.status === 'Moderate' ? 'bg-amber-100 text-amber-700' :
                          'bg-red-100 text-red-700'
                        )}>
                          {report.result.status}
                        </span>
                      </div>
                      <div className="text-xs text-[#707973] mt-0.5 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(report.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>
                    <Link
                      to="/dashboard"
                      state={{ result: report.result }}
                      className="text-xs text-[#0f5238] font-semibold hover:underline"
                    >
                      View →
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Settings */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold text-[#191c1d] mb-5 flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#0f5238]" />
              Settings
            </h3>
            <div className="space-y-5">
              {/* Dark mode */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Moon className="w-5 h-5 text-[#707973]" />
                  <div>
                    <div className="text-sm font-medium text-[#191c1d]">Dark Mode</div>
                    <div className="text-xs text-[#707973]">Toggle dark theme</div>
                  </div>
                </div>
                <button
                  onClick={() => handleDarkMode(!darkMode)}
                  className={cn(
                    'w-12 h-6 rounded-full transition-colors relative',
                    darkMode ? 'bg-[#0f5238]' : 'bg-[#bfc9c1]'
                  )}
                >
                  <div className={cn(
                    'w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow',
                    darkMode ? 'left-[26px]' : 'left-0.5'
                  )} />
                </button>
              </div>

              {/* Notifications */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-[#707973]" />
                  <div>
                    <div className="text-sm font-medium text-[#191c1d]">Notifications</div>
                    <div className="text-xs text-[#707973]">Weekly reminders</div>
                  </div>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={cn(
                    'w-12 h-6 rounded-full transition-colors relative',
                    notifications ? 'bg-[#0f5238]' : 'bg-[#bfc9c1]'
                  )}
                >
                  <div className={cn(
                    'w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow',
                    notifications ? 'left-[26px]' : 'left-0.5'
                  )} />
                </button>
              </div>

              {/* Language */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-[#707973]" />
                  <div>
                    <div className="text-sm font-medium text-[#191c1d]">Language</div>
                    <div className="text-xs text-[#707973]">App language</div>
                  </div>
                </div>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-[#f3f4f5] border-none rounded-lg text-sm text-[#191c1d] px-3 py-1.5 focus:ring-2 focus:ring-[#0f5238]/20"
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                </select>
              </div>

              <div className="pt-2 border-t border-[#edeeef]">
                <button className="flex items-center gap-2 text-red-500 text-sm font-medium hover:text-red-600 transition-colors">
                  <Trash2 className="w-4 h-4" />
                  Clear All Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
