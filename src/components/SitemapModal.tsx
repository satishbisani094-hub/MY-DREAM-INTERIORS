import { motion, AnimatePresence } from 'motion/react';
import { X, Network, Home, Info, Heart, MessageSquare, Briefcase, HelpCircle } from 'lucide-react';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function SitemapModal({ isOpen, onClose, onNavigate }: SitemapModalProps) {
  if (!isOpen) return null;

  const handleLinkClick = (id: string) => {
    onClose();
    // Allow animation to complete, then scroll
    setTimeout(() => {
      onNavigate(id);
    }, 200);
  };

  const sections = [
    { id: 'hero', name: 'Home/Banner Showcase', icon: <Home size={16} /> },
    { id: 'about', name: 'About My Dream Interiors', icon: <Info size={16} /> },
    { id: 'services', name: 'Premium Interior Services', icon: <Briefcase size={16} /> },
    { id: 'portfolio', name: 'Living Room & Modular Kitchen Gallery', icon: <Briefcase size={16} /> },
    { id: 'why-choose-us', name: 'Our Competitive Quality Highlights', icon: <Heart size={16} /> },
    { id: 'process', name: '4-Step Architectural Design Timeline', icon: <Network size={16} /> },

    { id: 'contact', name: 'Inquiry Form & Location Map', icon: <HelpCircle size={16} /> }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm" id="sitemap-modal-overlay">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl p-6 md:p-8 z-10 border border-neutral-100"
          id="sitemap-modal"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-4 mb-6">
            <div className="flex items-center space-x-3 text-gold">
              <Network size={28} />
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Interactive Sitemap
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-neutral-100 rounded-full cursor-pointer transition-colors"
              aria-label="Close"
              id="sitemap-modal-close"
            >
              <X size={24} />
            </button>
          </div>

          <p className="text-sm text-neutral-500 mb-6">
            Easily discover different modules of our premium Hyderabad home design portal through this visual directory panel.
          </p>

          {/* Node map visual */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="sitemap-nodes-grid">
            {sections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => handleLinkClick(sec.id)}
                className="flex items-center space-x-3 p-4 bg-neutral-50 hover:bg-gold-soft border border-neutral-150 hover:border-gold/40 rounded transition-all duration-200 text-left cursor-pointer group"
                id={`sitemap-node-${sec.id}`}
              >
                <span className="p-2 bg-neutral-100 group-hover:bg-gold/10 group-hover:text-gold text-neutral-600 rounded shrink-0 transition-colors">
                  {sec.icon}
                </span>
                <div>
                  <h4 className="font-semibold text-sm text-charcoal group-hover:text-gold-dark transition-colors">
                    {sec.name}
                  </h4>
                  <span className="text-xs text-neutral-400 font-mono">
                    #{sec.id}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-3">
            <span>MY DREAM INTERIORS - Live Your Dream House</span>
            <span className="text-gold font-semibold">Active Node Indexing: 2026-06-09</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
