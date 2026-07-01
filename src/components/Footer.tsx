import { Link } from 'react-router-dom';
import { Leaf, Globe, Mail, TreePine } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#edeeef] w-full pt-16 pb-8 border-t border-[#bfc9c1]/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#0f5238] flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-[#0f5238]">EcoTrack</span>
            </div>
            <p className="text-[#404943] text-sm leading-relaxed mb-5">
              Data-driven stewardship for a sustainable future. Empowering individuals to lead the climate transition.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center hover:text-[#0f5238] transition-all hover:-translate-y-0.5"
                aria-label="Website"
              >
                <Globe className="w-4 h-4 text-[#707973]" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center hover:text-[#0f5238] transition-all hover:-translate-y-0.5"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 text-[#707973]" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center hover:text-[#0f5238] transition-all hover:-translate-y-0.5"
                aria-label="Environment"
              >
                <TreePine className="w-4 h-4 text-[#707973]" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-bold text-[#191c1d] uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2.5">
              {['Calculator', 'Dashboard', 'Eco Tips', 'API Access', 'Mobile App'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-[#404943] text-sm hover:text-[#00734d] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold text-[#191c1d] uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {['Carbon Methodology', 'Help Center', 'Climate Blog', 'Community', 'Sustainability Reports'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-[#404943] text-sm hover:text-[#00734d] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold text-[#191c1d] uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Settings', 'About Us'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-[#404943] text-sm hover:text-[#00734d] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#bfc9c1]/30 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[#707973] text-sm">© 2024 EcoTrack. Data-driven stewardship for a sustainable future.</p>
          <p className="text-[#707973] text-xs">Built with care for our planet 🌱</p>
        </div>
      </div>
    </footer>
  );
}
