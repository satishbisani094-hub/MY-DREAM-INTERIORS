import { motion } from 'motion/react';
import { Phone, Calendar, ArrowRight, Star } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onScrollToProjects: () => void;
}

export default function Hero({ onOpenConsultation, onScrollToProjects }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-dark" id="hero">
      {/* Background Image with Rich Glass Overlay & Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1920"
          alt="Luxury living room interior design mockup"
          className="w-full h-full object-cover object-center opacity-45 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-dark/45"></div>
      </div>

      {/* Hero Visual Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-white w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Content (Cols 1 to 7) */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8" id="hero-content">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/30 px-3.5 py-1.5 rounded-full"
            >
              <span className="text-gold uppercase tracking-widest text-[10px] md:text-xs font-bold">
                MY DREAM INTERIORS
              </span>
              <span className="h-4 w-px bg-gold/35"></span>
              <span className="text-neutral-300 text-[10px] md:text-[11px] font-medium italic">
                Live Your Dream House
              </span>
            </motion.div>

            {/* Headline Title */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-white">
                Transform Your House<br />
                Into Your <span className="text-gold tracking-tight">Dream Home</span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-neutral-300 text-base md:text-xl max-w-2xl font-light leading-relaxed"
            >
              Premium Interior Design Solutions for Modern Homes in Hyderabad. From luxury modular kitchens to complete high-end turnkey redesign projects, we craft spaces you love.
            </motion.p>

            {/* Prominent Contact Info Ribbon */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="flex flex-wrap items-center gap-6 text-sm text-neutral-300 py-3 border-y border-neutral-850/60"
            >
              <div className="flex items-center space-x-2.5">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} className="fill-current" />
                  ))}
                </div>
                <span className="font-semibold text-white">450+ Homes Handovered</span>
              </div>
              <div className="h-4 w-px bg-neutral-800 hidden sm:block"></div>
              <div className="flex items-center space-x-1">
                <span className="text-neutral-400">Call Design Desk:</span>
                <a href="tel:+919989412422" className="text-gold font-bold hover:underline">
                  +91 9989412422
                </a>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              {/* Primary Consultation Trigger */}
              <button
                onClick={onOpenConsultation}
                className="px-6 py-4 bg-gold hover:bg-gold-hover text-neutral-950 font-bold rounded flex items-center justify-center space-x-2 tracking-wide uppercase text-sm transition-all shadow-lg hover:shadow-gold/25 cursor-pointer"
                id="hero-free-consult-btn"
              >
                <Calendar size={18} />
                <span>Get Free Consultation</span>
              </button>

              {/* Secondary View Projects */}
              <button
                onClick={onScrollToProjects}
                className="px-6 py-4 bg-transparent border-2 border-white/20 hover:border-gold hover:text-gold text-white font-bold rounded flex items-center justify-center space-x-2 tracking-wide uppercase text-sm transition-all cursor-pointer"
                id="hero-view-projects-btn"
              >
                <span>View Our Projects</span>
                <ArrowRight size={18} />
              </button>
            </motion.div>

          </div>

          {/* Luxury visual micro bento widget (Cols 8 to 12) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:col-span-5 relative"
            id="hero-bento-widget"
          >
            <div className="relative bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl backdrop-blur-md shadow-2xl space-y-6">
              
              {/* Mini Gallery Overlay Image */}
              <div className="relative rounded-lg overflow-hidden h-44 border border-white/10 shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800"
                  alt="Elegant Modular Kitchen designed on-site"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-black/60 backdrop-blur-md border border-gold/30 rounded text-[9px] font-semibold text-gold tracking-widest uppercase">
                  ACTIVE HYDERABAD PROJECT
                </div>
              </div>

              {/* Micro specs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white/5 border border-white/5 rounded">
                  <span className="text-[10px] text-neutral-400 block uppercase tracking-wider">FREE CONSULTATION</span>
                  <span className="text-sm font-bold text-white block mt-0.5">At Your Doorstep</span>
                </div>
                <div className="p-3 bg-white/5 border border-white/5 rounded">
                  <span className="text-[10px] text-neutral-400 block uppercase tracking-wider">PROJECT TIMELINE</span>
                  <span className="text-sm font-bold text-white block mt-0.5">Strict 45 Days</span>
                </div>
              </div>

              {/* Instant WhatsApp Quick Connect */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3 text-xs text-neutral-300">
                <span>Want instant layouts?</span>
                <a
                  href="https://wa.me/919989412422?text=Hi%20My%20Dream%20Interiors,%20I%20saw%2520your%2520beautiful%252520design%2520gallery%2520and%2520need%2520consultation."
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-neutral-900 rounded-full font-bold flex items-center space-x-1.5 transition-colors"
                  id="hero-bento-wa"
                >
                  <span>WhatsApp Mini-Quote</span>
                </a>
              </div>

            </div>

            {/* Glowing aesthetic radial halo behind card */}
            <div className="absolute -inset-10 bg-gold/15 blur-[120px] rounded-full -z-10 animate-pulse"></div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-1 text-xs text-neutral-400">
        <span className="tracking-widest uppercase font-mono animate-bounce text-[9px] text-gold">DISCOVER DETAIL</span>
        <div className="w-1.5 h-8 bg-neutral-800 rounded-full overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-3 bg-gold rounded-full animate-[scroll-dot_1.8s_infinite]"></div>
        </div>
      </div>

      {/* Keyframe animation injected helper */}
      <style>{`
        @keyframes scroll-dot {
          0% { top: 0%; opacity: 0; }
          40% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes subtle-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
}
