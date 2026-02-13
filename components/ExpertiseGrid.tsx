
import React from 'react';

const EXPERTISE_DATA = [
  {
    title: "Logo \n Design",
    description: "We make logos that feel right. Not just good-looking but meaningful, memorable and built to last for your brand.",
    icon: (
      <svg className="h-16 w-16 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-1.568-4.564 3.75 3.75 0 00.5 7.485h2.498z" />
      </svg>
    )
  },
  {
    title: "Brand Identity Development",
    description: "A brand is more than a logo. We help you show up the same way everywhere - Online, offline and everything between.",
    icon: (
      <svg className="h-16 w-16 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.127zm9.42 0a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.127zM15 8.25a3 3 0 11-6 0 3 3 0 016 0zm-1.5 0a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
      </svg>
    )
  },
  {
    title: "Packaging \n Design",
    description: "Good packaging tells a story before anyone reads a word. We design packs that stand out, feel great and connect.",
    icon: (
      <svg className="h-16 w-16 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    )
  },
  {
    title: "Website Design \n & Development",
    description: "Your website should work hard and look good. We design sites that are easy to use and built to grow with you.",
    icon: (
      <svg className="h-16 w-16 text-olive" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    )
  }
];

const ExpertiseGrid: React.FC = () => {
  return (
    <section className="py-24 bg-off-white dark:bg-night transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERTISE_DATA.map((item, index) => (
            <div 
              key={index}
              className="service-card group flex h-[450px] w-full flex-col justify-between overflow-hidden rounded-[2.5rem] border border-charcoal/10 dark:border-white/10 p-8 backdrop-blur-[10px] bg-white/5 dark:bg-white/[0.02] hover:border-olive transition-all duration-500 hover:-translate-y-2"
            >
              <div className="lg:mt-6">
                {item.icon}
              </div>

              <div className="mt-12 w-full">
                <h3 className="py-2 text-3xl font-bold tracking-tight text-charcoal dark:text-off-white leading-[1.1] whitespace-pre-line">
                  {item.title}
                </h3>
                <p className="text-medium-gray dark:text-white/40 text-sm opacity-60 leading-relaxed mt-4 group-hover:opacity-100 transition-opacity">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseGrid;
