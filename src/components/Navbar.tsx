import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Calculator', href: '/calculator' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Tips', href: '/tips' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-white/30 shadow-sm shadow-green-900/5">
      <nav className="flex justify-between items-center h-16 px-4 md:px-12 max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#0f5238] flex items-center justify-center">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-[#0f5238]">EcoTrack</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'text-sm font-medium transition-colors relative py-1',
                location.pathname === link.href
                  ? 'text-[#0f5238] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#0f5238] after:rounded-full'
                  : 'text-[#404943] hover:text-[#0f5238]'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button className="hidden md:flex w-9 h-9 items-center justify-center rounded-full hover:bg-[#edeeef] transition-colors">
            <Search className="w-4 h-4 text-[#404943]" />
          </button>
          <Link
            to="/profile"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-[#0f5238] hover:bg-[#f3f4f5] transition-colors"
          >
            <User className="w-4 h-4" />
            Profile
          </Link>
          <Link
            to="/calculator"
            className="hidden md:flex bg-[#0f5238] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#0d4530] transition-all active:scale-95"
          >
            Get Started
          </Link>
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#edeeef] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5 text-[#0f5238]" /> : <Menu className="w-5 h-5 text-[#0f5238]" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[#edeeef] px-4 py-4 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                location.pathname === link.href
                  ? 'bg-[#f3f4f5] text-[#0f5238] font-semibold'
                  : 'text-[#404943] hover:bg-[#f3f4f5] hover:text-[#0f5238]'
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-[#edeeef] flex gap-2">
            <Link
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl text-sm font-medium text-[#0f5238] border border-[#0f5238] hover:bg-[#f3f4f5] transition-colors"
            >
              Profile
            </Link>
            <Link
              to="/calculator"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center bg-[#0f5238] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#0d4530] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
