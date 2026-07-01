import { useState, useMemo } from 'react';
import { Search, Heart, SortAsc, Bus, Lightbulb, Salad, Droplets, Thermometer, Recycle, ShowerHead, ShoppingBag, Bike, Sun, GlassWater, UtensilsCrossed, CheckCircle, TrendingDown, DollarSign } from 'lucide-react';
import { ECO_TIPS } from '@/data/ecoTips';
import { EcoTip } from '@/types';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, any> = {
  Bus, Lightbulb, Salad, Droplets, Thermometer, Recycle,
  ShowerHead, ShoppingBag, Bike, Sun, GlassWater, UtensilsCrossed,
};

const CATEGORIES = ['All', 'Transport', 'Energy', 'Food', 'Water', 'Waste', 'Shopping', 'Lifestyle'];

const DIFFICULTY_COLOR: Record<string, string> = {
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-red-100 text-red-700',
};

function TipCard({ tip, favorited, onFavorite, onAddPlan, inPlan }: {
  tip: EcoTip;
  favorited: boolean;
  onFavorite: () => void;
  onAddPlan: () => void;
  inPlan: boolean;
}) {
  const Icon = ICON_MAP[tip.icon] || Recycle;

  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col group hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-between items-start mb-5">
        <div className="w-12 h-12 rounded-xl bg-[#92f7c3]/40 flex items-center justify-center">
          <Icon className="w-6 h-6 text-[#00734d]" />
        </div>
        <div className="flex items-center gap-2">
          <span className={cn('px-3 py-1 rounded-full text-xs font-semibold', DIFFICULTY_COLOR[tip.difficulty])}>
            {tip.difficulty.toUpperCase()}
          </span>
          <button
            onClick={onFavorite}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#f3f4f5] transition-colors"
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={cn('w-4 h-4 transition-colors', favorited ? 'fill-red-500 text-red-500' : 'text-[#bfc9c1]')} />
          </button>
        </div>
      </div>

      <span className="text-xs font-bold text-[#707973] uppercase tracking-wider mb-1">{tip.category}</span>
      <h3 className="text-lg font-bold text-[#0f5238] mb-2">{tip.title}</h3>
      <p className="text-sm text-[#404943] leading-relaxed flex-1 mb-5">{tip.description}</p>

      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#edeeef] mb-4">
        <div>
          <div className="flex items-center gap-1 text-xs text-[#707973] uppercase tracking-wider mb-1">
            <TrendingDown className="w-3 h-3" />
            Impact
          </div>
          <span className="font-bold text-[#00734d] text-base">-{tip.impactKg}kg/yr</span>
        </div>
        <div>
          <div className="flex items-center gap-1 text-xs text-[#707973] uppercase tracking-wider mb-1">
            <DollarSign className="w-3 h-3" />
            Savings
          </div>
          <span className="font-bold text-[#0f5238] text-base">${tip.annualSavings}/yr</span>
        </div>
      </div>

      <button
        onClick={onAddPlan}
        className={cn(
          'w-full py-3 rounded-xl text-sm font-semibold transition-all',
          inPlan
            ? 'bg-[#0f5238] text-white'
            : 'border border-[#0f5238] text-[#0f5238] hover:bg-[#0f5238] hover:text-white'
        )}
      >
        {inPlan ? (
          <span className="flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Added to Plan
          </span>
        ) : 'Add to My Plan'}
      </button>
    </div>
  );
}

