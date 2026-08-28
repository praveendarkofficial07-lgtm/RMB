import React from 'react';
import aboutImage from '../assets/images/waran_project_5.png';

interface AboutProps {
  onDiscoverWorkClick: () => void;
}

export const About: React.FC<AboutProps> = ({ onDiscoverWorkClick }) => {
  return (
    <section id="about" className="py-20 md:py-32 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Large image composition */}
          <div className="lg:col-span-6 relative">
            <div className="overflow-hidden image-zoom-container border border-brand-beige p-2 bg-white shadow-sm">
              <img 
                src={aboutImage} 
                alt="Detailed interior workmanship" 
                className="w-full h-[450px] md:h-[550px] object-cover"
              />
            </div>
            {/* Elegant overlay card for architectural editorial style */}
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-brand-charcoal text-white p-6 max-w-[240px] shadow-xl">
              <p className="font-serif text-lg leading-tight mb-2">Quality is in the details.</p>
              <p className="text-[10px] uppercase tracking-widest text-brand-beige/80">Every corner, cut, and finish is executed with precision.</p>
            </div>
          </div>

          {/* Right Side: Editorial brand statement */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-brand-accent mb-4">
              THE RMB WARAN APPROACH
            </span>
            
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal leading-[1.15] mb-6">
              Crafted With Precision.<br />Finished With Care.
            </h2>
            
            <div className="space-y-6 text-brand-charcoal/80 font-light leading-relaxed text-sm md:text-base">
              <p>
                At RMB Waran Interiors, we believe that the true value of an interior space lies in its execution. 
                We specialize in creating refined home interiors and custom window and frame solutions designed to 
                suit the unique spatial requirements of Chennai homes.
              </p>
              <p>
                Our work is defined by careful attention to finishing details, material durability, and functional design. 
                Whether creating bespoke frames or transforming living spaces, we focus on delivering clean craftsmanship 
                that stands the test of time.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-10 border-t border-brand-beige pt-8">
              <div>
                <h4 className="font-serif text-base font-semibold text-brand-charcoal mb-1">Tailored Fit</h4>
                <p className="text-xs text-brand-charcoal/70 leading-relaxed">Solutions designed precisely around your home's layout.</p>
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-brand-charcoal mb-1">Clean Finishing</h4>
                <p className="text-xs text-brand-charcoal/70 leading-relaxed">No cutting corners. We focus on flush joins and seamless finishes.</p>
              </div>
            </div>

            <div className="mt-10">
              <button
                onClick={onDiscoverWorkClick}
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-charcoal hover:text-brand-accent transition-colors duration-300"
              >
                <span>Discover Our Work</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
