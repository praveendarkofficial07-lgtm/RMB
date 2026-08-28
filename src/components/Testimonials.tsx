import React from 'react';
import { Star, MessageSquare } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { business } from '../data/business';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header containing Google Rating Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-xl">
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-brand-accent mb-4 block">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal leading-tight">
              Trusted by Local Clients.
            </h2>
            <p className="text-sm md:text-base text-brand-charcoal/70 font-light mt-4 leading-relaxed">
              Read feedback directly from Chennai homeowners who have chosen RMB Waran Interiors.
            </p>
          </div>

          {/* Rating Summary Card */}
          <div className="bg-brand-secondary/40 border border-brand-beige p-6 flex items-center gap-4 shadow-sm self-start md:self-auto">
            <div className="bg-white p-3 border border-brand-beige rounded-full text-brand-accent">
              <Star size={24} fill="currentColor" className="stroke-none" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-serif text-2xl font-bold text-brand-charcoal leading-none">
                  {business.rating.toFixed(1)}
                </span>
                <span className="text-xs text-brand-charcoal/60">/ 5.0</span>
              </div>
              <div className="text-xs font-medium text-brand-charcoal/80 uppercase tracking-widest mt-1">
                {business.reviewCount} Google Reviews
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div 
              key={item.id}
              className="bg-brand-bg border border-brand-beige p-8 relative flex flex-col justify-between shadow-sm hover:shadow-md hover:border-brand-accent/50 transition-all duration-300"
            >
              {/* Quote Icon overlay */}
              <div className="absolute top-6 right-8 text-brand-secondary">
                <MessageSquare size={36} className="opacity-30" strokeWidth={1} />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-6 text-brand-accent">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" className="stroke-none" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-sm md:text-base text-brand-charcoal/90 italic font-serif leading-relaxed mb-8 flex-grow">
                “{item.content}”
              </blockquote>

              {/* Author */}
              <div className="border-t border-brand-beige/50 pt-4 flex items-center justify-between">
                <div>
                  <cite className="font-serif text-sm font-semibold text-brand-charcoal not-italic">
                    {item.author}
                  </cite>
                  <div className="text-[10px] text-brand-charcoal/50 uppercase tracking-widest mt-0.5">
                    Verified Customer
                  </div>
                </div>
                
                <span className="text-[9px] bg-brand-secondary/80 text-brand-charcoal/70 px-2 py-0.5 border border-brand-beige uppercase font-mono tracking-wider">
                  Google
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* External Link Google Action */}
        <div className="mt-16 text-center">
          {business.googleMapsUrl ? (
            <a 
              href={business.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white px-8 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all duration-300"
            >
              View all reviews on Google
            </a>
          ) : (
            <button 
              disabled
              className="inline-block border border-brand-beige text-brand-charcoal/50 cursor-not-allowed px-8 py-3.5 text-xs font-semibold uppercase tracking-widest"
            >
              View all reviews on Google
            </button>
          )}
        </div>

      </div>
    </section>
  );
};
