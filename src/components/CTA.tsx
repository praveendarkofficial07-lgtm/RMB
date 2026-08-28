import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { business } from '../data/business';

export const CTA: React.FC = () => {
  
  const handleCallClick = () => {
    if (business.phone) {
      window.location.href = `tel:${business.phone}`;
    } else {
      alert("Contact phone number is configurable. (Owner can set this in src/data/business.ts).");
    }
  };

  const handleWhatsAppClick = () => {
    if (business.whatsapp) {
      const message = encodeURIComponent("Hello RMB Waran Interiors, I would like to make an enquiry.");
      window.open(`https://wa.me/${business.whatsapp}?text=${message}`, '_blank');
    } else {
      alert("WhatsApp number is configurable. (Owner can set this in src/data/business.ts).");
    }
  };

  return (
    <section className="bg-brand-charcoal text-white py-24 md:py-32 relative overflow-hidden">
      {/* Editorial geometric line accents */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] border-t border-r border-white/5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] border-b border-l border-white/5 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-light tracking-tight leading-tight mb-8">
          Let’s Create a Space You’ll<br />Love Coming Home To.
        </h2>
        
        <p className="max-w-xl mx-auto text-sm md:text-base text-white/70 font-light leading-relaxed mb-12">
          Tell us what you're looking for and let's discuss your space. We provide free consultations and spatial planning.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* WhatsApp Button */}
          <button 
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba56] text-white text-xs font-semibold uppercase tracking-widest px-8 py-4 transition-all duration-300 shadow-lg"
          >
            <MessageSquare size={16} fill="currentColor" className="stroke-none" />
            <span>WhatsApp Us</span>
          </button>

          {/* Call Button */}
          <button 
            onClick={handleCallClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-transparent border border-white hover:bg-white hover:text-brand-charcoal text-white text-xs font-semibold uppercase tracking-widest px-8 py-4 transition-all duration-300"
          >
            <Phone size={16} />
            <span>Call Now</span>
          </button>
        </div>
      </div>
    </section>
  );
};
