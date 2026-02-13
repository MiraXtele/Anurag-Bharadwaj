import React from 'react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-24 md:py-32 bg-off-white dark:bg-night transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-charcoal dark:text-off-white mb-6">
            Stay Updated on Our Progress
          </h2>
          <p className="text-medium-gray dark:text-white/60 text-lg">
            My journey as a designer is a continuous evolution of learning, creativity, and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 relative">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 dark:bg-night-surface/90 backdrop-blur px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-charcoal dark:text-off-white">
                    {post.date}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-charcoal dark:text-off-white group-hover:text-olive transition-colors mb-4">
                {post.title}
              </h3>
              <p className="text-medium-gray dark:text-white/40 leading-relaxed mb-6">
                {post.excerpt}
              </p>
              <a href="#" className="inline-flex items-center space-x-2 font-bold text-xs uppercase tracking-[0.2em] text-charcoal dark:text-off-white border-b border-charcoal/20 dark:border-white/20 pb-1 hover:text-olive hover:border-olive transition-colors">
                <span>Read More</span>
                <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
