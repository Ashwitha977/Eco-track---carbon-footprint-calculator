import { Link } from 'react-router-dom';
import {
  Wallet, TrendingUp, PieChart, Target, Shield, Smartphone, ArrowRight,
  Star, Check, BarChart3, Bell, Zap
} from 'lucide-react';
import Button from '../components/Button';

const features = [
  { icon: PieChart, title: 'Smart Categorization', desc: 'Automatically organize expenses into intuitive categories with custom tags and labels.' },
  { icon: BarChart3, title: 'Visual Analytics', desc: 'Beautiful charts and graphs that make understanding your spending patterns effortless.' },
  { icon: Target, title: 'Budget Goals', desc: 'Set monthly budgets per category and track progress with real-time visual indicators.' },
  { icon: Bell, title: 'Smart Alerts', desc: 'Get notified when you approach budget limits or when unusual spending is detected.' },
  { icon: Shield, title: 'Bank-grade Security', desc: 'Your financial data is encrypted and stored securely. Privacy is our top priority.' },
  { icon: Smartphone, title: 'Cross-platform Sync', desc: 'Access your finances anywhere. Seamless experience across all your devices.' },
];

const benefits = [
  { stat: '87%', label: 'of users report better spending habits within 30 days' },
  { stat: '2.4x', label: 'average increase in monthly savings after 3 months' },
  { stat: '4.9/5', label: 'average user rating across all app stores' },
];

