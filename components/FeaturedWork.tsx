
import React from 'react';
import { PROJECTS } from '../constants';

interface FeaturedWorkProps {
  onWorkClick: () => void;
}

const FeaturedWork: React.FC<FeaturedWorkProps> = ({ onWorkClick }) => {
  return (
    <section id="work" className="py-24 md:py-32 bg-warm-gray/30 dark:bg-night-surface/50 transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16 gap-8">
          <div className="w-full">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-charcoal dark:text-white mb-6">
              Recent Work
            </h2>
            <p className="text-medium-gray dark:text-white/60 text-lg lg:whitespace-nowrap">
              Whether you need a striking brand identity, impactful marketing creatives, or a complete visual solution, I’m here to deliver designs that align perfectly with your vision.
            </p>
          </div>
          <div className="hidden lg:block shrink-0">
            <button 
              onClick={onWorkClick}
              className="text-sm font-bold uppercase tracking-widest text-charcoal dark:text-white hover:text-olive transition-colors flex items-center space-x-2"
            >
              <span>View All Work</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className={`group relative overflow-hidden rounded-2xl bg-white dark:bg-night-surface ${project.size === 'large' ? 'md:col-span-8' : 'md:col-span-4'}`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-xs uppercase tracking-widest text-white/70 mb-2">{project.category}</span>
                <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
                <button 
                  onClick={onWorkClick}
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-charcoal group-hover:translate-x-0 -translate-x-4 opacity-0 group-hover:opacity-100 transition-all"
                >
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center text-medium-gray dark:text-white/40 text-sm italic max-w-xl mx-auto">
          "I know what it feels like when your brand struggles to stand out or communicate clearly. My role is to bridge that gap—transforming confusion into clarity and ideas into compelling visual experiences."
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
