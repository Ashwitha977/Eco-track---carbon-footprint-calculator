import { Link } from 'react-router-dom';
import { Leaf, Home, Calculator } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-[#92f7c3]/30 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Leaf className="w-10 h-10 text-[#0f5238]" />
        </div>
        <h1 className="text-7xl font-bold text-[#0f5238] mb-2">404</h1>
        <h2 className="text-2xl font-bold text-[#191c1d] mb-3">Page not found</h2>
        <p className="text-[#404943] mb-8 leading-relaxed">
          Looks like this page wandered off into the forest. Let's get you back on the green path.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 bg-[#0f5238] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#0d4530] transition-colors"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            to="/calculator"
            className="flex items-center justify-center gap-2 border border-[#0f5238] text-[#0f5238] px-6 py-3 rounded-full font-semibold hover:bg-[#f3f4f5] transition-colors"
          >
            <Calculator className="w-4 h-4" />
            Try Calculator
          </Link>
        </div>
      </div>
    </div>
  );
}
