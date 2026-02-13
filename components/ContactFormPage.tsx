
import React, { useState } from 'react';

interface ContactFormPageProps {
  onBack: () => void;
}

const ContactFormPage: React.FC<ContactFormPageProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    type: '',
    phone: '',
    email: '',
    description: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const allFilled = Object.values(formData).every(value => (value as string).trim() !== '');
    
    if (allFilled) {
      // Construct mailto link to ensure details reach the specified Gmail
      const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Business: ${formData.business}\n` +
        `Type: ${formData.type}\n` +
        `Phone: ${formData.phone}\n` +
        `Email: ${formData.email}\n\n` +
        `Project Description:\n${formData.description}`
      );
      
      window.location.href = `mailto:anuragbharadwaj40@gmail.com?subject=${subject}&body=${body}`;

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          business: '',
          type: '',
          phone: '',
          email: '',
          description: ''
        });
      }, 3000);
    } else {
      alert('Please fill out all fields before submitting.');
    }
  };

  return (
    <div className="pt-32 pb-24 bg-off-white dark:bg-night transition-colors duration-500 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={onBack}
            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-widest text-charcoal/50 dark:text-white/40 hover:text-charcoal dark:hover:text-white mb-12 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Home</span>
          </button>

          <header className="mb-20">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-charcoal dark:text-off-white mb-8 leading-none">
              Let's <br /> <span className="text-olive">Connect.</span>
            </h1>
            <p className="text-xl text-medium-gray dark:text-white/60 leading-relaxed max-w-2xl">
              Tell me about your vision. Fill out the form below and it will be sent directly to my Gmail. <br/>
              <span className="text-sm font-bold text-olive uppercase tracking-widest mt-4 block">All fields are required</span>
            </p>
          </header>

          {isSubmitted ? (
            <div className="p-12 bg-olive/10 border border-olive/20 rounded-3xl text-center transition-all duration-500 scale-100 opacity-100">
              <h2 className="text-3xl font-black text-olive mb-4">Redirecting to Email...</h2>
              <p className="text-charcoal/70 dark:text-white/60">Thank you for reaching out. Please send the generated draft in your email client.</p>
            </div>
          ) : (
            <form className="space-y-12" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.3em] text-charcoal/40 dark:text-white/30" htmlFor="name">Name</label>
                  <input 
                    required
                    type="text" 
                    id="name" 
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-charcoal/10 dark:border-white/10 py-4 focus:outline-none focus:border-olive transition-colors text-xl font-medium text-charcoal dark:text-off-white placeholder:text-charcoal/20 dark:placeholder:text-white/10"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.3em] text-charcoal/40 dark:text-white/30" htmlFor="business">Name of business</label>
                  <input 
                    required
                    type="text" 
                    id="business" 
                    value={formData.business}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-charcoal/10 dark:border-white/10 py-4 focus:outline-none focus:border-olive transition-colors text-xl font-medium text-charcoal dark:text-off-white placeholder:text-charcoal/20 dark:placeholder:text-white/10"
                    placeholder="Acme Corp"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.3em] text-charcoal/40 dark:text-white/30" htmlFor="type">What type of business</label>
                  <input 
                    required
                    type="text" 
                    id="type" 
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-charcoal/10 dark:border-white/10 py-4 focus:outline-none focus:border-olive transition-colors text-xl font-medium text-charcoal dark:text-off-white placeholder:text-charcoal/20 dark:placeholder:text-white/10"
                    placeholder="E-commerce, SaaS, etc."
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.3em] text-charcoal/40 dark:text-white/30" htmlFor="phone">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    id="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-charcoal/10 dark:border-white/10 py-4 focus:outline-none focus:border-olive transition-colors text-xl font-medium text-charcoal dark:text-off-white placeholder:text-charcoal/20 dark:placeholder:text-white/10"
                    placeholder="+1 234 567 890"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-[0.3em] text-charcoal/40 dark:text-white/30" htmlFor="email">Gmail / Email</label>
                <input 
                  required
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-charcoal/10 dark:border-white/10 py-4 focus:outline-none focus:border-olive transition-colors text-xl font-medium text-charcoal dark:text-off-white placeholder:text-charcoal/20 dark:placeholder:text-white/10"
                  placeholder="hello@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-[0.3em] text-charcoal/40 dark:text-white/30" htmlFor="description">Description</label>
                <textarea 
                  required
                  id="description" 
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-charcoal/10 dark:border-white/10 py-4 focus:outline-none focus:border-olive transition-colors text-xl font-medium text-charcoal dark:text-off-white placeholder:text-charcoal/20 dark:placeholder:text-white/10 resize-none"
                  placeholder="Briefly describe your project goals..."
                ></textarea>
              </div>

              <div className="pt-8">
                <button 
                  type="submit"
                  className="btn-shine bg-charcoal dark:bg-white text-white dark:text-charcoal px-12 py-6 rounded-2xl font-bold uppercase tracking-[0.2em] hover:bg-olive dark:hover:bg-olive dark:hover:text-white transition-all shadow-2xl flex items-center justify-center group"
                >
                  <div className="btn-text-container">
                    <div className="btn-text-main flex items-center space-x-4">
                      <span>Submit</span>
                      <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                    <div className="btn-text-hover flex items-center space-x-4">
                      <span>Submit</span>
                      <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactFormPage;
