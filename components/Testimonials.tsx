
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah H.",
      date: "May 2024",
      rating: "4.9",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/86f7f4a2-e44a-49da-9aa4-387df6392695_800w.webp",
      text: '"I\'m amazed at how quickly my skin improved after using these products! My complexion looks brighter, feels smoother, and I\'ve received so many compliments."',
      hoverDir: 'translate-x-3'
    },
    {
      id: 2,
      name: "Jane D.",
      date: "May 2024",
      rating: "5.0",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/419c3346-033b-4638-a935-a2d88a49889c_800w.jpg",
      text: '"I\'ve struggled with dry, sensitive skin for years, but since switching to these products, my skin feels hydrated, calm, and more balanced than ever."',
      hoverDir: '-translate-x-3'
    },
    {
      id: 3,
      name: "Michael R.",
      date: "Apr 2024",
      rating: "4.8",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/68d6b8da-d1ca-48b1-a6ff-a76d865061f1_800w.jpg",
      text: '"The texture of the serum is incredible. It absorbs instantly without leaving any residue. My routine has never been this effective."',
      hoverDir: 'translate-x-3'
    },
    {
      id: 4,
      name: "Lina R.",
      date: "Mar 2024",
      rating: "4.7",
      image: "https://images.pexels.com/photos/3735654/pexels-photo-3735654.jpeg",
      text: '"I love how lightweight everything feels. My routine finally looks minimal but my results feel maximal."',
      hoverDir: '-translate-x-3'
    },
    {
      id: 5,
      name: "Noah S.",
      date: "Jan 2024",
      rating: "5.0",
      image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4a3559c6-d7dc-463f-9b25-ce7529387e3d_800w.webp",
      text: '"From the very first week I noticed a glow I hadn’t seen in years. It genuinely feels like my skin has been reset."',
      hoverDir: 'translate-x-3'
    }
  ];

  return (
    <section className="overflow-hidden bg-[#fafafa] dark:bg-night-surface pt-32 pb-40 relative transition-colors duration-500" id="reviews">
      {/* Giant Background Text */}
      <div className="absolute top-[10%] left-0 right-0 w-full text-center pointer-events-none select-none z-0">
        <h2 className="text-[18vw] font-bold tracking-tighter text-neutral-100 dark:text-white/5 leading-none transition-colors duration-500">
          Client Stories
        </h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        {/* Left Info */}
        <div className="lg:col-span-4 flex flex-col h-full justify-start">
          <div className="mt-4 mb-8">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-charcoal dark:text-white mb-6">
              Happy Clients
            </h2>
            <p className="text-medium-gray dark:text-white/60 text-lg leading-relaxed max-w-sm transition-colors duration-500">
              Our designs are not only strategy-driven but also client-approved. Discover what our partners have to say about their experience working with us.
            </p>
          </div>
        </div>

        {/* Right Carousel */}
        <div 
          className="lg:col-span-8 relative overflow-hidden"
          style={{ 
            maskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)' 
          }}
        >
          {/* Animated track */}
          <div className="testimonial-track flex pb-4 gap-6">
            {/* Original and Duplicate Set for Infinite Scroll */}
            {[...reviews, ...reviews].map((review, index) => (
              <div
                key={`${review.id}-${index}`}
                className="group testimonial-card min-w-[300px] md:min-w-[340px] bg-white dark:bg-night p-4 border border-neutral-100 dark:border-white/5 shadow-sm transition-colors duration-500 rounded-3xl"
              >
                <div className="relative h-48 w-full mb-4 overflow-hidden bg-neutral-100 dark:bg-night-surface rounded-2xl">
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className={`w-full h-full object-cover grayscale group-hover:grayscale-0 transform transition-all duration-700 group-hover:${review.hoverDir}`} 
                  />
                  <div className="absolute top-2 right-2 bg-white dark:bg-night-surface px-2 py-1 text-[10px] font-bold text-olive uppercase tracking-wide border border-neutral-100 dark:border-white/10 rounded-lg">
                    [{review.rating}]
                  </div>
                </div>
                <p className="text-xs text-neutral-600 dark:text-white/60 leading-relaxed mb-6 h-20 overflow-hidden transition-colors duration-500">
                  {review.text}
                </p>
                <div className="flex justify-between items-end border-t border-neutral-100 dark:border-white/10 pt-4">
                  <span className="text-xs font-bold text-neutral-900 dark:text-white">{review.name}</span>
                  <span className="text-[10px] text-neutral-400 dark:text-white/30 uppercase">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .testimonial-track {
          width: max-content;
          animation: testimonial-scroll 45s linear infinite;
        }

        .testimonial-track:hover {
          animation-play-state: paused;
        }

        @keyframes testimonial-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
