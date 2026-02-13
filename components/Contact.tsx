import React from 'react';

interface ContactProps {
  onProjectStart?: () => void;
}

const Contact: React.FC<ContactProps> = ({ onProjectStart }) => {
  const socialLinks = [
    { name: 'Instagram', url: 'https://www.instagram.com/fx.anuragbharadwaj/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/anurag-bharadwaj-gfx' },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-olive-dark text-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8">
              Let's build something impactful.
            </h2>
            <p className="text-white/70 text-xl leading-relaxed mb-12 max-w-lg">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            
            <div className="space-y-8">
               <div className="btn-wrapper -ml-4">
                  <div className="line horizontal top"></div>
                  <div className="line vertical right"></div>
                  <div className="line horizontal bottom"></div>
                  <div className="line vertical left"></div>
                  <div className="dot top left"></div>
                  <div className="dot top right"></div>
                  <div className="dot bottom right"></div>
                  <div className="dot bottom left"></div>
                  
                  <button 
                    onClick={onProjectStart}
                    className="btn bg-[#ffffff] text-charcoal px-10 py-5 group border-none shadow-xl"
                  >
                    <div className="btn-text-container">
                      <div className="btn-text-main flex items-center">
                        <span>Let's Connect</span>
                        <svg className="btn-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor">
                          <path d="M17.6744 11.4075L15.7691 17.1233C15.7072 17.309 15.5586 17.4529 15.3709 17.5087L3.69348 20.9803C3.22819 21.1186 2.79978 20.676 2.95328 20.2155L6.74467 8.84131C6.79981 8.67588 6.92419 8.54263 7.08543 8.47624L12.472 6.25822C12.696 6.166 12.9535 6.21749 13.1248 6.38876L17.5294 10.7935C17.6901 10.9542 17.7463 11.1919 17.6744 11.4075Z" fill="currentColor" fillOpacity="0.2"></path>
                          <path d="M3.2959 20.6016L9.65986 14.2376" strokeWidth="1.5"></path>
                          <path d="M17.7917 11.0557L20.6202 8.22724C21.4012 7.44619 21.4012 6.17986 20.6202 5.39881L18.4989 3.27749C17.7178 2.49645 16.4515 2.49645 15.6704 3.27749L12.842 6.10592" strokeWidth="1.5"></path>
                          <path d="M11.7814 12.1163C11.1956 11.5305 10.2458 11.5305 9.66004 12.1163C9.07426 12.7021 9.07426 13.6519 9.66004 14.2376C10.2458 14.8234 11.1956 14.8234 11.7814 14.2376C12.3671 13.6519 12.3671 12.7021 11.7814 12.1163Z" strokeWidth="1.5"></path>
                        </svg>
                      </div>
                      <div className="btn-text-hover flex items-center">
                        <span>Let's Connect</span>
                        <svg className="btn-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor">
                          <path d="M17.6744 11.4075L15.7691 17.1233C15.7072 17.309 15.5586 17.4529 15.3709 17.5087L3.69348 20.9803C3.22819 21.1186 2.79978 20.676 2.95328 20.2155L6.74467 8.84131C6.79981 8.67588 6.92419 8.54263 7.08543 8.47624L12.472 6.25822C12.696 6.166 12.9535 6.21749 13.1248 6.38876L17.5294 10.7935C17.6901 10.9542 17.7463 11.1919 17.6744 11.4075Z" fill="currentColor" fillOpacity="0.2"></path>
                          <path d="M3.2959 20.6016L9.65986 14.2376" strokeWidth="1.5"></path>
                          <path d="M17.7917 11.0557L20.6202 8.22724C21.4012 7.44619 21.4012 6.17986 20.6202 5.39881L18.4989 3.27749C17.7178 2.49645 16.4515 2.49645 15.6704 3.27749L12.842 6.10592" strokeWidth="1.5"></path>
                          <path d="M11.7814 12.1163C11.1956 11.5305 10.2458 11.5305 9.66004 12.1163C9.07426 12.7021 9.07426 13.6519 9.66004 14.2376C10.2458 14.8234 11.1956 14.8234 11.7814 14.2376C12.3671 13.6519 12.3671 12.7021 11.7814 12.1163Z" strokeWidth="1.5"></path>
                        </svg>
                      </div>
                    </div>
                  </button>
               </div>

               <div className="space-y-4">
                 <span className="text-xs uppercase tracking-[0.4em] text-white/40 block">Or reach out directly</span>
                 <a href="mailto:anuragbhardwaj40@gmail.com" className="text-2xl md:text-4xl font-black hover:text-soft-beige transition-colors block border-b border-white/10 pb-4 break-all">
                  anuragbhardwaj40@gmail.com
                 </a>
                 <div className="flex space-x-8 pt-4">
                    {socialLinks.map(social => (
                      <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors">
                        {social.name}
                      </a>
                    ))}
                 </div>
               </div>
            </div>
          </div>
          
          <div className="relative group cursor-pointer" onClick={onProjectStart}>
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://i.ibb.co/TMk6Jv5L/IMG-20251118-162427.jpg" 
                alt="Anurag Bharadwaj" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 brightness-50 transition-all duration-700 group-hover:scale-110 group-hover:brightness-100"
              />
              <div className="absolute inset-0 flex items-end justify-center pb-12 text-center pointer-events-none">
                 <div className="border border-white/20 p-12 rounded-full backdrop-blur-sm group-hover:bg-white group-hover:text-charcoal transition-all duration-500 pointer-events-auto">
                    <span className="text-sm uppercase tracking-[0.4em] font-black">Say Hello</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;