const testimonials = [
  { name: 'Sarah Chen', role: 'Product Designer', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200', text: 'FinTrack completely transformed how I view my finances. I went from living paycheck to paycheck to saving 30% of my income in just 4 months.' },
  { name: 'Marcus Johnson', role: 'Software Engineer', avatar: 'https://images.pexels.com/photos/220459/pexels-photo-220459.jpeg?auto=compress&cs=tinysrgb&w=200', text: 'The budget tracking features are incredible. Being able to see exactly where my money goes each month has been a game changer for my financial goals.' },
  { name: 'Elena Rodriguez', role: 'Marketing Manager', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200', text: 'Beautiful interface, intuitive design, and actually useful insights. This is the expense tracker I have been looking for years.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Wallet size={20} className="text-on-primary" />
            </div>
            <span className="font-bold text-lg text-on-surface">FinTrack</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-on-surface-variant">
            <a href="#features" className="hover:text-on-surface transition-colors">Features</a>
            <a href="#benefits" className="hover:text-on-surface transition-colors">Benefits</a>
            <a href="#testimonials" className="hover:text-on-surface transition-colors">Testimonials</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-on-surface-variant hover:text-on-surface">Sign In</Link>
            <Link to="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/40 via-background to-secondary-fixed/30" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary-fixed/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary-fixed/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium mb-6">
                <Zap size={14} className="text-primary" />
                Take control of your finances
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-on-surface leading-[1.1] tracking-tight">
                Master your money,<br />
                <span className="text-primary">one expense</span> at a time
              </h1>
              <p className="mt-6 text-lg text-on-surface-variant leading-relaxed max-w-lg">
                FinTrack helps you track expenses, set budgets, and visualize your spending patterns so you can make smarter financial decisions every day.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link to="/register">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Free Today
                    <ArrowRight size={18} />
                  </Button>
                </Link>
                <a href="#features">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">Explore Features</Button>
                </a>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-on-surface-variant">
                <div className="flex items-center gap-2"><Check size={16} className="text-secondary" /> No credit card</div>
                <div className="flex items-center gap-2"><Check size={16} className="text-secondary" /> Free forever</div>
                <div className="flex items-center gap-2"><Check size={16} className="text-secondary" /> Secure</div>
              </div>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="relative bg-surface-container-lowest rounded-2xl border border-outline-variant soft-shadow p-6 max-w-md mx-auto">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-sm text-on-surface-variant">Total Balance</p>
                    <p className="text-3xl font-bold text-on-surface">$12,847.50</p>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp size={22} className="text-primary" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-secondary/10 rounded-lg p-3">
                    <p className="text-xs text-on-surface-variant">Income</p>
                    <p className="text-lg font-semibold text-secondary">$6,050</p>
                  </div>
                  <div className="bg-error/10 rounded-lg p-3">
                    <p className="text-xs text-on-surface-variant">Expenses</p>
                    <p className="text-lg font-semibold text-error">$1,582</p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {[
                    { name: 'Grocery shopping', cat: 'Food & Dining', amt: '-$145.32', color: 'bg-primary' },
                    { name: 'Monthly salary', cat: 'Income', amt: '+$5,200', color: 'bg-secondary' },
                    { name: 'Gas refill', cat: 'Transport', amt: '-$89.50', color: 'bg-tertiary' },
                  ].map((t) => (
                    <div key={t.name} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-surface-container-low transition-colors">
                      <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center`}>
                        <Wallet size={16} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-on-surface truncate">{t.name}</p>
                        <p className="text-xs text-on-surface-variant">{t.cat}</p>
                      </div>
                      <p className={`text-sm font-semibold ${t.amt.startsWith('+') ? 'text-secondary' : 'text-on-surface'}`}>{t.amt}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Features</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-on-surface mb-4">Everything you need to manage money</h2>
            <p className="text-lg text-on-surface-variant">Powerful tools designed to give you complete control over your financial life.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="group bg-surface-container-lowest rounded-xl border border-outline-variant p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon size={24} className="text-primary group-hover:text-on-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-on-surface mb-2">{f.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 lg:py-28 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Benefits</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-on-surface mb-4">Real results, real impact</h2>
            <p className="text-lg text-on-surface-variant">Join thousands who have transformed their financial habits with FinTrack.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.label} className="text-center bg-surface-container-lowest rounded-xl border border-outline-variant p-8">
                <p className="text-5xl font-bold text-primary mb-3">{b.stat}</p>
                <p className="text-sm text-on-surface-variant leading-relaxed">{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-on-surface mb-4">Loved by people like you</h2>
            <p className="text-lg text-on-surface-variant">Don't just take our word for it. Here's what our users have to say.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className="fill-tertiary text-tertiary" />
                  ))}
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3 mt-5 pt-5 border-t border-outline-variant">
                  <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-on-surface">{t.name}</p>
                    <p className="text-xs text-on-surface-variant">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-primary rounded-3xl p-10 sm:p-16 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-on-primary mb-4">Ready to take control?</h2>
              <p className="text-lg text-on-primary/80 mb-8 max-w-xl mx-auto">Start your journey to financial freedom today. It's free, secure, and takes less than a minute.</p>
              <Link to="/register">
                <Button variant="secondary" size="lg">
                  Create Free Account
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                  <Wallet size={20} className="text-on-primary" />
                </div>
                <span className="font-bold text-lg text-on-surface">FinTrack</span>
              </div>
              <p className="text-sm text-on-surface-variant">Your personal finance companion. Track, budget, and grow your wealth with confidence.</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-on-surface mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                <li><a href="#features" className="hover:text-on-surface">Features</a></li>
                <li><a href="#benefits" className="hover:text-on-surface">Benefits</a></li>
                <li><Link to="/register" className="hover:text-on-surface">Get Started</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-on-surface mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                <li><a href="#" className="hover:text-on-surface">About</a></li>
                <li><a href="#" className="hover:text-on-surface">Privacy</a></li>
                <li><a href="#" className="hover:text-on-surface">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-on-surface mb-3">Connect</h4>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                <li><a href="#" className="hover:text-on-surface">Twitter</a></li>
                <li><a href="#" className="hover:text-on-surface">LinkedIn</a></li>
                <li><a href="#" className="hover:text-on-surface">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-outline-variant text-center text-sm text-on-surface-variant">
            © 2026 FinTrack. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
