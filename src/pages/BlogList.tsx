import React from 'react';
import Seo from '../components/Seo';
import { Link } from 'react-router-dom';

export default function BlogList() {
  const featuredPost = {
    title: "Why the In-Room Phone is Dead: The Future of Hotel Tech",
    excerpt: "The dusty bedside landline is no longer just an eyesore—it's a symbol of a friction-filled guest experience. Here's why hoteliers are finally pulling the plug.",
    category: "Strategy",
    date: "March 15, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    slug: "in-room-phone-dead"
  };

  const recentPosts = [
    {
      title: "Overcoming Language Barriers in International Tourism",
      excerpt: "How real-time AI translation is turning complex guest requests into seamless digital conversations, regardless of the native tongue.",
      category: "Guest Experience",
      date: "Feb 28, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      slug: "language-barriers"
    },
    {
      title: "How QR Codes Evolved Beyond Digital Menus",
      excerpt: "From static PDF menus to dynamic, hyper-local service portals. The evolution of the QR code in the hospitality sector.",
      category: "Technology",
      date: "Feb 12, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      slug: "qr-evolution"
    },
    {
      title: "The Frictionless Front Desk: A New Standard",
      excerpt: "Why boutique hotels are leading the charge in removing 'check-in hurdles' and moving towards a text-first guest relationship.",
      category: "Operations",
      date: "Jan 30, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1542314831-c6a420325142?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      slug: "frictionless-front-desk"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-surface">
      <Seo title="Insight Hub | txtpls Blog" description="Discover how modern venues are bridging the gap between digital convenience and human hospitality." />
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-12">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 text-text-main">Hospitality Insights & Future Trends.</h1>
        <p className="text-xl text-text-muted">Discover how modern venues are bridging the gap between digital convenience and human hospitality.</p>
      </div>

      {/* Featured Post */}
      <div className="mb-20">
        <Link to={`/blog/${featuredPost.slug}`} className="group block">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-surface-alt rounded-[3rem] overflow-hidden border border-text-main/5 transition-all hover:shadow-xl">
            <div className="h-64 lg:h-full min-h-[400px] overflow-hidden">
              <img 
                src={featuredPost.image} 
                alt={featuredPost.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  {featuredPost.category}
                </span>
                <span className="text-sm text-text-muted">{featuredPost.readTime}</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4 group-hover:text-primary transition-colors text-text-main leading-tight">
                {featuredPost.title}
              </h2>
              <p className="text-lg text-text-muted mb-6 line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-text-main text-surface flex items-center justify-center font-bold text-sm">
                  T
                </div>
                <div>
                  <p className="text-sm font-bold text-text-main">txtpls Editorial</p>
                  <p className="text-xs text-text-muted">{featuredPost.date}</p>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Posts Grid */}
      <div>
        <h3 className="text-2xl font-display font-bold mb-8 pb-4 border-b border-text-main/10 text-text-main">Recent Articles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post, index) => (
            <Link key={index} to={`/blog/${post.slug}`} className="group flex flex-col h-full bg-white rounded-[2rem] overflow-hidden border border-text-main/5 hover:shadow-md transition-all">
              <div className="h-48 overflow-hidden bg-text-main/5 relative">
                 <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{post.category}</span>
                  <span className="text-xs text-text-muted">{post.readTime}</span>
                </div>
                <h4 className="text-xl font-display font-bold mb-4 group-hover:text-primary transition-colors line-clamp-2 text-text-main leading-tight">
                  {post.title}
                </h4>
                <p className="text-sm text-text-muted mb-6 line-clamp-3 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-text-main/5">
                  <span className="text-xs text-text-muted">{post.date}</span>
                  <span className="text-primary text-sm font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Read more <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="mt-24 bg-text-main text-surface rounded-[3rem] p-8 md:p-16 text-center max-w-4xl mx-auto border border-text-main/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20"></div>
        <h3 className="text-3xl md:text-4xl font-display font-bold mb-4 relative z-10">Get hospitality insights delivered weekly.</h3>
        <p className="text-surface/70 mb-8 max-w-xl mx-auto relative z-10 font-medium">Join 2,000+ hoteliers receiving our best strategies for improving guest experience and operational efficiency.</p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative z-10">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-grow px-6 py-4 rounded-full border border-surface/10 focus:outline-none focus:ring-2 focus:ring-primary bg-surface/5 text-surface placeholder:text-surface/40"
            required
          />
          <button 
            type="submit" 
            className="px-8 py-4 rounded-full bg-primary text-surface font-bold hover:bg-primary-dark transition-all whitespace-nowrap shadow-lg"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
