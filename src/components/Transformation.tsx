import React from 'react';

export const Transformation: React.FC = () => {
  return (
    <section className="bg-brand-charcoal text-white py-24 md:py-32 relative overflow-hidden">
      {/* Decorative architectural background line grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute left-[10%] top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute left-[30%] top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute left-[70%] top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute left-[90%] top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute top-[30%] left-0 right-0 h-[1px] bg-white" />
        <div className="absolute top-[70%] left-0 right-0 h-[1px] bg-white" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        <span className="text-[10px] md:text-xs font-semibold tracking-[0.3em] uppercase text-brand-beige mb-6 block">
          FROM SPACE TO SIGNATURE
        </span>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.25] max-w-4xl mx-auto mb-10">
          “A home should feel like a natural extension of who you are — balanced, functional, and crafted down to the smallest detail.”
        </h2>
        
        <div className="w-16 h-[1px] bg-brand-accent mx-auto mb-8" />
        
        <p className="max-w-2xl mx-auto text-sm md:text-base text-white/70 font-light leading-relaxed">
          We approach every project not as a series of installations, but as a deliberate craft. 
          By balancing structural window alignment with custom internal joinery, we transform raw layouts 
          into completed spaces that prioritize comfort, function, and refined finishing.
        </p>
      </div>
    </section>
  );
};
