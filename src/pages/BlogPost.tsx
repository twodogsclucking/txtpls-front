import React from 'react';
import Seo from '../components/Seo';
import { Link, useParams } from 'react-router-dom';

export default function BlogPost() {
  const { slug } = useParams();

  // In a real app, you'd fetch the post data based on the slug.
  const post = {
    title: "Why the In-Room Phone is Dead: The Future of Hotel Tech",
    category: "Strategy",
    date: "March 15, 2024",
    readTime: "6 min read",
    author: {
      name: "Alex Rivera",
      role: "Founder, txtpls",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  };

  return (
    <div className="bg-surface min-h-screen">
      <Seo title={`${post.title} | txtpls Insights`} description={`Read about ${post.title} on the txtpls Insight Hub.`} type="article" />
      {/* Article Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              {post.category}
            </span>
            <span className="text-sm font-bold text-text-muted">{post.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-10 leading-tight text-text-main">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-4">
            <img 
              src={post.author.avatar} 
              alt={post.author.name} 
              className="w-14 h-14 rounded-2xl object-cover shadow-lg"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <p className="font-bold text-text-main text-lg leading-tight">{post.author.name}</p>
              <p className="text-sm font-bold text-text-muted">{post.author.role} • {post.date}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="rounded-[3rem] overflow-hidden shadow-2xl border border-text-main/5 aspect-video md:aspect-[21/9]">
          <img 
            src={post.heroImage} 
            alt="Luxury hotel lobby" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <article className="prose prose-lg prose-headings:font-display prose-headings:font-bold prose-headings:text-text-main prose-p:text-text-muted prose-p:leading-relaxed prose-strong:text-text-main prose-a:text-primary hover:prose-a:text-primary-dark max-w-none">
          <p className="text-2xl text-text-main font-medium leading-relaxed mb-12">
            The bedside phone has been a staple of the hotel room for nearly a century. But in an era where guests manage their entire lives from a smartphone, that dusty landline has become a relic of a slower, more friction-filled past.
          </p>
          
          <p>
            For years, the hospitality industry has been chasing the holy grail of digital guest experience: the proprietary hotel app. Millions of dollars have been spent developing sleek interfaces, keyless entry systems, and in-app room service menus.
          </p>

          <p>
            But there's a problem. Guests aren't downloading them.
          </p>

          <h2 className="text-3xl mt-16 mb-8">The App Fatigue Epidemic</h2>
          
          <p>
            Recent studies show that less than 5% of guests download a hotel's dedicated application for a stay of three nights or less. When you consider the friction involved—finding the app in the store, downloading it over hotel Wi-Fi, creating an account, and learning a new interface—it's easy to see why.
          </p>
          
          <div className="my-16 p-10 bg-surface-alt rounded-[3rem] border border-text-main/5 relative">
            <span className="text-6xl text-primary/20 font-display absolute top-4 left-6">"</span>
            <p className="text-2xl font-display font-bold text-text-main relative z-10 leading-tight">
              We spent $150,000 on a custom app. Six months later, our analytics showed that only 12 people had used it to order room service. Meanwhile, the front desk phone was ringing off the hook.
            </p>
            <p className="mt-6 font-bold text-primary">— Boutique Hotel Owner, London</p>
          </div>

          <p>
            Guests are experiencing severe app fatigue. They already have dozens of apps competing for their attention. Asking them to add another one for a temporary stay is a losing battle.
          </p>

          <h2 className="text-3xl mt-16 mb-8">Enter the Frictionless QR Chat</h2>
          
          <p>
            The future isn't another app. It's leveraging the technology guests already have and love. By placing unique, hyper-local QR codes throughout the property, hotels are seeing engagement rates skyrocket.
          </p>
          
          <p>
            The friction is gone. There's nothing to download, nothing to learn. The guest simply points their camera, and a secure, translated chat interface opens instantly in their native browser.
          </p>

          <div className="bg-text-main text-surface p-10 rounded-[3rem] my-16 border border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20"></div>
            <h4 className="text-xl font-display font-bold mb-6 text-primary">The New Standard:</h4>
            <ul className="space-y-4 font-medium text-surface/80">
              <li className="flex gap-3"><span className="text-primary font-bold">✓</span> No app download required</li>
              <li className="flex gap-3"><span className="text-primary font-bold">✓</span> Real-time AI translation</li>
              <li className="flex gap-3"><span className="text-primary font-bold">✓</span> Precise room/table location</li>
              <li className="flex gap-3"><span className="text-primary font-bold">✓</span> Zero registration hurdles</li>
            </ul>
          </div>

          <h2 className="text-3xl mt-16 mb-8">The Operational Advantage</h2>
          
          <p>
            While the guest experience becomes simpler, the operational backend becomes significantly more powerful. Modern platforms (like txtpls) use AI to route messages instantly.
          </p>
          
          <p>
            This eliminates the traditional bottleneck of the front desk having to answer the phone, write down the request, and radio the appropriate department. Messages are translated, tagged with a location, and sent directly to the right person.
          </p>

          <h2 className="text-3xl mt-16 mb-8">Conclusion</h2>
          
          <p>
            As we look to the future of hospitality, the focus must shift from building complex digital ecosystems to creating fluid, frictionless experiences. The technology should disappear, leaving only the feeling of being perfectly cared for.
          </p>
        </article>

        {/* Post Footer */}
        <div className="mt-20 pt-12 border-t border-text-main/10 flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="flex gap-4">
             <button className="w-12 h-12 rounded-full bg-surface-alt flex items-center justify-center text-text-main hover:bg-primary hover:text-surface transition-all border border-text-main/5">
               <span className="material-symbols-outlined">share</span>
             </button>
             <button className="w-12 h-12 rounded-full bg-surface-alt flex items-center justify-center text-text-main hover:bg-primary hover:text-surface transition-all border border-text-main/5">
               <span className="material-symbols-outlined">link</span>
             </button>
          </div>
          <Link to="/blog" className="text-primary font-bold hover:translate-x-1 transition-transform flex items-center gap-2">
            Back to Insights <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
