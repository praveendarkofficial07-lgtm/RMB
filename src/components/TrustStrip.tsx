import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { business } from '../data/business';

export const TrustStrip: React.FC = () => {
  return (
    <section className="bg-brand-secondary/40 border-y border-brand-beige py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-brand-beige">
          {/* Rating */}
          <div className="flex flex-col items-center justify-center text-center p-2">
            <div className="flex items-center gap-1 mb-1 text-brand-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" className="stroke-none" />
              ))}
            </div>
            <span className="font-serif text-lg font-semibold text-brand-charcoal leading-none">
              {business.rating.toFixed(1)} ★ Rating
            </span>
            <span className="text-[10px] uppercase tracking-wider text-brand-charcoal/60 mt-1">
              Google Customer Reviews
            </span>
          </div>

          {/* Review Count */}
          <div className="flex flex-col items-center justify-center text-center p-2 pt-6 md:pt-2">
            <span className="font-serif text-lg font-semibold text-brand-charcoal leading-none">
              {business.reviewCount} Reviews
            </span>
            <span className="text-[10px] uppercase tracking-wider text-brand-charcoal/60 mt-1">
              100% Satisfied Clients
            </span>
          </div>

          {/* Focus */}
          <div className="flex flex-col items-center justify-center text-center p-2 pt-6 md:pt-2">
            <span className="font-serif text-lg font-semibold text-brand-charcoal leading-none">
              Custom Interiors
            </span>
            <span className="text-[10px] uppercase tracking-wider text-brand-charcoal/60 mt-1">
              & Window Solutions
            </span>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center justify-center text-center p-2 pt-6 md:pt-2">
            <span className="font-serif text-lg font-semibold text-brand-charcoal leading-none flex items-center gap-1.5 justify-center">
              <MapPin size={16} className="text-brand-accent" />
              Chennai Based
            </span>
            <span className="text-[10px] uppercase tracking-wider text-brand-charcoal/60 mt-1">
              Tamil Nadu Region
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
