import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LandingPage from '@/pages/LandingPage';
import CalculatorPage from '@/pages/CalculatorPage';
import DashboardPage from '@/pages/DashboardPage';
import TipsPage from '@/pages/TipsPage';
import ProfilePage from '@/pages/ProfilePage';
import AboutPage from '@/pages/AboutPage';
import NotFoundPage from '@/pages/NotFoundPage';
import './App.css';

function AppLayout() {
  const location = useLocation();
  const knownPaths = ['/', '/calculator', '/dashboard', '/tips', '/profile', '/about'];
  const isKnown = knownPaths.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {isKnown && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {isKnown && <Footer />}
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
