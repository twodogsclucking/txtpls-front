import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-surface selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-surface font-display font-black text-2xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                t
              </div>
              <Link to="/" className="font-display font-black text-2xl tracking-tighter text-text-main">
                txtpls
              </Link>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-10">
              <Link to="/" className="text-sm font-bold text-text-main/70 hover:text-primary transition-colors">Home</Link>
              <a href="/#how-it-works" className="text-sm font-bold text-text-main/70 hover:text-primary transition-colors">How it Works</a>
              <Link to="/blog" className="text-sm font-bold text-text-main/70 hover:text-primary transition-colors">Insights</Link>
              <a href="/#pricing" className="text-sm font-bold text-text-main/70 hover:text-primary transition-colors">Pricing</a>
              <Link to="/contact" className="text-sm font-bold text-text-main/70 hover:text-primary transition-colors">Contact</Link>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <Link to="/contact" className="px-7 py-3 rounded-full bg-primary text-surface text-sm font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 hover:scale-105">
                Book a Demo
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-text-main"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="material-symbols-outlined text-3xl">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-surface border-b border-text-main/5 shadow-2xl py-8 px-6 flex flex-col gap-6 animate-fade-in-down">
            <Link to="/" className="text-lg font-bold text-text-main">Home</Link>
            <a href="/#how-it-works" className="text-lg font-bold text-text-main">How it Works</a>
            <Link to="/blog" className="text-lg font-bold text-text-main">Insights</Link>
            <a href="/#pricing" className="text-lg font-bold text-text-main">Pricing</a>
            <Link to="/contact" className="text-lg font-bold text-text-main">Contact</Link>
            <hr className="border-text-main/5" />
            <Link to="/contact" className="px-6 py-4 rounded-2xl bg-primary text-surface text-center font-bold shadow-xl">
              Book a Demo
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-text-main text-surface pt-24 pb-12 rounded-t-[3rem] sm:rounded-t-[5rem] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-surface font-display font-black text-2xl">
                  t
                </div>
                <span className="font-display font-black text-2xl tracking-tighter">txtpls</span>
              </div>
              <p className="text-surface/60 max-w-sm text-lg leading-relaxed mb-8">
                Frictionless guest communication for modern hospitality. No apps, no barriers, just exceptional service.
              </p>
              <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-full bg-surface/5 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                   <span className="material-symbols-outlined text-sm">share</span>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-surface/5 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                   <span className="material-symbols-outlined text-sm">alternate_email</span>
                 </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-bold mb-8 text-xl">Platform</h4>
              <ul className="space-y-4">
                <li><a href="/#how-it-works" className="text-surface/50 hover:text-primary transition-colors font-medium">How it Works</a></li>
                <li><a href="/#pricing" className="text-surface/50 hover:text-primary transition-colors font-medium">Pricing</a></li>
                <li><Link to="/blog" className="text-surface/50 hover:text-primary transition-colors font-medium">Insight Hub</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold mb-8 text-xl">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/contact" className="text-surface/50 hover:text-primary transition-colors font-medium">Contact Us</Link></li>
                <li><Link to="/privacy" className="text-surface/50 hover:text-primary transition-colors font-medium">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-surface/50 hover:text-primary transition-colors font-medium">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-surface/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-surface/30 text-sm font-medium">© 2024 txtpls. Built for the future of hospitality.</p>
            <div className="flex gap-8 text-sm font-medium text-surface/30">
              <Link to="/privacy" className="hover:text-surface transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-surface transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
