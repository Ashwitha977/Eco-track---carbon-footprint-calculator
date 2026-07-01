import { useState } from 'react';
import {
  Leaf, Users, BarChart3, Globe, Mail, Phone, MapPin,
  ChevronDown, Calculator, Lightbulb, TrendingDown,
  ArrowRight, CheckCircle,
} from 'lucide-react';

const teamMembers = [
  {
    name: 'Dr. Emily Carter',
    role: 'Chief Scientist',
    img: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=80',
    bio: 'PhD in Environmental Science. Former IPCC contributor.',
  },
  {
    name: 'Marcus Reed',
    role: 'Lead Engineer',
    img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80',
    bio: '15 years building climate tech solutions globally.',
  },
  {
    name: 'Priya Sharma',
    role: 'UX Designer',
    img: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80',
    bio: 'Designing tools that make sustainability accessible.',
  },
];

const timeline = [
  { year: '2021', event: 'EcoTrack founded by a team of climate scientists and engineers.' },
  { year: '2022', event: 'Launched beta with 500 users. Published first carbon methodology paper.' },
  { year: '2023', event: 'Reached 40,000 active users. Partnered with 3 NGOs for tree planting.' },
  { year: '2024', event: '85,000+ stewards. Launched corporate dashboard and API access.' },
];

