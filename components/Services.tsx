
import React from 'react';

const SERVICES_CARDS = [
  {
    id: 'branding',
    title: 'Branding',
    description: 'We make logos that feel right. Not just good-looking but meaningful, memorable and built to last for your brand.',
    icon: (
      <svg className="h-16 w-16" viewBox="0 0 512 512" fill="currentColor">
        <path d="m256 4.054c-138.767 0-251.946 113.179-251.946 251.946s113.179 251.946 251.946 251.946 251.946-113.179 251.946-251.946-113.179-251.946-251.946-251.946zm119.738 339.516c0 4.931-4.037 8.965-8.966 8.965h-221.542c-4.931 0-8.962-4.034-8.962-8.965v-9.235c0-4.932 4.031-8.962 8.962-8.962h221.543c4.929 0 8.966 4.031 8.966 8.962v9.235zm14.458-142.147c-1.135 0-2.254-.115-3.338-.317l-19.431 103.958c-.215-.006-.439-.006-.654-.006h-221.543c-.218 0-.436 0-.657.006l-19.428-103.958c-1.087.202-2.203.317-3.341.317-10.008 0-18.178-8.167-18.178-18.174s8.17-18.178 18.178-18.178 18.177 8.161 18.177 18.178c0 4.098-1.375 7.888-3.678 10.934l54.555 41.175 57.816-60.128c-7.911-2.979-13.56-10.626-13.56-19.56 0-11.498 9.379-20.884 20.887-20.884s20.89 9.385 20.89 20.884c0 8.933-5.653 16.581-13.563 19.56l57.813 60.128 54.555-41.175c-2.302-3.046-3.678-6.836-3.678-10.934 0-10.017 8.17-18.178 18.178-18.178s18.177 8.161 18.177 18.178-8.167 18.174-18.177 18.174z" fillRule="evenodd"/>
      </svg>
    )
  },
  {
    id: 'social-media',
    title: 'Social Media',
    description: 'Strategic and visually compelling social media assets designed to engage and grow your audience across digital platforms.',
    icon: (
      <svg className="h-16 w-16" viewBox="0 0 512 512" fill="currentColor">
        <g id="share_"><path d="m274.72 230.39a2.48 2.48 0 0 1 .37-.17 34.59 34.59 0 1 0 -12.81-26.86 33.84 33.84 0 0 0 .28 4.29q-23.17 11.55-46.28 23.22a34.6 34.6 0 1 0 0 51.53q23 11.64 46.12 23.19c-.08 1-.14 2-.14 3.05a34.62 34.62 0 1 0 11.85-26.05q-23-11.68-46.16-23.23l-.27-.13c.06-.86.1-1.72.1-2.58s0-1.76-.1-2.63l.12-.06q23.5-11.73 46.92-23.57z"/><path d="m256 0c-141.38 0-256 114.62-256 256s114.62 256 256 256 256-114.62 256-256-114.62-256-256-256zm0 396a140 140 0 1 1 140-140 140 140 0 0 1 -140 140z"/></g>
      </svg>
    )
  },
  {
    id: 'print-pdf',
    title: 'Brochures and PDF',
    description: 'High-end editorial layout design for digital and print documents, ensuring a professional and polished brand image.',
    icon: (
      <svg className="h-16 w-16" viewBox="0 0 64 64" fill="currentColor">
        <path d="m39.983 20h-15.968c-.464.014-1.015.2-1.015 1v21.985c.015.464.2 1.015 1 1.015h13v-1c0-2.201 1.794-3 3-3h1v-19c0-.801-.553-.986-1.017-1zm-13.983 4h6c.552 0 1 .448 1 1s-.448 1-1 1h-6c-.552 0-1-.448-1-1s.448-1 1-1zm12 14h-12c-.552 0-1-.448-1-1s.448-1 1-1h12c.552 0 1 .448 1 1s-.448 1-1 1zm0-4h-12c-.552 0-1-.448-1-1s.448-1 1-1h12c.552 0 1 .448 1 1s-.448 1-1 1zm0-4h-12c-.552 0-1-.448-1-1s.448-1 1-1h12c.552 0 1 .448 1 1s-.448 1-1 1z"/><path d="m32 2c-16.568 0-30 13.432-30 30s13.432 30 30 30 30-13.432 30-30-13.432-30-30-30zm11 39c0 .022-.011.04-.013.062-.005.091-.023.179-.053.265-.011.032-.019.063-.033.094-.048.104-.109.202-.193.286 0 0-.001.001-.001.002l-3.999 3.999c-.092.092-.202.166-.324.216-.122.049-.252.076-.384.076h-14c-2.19 0-3-1.791-3-2.995 0-.001 0-.002 0-.003 0 0 0-.001 0-.002v-22c0-2.19 1.791-2.994 2.995-3h.005 16 .002s.001 0 .002 0c1.205.006 2.996.81 2.996 3z"/>
      </svg>
    )
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'User-centered design focused on conversion and intuitive navigation, blending high-end aesthetics with seamless functionality.',
    icon: (
      <svg className="h-16 w-16" viewBox="0 0 32 32" fill="currentColor">
        <g fillRule="evenodd"><path d="m16 7.5a8.5 8.5 0 1 0 8.5 8.5 8.5 8.5 0 0 0 -8.5-8.5zm-2.313 10.813a.5.5 0 0 1 -.707.707l-2.667-2.666a.5.5 0 0 1 0-.708l2.667-2.666a.5.5 0 0 1 .707.707l-2.313 2.313zm4.121-6.155-2.667 8a.5.5 0 0 1 -.949-.316l2.667-8a.5.5 0 0 1 .949.316zm3.879 4.2-2.667 2.662a.5.5 0 1 1 -.707-.707l2.313-2.313-2.313-2.313a.5.5 0 1 1 .707-.707l2.667 2.666a.5.5 0 0 1 0 .708z"/><path d="m16 1.5a14.5 14.5 0 1 0 14.5 14.5 14.507 14.507 0 0 0 -14.5-14.5zm0 24a9.5 9.5 0 1 1 9.5-9.5 9.5 9.5 0 0 1 -9.5 9.5z"/></g>
      </svg>
    )
  }
];

