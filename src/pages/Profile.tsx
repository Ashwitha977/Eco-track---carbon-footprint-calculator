import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import { User, Mail, Lock, Moon, Sun, LogOut, Bell, Globe, Shield } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const { user, updateProfile, changePassword, logout } = useAuth();
  const { darkMode, toggleDarkMode, currency, setCurrency } = useSettings();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleProfile = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!email) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email';
    setErrors(e);
    if (Object.keys(e).length === 0) updateProfile({ name: name.trim(), email });
  };

  const handlePassword = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!currentPw) e.currentPw = 'Current password is required';
    if (!newPw) e.newPw = 'New password is required';
    else if (newPw.length < 6) e.newPw = 'At least 6 characters';
    if (newPw !== confirmPw) e.confirmPw = 'Passwords do not match';
    setErrors(e);
    if (Object.keys(e).length === 0) {
      const ok = changePassword(currentPw, newPw);
      if (ok) {
        setCurrentPw('');
        setNewPw('');
        setConfirmPw('');
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">Profile</h1>
        <p className="text-on-surface-variant mt-1">Manage your account settings and preferences</p>
      </div>

      {/* Profile header */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-on-primary text-2xl font-bold">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-xl font-semibold text-on-surface">{user?.name}</h2>
            <p className="text-sm text-on-surface-variant">{user?.email}</p>
            <p className="text-xs text-on-surface-variant mt-2">
              Member since {user ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''}
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Profile info */}
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-5">
            <User size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-on-surface">Personal Information</h3>
          </div>
          <form onSubmit={handleProfile} className="space-y-4">
            <Input
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
              icon={<User size={18} />}
            />
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              icon={<Mail size={18} />}
            />
            <Button type="submit" className="w-full">Save Changes</Button>
          </form>
        </Card>

        {/* Change password */}
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-5">
            <Lock size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-on-surface">Change Password</h3>
          </div>
          <form onSubmit={handlePassword} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              error={errors.currentPw}
              icon={<Lock size={18} />}
            />
            <Input
              label="New Password"
              type="password"
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              error={errors.newPw}
              icon={<Lock size={18} />}
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              error={errors.confirmPw}
              icon={<Lock size={18} />}
            />
            <Button type="submit" className="w-full">Update Password</Button>
          </form>
        </Card>
      </div>

      {/* Preferences */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-5">
          <Shield size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-on-surface">Preferences</h3>
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between p-4 rounded-lg hover:bg-surface-container-low transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                {darkMode ? <Moon size={20} className="text-primary" /> : <Sun size={20} className="text-primary" />}
              </div>
              <div>
                <p className="text-sm font-medium text-on-surface">Dark Mode</p>
                <p className="text-xs text-on-surface-variant">Toggle dark theme appearance</p>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              role="switch"
              aria-checked={darkMode}
              className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-primary' : 'bg-outline-variant'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : ''}`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg hover:bg-surface-container-low transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                <Globe size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-on-surface">Currency</p>
                <p className="text-xs text-on-surface-variant">Choose your preferred currency</p>
              </div>
            </div>
            <Select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-32">
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </Select>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg hover:bg-surface-container-low transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                <Bell size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-on-surface">Notifications</p>
                <p className="text-xs text-on-surface-variant">Budget alerts and reminders</p>
              </div>
            </div>
            <button
              role="switch"
              aria-checked={true}
              className="relative w-12 h-6 rounded-full bg-primary"
            >
              <span className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform translate-x-6" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
