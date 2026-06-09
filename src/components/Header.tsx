import { useState, useEffect } from 'react';
import { Menu, X, Phone, Compass, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenSitemap: () => void;
  onOpenConsultation: () => void;
}

export default function Header({ onOpenSitemap, onOpenConsultation }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { name: 'Home', id: 'hero' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Our Projects', id: 'portfolio' },
    { name: 'Why Us', id: 'why-choose-us' },
    { name: 'Process', id: 'process' },

    { name: 'Contact', id: 'contact' },
  ];

  return (
    <>
      {/* Top mini ribbon */}
      <div className="bg-dark text-white text-[11px] md:text-xs py-2 border-b border-neutral-900 px-4 md:px-8 flex justify-between items-center z-40 relative">
        <div className="flex items-center space-x-1.5 font-sans tracking-wide">
          <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-neutral-400">Serving Premium Designs Across Hyderabad</span>
        </div>
        <div className="flex items-center space-x-4">
          <a
            href="tel:+919989412422"
            className="hover:text-gold transition-colors flex items-center space-x-1 font-semibold"
            id="top-ribbon-phone"
          >
            <Phone size={11} className="text-gold" />
            <span>+91 9989412422</span>
          </a>
          <button
            onClick={onOpenSitemap}
            className="hover:text-gold transition-colors flex items-center space-x-1 font-mono cursor-pointer"
            id="top-ribbon-sitemap"
          >
            <Compass size={11} className="text-gold" />
            <span>SITEMAP</span>
          </button>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-dark/95 backdrop-blur-md shadow-lg border-b border-gold/10 py-3'
            : 'bg-dark/90 backdrop-blur-sm py-4 border-b border-neutral-900/50'
        }`}
        id="main-nav-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo Brand Block */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center space-x-2.5 text-left cursor-pointer group"
            id="header-brand-logo"
            aria-label="Back to top"
          >
            <div className="w-10 h-10 border-2 border-gold rounded flex items-center justify-center bg-gold/10 group-hover:bg-gold transition-all duration-300">
              <span className="font-serif font-bold text-lg text-gold group-hover:text-dark transition-colors">
                M
              </span>
            </div>
            <div>
              <span className="font-serif font-bold text-base md:text-lg tracking-wider text-white block">
                MY DREAM <span className="text-gold text-[17px]">INTERIORS</span>
              </span>
              <span className="text-[9px] md:text-[10px] tracking-widest text-neutral-400 font-mono block uppercase">
                LIVE YOUR DREAM HOUSE
              </span>
            </div>
          </button>

          {/* Large Screen Menu bar */}
          <nav className="hidden lg:flex items-center space-x-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-neutral-300 hover:text-gold text-xs font-semibold tracking-wide uppercase transition-colors relative cursor-pointer pb-1 group"
                id={`nav-${item.id}`}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Header Action Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={onOpenConsultation}
              className="px-4 py-2 bg-gradient-to-r from-gold to-gold-hover text-neutral-900 hover:shadow-lg hover:shadow-gold/20 flex items-center space-x-1 md:space-x-1.5 rounded font-bold text-xs uppercase tracking-wide transition-all duration-300 cursor-pointer"
              id="header-quote-action"
            >
              <span>Get Free Consultation</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Burger menu trigger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-neutral-400 hover:text-gold focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
              id="header-burger-btn"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-[114px] left-0 w-full bg-dark/95 backdrop-blur-lg border-b border-gold/15 z-30 shadow-2xl overflow-hidden"
            id="mobile-drawer-menu"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="block w-full text-left px-3 py-3 border-b border-neutral-900 text-neutral-200 hover:text-gold text-sm font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  id={`mobile-nav-${item.id}`}
                >
                  {item.name}
                </button>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:+919989412422"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-neutral-900 border border-neutral-800 text-gold hover:text-white rounded text-sm font-bold transition-all"
                  id="mobile-drawer-call"
                >
                  <Phone size={15} />
                  <span>Call: 9989412422</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenConsultation();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-gold hover:bg-gold-hover text-neutral-900 rounded text-sm font-bold transition-all cursor-pointer shadow-lg shadow-gold/20"
                  id="mobile-drawer-consult"
                >
                  <span>Book Free Consultation</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
