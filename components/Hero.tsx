
import React, { useState } from 'react';

interface HeroProps {
  onWorkClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onWorkClick }) => {
  const [hoveredButton, setHoveredButton] = useState<'work' | 'cv' | null>(null);

  const ButtonContent = ({ text, icon }: { text: string; icon: React.ReactNode }) => (
    <div className="btn-text-container">
      <div className="btn-text-main">
        <span>{text}</span>
        {icon}
      </div>
      <div className="btn-text-hover">
        <span>{text}</span>
        {icon}
      </div>
    </div>
  );

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-off-white dark:bg-night transition-colors duration-500">
      {/* Red background block - Width reduced to half of its previous size and positioned to start from the center of the hero image */}
      <div className="absolute top-0 right-0 w-[9vw] md:w-[10.5vw] h-full bg-olive-dark -z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          <div className="lg:col-span-7 flex flex-col justify-center h-full">
            <div className="flex items-center space-x-4 mb-6 flex-wrap gap-y-2">
              <span className="text-xs uppercase tracking-[0.3em] text-medium-gray dark:text-white/40 font-bold">Creative</span>
              <span className="w-8 h-[1px] bg-medium-gray/30 dark:bg-white/10"></span>
              <span className="text-xs uppercase tracking-[0.3em] text-olive font-bold">Self Taught Designer</span>
              <span className="w-8 h-[1px] bg-medium-gray/30 dark:bg-white/10"></span>
              <span className="text-xs uppercase tracking-[0.3em] text-medium-gray dark:text-white/40 font-bold">Since 2024</span>
            </div>
            
            <div className="mb-10">
              <h1 className="text-[12vw] md:text-[8.5rem] leading-[1.0] font-black tracking-tighter text-charcoal dark:text-white">
                Anurag <br /> 
                <span className="text-olive/90">Bharadwaj</span>
              </h1>
            </div>

            <div className="max-w-2xl space-y-10">
              <p className="text-xl md:text-2xl font-light text-charcoal dark:text-white/70 leading-snug md:whitespace-nowrap">
                Where Ideas Become Visual Experiences
              </p>
              
              <div className="flex flex-row items-center gap-4">
                <button 
                  onClick={onWorkClick}
                  onMouseEnter={() => setHoveredButton('work')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className={`btn-shine inline-flex items-center justify-center px-10 py-5 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all duration-300 group shadow-lg whitespace-nowrap
                    ${hoveredButton === 'work' 
                      ? 'bg-olive text-white shadow-olive/20' 
                      : hoveredButton === 'cv'
                        ? 'bg-transparent border border-charcoal/20 dark:border-white/10 text-charcoal dark:text-white'
                        : 'bg-charcoal dark:bg-white text-white dark:text-charcoal'}`}
                >
                  <ButtonContent 
                    text="View My Work" 
                    icon={<svg className="w-4 h-4 ml-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>}
                  />
                </button>

                <a 
                  href="https://docs.google.com/document/d/1akcB5JpdFiGxajm56IxQvchqAyT9kWGufgswJglls5Y/edit?usp=sharing" 
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredButton('cv')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className={`btn-shine inline-flex items-center justify-center px-10 py-5 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all duration-300 group whitespace-nowrap
                    ${hoveredButton === 'cv' 
                      ? 'bg-olive text-white shadow-lg shadow-olive/20 border-transparent' 
                      : 'border border-charcoal/20 dark:border-white/10 text-charcoal dark:text-white bg-transparent'}`}
                >
                  <ButtonContent 
                    text="Download CV" 
                    icon={<svg className="w-4 h-4 ml-4 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>}
                  />
                </a>
              </div>
            </div>

            <div className="mt-16 hidden lg:block opacity-20 dark:opacity-10">
               <div className="w-16 h-16 border-2 border-charcoal/20 dark:border-white/20 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                  <div className="w-2 h-2 bg-charcoal dark:bg-white rounded-full"></div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative group">
            <div className="absolute -top-4 -right-4 w-full h-full bg-white dark:bg-night-surface rounded-[2.5rem] -z-10 transition-all duration-500 shadow-xl"></div>
            
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] group-hover:shadow-[0_48px_96px_-12px_rgba(249,23,61,0.25)] transition-all duration-700 aspect-square">
              <img 
                src="https://i.ibb.co/0p9Vv2Lb/PFP.jpg" 
                alt="Anurag Bharadwaj" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000 ease-out"
              />
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-night-surface p-6 rounded-2xl shadow-xl hidden md:block">
              <div className="text-[10px] uppercase tracking-[0.3em] font-black text-olive mb-1">Status</div>
              <div className="text-sm font-bold text-charcoal dark:text-white">Available for Projects</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
