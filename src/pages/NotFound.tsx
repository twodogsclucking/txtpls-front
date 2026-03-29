import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-32 relative overflow-hidden">
      <Seo title="Page Not Found | txtpls" />
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -z-10"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto text-center"
      >
        <span className="text-8xl md:text-9xl font-display font-black text-text-main/5 block mb-4">404</span>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-6">
          Looks like you're lost.
        </h1>
        <p className="text-xl text-text-muted mb-10 max-w-xl mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back to the lobby.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/" 
            className="px-8 py-4 rounded-full bg-primary text-surface font-bold text-lg hover:bg-primary-dark transition-all transform hover:scale-105 shadow-lg shadow-primary/20"
          >
            Back to Home
          </Link>
          <Link 
            to="/contact" 
            className="px-8 py-4 rounded-full border-2 border-text-main text-text-main font-bold text-lg hover:bg-text-main hover:text-surface transition-all flex items-center justify-center gap-2"
          >
            Contact Support
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
