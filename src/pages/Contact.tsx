import { motion } from 'motion/react';
import Seo from '../components/Seo';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <Seo title="Contact Us | txtpls" description="Get in touch with the txtpls team to modernize your guest communication." />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-black text-text-main mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-text-main/70">
            Have questions about txtpls? We're here to help you modernize your guest experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-surface rounded-3xl p-8 border border-text-main/10 shadow-xl shadow-text-main/5">
            <h2 className="text-2xl font-bold font-display text-text-main mb-6">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-xl">mail</span>
                </div>
                <div>
                  <p className="font-bold text-text-main mb-1">Email</p>
                  <a href="mailto:hello@txtpls.com" className="text-text-main/70 hover:text-primary transition-colors">
                    hello@txtpls.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-xl">phone</span>
                </div>
                <div>
                  <p className="font-bold text-text-main mb-1">Phone</p>
                  <a href="tel:1800898757" className="text-text-main/70 hover:text-primary transition-colors">
                    1-800-TXT-PLS
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-xl">location_on</span>
                </div>
                <div>
                  <p className="font-bold text-text-main mb-1">Office</p>
                  <p className="text-text-main/70">
                    San Francisco, CA<br/>
                    United States
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-surface rounded-3xl p-8 border border-text-main/10 shadow-xl shadow-text-main/5">
            <h2 className="text-2xl font-bold font-display text-text-main mb-6">Send us a message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-text-main mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 rounded-xl border border-text-main/10 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-text-main mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-xl border border-text-main/10 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-text-main mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-text-main/10 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
                  placeholder="How can we help?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 rounded-xl bg-primary text-surface font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
