import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Seo from '../components/Seo';

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Seo />
      {/* Section 1: Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative overflow-hidden">
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"
        ></motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-alt border border-text-main/5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-sm font-medium text-text-muted uppercase tracking-wider">The Future of Guest Services</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-bold tracking-tight text-text-main mb-6 leading-tight max-w-4xl mx-auto"
        >
          Upgrade Your Guest Experience. <span className="text-primary italic font-serif underline decoration-secondary/30">No App Required.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Replace outdated room phones and call buttons with instant, translated QR-code chat. Connect guests directly to your staff from their room, table, or private suite in seconds.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link to="/demo" className="px-8 py-4 rounded-full bg-primary text-surface font-bold text-lg hover:bg-primary-dark transition-all transform hover:scale-105 shadow-lg shadow-primary/20 w-full sm:w-auto">
            Book a Demo
          </Link>
          <a href="#how-it-works" className="px-8 py-4 rounded-full border-2 border-text-main text-text-main font-bold text-lg hover:bg-text-main hover:text-surface transition-all w-full sm:w-auto flex items-center justify-center gap-2">
            See How It Works
          </a>
        </motion.div>

        {/* Hero Image/Mockup - Scanning QR */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent z-10"></div>
          <motion.div 
            whileHover={{ y: -5, boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.1)" }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-t-[3rem] shadow-2xl border border-text-main/5 p-4 md:p-8 overflow-hidden relative"
          >
            <div className="flex gap-4 items-center mb-6 border-b border-text-main/5 pb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#E67E5F]/40"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBF69]/40"></div>
                <div className="w-3 h-3 rounded-full bg-[#4A4442]/20"></div>
              </div>
              <div className="flex-1 text-center text-sm font-medium text-text-muted">txtpls Guest Interface</div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Phone Mockup */}
              <div className="relative mx-auto w-full max-w-[280px] aspect-[9/19] bg-text-main rounded-[2.5rem] border-[8px] border-text-main shadow-2xl overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-text-main rounded-b-2xl z-20"></div>
                <div className="absolute inset-0 bg-surface flex flex-col">
                  <div className="pt-10 pb-4 px-4 bg-primary text-surface">
                    <h4 className="font-bold">The Grand Resort</h4>
                    <p className="text-[10px] opacity-80">Room 402 • 🌐 English (Translated)</p>
                  </div>
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    <div className="self-start bg-surface-alt p-3 rounded-2xl rounded-tl-sm text-xs text-text-main max-w-[85%] border border-text-main/5">
                      <p>Bonjour! J'aimerais commander deux cafés au lait, s'il vous plaît.</p>
                      <span className="text-[8px] text-text-muted mt-1 block italic">(Detected: French)</span>
                    </div>
                    <div className="self-end bg-primary text-surface p-3 rounded-2xl rounded-tr-sm text-xs max-w-[85%] ml-auto">
                      <p>Absolutely! Two caffè lattes are on their way to Room 402. Estimated time: 10 mins.</p>
                      <span className="text-[8px] opacity-80 mt-1 block text-right">Translated to French on guest screen</span>
                    </div>
                  </div>
                  <div className="p-4 bg-white border-t border-text-main/5">
                    <div className="bg-surface-alt rounded-full py-2 px-4 flex items-center justify-between">
                      <span className="text-xs text-text-muted">Type your request...</span>
                      <span className="material-symbols-outlined text-sm text-primary">send</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Text Side of Hero */}
              <div className="text-left space-y-6">
                <div className="inline-flex items-center gap-3 p-3 bg-secondary/10 rounded-2xl border border-secondary/20">
                  <span className="material-symbols-outlined text-secondary">translate</span>
                  <p className="text-sm font-bold text-text-main">Real-time AI Translation</p>
                </div>
                <h3 className="text-3xl font-display font-bold">Frictionless communication in any language.</h3>
                <p className="text-text-muted leading-relaxed">
                  Your guests scan a QR code on their nightstand or table and start chatting in their native tongue. Your staff receives it in theirs. No barriers, just service.
                </p>
                <ul className="space-y-3">
                  {['No App Downloads', 'No Sign-ups Required', 'Precise Location Tracking'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm font-bold text-text-main">
                      <span className="material-symbols-outlined text-primary text-lg font-bold">check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Section 2: The Problem vs. The Solution */}
      <section className="py-24 bg-surface-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-text-main">The guest experience, reinvented.</h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">Why settle for 1980s hardware when your guests are living in the 2020s?</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* The Old Way */}
            <motion.div {...fadeIn} className="bg-white p-8 rounded-[2rem] border border-text-main/5 shadow-sm">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-red-100 text-red-600 text-xs font-bold uppercase tracking-widest mb-6">
                The Old Way
              </div>
              <ul className="space-y-6">
                {[
                  { icon: 'phone_disabled', title: 'Dusty In-Room Phones', desc: 'Guests hesitate to use landlines that feel outdated and unhygienic.' },
                  { icon: 'language', title: 'Language Barriers', desc: 'Misunderstandings and frustration when staff and guests don\'t share a language.' },
                  { icon: 'notifications_active', title: 'Ignored Service Bells', desc: 'Call buttons that go unheard or don\'t provide location context.' },
                  { icon: 'timer', title: 'Waiting on Hold', desc: 'Guests stuck on hold with the front desk while their requests sit in a queue.' }
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-50 text-red-400 flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-text-main">{item.title}</h4>
                      <p className="text-sm text-text-muted">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* The txtpls Way */}
            <motion.div {...fadeIn} className="bg-text-main p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary text-surface text-xs font-bold uppercase tracking-widest mb-6 relative z-10">
                The txtpls Way
              </div>
              <ul className="space-y-6 relative z-10">
                {[
                  { icon: 'chat_bubble', title: 'Instant Text Communication', desc: 'Familiar, fast, and frictionless messaging that guests actually want to use.' },
                  { icon: 'auto_fix_high', title: 'Real-Time AI Translation', desc: 'Instantly bridge language gaps with automated, high-fidelity translation.' },
                  { icon: 'location_on', title: 'Precise Location Routing', desc: 'Every message is tagged with the exact Table or Room number.' },
                  { icon: 'stars', title: '5-Star Experience', desc: 'Proactive service that feels like luxury, regardless of your venue size.' }
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-surface">{item.title}</h4>
                      <p className="text-sm text-surface/60">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: How It Works (3 Simple Steps) */}
      <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeIn} className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Three steps to better service.</h2>
          <p className="text-lg text-text-muted">Going from scan to service in under 30 seconds.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: '01', icon: 'qr_code_scanner', title: 'Scan.', desc: 'Guest scans the unique, hyper-local QR code in their room or at their table.' },
            { step: '02', icon: 'forum', title: 'Chat.', desc: 'Guest opens a direct chat in their native browser. Zero sign-ups. Zero downloads.' },
            { step: '03', icon: 'verified', title: 'Resolve.', desc: 'Staff receives the message with exact location details and real-time translation.' }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -10 }}
              className="bg-surface p-8 rounded-[2rem] border border-text-main/5 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <span className="text-4xl font-display font-black text-text-main/5">{item.step}</span>
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">{item.title}</h3>
              <p className="text-text-muted leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 4: Core Features (Grid Layout) */}
      <section className="py-24 bg-text-main text-surface rounded-[3rem] sm:rounded-[5rem] mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-7xl mx-auto px-8 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end mb-20">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Built for hospitality professionals.</h2>
              <p className="text-xl text-surface/60">Powerful tools hidden behind a simple interface.</p>
            </div>
            <div className="flex justify-start lg:justify-end">
              <Link to="/features" className="group flex items-center gap-2 text-primary font-bold text-lg">
                View All Features <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: 'touch_app', title: 'Frictionless Access', desc: 'No registration. Guests just point their camera and type. Higher engagement than any hotel app.' },
              { icon: 'g_translate', title: 'Real-Time AI Translation', desc: 'Guests type in Spanish; your staff reads and replies in English. Communication instantly transcends language barriers.' },
              { icon: 'domain', title: 'Venue-Agnostic', desc: 'Perfect for hotel rooms, restaurant tables, private karaoke suites, or resort cabanas. One platform, infinite uses.' },
              { icon: 'dashboard_customize', title: 'Centralized Dashboard', desc: 'Your team manages all requests from one clean, intuitive interface. Assign tasks and track response times.' }
            ].map((item, idx) => (
              <motion.div key={idx} {...fadeIn} className="p-8 rounded-[2rem] bg-surface/5 border border-surface/10 hover:bg-surface/10 transition-colors">
                <span className="material-symbols-outlined text-primary text-4xl mb-6">{item.icon}</span>
                <h3 className="text-2xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-surface/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Social Proof / Trust Signals */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-display font-bold mb-4">Trusted by modern venues worldwide.</h2>
            <div className="flex gap-4 mt-8">
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-primary">99.9%</p>
                <p className="text-xs text-text-muted uppercase font-bold tracking-widest">Uptime</p>
              </div>
              <div className="w-px h-12 bg-text-main/10"></div>
              <div className="text-center">
                <p className="text-3xl font-display font-bold text-primary">24h</p>
                <p className="text-xs text-text-muted uppercase font-bold tracking-widest">Setup</p>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-surface-alt p-6 rounded-[2rem] border border-text-main/5 italic text-text-muted">
              "txtpls has completely replaced our room phones. Guests are messaging for everything from towels to late checkouts. It's much quieter at the front desk."
              <p className="not-italic font-bold text-text-main mt-4">— General Manager, Boutique Hotel NYC</p>
            </div>
            <div className="bg-surface-alt p-6 rounded-[2rem] border border-text-main/5 italic text-text-muted">
              "The translation feature is a game changer for our international guests. No more awkward hand gestures at the restaurant table."
              <p className="not-italic font-bold text-text-main mt-4">— F&B Director, Resort Bali</p>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-text-main/5 flex flex-wrap justify-center items-center gap-12 grayscale opacity-40">
          <div className="font-display font-black text-2xl tracking-tighter">HOTEL LUX</div>
          <div className="font-display font-black text-2xl tracking-tighter">VISTA RESORT</div>
          <div className="font-display font-black text-2xl tracking-tighter">URBAN STAY</div>
          <div className="font-display font-black text-2xl tracking-tighter">ALPINE LODGE</div>
        </div>
      </section>

      {/* Section 6: SEO & Insights Hub (The Blog) */}
      <section className="py-24 bg-surface-alt rounded-[3rem] sm:rounded-[5rem] mx-4 sm:mx-6 lg:mx-8 my-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Hospitality Insights & Future Trends</h2>
            <p className="text-lg text-text-muted">Discover how modern venues are bridging the gap between digital convenience and human hospitality.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Why the In-Room Phone is Dead: The Future of Hotel Tech', category: 'Strategy', slug: 'in-room-phone-dead' },
              { title: 'Overcoming Language Barriers in International Tourism', category: 'Guest Experience', slug: 'language-barriers' },
              { title: 'How QR Codes Evolved Beyond Digital Menus', category: 'Technology', slug: 'qr-evolution' }
            ].map((article, idx) => (
              <Link key={idx} to={`/blog/${article.slug}`} className="group bg-surface rounded-[2rem] overflow-hidden border border-text-main/5 hover:shadow-xl transition-all">
                <div className="h-48 bg-text-main/5 relative">
                   <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                     <span className="material-symbols-outlined text-4xl text-primary/30 group-hover:scale-110 transition-transform">article</span>
                   </div>
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest mb-3 block">{article.category}</span>
                  <h3 className="text-xl font-display font-bold text-text-main mb-4 group-hover:text-primary transition-colors leading-tight">
                    {article.title}
                  </h3>
                  <span className="flex items-center gap-2 text-sm font-bold text-text-main">
                    Read Article <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6.5: Pricing */}
      <section id="pricing" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-text-main">Transparent, simple pricing.</h2>
          <p className="text-lg text-text-muted">No tiers, no add-ons, no hidden fees. Just one flat rate for everything.</p>
        </div>

        <div className="max-w-xl mx-auto">
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white rounded-[3rem] p-10 md:p-16 border-2 border-primary shadow-2xl relative overflow-hidden text-center"
          >
            <div className="absolute top-0 right-0 px-8 py-2 bg-primary text-surface font-bold text-sm rounded-bl-3xl">
              MOST POPULAR
            </div>
            
            <h3 className="text-2xl font-display font-bold text-text-main mb-4">Unlimited Access</h3>
            <div className="flex items-center justify-center gap-1 mb-8">
              <span className="text-5xl md:text-7xl font-display font-black text-text-main">$1.99</span>
              <div className="text-left">
                <p className="text-sm font-bold text-text-muted uppercase tracking-widest">per room</p>
                <p className="text-sm font-bold text-text-muted uppercase tracking-widest">per month</p>
              </div>
            </div>
            
            <div className="bg-secondary/10 py-3 px-6 rounded-2xl mb-10 inline-block">
              <p className="text-text-main font-bold">First Month Absolutely Free</p>
            </div>

            <ul className="space-y-4 mb-12 text-left max-w-sm mx-auto">
              {[
                'Real-time AI Translation',
                'Unlimited Guest Conversations',
                'Hyper-local QR Code Generation',
                'Centralized Staff Dashboard',
                'No App Download Required',
                'Cancel Anytime'
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-text-main font-medium">
                  <span className="material-symbols-outlined text-primary font-bold">check</span>
                  {feature}
                </li>
              ))}
            </ul>

            <Link to="/signup" className="block w-full py-5 rounded-full bg-primary text-surface font-bold text-xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">
              Start Your Free Month
            </Link>
            <p className="mt-6 text-sm text-text-muted font-medium italic">No credit card required for trial</p>
          </motion.div>
        </div>
      </section>

      {/* Section 7: Final CTA (The Kicker) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <motion.div 
          {...fadeIn}
          className="bg-primary text-surface rounded-[3rem] p-12 md:p-20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full blur-3xl opacity-30 transform translate-x-1/2 -translate-y-1/2"></div>
          
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 relative z-10">Ready to modernize your guest communication?</h2>
          <p className="text-xl text-surface/80 mb-10 max-w-2xl mx-auto relative z-10">Set up your venue in under 24 hours. Join the future of hospitality.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link to="/signup" className="px-10 py-5 rounded-full bg-text-main text-surface font-bold text-lg hover:scale-105 transition-all shadow-xl">
              Get Started Today
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
