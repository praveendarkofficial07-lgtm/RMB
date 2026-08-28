import React from 'react';
import { Eye, Shield, User, Hammer } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: Eye,
      title: "Attention to Detail",
      description: "Every visible join, alignment, and final surface finish matters to us. We execute with a focus on clean seams and neat fittings."
    },
    {
      icon: Hammer,
      title: "Quality Workmanship",
      description: "We employ careful, focused workmanship in every assembly. From frame construction to interior finishing, execution quality is paramount."
    },
    {
      icon: Shield,
      title: "Tailored Solutions",
      description: "We don't believe in one-size-fits-all. Every frame, door, and internal solution is shaped around your specific room requirements and lifestyle."
    },
    {
      icon: User,
      title: "Customer-Focused Service",
      description: "Clear communication is maintained from the initial measurement through final delivery. We ensure work matches user expectations and is delivered cleanly."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-brand-accent mb-4 block">
            RMB WARAN ADVANTAGES
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal leading-tight">
            Built on Integrity and Professional Standards.
          </h2>
        </div>

        {/* Reason Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {reasons.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="flex flex-col text-left">
                <div className="w-10 h-10 flex items-center justify-center bg-brand-secondary text-brand-charcoal mb-6 border border-brand-beige">
                  <IconComponent size={18} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-lg font-semibold text-brand-charcoal mb-3">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
