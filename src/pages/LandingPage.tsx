import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingDown, Users, TreePine, Leaf, ChevronDown, Star, Zap, BarChart3 } from 'lucide-react';

function AnimatedCounter({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 1800;
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-[#0f5238]">
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  );
}

const testimonials = [
  {
    quote: "EcoTrack completely changed my perspective on my daily commute. I didn't realize how small changes could make such a massive impact over a year.",
    name: 'Sarah Jenkins',
    role: 'Urban Planner',
    img: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=80',
  },
  {
    quote: "The data-driven approach is what I love. It feels like a high-performance tool for environmental stewardship, not just another habit tracker.",
    name: 'Mark Aris',
    role: 'Software Engineer',
    img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80',
  },
  {
    quote: "Our whole family uses it now. It's become a fun way for us to compete on who can reduce their footprint the most each month.",
    name: 'Elena Rodriguez',
    role: 'Sustainability Consultant',
    img: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80',
  },
];

const faqs = [
  {
    q: 'How accurate is the carbon calculation?',
    a: 'We utilize the most recent global emission factors from the IPCC and local utility providers to ensure your results are as precise as possible, often within a 95% confidence interval.',
  },
  {
    q: 'Is my data kept private?',
    a: 'Yes, we prioritize your data privacy. Your information is stored locally and is never sold to third parties or transmitted to our servers without your consent.',
  },
  {
    q: 'Do you offer corporate solutions?',
    a: 'Absolutely. We have specialized dashboarding and API integration for teams and organizations looking to track their scope 1, 2, and 3 emissions at scale.',
  },
  {
    q: 'How are eco tips personalized?',
    a: "Tips are generated based on your specific carbon footprint profile. Areas where you score highest get the most targeted recommendations for maximum impact.",
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center px-4 md:px-12 py-24 eco-gradient-bg">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-20 right-[10%] w-[500px] h-[500px] bg-[#92f7c3]/15 blur-[100px] rounded-full" />
          <div className="absolute bottom-20 left-[5%] w-[400px] h-[400px] bg-[#b9ecee]/15 blur-[80px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-[#92f7c3] text-[#00734d] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <Leaf className="w-3.5 h-3.5" />
              Sustainability Reimagined
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-[#191c1d] leading-tight mb-6">
              Measure Your Carbon Footprint.{' '}
              <span className="text-[#0f5238]">Build a Greener Future.</span>
            </h1>
            <p className="text-lg text-[#404943] mb-8 max-w-lg leading-relaxed">
              EcoTrack provides a data-driven path to a sustainable lifestyle. Track emissions, gain insights, and join a global movement of climate-conscious individuals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/calculator"
                className="flex items-center justify-center gap-2 bg-[#0f5238] text-white px-8 py-4 rounded-2xl text-base font-semibold hover:bg-[#0d4530] hover:shadow-lg hover:shadow-[#0f5238]/20 transition-all active:scale-95"
              >
                Calculate My Footprint
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/about"
                className="flex items-center justify-center gap-2 glass-card px-8 py-4 rounded-2xl text-base font-semibold text-[#0f5238] hover:bg-white/60 transition-all"
              >
                Learn More
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 mt-8">
              <div className="flex -space-x-2">
                {[
                  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
                  'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
                  'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={`${src}?auto=compress&cs=tinysrgb&w=40`}
                    alt=""
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm text-[#404943]">
                  <strong className="text-[#191c1d]">85,000+</strong> active users
                </span>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative lg:h-[580px] flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-[#006c48]/10 rounded-full blur-[80px]" />
              <div className="glass-card rounded-[2rem] overflow-hidden shadow-2xl shadow-[#0f5238]/10">
                <img
                  src="https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Sustainable city"
                  className="w-full h-80 object-cover"
                />
                <div className="p-6 grid grid-cols-3 gap-3">
                  {[
                    { label: 'CO₂ Saved', value: '-2.4kg', icon: TrendingDown, color: 'text-green-600' },
                    { label: 'Eco Score', value: '74/100', icon: Zap, color: 'text-amber-500' },
                    { label: 'Trees Eq.', value: '12', icon: TreePine, color: 'text-emerald-600' },
                  ].map(({ label, value, icon: Icon, color }) => (
                    <div key={label} className="bg-[#f3f4f5] rounded-xl p-3 text-center">
                      <Icon className={`w-4 h-4 mx-auto mb-1 ${color}`} />
                      <div className="text-sm font-bold text-[#191c1d]">{value}</div>
                      <div className="text-xs text-[#707973]">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating card */}
              <div className="glass-card absolute -bottom-4 -left-8 p-4 rounded-2xl flex items-center gap-3 shadow-lg hidden md:flex">
                <div className="w-10 h-10 rounded-xl bg-[#92f7c3] flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-[#00734d]" />
                </div>
                <div>
                  <div className="text-xs text-[#707973]">Daily Impact</div>
                  <div className="text-sm font-bold text-[#0f5238]">-2.4kg CO₂e</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#edeeef] py-16 border-y border-[#bfc9c1]/30">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { target: 12482, suffix: '', label: 'Trees Saved Equivalent', icon: TreePine },
              { target: 85000, suffix: '+', label: 'Active Stewards', icon: Users },
              { target: 4200000, suffix: '+', label: 'kg CO₂ Reduced', icon: TrendingDown },
            ].map(({ target, suffix, label, icon: Icon }) => (
              <div key={label} className="glass-card text-center p-8 rounded-2xl">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#92f7c3] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#00734d]" />
                  </div>
                </div>
                <AnimatedCounter target={target} suffix={suffix} />
                <div className="text-[#707973] text-sm font-medium uppercase tracking-wider mt-2">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="py-10 bg-white border-b border-[#edeeef]">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <p className="text-center text-xs font-bold text-[#707973] mb-6 tracking-widest uppercase">
            Trusted by forward-thinking organizations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50">
            {['GREENFLOW', 'ECOCORE', 'NATURETECH', 'STABILITY', 'VERIDIAN'].map((brand) => (
              <span key={brand} className="text-lg font-bold text-[#404943]">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 md:px-12 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#191c1d] mb-4">How It Works</h2>
            <p className="text-[#404943] max-w-xl mx-auto text-lg">
              Three simple steps to understanding and reducing your environmental impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-14 left-[18%] right-[18%] h-px border-t-2 border-dashed border-[#0f5238]/20 z-0" />
            {[
              {
                step: '01',
                icon: BarChart3,
                title: 'Lifestyle Details',
                desc: 'Input your daily habits, energy usage, and transportation preferences in our intuitive multi-step calculator.',
                color: 'bg-[#2d6a4f]',
              },
              {
                step: '02',
                icon: Zap,
                title: 'Calculate',
                desc: 'Our algorithms process your data against global carbon indices to provide an accurate footprint score.',
                color: 'bg-[#006c48]',
              },
              {
                step: '03',
                icon: Leaf,
                title: 'Recommendations',
                desc: 'Receive personalized, actionable advice on how to reduce your emissions and save on energy costs.',
                color: 'bg-[#1c4f51]',
              },
            ].map(({ step, icon: Icon, title, desc, color }) => (
              <div key={step} className="relative z-10 flex flex-col items-center text-center p-6 group">
                <div className={`w-20 h-20 ${color} rounded-full flex items-center justify-center mb-6 shadow-xl group-hover:-translate-y-1 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <span className="text-xs font-bold text-[#707973] tracking-widest mb-2">{step}</span>
                <h3 className="text-xl font-bold text-[#191c1d] mb-3">{title}</h3>
                <p className="text-[#404943] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Bento */}
      <section className="py-20 bg-white px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Main */}
            <div className="md:col-span-8 glass-card p-8 rounded-3xl relative overflow-hidden min-h-[340px] flex flex-col justify-end hover:-translate-y-1 transition-transform">
              <div className="absolute top-6 right-6 glass-card p-4 rounded-2xl hidden md:block max-w-[200px]">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-[#0f5238]">LIVE TRACKING</span>
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <div className="h-6 bg-[#0f5238]/10 rounded w-full" />
                  <div className="h-6 bg-[#0f5238]/5 rounded w-3/4" />
                  <div className="h-6 bg-[#0f5238]/10 rounded w-5/6" />
                </div>
              </div>
              <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-[#0f5238]/5 rounded-full blur-[40px]" />
              <h3 className="text-3xl md:text-4xl font-bold text-[#0f5238] mb-3">Real-time Emissions Dashboard</h3>
              <p className="text-[#404943] max-w-lg mb-4">
                Monitor your impact as it happens. Dynamic charts update with every entry, providing visual clarity on where you stand.
              </p>
              <Link to="/dashboard" className="flex items-center gap-1.5 text-[#0f5238] font-semibold text-sm group/link hover:gap-2.5 transition-all">
                Explore Dashboard <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Side cards */}
            {[
              {
                icon: Zap,
                title: 'Personalized Tips',
                desc: 'AI-driven suggestions tailored to your specific lifestyle, from commuting to diet choices.',
                bg: 'bg-[#92f7c3]/40',
                iconColor: 'text-[#00734d]',
              },
              {
                icon: BarChart3,
                title: 'Progress History',
                desc: 'A comprehensive archive of your sustainability journey. Compare trends and celebrate milestones.',
                bg: 'bg-[#b9ecee]/40',
                iconColor: 'text-[#1c4f51]',
              },
            ].map(({ icon: Icon, title, desc, bg, iconColor }) => (
              <div key={title} className="md:col-span-4 glass-card p-6 rounded-3xl hover:-translate-y-1 transition-transform">
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-5`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <h4 className="text-xl font-bold text-[#191c1d] mb-2">{title}</h4>
                <p className="text-[#404943] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#f3f4f5] px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#191c1d] text-center mb-12">What our community says</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ quote, name, role, img }) => (
              <div key={name} className="glass-card p-6 rounded-2xl flex flex-col justify-between hover:-translate-y-1 transition-transform">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-[#404943] italic text-sm leading-relaxed mb-6 flex-1">"{quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#bfc9c1]/30">
                  <img src={img} alt={name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-semibold text-[#191c1d]">{name}</div>
                    <div className="text-xs text-[#707973]">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 md:px-12 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#191c1d] text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-6 text-left group"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-base font-semibold text-[#191c1d] group-hover:text-[#0f5238] transition-colors">{q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#707973] transition-transform flex-shrink-0 ml-4 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-[#404943] text-sm leading-relaxed border-t border-[#edeeef]">
                    <div className="pt-4">{a}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 md:px-12 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#2d6a4f] rounded-[2.5rem] p-12 text-center relative overflow-hidden">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-[60px]" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-[60px]" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 bg-white/10 text-[#92f7c3] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                <Leaf className="w-3.5 h-3.5" />
                Join the Movement
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Ready to take the first step?</h2>
              <p className="text-[#a8e7c5] text-lg max-w-xl mx-auto mb-8">
                Join over 85,000 users making a tangible difference for our planet every single day.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/calculator"
                  className="bg-white text-[#0f5238] px-8 py-4 rounded-full font-bold hover:bg-[#92f7c3] transition-all active:scale-95"
                >
                  Start Calculating Now
                </Link>
                <Link
                  to="/about"
                  className="border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all"
                >
                  Request a Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
