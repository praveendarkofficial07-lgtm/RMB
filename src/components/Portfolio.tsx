import React, { useState } from 'react';
import { projects } from '../data/projects';
import type { ProjectItem } from '../data/projects';
import { Lightbox } from './Lightbox';

export const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Interiors' | 'Windows & Frames' | 'Custom Work'>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const filters: ('All' | 'Interiors' | 'Windows & Frames' | 'Custom Work')[] = [
    'All',
    'Interiors',
    'Windows & Frames',
    'Custom Work'
  ];

  // Filter projects
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const openLightbox = (index: number) => {
    // We map index of filtered array back to absolute indices if needed, 
    // but navigating within the filtered set is actually a much better UX!
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? filteredProjects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === filteredProjects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-xl">
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-brand-accent mb-4 block">
              PORTFOLIO
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal leading-tight">
              Work That Speaks For Itself.
            </h2>
            <p className="text-sm md:text-base text-brand-charcoal/70 font-light mt-4 leading-relaxed">
              A closer look at our craftsmanship, detailing, and completed residential solutions in Chennai.
            </p>
          </div>

          {/* Editorial Category Filters */}
          <div className="flex flex-wrap gap-2 md:gap-3 border-b border-brand-beige pb-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setActiveIndex(0);
                }}
                className={`text-xs uppercase tracking-widest px-4 py-2 transition-all duration-300 font-medium ${
                  activeFilter === filter 
                    ? 'text-brand-accent border-b-2 border-brand-accent' 
                    : 'text-brand-charcoal/60 hover:text-brand-charcoal'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12">
          {filteredProjects.map((project: ProjectItem, index: number) => {
            // Create asymmetrical sizing using grid row spans
            // Let's create an alternating column spans:
            // 1st: col-span-7, 2nd: col-span-5, 3rd: col-span-5, 4th: col-span-7...
            let gridColSpan = 'lg:col-span-6';
            let cardHeight = 'h-[300px] md:h-[400px]';

            if (index % 4 === 0) {
              gridColSpan = 'lg:col-span-7';
              cardHeight = 'h-[320px] md:h-[460px]';
            } else if (index % 4 === 1) {
              gridColSpan = 'lg:col-span-5';
              cardHeight = 'h-[320px] md:h-[460px]';
            } else if (index % 4 === 2) {
              gridColSpan = 'lg:col-span-5';
              cardHeight = 'h-[300px] md:h-[400px]';
            } else if (index % 4 === 3) {
              gridColSpan = 'lg:col-span-7';
              cardHeight = 'h-[300px] md:h-[400px]';
            }

            return (
              <div 
                key={project.id}
                onClick={() => openLightbox(index)}
                className={`${gridColSpan} group cursor-pointer`}
              >
                {/* Image Container with Custom Zoom */}
                <div className={`w-full ${cardHeight} overflow-hidden bg-brand-secondary border border-brand-beige p-2 shadow-sm transition-transform duration-500 hover:shadow-md`}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-[600ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                
                {/* Details */}
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-brand-accent">
                      {project.label}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-brand-charcoal group-hover:text-brand-accent transition-colors duration-300 mt-1">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-xs text-brand-charcoal/40 font-mono mt-1">
                    [ 0{index + 1} ]
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 border border-dashed border-brand-beige">
            <p className="text-brand-charcoal/50 text-sm">No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox Trigger */}
      {filteredProjects.length > 0 && (
        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          project={filteredProjects[activeIndex]}
          onPrev={handlePrev}
          onNext={handleNext}
          activeIndex={activeIndex}
          totalCount={filteredProjects.length}
        />
      )}
    </section>
  );
};
