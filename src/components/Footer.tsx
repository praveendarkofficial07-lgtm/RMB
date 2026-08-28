import React from 'react';
import { business } from '../data/business';

export const Footer: React.FC = () => {
  
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Our Work', href: '#portfolio' },
    { name: 'Process', href: '#process' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-charcoal text-white/95 border-t border-white/5 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 md:mb-20">
          
          {/* Logo & Statement */}
          <div className="md:col-span-5 flex flex-col text-left">
            <span className="font-serif text-xl font-bold tracking-widest leading-none">
              RMB WARAN
            </span>
            <span className="font-sans text-[10px] uppercase font-semibold tracking-[0.25em] text-brand-beige mt-1">
              INTERIORS
            </span>
            <p className="text-xs md:text-sm text-white/60 font-light mt-6 leading-relaxed max-w-sm">
              Crafting better spaces in Chennai with a strict focus on workmanship, precise fitting, and detail-oriented finishes.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 flex flex-col text-left">
            <h4 className="font-serif text-xs font-semibold tracking-widest uppercase text-brand-beige mb-6">
              NAVIGATION
            </h4>
            <nav className="flex flex-col space-y-3.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-xs text-white/70 hover:text-white transition-colors duration-300 font-light"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Location Area Info */}
          <div className="md:col-span-4 flex flex-col text-left">
            <h4 className="font-serif text-xs font-semibold tracking-widest uppercase text-brand-beige mb-6">
              OUR SERVICE FOOTPRINT
            </h4>
            <p className="text-xs text-white/60 font-light leading-relaxed mb-4">
              Providing customized home interiors and window solutions across Chennai, Tamil Nadu.
            </p>
            <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">
              [ Verified Google Reviews: {business.reviewCount} ]
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-white/50">
          <div>
            © 2026 {business.name}. All rights reserved.
          </div>
          <div>
            Designed for RMB Waran Interiors
          </div>
        </div>

      </div>
    </footer>
  );
};
