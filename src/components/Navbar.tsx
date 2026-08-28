import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onGetQuoteClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onGetQuoteClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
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
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-brand-bg/95 backdrop-blur-md border-b border-brand-secondary/80 py-4 shadow-sm' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Typographic Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex flex-col tracking-widest text-left focus:outline-none"
        >
          <span className={`font-serif text-lg font-semibold leading-none transition-colors duration-300 ${isScrolled ? 'text-brand-charcoal' : 'text-white'}`}>
            RMB WARAN
          </span>
          <span className={`font-sans text-[10px] uppercase font-medium tracking-[0.25em] mt-1 transition-colors duration-300 ${isScrolled ? 'text-brand-accent' : 'text-brand-beige'}`}>
            INTERIORS
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`text-sm font-medium tracking-wide link-underline transition-colors duration-300 ${
                isScrolled 
                  ? 'text-brand-charcoal hover:text-brand-accent' 
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <button
            onClick={onGetQuoteClick}
            className={`text-xs font-semibold uppercase tracking-widest px-6 py-2.5 border transition-all duration-300 ${
              isScrolled 
                ? 'border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-brand-charcoal'
            }`}
          >
            Get a Quote
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 focus:outline-none"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled || isMobileMenuOpen ? 'text-brand-charcoal' : 'text-white'} size={24} />
          ) : (
            <Menu className={isScrolled ? 'text-brand-charcoal' : 'text-white'} size={24} />
          )}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed inset-0 top-[72px] bg-brand-bg transition-all duration-300 lg:hidden z-40 border-t border-brand-secondary ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full justify-between p-8">
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-2xl font-serif text-brand-charcoal hover:text-brand-accent transition-colors duration-300 py-2 border-b border-brand-secondary/50"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="space-y-4 pb-12">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onGetQuoteClick();
              }}
              className="w-full bg-brand-charcoal text-white text-center text-sm font-semibold uppercase tracking-widest py-4 transition-all duration-300 hover:bg-brand-accent"
            >
              Get a Quote
            </button>
            <p className="text-center text-xs text-brand-charcoal/60 uppercase tracking-widest">
              Serving Chennai & surrounding areas
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
