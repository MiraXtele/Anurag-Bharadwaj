
import React from 'react';
import { PROJECTS } from '../constants';

const WorkPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-off-white dark:bg-night transition-colors duration-500 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <header className="max-w-3xl mb-20">
          <span className="text-xs uppercase tracking-[0.4em] text-olive font-bold mb-4 block">Portfolio</span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-charcoal dark:text-off-white mb-8 leading-none">
            Selected <br /> <span className="text-olive">Projects</span>
          </h1>
          <p className="text-xl text-medium-gray dark:text-white/60 leading-relaxed">
            A comprehensive collection of my work in brand identity, marketing design, and digital experiences. Each project is a solution to a unique challenge.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.concat(PROJECTS).map((project, idx) => ( // Duplicating for variety if list is short
            <div key={`${project.id}-${idx}`} className="group relative">
              <div className="aspect-square overflow-hidden rounded-[2rem] bg-warm-gray dark:bg-night-surface mb-6 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-olive font-black mb-2 block">{project.category}</span>
                <h3 className="text-2xl font-bold text-charcoal dark:text-off-white mb-2">{project.title}</h3>
                <div className="w-full h-[1px] bg-charcoal/5 dark:bg-white/5 group-hover:bg-olive/20 transition-colors"></div>
              </div>
              
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-white/90 dark:bg-night-surface/90 backdrop-blur flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-charcoal dark:text-off-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkPage;
