import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Play, ChevronLeft, ChevronRight, X, PhoneCall, MessageSquare, ZoomIn } from 'lucide-react';

interface PortfolioProps {
  onOpenConsultation: (projectName: string) => void;
}

export default function Portfolio({ onOpenConsultation }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    'ALL',
    'Living Room',
    'Modular Kitchen',
    'Bedroom',
    'Wardrobe',
    'False Ceiling',
    'Luxury Interiors'
  ];

  // Filter projects depending on active category selection
  const filteredProjects = activeCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter((proj) => proj.category === activeCategory);

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIndex = lightboxIndex === 0 ? filteredProjects.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIndex);
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIndex = lightboxIndex === filteredProjects.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(nextIndex);
  };

  // Active project in lightbox
  const activeProj: Project | null = lightboxIndex !== null ? filteredProjects[lightboxIndex] : null;

  return (
    <section className="py-20 bg-dark text-white" id="portfolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="text-gold uppercase tracking-widest text-xs font-semibold block font-mono">
              WORK ARCHIVES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              View Our Recent Projects
            </h2>
            <div className="w-16 h-0.5 bg-gold rounded-full"></div>
            <p className="text-neutral-400 text-sm max-w-2xl">
              Take a walk through our portfolio of customized home designs executed across premier residential complexes in Hyderabad (Jubilee Hills, Gachibowli, Madhapur, Kukatpally, and more).
            </p>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-4 border-b border-white/5 scrollbar-none" id="portfolio-categories">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null); // Clear indexes to prevent mapping mismatch
              }}
              className={`px-4 py-2 text-xs md:text-sm font-semibold tracking-wide uppercase transition-all duration-350 cursor-pointer text-nowrap rounded ${
                activeCategory === cat
                  ? 'bg-gold text-neutral-900 font-bold shadow-lg shadow-gold/25'
                  : 'bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
              id={`portfolio-cat-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid Output */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                key={proj.id}
                onClick={() => setLightboxIndex(index)}
                className="group relative bg-white/5 border border-white/10 rounded-lg overflow-hidden cursor-pointer shadow-md shadow-black/40 flex flex-col justify-between"
                id={`portfolio-card-${proj.id}`}
              >
                {/* Visual Cover image */}
                <div className="relative aspect-video overflow-hidden border-b border-white/10">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  {/* Subtle black overlay with icon */}
                  <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="p-3 bg-gold text-dark rounded-full shadow-lg shadow-gold/20 scale-90 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn size={20} className="stroke-[3]" />
                    </div>
                  </div>

                  {/* Category Badge overlay */}
                  <div className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-black/75 backdrop-blur shadow text-[10px] font-bold text-gold border border-gold/25 tracking-widest uppercase rounded">
                    {proj.category}
                  </div>
                </div>

                {/* Caption Details */}
                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-white group-hover:text-gold transition-colors duration-200">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-neutral-400 line-clamp-2">
                    {proj.description}
                  </p>

                  {/* Micro tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {proj.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] bg-white/5 border border-white/10 text-neutral-300 px-1.5 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Custom Lightbox Feature */}
        <AnimatePresence>
          {activeProj && lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md" id="portfolio-lightbox-overlay">
              {/* Back close touch trigger */}
              <div className="absolute inset-0" onClick={() => setLightboxIndex(null)} />

              {/* Close Button top-right */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 z-50 p-2.5 bg-white/10 hover:bg-gold text-white hover:text-dark rounded-full transition-all cursor-pointer shadow"
                aria-label="Close Lightbox"
                id="lightbox-close-btn"
              >
                <X size={22} />
              </button>

              {/* Box Assembly container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative max-w-5xl w-full flex flex-col md:flex-row bg-neutral-900 border border-white/10 rounded-lg overflow-hidden shadow-2xl z-10 max-h-[90vh]"
                id="portfolio-lightbox-card"
              >
                {/* Visual left section with buttons */}
                <div className="relative aspect-video md:aspect-auto md:w-2/3 bg-black flex items-center justify-center overflow-hidden">
                  <img
                    src={activeProj.image}
                    alt={activeProj.title}
                    className="w-full h-full object-contain"
                  />

                  {/* Nav overlays */}
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 p-2 bg-black/60 hover:bg-gold hover:text-dark text-white rounded-full transition-all cursor-pointer border border-white/5"
                    aria-label="Previous"
                    id="lightbox-prev-btn"
                  >
                    <ChevronLeft size={22} className="stroke-[3]" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 p-2 bg-black/60 hover:bg-gold hover:text-dark text-white rounded-full transition-all cursor-pointer border border-white/5"
                    aria-label="Next"
                    id="lightbox-next-btn"
                  >
                    <ChevronRight size={22} className="stroke-[3]" />
                  </button>
                </div>

                {/* Specifications descriptive right column */}
                <div className="p-6 md:p-8 md:w-1/3 flex flex-col justify-between space-y-6 max-h-[50vh] md:max-h-none overflow-y-auto bg-neutral-900">
                  <div className="space-y-4">
                    <span className="px-2 py-0.5 border border-gold/40 text-[10px] text-gold tracking-widest font-mono uppercase bg-gold/10 inline-block rounded">
                      {activeProj.category}
                    </span>
                    <h3 className="font-serif text-2xl font-bold tracking-tight text-white">
                      {activeProj.title}
                    </h3>
                    <p className="text-neutral-300 text-sm leading-relaxed">
                      {activeProj.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                      {activeProj.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] bg-white/5 border border-white/10 text-neutral-400 px-2 py-1 rounded font-mono">
                          #{tag.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions for customer contact generation */}
                  <div className="space-y-3 pt-6 border-t border-white/5">
                    <p className="text-xs text-neutral-400">
                      Love this design model? Get dynamic custom estimates adapted directly to your home coordinates.
                    </p>
                    <div className="flex gap-2">
                      <a
                        href={`https://wa.me/919989412422?text=Hi%20My%20Dream%20Interiors,%20I'm%20interested%20in%20obtaining%20estimates%20for%20project%20*${encodeURIComponent(activeProj.title)}*%20under%20*${encodeURIComponent(activeProj.category)}*.`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 text-neutral-950 px-3.5 py-2.5 rounded font-bold text-xs uppercase cursor-pointer"
                        id="lightbox-wa-btn"
                      >
                        <MessageSquare size={14} className="stroke-[2.5]" />
                        <span>Send WhatsApp</span>
                      </a>
                      <button
                        onClick={() => {
                          setLightboxIndex(null);
                          onOpenConsultation(activeProj.title);
                        }}
                        className="flex-1 flex items-center justify-center space-x-1.5 bg-gold hover:bg-gold-hover text-neutral-950 px-3.5 py-2.5 rounded font-bold text-xs uppercase cursor-pointer"
                        id="lightbox-quote-btn"
                      >
                        <PhoneCall size={14} className="stroke-[2.5]" />
                        <span>Get Estimate</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
