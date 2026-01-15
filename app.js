import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Zap, 
  Phone, 
  Calendar, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Menu,
  ChevronRight,
  Globe,
  BarChart3
} from 'lucide-react';

// --- Components Auxiliares ---

const Button = ({ children, variant = 'primary', className = "" }) => {
  const baseStyles = "px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-[#CCFF00] text-black hover:bg-[#B8E600] hover:-translate-y-1 shadow-[0_0_20px_rgba(204,255,0,0.3)]",
    secondary: "border border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]"
  };
  
  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Card = ({ children, className = "" }) => (
  <motion.div 
    whileHover={{ y: -5, borderColor: 'rgba(204,255,0,0.3)' }}
    className={`bg-[#111111] border border-[#1A1A1A] rounded-2xl p-8 transition-all ${className}`}
  >
    {children}
  </motion.div>
);

// --- Seções ---

export default function YunaLandingPage() {
  return (
    <div className="bg-black text-white font-sans selection:bg-[#CCFF00] selection:text-black">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter">YUNA<span className="text-[#CCFF00]">.AI</span></div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition">Product</a>
            <a href="#" className="hover:text-white transition">Solutions</a>
            <a href="#" className="hover:text-white transition">Pricing</a>
            <a href="#" className="hover:text-white transition">Developers</a>
          </div>
          <div className="flex gap-4">
            <button className="hidden md:block text-sm font-medium">Login</button>
            <Button className="py-2 px-4 text-sm">Start Free Trial</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[#CCFF00]/10 blur-[120px] rounded-full opacity-50" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-[#CCFF00] text-xs font-bold tracking-[0.2em] mb-4 uppercase">Public Beta v2.0</div>
            <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter leading-[1.1] mb-6">
              Scale revenue with autonomous sales agents.
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
              Equip AI workers to dial to contact, engage, and close enterprise deals without human intervention. 150x what agents are costing you, monthly.
            </p>
            <div className="flex flex-col sm:row gap-4">
              <Button>Start 14-day trial</Button>
              <Button variant="secondary">Get a demo <ArrowRight size={18} /></Button>
            </div>
          </motion.div>

          {/* Dashboard Preview Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-gray-500 text-xs mb-1">Revenue Forecast</div>
                <div className="text-3xl font-mono">$892,104.50</div>
              </div>
              <div className="bg-[#CCFF00]/10 text-[#CCFF00] px-3 py-1 rounded text-xs">+12.4%</div>
            </div>
            <div className="h-64 w-full bg-gradient-to-t from-[#CCFF00]/5 to-transparent rounded-lg border border-white/5 flex items-end p-4">
              {/* Fake Graph Lines */}
              <div className="flex gap-2 w-full items-end h-32">
                {[40, 70, 45, 90, 65, 80, 95].map((h, i) => (
                  <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-[#CCFF00]/20 rounded-t-sm hover:bg-[#CCFF00] transition-colors" />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By (Logos) */}
      <section className="py-20 border-y border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-gray-500 text-sm mb-10 uppercase tracking-widest">Trusted by world class teams</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale">
            {['Upwork', 'Calendly', 'Intercom', 'Reddit', 'Dropbox', 'Clouder'].map(logo => (
              <span key={logo} className="text-xl font-bold">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <div className="text-[#CCFF00] text-xs font-bold tracking-[0.2em] mb-4 uppercase">AI + PLATFORM</div>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter mb-6">Automate your entire revenue stack.</h2>
          <p className="text-gray-400 max-w-2xl text-lg">Deploy AI autonomous agents, intelligent workflows, and human-like AI to amplify any revenue-centric actions in your stack.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <Rocket className="text-[#CCFF00] mb-6" size={32} />
            <h3 className="text-2xl font-semibold mb-4">Built for speed</h3>
            <p className="text-gray-400 mb-6">Spin up AI agents for customer targeting in &lt;1 hour. No engineering required.</p>
            <a href="#" className="text-[#CCFF00] flex items-center gap-2 font-medium">See how it works <ChevronRight size={16} /></a>
          </Card>

          <Card className="md:col-span-2 bg-gradient-to-br from-[#111111] to-[#000]">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <BarChart3 className="text-[#CCFF00] mb-6" size={32} />
                <h3 className="text-2xl font-semibold mb-4">Insight Guidance</h3>
                <p className="text-gray-400 mb-6">Weight Sequence: Tells you if the weight being assigned to your outreach is within 3 standard deviations.</p>
              </div>
              <div className="flex flex-col justify-center gap-4 bg-black/40 p-6 rounded-xl border border-white/5">
                <div><span className="text-[#CCFF00] font-mono text-xl">180%</span> <span className="text-xs text-gray-500">more likely</span></div>
                <div className="h-px bg-white/10" />
                <div><span className="text-white font-mono text-xl">90%</span> <span className="text-xs text-gray-500">to sales</span></div>
              </div>
            </div>
          </Card>

          <Card>
            <Phone className="text-[#CCFF00] mb-6" size={32} />
            <h3 className="text-2xl font-semibold mb-4">Voice-led AI</h3>
            <p className="text-gray-400">Natural, human-like conversations at scale. Our AI agents sound authentic.</p>
          </Card>
          
          <Card>
            <Calendar className="text-[#CCFF00] mb-6" size={32} />
            <h3 className="text-2xl font-semibold mb-4">Next Contact</h3>
            <p className="text-gray-400">Automated follow-up sequences that know exactly when and how to reach out.</p>
          </Card>

          <Card>
            <Layers className="text-[#CCFF00] mb-6" size={32} />
            <h3 className="text-2xl font-semibold mb-4">Multi-channel</h3>
            <p className="text-gray-400">Reach prospects where they are. Email, phone, SMS, LinkedIn perfectly coordinated.</p>
          </Card>
        </div>
      </section>

      {/* Big Stat / Deep Dive */}
      <section className="py-32 bg-[#0A0A0A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-8xl md:text-[150px] font-bold text-[#CCFF00] leading-none mb-4">150%</h2>
            <h3 className="text-4xl font-semibold mb-6">Upticks, with Yuna.</h3>
            <p className="text-xl text-gray-400 leading-relaxed">
              Upturn income by 150% in first 90 days through AI sequential agents. Pricing scales linearly with your success.
            </p>
          </div>
          <div className="space-y-8">
            <div className="border-l-2 border-[#CCFF00] pl-8">
              <h4 className="text-xl font-bold mb-2">ALWAYS GLOBAL, AT VOLUME</h4>
              <p className="text-gray-400">We reach customers at a global scale for you and help you activate it without losing quality.</p>
            </div>
            <Button>Chat with Sales <ArrowRight size={18} /></Button>
          </div>
        </div>
      </section>

      {/* Testimonials Metrics Grid */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="text-[#CCFF00] text-xs font-bold tracking-[0.2em] mb-4 uppercase">ALL TESTIMONIALS</div>
            <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter">Loved by modern sales teams.</h2>
          </div>
          <Button variant="secondary">Read stories</Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
          {[
            { label: "time from lead to close", val: "60% faster" },
            { label: "added in year one", val: "$2.3M in ARR" },
            { label: "on avg. per month", val: "500+ calls" },
            { label: "customer reported", val: "95% satisfaction" },
            { label: "in meeting booked", val: "4.6x increase" },
            { label: "average response time", val: "0.8 sec" },
          ].map((stat, i) => (
            <div key={i} className="bg-black p-12 flex flex-col items-center text-center">
              <div className="text-[#CCFF00] text-3xl md:text-4xl font-mono font-bold mb-2">{stat.val}</div>
              <div className="text-gray-500 text-sm uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <div className="inline-block px-3 py-1 rounded-full border border-[#CCFF00]/30 text-[#CCFF00] text-[10px] font-bold mb-6">30-DAY MONEY BACK</div>
          <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter mb-4">Transparent pricing.</h2>
          <p className="text-gray-400">From 1 seat and 1 territory to 150+ teams. It's simple here.</p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 px-6">
          {/* Starter */}
          <Card className="flex flex-col">
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2">STARTER TIER</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-gray-500">/user/mo</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">Perfect for small teams testing AI sales</p>
            </div>
            <ul className="space-y-4 mb-10 flex-1">
              {['50 AI outbound calls/mo', 'Real-time insights', 'REST API access', 'Free AI support'].map(item => (
                <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                  <CheckCircle2 size={16} className="text-[#CCFF00]" /> {item}
                </li>
              ))}
            </ul>
            <Button variant="secondary" className="w-full">Start free trial</Button>
          </Card>

          {/* Scale */}
          <Card className="flex flex-col border-[#CCFF00]/50 relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-[#CCFF00] text-black text-[10px] font-bold px-2 py-1 rounded">POPULAR</div>
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2 text-[#CCFF00]">SCALE TIER</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">$149</span>
                <span className="text-gray-500">/user/mo</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">Built for growing revenue teams</p>
            </div>
            <ul className="space-y-4 mb-10 flex-1">
              {['250 AI outbound calls/mo', 'Advanced CRM integrations', 'White-label AI reps', 'Priority support', 'Custom workflows'].map(item => (
                <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                  <CheckCircle2 size={16} className="text-[#CCFF00]" /> {item}
                </li>
              ))}
            </ul>
            <Button className="w-full">Start free trial</Button>
          </Card>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="bg-[#CCFF00] text-black pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 
            whileHover={{ x: 20 }}
            className="text-[12vw] font-black leading-none tracking-tighter mb-20 cursor-pointer flex items-center justify-between"
          >
            HELLO@YUNA.AI <ArrowRight size={100} strokeWidth={3} className="hidden md:block" />
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-12 border-t border-black/10 pt-12">
            <div>
              <h5 className="font-bold text-xs uppercase tracking-widest mb-6">Corporate Main</h5>
              <p className="text-sm leading-relaxed opacity-70">114 Sansome St. 11th floor<br/>San Francisco, CA 94104</p>
            </div>
            <div>
              <h5 className="font-bold text-xs uppercase tracking-widest mb-6">Sales</h5>
              <p className="text-sm opacity-70">(415) 555-0132<br/>Open M-F 9-6 PST</p>
            </div>
            <div>
              <h5 className="font-bold text-xs uppercase tracking-widest mb-6">Support</h5>
              <p className="text-sm opacity-70">(415) 555-0133<br/>Open M-F 8-8 PST</p>
            </div>
            <div className="flex flex-col gap-2">
              <h5 className="font-bold text-xs uppercase tracking-widest mb-6">Connect</h5>
              {['LinkedIn', 'X (Twitter)', 'Github', 'YouTube'].map(social => (
                <a key={social} href="#" className="text-sm font-semibold hover:underline">{social}</a>
              ))}
            </div>
          </div>
          
          <div className="mt-20 flex flex-col md:row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest opacity-40">
            <div>© 2026 YUNA.AI — ALL RIGHTS RESERVED</div>
            <div className="flex gap-8">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
        <div className="text-[25vw] font-black text-black/5 leading-none select-none text-center mt-10">YUNA</div>
      </footer>
    </div>
  );
}