interface ServicesProps {
  onLearnMore: (serviceId: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onLearnMore }) => {
  return (
    <section id="services" className="py-24 md:py-32 bg-off-white dark:bg-night transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-charcoal dark:text-white mb-6">
            My Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_CARDS.map((item) => (
            <div 
              key={item.id}
              onClick={() => onLearnMore(item.id)}
              className="service-card group relative flex h-[450px] w-full flex-col justify-between overflow-hidden rounded-[2.5rem] border border-charcoal/10 dark:border-white/10 p-8 backdrop-blur-[10px] bg-charcoal/[0.02] dark:bg-white/[0.02] hover:border-olive transition-all duration-500 hover:-translate-y-2 cursor-pointer"
            >
              <div className="lg:mt-6 transition-all duration-500">
                <div className="text-olive group-hover:bg-olive group-hover:text-white p-6 w-fit rounded-3xl transition-all duration-500 transform group-hover:scale-110 shadow-sm border border-charcoal/5 dark:border-white/5">
                  <div className="transition-transform duration-500 group-hover:rotate-6">
                    {item.icon}
                  </div>
                </div>
              </div>

              <div className="mt-12 w-full">
                <h3 className="py-2 text-3xl font-bold tracking-tight text-charcoal dark:text-off-white leading-[1.1] whitespace-pre-line group-hover:text-olive transition-colors">
                  {item.title}
                </h3>
                <p className="text-medium-gray dark:text-white/40 text-sm opacity-60 leading-relaxed mt-4 group-hover:opacity-100 transition-opacity">
                  {item.description}
                </p>
                
                <div className="mt-8 flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-olive opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                   <span>Learn More</span>
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>

              {/* Decorative Corner Element */}
              <div className="absolute top-8 right-8 w-6 h-6 opacity-0 group-hover:opacity-20 transition-all duration-500">
                <svg className="w-full h-full text-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
