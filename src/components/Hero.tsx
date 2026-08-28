import React from 'react';
import heroImage from '../assets/images/waran_project_2.png';

interface HeroProps {
  onViewWorkClick: () => void;
  onConsultationClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewWorkClick, onConsultationClick }) => {
  return (
    <section id="home" className="relative h-[95vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Refined residential interior by RMB Waran" 
          className="w-full h-full object-cover object-center opacity-75 scale-100 transition-transform duration-10000 ease-out hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-brand-dark/30 z-10" />
        <div className="absolute inset-0 bg-brand-charcoal/30 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 text-center text-white mt-16">
        <span className="inline-block text-[10px] md:text-xs font-semibold tracking-[0.3em] uppercase text-brand-beige mb-4 md:mb-6 reveal-fade-up">
          INTERIORS • CRAFTSMANSHIP • DETAIL
        </span>
        
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-light tracking-tight leading-[1.1] mb-6 reveal-fade-up [animation-delay:200ms]">
          Spaces Designed to<br />Feel Like Home.
        </h1>
        
        <p className="max-w-2xl mx-auto font-sans text-sm sm:text-base md:text-lg text-white/80 font-light leading-relaxed mb-10 reveal-fade-up [animation-delay:400ms]">
          Thoughtfully crafted interiors and custom solutions for homes that deserve more.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal-fade-up [animation-delay:600ms]">
          <button 
            onClick={onViewWorkClick}
            className="w-full sm:w-auto bg-white text-brand-charcoal hover:bg-brand-secondary text-xs font-semibold uppercase tracking-widest px-8 py-4 transition-all duration-300 shadow-lg"
          >
            View Our Work
          </button>
          <button 
            onClick={onConsultationClick}
            className="w-full sm:w-auto bg-transparent border border-white/60 text-white hover:border-white hover:bg-white/10 text-xs font-semibold uppercase tracking-widest px-8 py-4 transition-all duration-300"
          >
            Get a Free Consultation
          </button>
        </div>

        {/* Location Badge */}
        <div className="absolute bottom-[-10vh] left-0 right-0 flex justify-center reveal-fade-up [animation-delay:800ms]">
          <span className="text-[10px] md:text-xs text-white/60 uppercase tracking-[0.2em] font-medium bg-brand-dark/40 backdrop-blur-md px-4 py-2 border border-white/10 rounded-full">
            Serving Chennai & surrounding areas
          </span>
        </div>
      </div>
    </section>
  );
};
