import React from 'react';

export const Process: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Understand",
      description: "We discuss the space, review your functional needs, take precise measurements, and align on expectations."
    },
    {
      num: "02",
      title: "Plan",
      description: "We map out the structural layout, select materials, and prepare the implementation plan suited for the room configuration."
    },
    {
      num: "03",
      title: "Craft",
      description: "We execute the woodwork and framing, ensuring secure fittings, level joinery, and careful craftsmanship."
    },
    {
      num: "04",
      title: "Finish",
      description: "We run a thorough final inspection to verify alignment and surface quality, then deliver the completed, clean space."
    }
  ];

  return (
    <section id="process" className="py-20 md:py-32 bg-brand-secondary/20 border-y border-brand-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-brand-accent mb-4 block">
            OUR EXECUTION FLOW
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal leading-tight">
            From Idea to Finish.
          </h2>
          <p className="text-sm md:text-base text-brand-charcoal/70 font-light mt-4 leading-relaxed">
            Our step-by-step methodology ensures we maintain quality control over every project phase, with zero surprises.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative">
          {/* Connector Line (Desktop Only) */}
          <div className="absolute top-[35px] left-[5%] right-[5%] h-[1px] bg-brand-beige z-0 hidden lg:block" />

          {steps.map((step, index) => (
            <div key={index} className="flex flex-col relative z-10 group">
              {/* Step Number Circle */}
              <div className="w-16 h-16 flex items-center justify-center bg-brand-bg border border-brand-beige rounded-full font-serif text-xl font-medium text-brand-accent mb-6 shadow-sm transition-all duration-300 group-hover:border-brand-accent group-hover:bg-brand-charcoal group-hover:text-white">
                {step.num}
              </div>

              {/* Step Detail */}
              <h3 className="font-serif text-lg font-semibold text-brand-charcoal mb-3">
                {step.title}
              </h3>
              
              <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed font-light">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
