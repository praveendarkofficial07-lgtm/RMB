import React from 'react';
import { Compass, MapPin } from 'lucide-react';
import { business } from '../data/business';

export const MapPlaceholder: React.FC = () => {
  return (
    <section className="bg-brand-secondary/40 border-t border-brand-beige py-2 relative overflow-hidden">
      {/* If a googleMapsUrl is provided in business config, render it, else show premium placeholder */}
      {business.googleMapsUrl ? (
        <div className="w-full h-[400px] border-b border-brand-beige">
          <iframe 
            src={business.googleMapsUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title={`${business.name} location map`}
          />
        </div>
      ) : (
        /* Premium Architectural Map Placeholder */
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="bg-white border border-brand-beige p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-brand-secondary text-brand-accent border border-brand-beige rounded-full shrink-0">
                <Compass size={24} className="animate-pulse" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-brand-accent">
                  MAP COMPONENT
                </span>
                <h3 className="font-serif text-lg font-semibold text-brand-charcoal mt-1">
                  Serving Chennai & Surrounding Districts
                </h3>
                <p className="text-xs md:text-sm text-brand-charcoal/70 font-light mt-2 max-w-xl leading-relaxed">
                  Based in Poondhandalam, Chennai. The owner can replace this placeholder with an active Google Business Profile Maps Embed URL in the centralized configuration object (<code>src/data/business.ts</code>).
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 border border-brand-charcoal text-brand-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-widest bg-brand-bg select-none">
                <MapPin size={14} />
                <span>Chennai Service Area</span>
              </div>
              <span className="text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-mono">
                [ Embed Iframe Container ]
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
