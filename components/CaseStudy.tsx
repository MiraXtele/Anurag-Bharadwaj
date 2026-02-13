
import React from 'react';

const CaseStudy: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-olive overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mb-16 text-white">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
            Showcasing My Best Work
          </h2>
          <p className="text-white/80 text-lg">
            From brand identities to marketing creatives, each project reflects my dedication to crafting modern, strategic, and visually compelling designs tailored to client needs.
          </p>
        </div>

        <div className="relative">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-4 md:p-8 rounded-3xl shadow-3xl">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-white">
               <img 
                src="https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1600" 
                alt="Case Study" 
                className="w-full h-full object-cover"
               />
               <div className="absolute bottom-12 left-12 max-w-md bg-white dark:bg-night-surface p-8 rounded-2xl shadow-2xl hidden md:block">
                  <span className="text-xs font-bold uppercase tracking-widest text-olive mb-2 block">Case Study Highlight</span>
                  <h3 className="text-3xl font-black text-charcoal dark:text-white mb-4">Leather Goods Brand Identity</h3>
                  <p className="text-medium-gray dark:text-white/60 text-sm mb-6">A complete digital overhaul for a premium accessory brand, focusing on high-conversion editorial layouts.</p>
                  <a href="#" className="font-bold text-sm uppercase tracking-widest text-charcoal dark:text-white flex items-center space-x-2">
                    <span>Read Full Story</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
               </div>
            </div>
          </div>
          
          {/* Decorative floating element */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-soft-beige/20 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
