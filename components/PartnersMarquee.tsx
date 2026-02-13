
import React from 'react';

const PartnersMarquee: React.FC = () => {
  return (
    <section 
      className="border-y overflow-hidden bg-olive border-white/10 pt-10 pb-10"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)'
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-medium text-white uppercase tracking-widest mb-8">
          Our Happy Clients
        </p>
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex gap-16 items-center opacity-100 transition-all duration-500">
            {/* Client List - Using off-white for a refined warm look */}
            <span className="text-xl font-semibold tracking-tight text-off-white">Vidya Amrit</span>
            <span className="text-xl font-bold tracking-tighter italic text-off-white">Satatgram</span>
            <span className="text-xl font-black tracking-tight text-off-white">Ankshastraa</span>
            <span className="text-xl font-medium tracking-wide text-off-white">Shree Surya</span>
            <span className="text-xl font-bold font-serif text-off-white">SmartKeeda</span>
            <span className="text-xl font-semibold tracking-tight text-off-white">Radha Raman Bakery</span>
            <span className="text-xl font-bold tracking-tighter italic text-off-white">SmartRead</span>
            <span className="text-xl font-black tracking-tight text-off-white">Sun Bites Cafe</span>
            
            {/* Duplicate for infinite scroll */}
            <span className="text-xl font-semibold tracking-tight text-off-white">Vidya Amrit</span>
            <span className="text-xl font-bold tracking-tighter italic text-off-white">Satatgram</span>
            <span className="text-xl font-black tracking-tight text-off-white">Ankshastraa</span>
            <span className="text-xl font-medium tracking-wide text-off-white">Shree Surya</span>
            <span className="text-xl font-bold font-serif text-off-white">SmartKeeda</span>
            <span className="text-xl font-semibold tracking-tight text-off-white">Radha Raman Bakery</span>
            <span className="text-xl font-bold tracking-tighter italic text-off-white">SmartRead</span>
            <span className="text-xl font-black tracking-tight text-off-white">Sun Bites Cafe</span>
          </div>
        </div>
      </div>
      <style>{`
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default PartnersMarquee;
