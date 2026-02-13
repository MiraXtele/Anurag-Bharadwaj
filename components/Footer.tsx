
import React from 'react';

interface FooterProps {
  onNavigate: (page: 'home' | 'work' | 'service' | 'contact-form') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    { name: 'Instagram', url: 'https://www.instagram.com/fx.anuragbharadwaj/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/anurag-bharadwaj-gfx' },
  ];

  return (
    <footer className="bg-charcoal text-white pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/10 pb-12 mb-12">
          <div className="md:col-span-12 lg:col-span-6">
            <button 
              onClick={() => onNavigate('home')} 
              className="mb-8 hover:opacity-80 transition-opacity text-left block"
            >
              <span className="text-[12vw] md:text-[8.5rem] font-black tracking-tighter block leading-[0.9]">
                Anurag
              </span>
            </button>
            <a 
              href="mailto:anuragbhardwaj40@gmail.com" 
              className="text-white/50 hover:text-white transition-colors block mt-8 mb-8 text-xl font-medium"
            >
              anuragbhardwaj40@gmail.com
            </a>
            <p className="text-white/40 max-w-xs">
              Independent Creative Self Taught Designer specializing in editorial digital experiences.
            </p>
          </div>
          
          <div className="md:col-span-4 lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/30">Explore</h3>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('home')} className="text-white/70 hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('home')} className="text-white/70 hover:text-white transition-colors">About</button></li>
              <li><button onClick={() => onNavigate('work')} className="text-white/70 hover:text-white transition-colors">Work</button></li>
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/30">Services</h3>
            <ul className="space-y-2">
              {['Web Design', 'UI/UX', 'Branding', 'Motion'].map(link => (
                <li key={link}><a href="#" className="text-white/70 hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-white/30">Connect</h3>
            <ul className="space-y-2">
              {socialLinks.map(link => (
                <li key={link.name}><a href={link.url} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">{link.name}</a></li>
              ))}
              <li><a href="tel:+917014487977" className="text-white/70 hover:text-white transition-colors">+91 701 448 7977</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs uppercase tracking-widest text-white/30 font-bold">
          <div>© {currentYear} Anurag Bharadwaj. All Rights Reserved.</div>
          <div className="flex space-x-8">
             <a href="#" className="hover:text-white">Privacy Policy</a>
             <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
          <div className="flex items-center space-x-2">
             <span>Back to top</span>
             <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-charcoal transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
             </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