const methodFaqs = [
  {
    q: 'What data sources do you use?',
    a: 'We reference the latest IPCC emission factors, IEA electricity grid data, and peer-reviewed lifecycle assessment databases updated annually.',
  },
  {
    q: 'How do you calculate transportation emissions?',
    a: 'We multiply distance traveled by the emission factor for the vehicle type, adjusted for fuel efficiency and type. This includes upstream fuel production emissions.',
  },
  {
    q: 'Are my calculations stored on your servers?',
    a: 'No. All calculations happen in your browser and results are saved only to your device\'s local storage. We have no access to your data.',
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-20 pb-16">
      {/* Hero */}
      <section className="bg-[#2d6a4f] py-20 px-4 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-[80px]" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Leaf className="w-8 h-8 text-[#92f7c3]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Mission</h1>
          <p className="text-[#a8e7c5] text-lg max-w-2xl mx-auto leading-relaxed">
            We believe everyone deserves access to precise, actionable environmental data. EcoTrack empowers individuals and organizations to understand and reduce their carbon footprint — one data point at a time.
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-white py-16 px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#191c1d] text-center mb-10">Our Environmental Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Users, value: '85,000+', label: 'Active Users', color: 'bg-[#92f7c3]/30' },
              { icon: TrendingDown, value: '4.2M kg', label: 'CO₂ Reduced', color: 'bg-[#b9ecee]/30' },
              { icon: BarChart3, value: '150+', label: 'Data Sources', color: 'bg-[#92f7c3]/30' },
              { icon: Globe, value: '47', label: 'Countries', color: 'bg-[#b9ecee]/30' },
            ].map(({ icon: Icon, value, label, color }) => (
              <div key={label} className={`glass-card rounded-2xl p-6 text-center ${color}`}>
                <Icon className="w-7 h-7 text-[#0f5238] mx-auto mb-3" />
                <div className="text-2xl font-bold text-[#0f5238]">{value}</div>
                <div className="text-sm text-[#707973] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How calculations work */}
      <section className="py-16 px-4 md:px-12 bg-[#f3f4f5]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#191c1d] mb-3">How Our Calculations Work</h2>
            <p className="text-[#404943]">Transparency is core to our methodology</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {[
              { icon: Calculator, title: 'Collect', desc: 'We gather your lifestyle inputs across 6 categories using scientifically validated questionnaires.' },
              { icon: BarChart3, title: 'Process', desc: 'Your data is multiplied by IPCC-validated emission factors, adjusted for regional energy grids.' },
              { icon: Lightbulb, title: 'Recommend', desc: 'Results are cross-referenced against national averages and global climate targets for context.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-[#92f7c3]/40 rounded-xl mx-auto mb-4 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#00734d]" />
                </div>
                <h3 className="font-bold text-[#191c1d] mb-2">{title}</h3>
                <p className="text-sm text-[#404943]">{desc}</p>
              </div>
            ))}
          </div>

          {/* Methodology FAQs */}
          <div className="space-y-3">
            {methodFaqs.map(({ q, a }, i) => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-sm font-semibold text-[#191c1d]">{q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#707973] transition-transform flex-shrink-0 ml-4 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-[#404943] border-t border-[#edeeef] pt-4 leading-relaxed">{a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#191c1d] text-center mb-10">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map(({ name, role, img, bio }) => (
              <div key={name} className="glass-card rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform">
                <img src={img} alt={name} className="w-16 h-16 rounded-full object-cover mx-auto mb-4 ring-3 ring-[#92f7c3]/50" />
                <h3 className="font-bold text-[#191c1d]">{name}</h3>
                <div className="text-xs font-semibold text-[#00734d] mt-0.5 mb-3">{role}</div>
                <p className="text-xs text-[#707973] leading-relaxed">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4 md:px-12 bg-[#f3f4f5]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#191c1d] text-center mb-10">Our Story</h2>
          <div className="relative">
            <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-[#bfc9c1]" />
            <div className="space-y-6">
              {timeline.map(({ year, event }) => (
                <div key={year} className="flex gap-5 items-start pl-1">
                  <div className="w-11 h-11 rounded-full bg-[#0f5238] flex items-center justify-center flex-shrink-0 relative z-10 shadow">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="glass-card rounded-2xl p-4 flex-1">
                    <span className="text-xs font-bold text-[#0f5238] uppercase tracking-widest">{year}</span>
                    <p className="text-sm text-[#404943] mt-1 leading-relaxed">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#191c1d] text-center mb-10">Get in Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Form */}
            <div className="glass-card rounded-3xl p-7">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8">
                  <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
                  <h3 className="text-lg font-bold text-[#191c1d]">Message sent!</h3>
                  <p className="text-sm text-[#707973] mt-1">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-[#191c1d] mb-5">Send a Message</h3>
                  <div>
                    <label className="text-sm font-medium text-[#404943] block mb-1.5">Your Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="John Doe"
                      className="w-full h-11 bg-[#f3f4f5] border-none rounded-xl px-4 text-sm text-[#191c1d] focus:ring-2 focus:ring-[#0f5238]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#404943] block mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      placeholder="john@example.com"
                      className="w-full h-11 bg-[#f3f4f5] border-none rounded-xl px-4 text-sm text-[#191c1d] focus:ring-2 focus:ring-[#0f5238]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#404943] block mb-1.5">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={4}
                      placeholder="How can we help?"
                      className="w-full bg-[#f3f4f5] border-none rounded-xl px-4 py-3 text-sm text-[#191c1d] focus:ring-2 focus:ring-[#0f5238]/20 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#0f5238] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#0d4530] transition-colors flex items-center justify-center gap-2"
                  >
                    Send Message
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div className="space-y-5">
              {[
                { icon: Mail, label: 'Email', value: 'hello@ecotrack.io', sub: 'We respond within 24 hours' },
                { icon: Phone, label: 'Phone', value: '+1 (555) 234-5678', sub: 'Mon-Fri, 9AM-5PM EST' },
                { icon: MapPin, label: 'Address', value: '123 Green Street, San Francisco, CA 94107', sub: 'Headquarters' },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="glass-card rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#92f7c3]/40 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#00734d]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#707973] uppercase tracking-wider">{label}</div>
                    <div className="text-sm font-semibold text-[#191c1d] mt-0.5">{value}</div>
                    <div className="text-xs text-[#707973] mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="glass-card rounded-2xl overflow-hidden h-40 relative">
                <div className="absolute inset-0 bg-[#b9ecee]/30 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-[#0f5238] mx-auto mb-2" />
                    <p className="text-sm font-medium text-[#404943]">San Francisco, CA</p>
                    <p className="text-xs text-[#707973]">Interactive map available in full version</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
