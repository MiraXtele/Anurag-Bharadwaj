
import React from 'react';
import { SERVICE_DETAILS } from '../constants';

interface ServiceDetailPageProps {
  serviceId: string;
  onProjectStart?: () => void;
}

const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId, onProjectStart }) => {
  const detail = SERVICE_DETAILS[serviceId];

  if (!detail) return <div className="pt-48 text-center text-charcoal dark:text-off-white">Service not found</div>;

  return (
    <div className="pt-32 pb-24 bg-off-white dark:bg-night transition-colors duration-500 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <header className="max-w-4xl mb-24">
          <span className="text-xs uppercase tracking-[0.4em] text-olive font-bold mb-4 block">Our Expertise</span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-charcoal dark:text-off-white mb-8 leading-none">
            {detail.title}
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <p className="text-xl text-medium-gray dark:text-white/60 leading-relaxed">
              {detail.description}
            </p>
            <p className="text-lg text-charcoal/70 dark:text-white/40 leading-relaxed font-light italic">
              {detail.fullDescription}
            </p>
          </div>
        </header>

        <div className="mb-12 flex justify-between items-end border-b border-charcoal/10 dark:border-white/10 pb-6">
           <h2 className="text-2xl font-black uppercase tracking-widest text-charcoal dark:text-off-white">Case Studies</h2>
           <span className="text-sm font-bold text-olive">{detail.gallery.length} Projects</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {detail.gallery.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-warm-gray dark:bg-night-surface mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-olive font-black mb-1 block">{project.category}</span>
                <h3 className="text-xl font-bold text-charcoal dark:text-off-white">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-32 p-12 bg-charcoal dark:bg-night-surface rounded-[3rem] text-center text-white">
           <h3 className="text-3xl md:text-5xl font-black tracking-tighter mb-8 text-white">Ready to elevate your brand?</h3>
           <p className="text-white/60 mb-12 max-w-xl mx-auto">Let's discuss how our {detail.title.toLowerCase()} expertise can solve your unique business challenges.</p>
           <button 
             onClick={onProjectStart}
             className="btn-shine bg-white text-charcoal px-12 py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-olive hover:text-white transition-all"
           >
              <div className="btn-text-container">
                <span className="btn-text-main">Start a Conversation</span>
                <span className="btn-text-hover">Start a Conversation</span>
              </div>
           </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;
