
import React, { useState, useEffect, useRef } from 'react';

interface AnimatedNumberProps {
  value: string;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const targetNumber = parseInt(value.replace(/\D/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = targetNumber;
    const duration = 2000;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(counter);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [hasStarted, targetNumber]);

  return (
    <div ref={containerRef} className="text-5xl md:text-7xl font-black text-charcoal dark:text-white group-hover:text-olive transition-colors duration-300 mb-2">
      {displayValue}{suffix}
    </div>
  );
};

const About: React.FC = () => {
  const stats = [
    { label: 'Years of Experience', value: '5+' },
    { label: 'Completed Projects', value: '80+' },
    { label: 'Clients', value: '50+' },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-off-white dark:bg-night transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-charcoal dark:text-white mb-12">
            About Me
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            <div className="space-y-6 text-lg text-medium-gray dark:text-white/60 leading-relaxed">
              <p>
                I’m a Graphic Designer from Agra, India, specializing in modern, conversion-focused visuals that elevate brand presence.
              </p>
              <p>
                I currently work at a branding agency designing strategic creatives for growing brands, while independently freelancing and exploring new creative opportunities.
              </p>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-charcoal dark:text-white uppercase tracking-widest border-b border-charcoal/10 dark:border-white/10 pb-4">
                Design Philosophy
              </h3>
              <p className="text-medium-gray dark:text-white/60 leading-relaxed">
                Strategic minimalism is not just about aesthetics—it's about clarity. I believe in stripping away the unnecessary to let the core message shine through structured grids and intentional spacing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-16 border-t border-charcoal/10 dark:border-white/10">
            {stats.map((stat, idx) => (
              <div key={idx} className="group">
                <AnimatedNumber value={stat.value} />
                <div className="text-sm uppercase tracking-[0.2em] font-bold text-medium-gray dark:text-white/40">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
