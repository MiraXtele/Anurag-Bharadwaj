
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PartnersMarquee from './components/PartnersMarquee';
import About from './components/About';
import FeaturedWork from './components/FeaturedWork';
import Services from './components/Services';
import CaseStudy from './components/CaseStudy';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WorkPage from './components/WorkPage';
import ServiceDetailPage from './components/ServiceDetailPage';
import ContactFormPage from './components/ContactFormPage';

export type ViewState = {
  type: 'home' | 'work' | 'service' | 'contact-form';
  id?: string;
};

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>({ type: 'home' });
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      // If there's no saved theme, default to true (dark). If saved as 'light', return false.
      return savedTheme === 'light' ? false : true;
    }
    return true; // Default to dark for initial load
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const navigateTo = (type: ViewState['type'], id?: string) => {
    setView({ type, id });
  };

  const toggleTheme = () => setIsDark(!isDark);

  const renderContent = () => {
    switch (view.type) {
      case 'home':
        return (
          <>
            <Hero onWorkClick={() => navigateTo('work')} />
            <PartnersMarquee />
            <About />
            <FeaturedWork onWorkClick={() => navigateTo('work')} />
            <Services onLearnMore={(id) => navigateTo('service', id)} />
            <CaseStudy />
            <Testimonials />
            <Contact onProjectStart={() => navigateTo('contact-form')} />
          </>
        );
      case 'work':
        return <WorkPage />;
      case 'service':
        return <ServiceDetailPage serviceId={view.id!} onProjectStart={() => navigateTo('contact-form')} />;
      case 'contact-form':
        return <ContactFormPage onBack={() => navigateTo('home')} />;
      default:
        return <Hero onWorkClick={() => navigateTo('work')} />;
    }
  };

  return (
    <main className="antialiased selection:bg-olive selection:text-white bg-off-white dark:bg-night transition-colors duration-500 min-h-screen">
      <Navbar onNavigate={(type) => navigateTo(type)} currentView={view.type} />
      
      {renderContent()}
      
      <Footer onNavigate={(type) => navigateTo(type)} />
      
      {/* Permanent Theme Toggle Button */}
      <button 
        onClick={toggleTheme}
        className="fixed bottom-8 right-8 z-[100] w-14 h-14 bg-charcoal dark:bg-off-white text-off-white dark:text-charcoal rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 hover:scale-110 active:scale-95 group overflow-hidden border border-white/10 dark:border-charcoal/10"
        aria-label="Toggle Theme"
      >
        <div className="relative w-6 h-6">
          {/* Sun Icon */}
          <svg 
            className={`absolute inset-0 transition-all duration-500 ${isDark ? 'rotate-90 opacity-0 scale-0' : 'rotate-0 opacity-100 scale-100'}`} 
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.364 17.636l-.707.707M6.364 6.364l.707-.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
          </svg>
          {/* Moon Icon */}
          <svg 
            className={`absolute inset-0 transition-all duration-500 ${isDark ? 'rotate-0 opacity-100 scale-100' : '-rotate-90 opacity-0 scale-0'}`} 
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </div>
      </button>
      
      {/* Noise Texture */}
      <div className={`fixed inset-0 pointer-events-none transition-opacity duration-500 ${isDark ? 'opacity-0' : 'opacity-[0.03]'}`}>
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>
    </main>
  );
};

export default App;