export default function TipsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'impact' | 'savings' | 'difficulty'>('impact');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [plan, setPlan] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let tips = [...ECO_TIPS];

    if (search) {
      const q = search.toLowerCase();
      tips = tips.filter((t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }

    if (activeCategory !== 'All') {
      tips = tips.filter((t) => t.category === activeCategory);
    }

    tips.sort((a, b) => {
      if (sortBy === 'impact') return b.impactKg - a.impactKg;
      if (sortBy === 'savings') return b.annualSavings - a.annualSavings;
      const diffOrder = { Easy: 0, Medium: 1, Hard: 2 };
      return diffOrder[a.difficulty] - diffOrder[b.difficulty];
    });

    return tips;
  }, [search, activeCategory, sortBy]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const togglePlan = (id: string) => {
    setPlan((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const totalImpact = [...plan].reduce((sum, id) => {
    const tip = ECO_TIPS.find((t) => t.id === id);
    return sum + (tip?.impactKg || 0);
  }, 0);

  const totalSavings = [...plan].reduce((sum, id) => {
    const tip = ECO_TIPS.find((t) => t.id === id);
    return sum + (tip?.annualSavings || 0);
  }, 0);

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-20 pb-16 px-4 md:px-12">
      <div className="max-w-7xl mx-auto mt-8">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-[#0f5238] mb-3">Personalized Tips</h1>
          <p className="text-[#404943] text-lg max-w-2xl">
            Small changes lead to significant impact. We've curated the most effective ways to reduce your carbon footprint while saving money.
          </p>
        </header>

        {/* Plan summary bar */}
        {plan.size > 0 && (
          <div className="glass-card rounded-2xl p-4 mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#0f5238] text-white flex items-center justify-center text-sm font-bold">{plan.size}</div>
              <span className="text-sm font-semibold text-[#191c1d]">tips in your plan</span>
            </div>
            <div className="flex gap-6 text-sm">
              <div>
                <span className="text-[#707973]">Annual impact: </span>
                <span className="font-bold text-[#00734d]">-{totalImpact}kg CO₂</span>
              </div>
              <div>
                <span className="text-[#707973]">Savings: </span>
                <span className="font-bold text-[#0f5238]">${totalSavings}/yr</span>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="glass-card p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#707973]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tips..."
              className="w-full h-11 bg-[#f3f4f5] border-none rounded-full pl-10 pr-4 text-sm text-[#191c1d] focus:ring-2 focus:ring-[#0f5238]/20 transition-all"
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 flex-1 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-semibold transition-all',
                  activeCategory === cat
                    ? 'bg-[#2d6a4f] text-white'
                    : 'bg-[#edeeef] text-[#404943] hover:bg-[#92f7c3]/40 hover:text-[#00734d]'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <SortAsc className="w-4 h-4 text-[#707973]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent border-none text-sm font-medium text-[#0f5238] focus:ring-0 cursor-pointer"
            >
              <option value="impact">Impact (High to Low)</option>
              <option value="savings">Savings ($)</option>
              <option value="difficulty">Difficulty</option>
            </select>
          </div>
        </div>

        {/* Tips Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-[#bfc9c1] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[#404943]">No tips found</h3>
            <p className="text-sm text-[#707973] mt-1">Try a different search term or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {filtered.map((tip) => (
              <TipCard
                key={tip.id}
                tip={tip}
                favorited={favorites.has(tip.id)}
                inPlan={plan.has(tip.id)}
                onFavorite={() => toggleFavorite(tip.id)}
                onAddPlan={() => togglePlan(tip.id)}
              />
            ))}
          </div>
        )}

        {/* Impact section */}
        <section>
          <div className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <span className="text-xs font-bold text-[#00734d] uppercase tracking-widest mb-2">Live Outlook</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0f5238] mb-4">Your Potential Impact</h2>
              <p className="text-[#404943] text-base leading-relaxed mb-8">
                By adopting all recommended "Easy" and "Medium" tips, you could reduce your annual emissions by up to{' '}
                <strong className="text-[#191c1d]">1.2 tons</strong> and save approximately{' '}
                <strong className="text-[#191c1d]">$1,350</strong>.
              </p>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-[#404943]">Current Footprint</span>
                    <span className="font-semibold text-[#191c1d]">8.5 Tons/yr</span>
                  </div>
                  <div className="h-3 bg-[#edeeef] rounded-full overflow-hidden">
                    <div className="h-full bg-[#0f5238] rounded-full w-[85%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-[#404943]">Target Footprint</span>
                    <span className="font-semibold text-[#191c1d]">7.3 Tons/yr</span>
                  </div>
                  <div className="h-3 bg-[#edeeef] rounded-full overflow-hidden">
                    <div className="h-full bg-[#75daa8] rounded-full w-[73%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-64 lg:h-auto min-h-[300px]">
              <img
                src="https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Forest"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/80 to-transparent lg:bg-gradient-to-l" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
