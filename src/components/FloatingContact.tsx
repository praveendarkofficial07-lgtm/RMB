import React from 'react';
import { Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import { business } from '../data/business';

interface FloatingContactProps {
  onGetQuoteClick: () => void;
}

export const FloatingContact: React.FC<FloatingContactProps> = ({ onGetQuoteClick }) => {
  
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
    <>
      {/* Mobile Floating Sticky Bar (Only visible on screens < 1024px) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-brand-beige grid grid-cols-2 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        {/* WhatsApp Mobile Trigger */}
        <button
          onClick={handleWhatsAppClick}
          className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 active:bg-[#20ba56]"
        >
          <MessageSquare size={16} fill="currentColor" className="stroke-none" />
          <span>WhatsApp</span>
        </button>

        {/* Call Mobile Trigger */}
        <button
          onClick={handleCallClick}
          className="flex items-center justify-center gap-2 bg-brand-charcoal text-white py-4 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 active:bg-brand-accent"
        >
          <Phone size={16} />
          <span>Call Now</span>
        </button>
      </div>

      {/* Desktop Floating Quote Trigger (Only visible on screens >= 1024px) */}
      <div className="fixed bottom-8 right-8 z-40 hidden lg:block">
        <button
          onClick={onGetQuoteClick}
          className="group flex items-center gap-2.5 bg-brand-charcoal hover:bg-brand-accent text-white px-6 py-4 text-xs font-semibold uppercase tracking-widest shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <span>Get a Quote</span>
          <ArrowUpRight size={14} className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </>
  );
};
