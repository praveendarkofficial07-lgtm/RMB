import React from 'react';
import { Layout, AppWindow, PenTool as Tool, Compass } from 'lucide-react';
import { services } from '../data/services';
import type { ServiceItem } from '../data/services';

const IconMap = {
  Layout,
  AppWindow,
  Tool,
  Compass
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-brand-secondary/30 border-y border-brand-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-brand-accent mb-4 block">
            OUR SPECIALTIES
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal leading-tight">
            Tailored Interior Work & Finished Solutions
          </h2>
          <p className="text-sm md:text-base text-brand-charcoal/70 font-light mt-4 leading-relaxed">
            From complete home layout coordination to specific window frame installations, we ensure every aspect of our work is finished to client satisfaction.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service: ServiceItem) => {
            const IconComponent = IconMap[service.iconName] || Layout;
            return (
              <div 
                key={service.id}
                className="bg-brand-bg border border-brand-beige p-8 transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-brand-accent group"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-brand-secondary text-brand-charcoal mb-8 group-hover:bg-brand-charcoal group-hover:text-white transition-colors duration-300">
                  <IconComponent size={20} strokeWidth={1.5} />
                </div>
                
                <h3 className="font-serif text-lg font-semibold text-brand-charcoal mb-3">
                  {service.title}
                </h3>
                
                <p className="text-xs md:text-sm text-brand-charcoal/75 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
        
        {/* Under-grid note */}
        <div className="mt-12 text-center text-xs text-brand-charcoal/50 uppercase tracking-wider">
          * Standard services listed above are customizable based on custom dimensions and client designs.
        </div>
      </div>
    </section>
  );
};
