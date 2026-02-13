
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (type: 'home' | 'work' | 'service' | 'contact-form', id?: string) => void;
  currentView: 'home' | 'work' | 'service' | 'contact-form';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', target: 'about', type: 'scroll' },
    { name: 'Work', target: 'work', type: 'page' },
    { name: 'Services', target: 'services', type: 'scroll' },
    { name: 'Testimonials', target: 'reviews', type: 'scroll' },
    { name: 'Contact', target: 'contact', type: 'scroll' },
  ] as const;

  const scrollToSection = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleItemClick = (e: React.MouseEvent, item: typeof navItems[number]) => {
    if (item.type === 'page') {
      e.preventDefault();
      onNavigate('work');
    } else {
      e.preventDefault();
      if (currentView !== 'home') {
        onNavigate('home');
        setTimeout(() => {
          scrollToSection(item.target);
        }, 150);
      } else {
        scrollToSection(item.target);
      }
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'bg-white/5 dark:bg-night/5 backdrop-blur-[40px] border-b border-white/10 dark:border-white/5 py-4' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center">
        {/* Left: Logo */}
        <div className="flex-1">
          <button 
            onClick={() => onNavigate('home')}
            className="hover:opacity-70 transition-opacity block"
          >
            <img 
              src="https://i.ibb.co/x88BgJWB/Artboard-3-300x-8.png" 
              alt="ANURAG" 
              className="h-12 md:h-16 w-auto object-contain"
            />
          </button>
        </div>
        
        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center justify-center space-x-10">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.type === 'scroll' ? `#${item.target}` : '#'}
              onClick={(e) => handleItemClick(e, item)}
              className="text-sm font-semibold text-charcoal/70 dark:text-off-white/70 hover:text-charcoal dark:hover:text-off-white transition-colors duration-200 relative group uppercase tracking-widest"
            >
              {item.name}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-olive transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Right: CV Button */}
        <div className="flex-1 flex justify-end items-center">
          <a 
            href="https://docs.google.com/document/d/1akcB5JpdFiGxajm56IxQvchqAyT9kWGufgswJglls5Y/edit?usp=sharing" 
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-shine hidden md:inline-flex items-center space-x-2 border border-white dark:border-white/20 text-white px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-charcoal transition-all duration-300 group ${
              isScrolled ? '!border-charcoal/20 dark:!border-white/20 !text-charcoal dark:!text-off-white hover:!bg-charcoal dark:hover:!bg-off-white hover:!text-white dark:hover:!text-charcoal shadow-sm' : ''
            }`}
          >
            <div className="btn-text-container">
              <div className="btn-text-main flex items-center space-x-2">
                <span>Download CV</span>
                <svg className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <div className="btn-text-hover flex items-center space-x-2">
                <span>Download CV</span>
                <svg className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
            </div>
          </a>

          <button className={`md:hidden ml-4 ${isScrolled ? 'text-charcoal dark:text-off-white' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
