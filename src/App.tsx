import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';

import Contact from './components/Contact';
import ServiceDetailModal from './components/ServiceDetailModal';
import PrivacyPolicyModal from './components/PrivacyPolicyModal';
import SitemapModal from './components/SitemapModal';
import FloatingActions from './components/FloatingActions';
import { Service } from './types';
import { 
  Instagram, 
  Facebook, 
  Linkedin, 
  Youtube, 
  ArrowUp, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldAlert, 
  HelpCircle,
  Gem,
  ExternalLink
} from 'lucide-react';

export default function App() {
  // Service modal selector
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  
  // Service detail auto-prefill parameter for the contact form
  const [prefilledService, setPrefilledService] = useState<string>('');

  // Auxiliary structural modals
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [sitemapOpen, setSitemapOpen] = useState(false);

  // Quick navigation helper
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Callback to handle choosing "Free consultation" with auto prefilling
  const handleOpenConsultation = (serviceName?: string) => {
    if (serviceName) {
      setPrefilledService(serviceName);
    }
    handleScrollToSection('contact');
  };

  return (
    <div className="relative min-h-screen bg-white transition-all overflow-x-clip antialiased" id="dream-interiors-root">
      
      {/* Premium Header Panel */}
      <Header
        onOpenSitemap={() => setSitemapOpen(true)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Main Structural Page Layout */}
      <main id="primary-content-body">
        
        {/* Hero Section */}
        <Hero
          onOpenConsultation={() => handleOpenConsultation()}
          onScrollToProjects={() => handleScrollToSection('portfolio')}
        />

        {/* About Studio */}
        <About />

        {/* Services Showcase */}
        <Services
          onSelectService={(srv) => setSelectedService(srv)}
          onOpenConsultation={(name) => handleOpenConsultation(name)}
        />

        {/* Gorgeous Work Portfolio Grid */}
        <Portfolio
          onOpenConsultation={(name) => handleOpenConsultation(name)}
        />

        {/* Competitive edges (Why Us) */}
        <WhyChooseUs />

        {/* Architectural 4-Step Process */}
        <Process />



        {/* Main interactive Leads Form + Maps */}
        <Contact
          prefilledService={prefilledService}
          onClearPrefilledService={() => setPrefilledService('')}
        />

      </main>

      {/* Custom Premium Footer Area */}
      <footer className="bg-dark text-white pt-16 pb-8 border-t border-gold/10" id="premium-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/5 pb-10">
          
          {/* Logo Brand coordinates (Cols 1 to 4) */}
          <div className="col-span-1 md:col-span-4 space-y-4" id="footer-logo-block">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 border border-gold rounded flex items-center justify-center bg-gold/10">
                <Gem size={16} className="text-gold" />
              </div>
              <span className="font-serif font-bold text-lg tracking-wider text-white">
                MY DREAM <span className="text-gold">INTERIORS</span>
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
              We specalize in crafting highly durable, functional, and luxury home interiors. From high-gloss acrylic kitchens to bespoke master wardrobes across Hyderabad.
            </p>
            {/* Social media connections */}
            <div className="flex items-center space-x-3 pt-2" id="footer-social-bar">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-gold hover:text-dark rounded transition-colors" aria-label="Instagram">
                <Instagram size={15} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-gold hover:text-dark rounded transition-colors" aria-label="Facebook">
                <Facebook size={15} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-gold hover:text-dark rounded transition-colors" aria-label="LinkedIn">
                <Linkedin size={15} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-gold hover:text-dark rounded transition-colors" aria-label="YouTube">
                <Youtube size={15} />
              </a>
            </div>
          </div>

          {/* Quick linkages grid (Cols 5 to 8) */}
          <div className="col-span-1 md:col-span-4 grid grid-cols-2 gap-6" id="footer-nav-grids">
            {/* Pages column */}
            <div className="space-y-4">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">Discover</h4>
              <ul className="space-y-2 text-xs text-neutral-400">
                <li>
                  <button onClick={() => handleScrollToSection('hero')} className="hover:text-gold transition-colors block text-left cursor-pointer">
                    Home Showcase
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScrollToSection('about')} className="hover:text-gold transition-colors block text-left cursor-pointer">
                    Our Studio
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScrollToSection('services')} className="hover:text-gold transition-colors block text-left cursor-pointer">
                    Interior Designs
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScrollToSection('portfolio')} className="hover:text-gold transition-colors block text-left cursor-pointer">
                    Recent Work
                  </button>
                </li>
              </ul>
            </div>

            {/* Utility links */}
            <div className="space-y-4">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">Directory</h4>
              <ul className="space-y-2 text-xs text-neutral-400 font-sans">
                <li>
                  <button onClick={() => setSitemapOpen(true)} className="hover:text-gold transition-colors flex items-center space-x-1 cursor-pointer">
                    <span>Sitemap</span>
                    <ExternalLink size={10} className="text-gold/65" />
                  </button>
                </li>
                <li>
                  <button onClick={() => setPrivacyOpen(true)} className="hover:text-gold transition-colors flex items-center space-x-1 cursor-pointer">
                    <span>Privacy Policy</span>
                    <ExternalLink size={10} className="text-gold/65" />
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScrollToSection('why-choose-us')} className="hover:text-gold transition-colors block text-left cursor-pointer">
                    Why Customers Trust Us
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScrollToSection('contact')} className="hover:text-gold transition-colors block text-left cursor-pointer">
                    Free Estimate
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick coordinate contacts (Cols 9 to 12) */}
          <div className="col-span-1 md:col-span-4 space-y-4" id="footer-contact-block">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-gold">Studio coordinates</h4>
            <ul className="space-y-3 text-xs text-neutral-300">
              <li className="flex items-start space-x-3 text-neutral-400">
                <MapPin className="text-gold shrink-0 mt-0.5" size={14} />
                <span>Road No. 3, Shobana Colony, Balanagar, Hyderabad - 500042</span>
              </li>
              <li className="flex items-center space-x-3 text-neutral-400">
                <Phone className="text-gold shrink-0" size={14} />
                <a href="tel:+919989412422" className="hover:text-gold transition-colors font-semibold">
                  +91 9989412422
                </a>
              </li>
              <li className="flex items-center space-x-3 text-neutral-400">
                <Mail className="text-gold shrink-0" size={14} />
                <a href="mailto:info@mydreaminteriors.com" className="hover:text-gold transition-colors font-semibold">
                  info@mydreaminteriors.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower corporate signature ribbon */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-500 gap-4" id="footer-legal-ribbon">
          <p>&copy; {new Date().getFullYear()} MY DREAM INTERIORS. All Rights Reserved.</p>
          <div className="flex items-center space-x-1">
            <span>Corporate Site styled in Hyderabad, TN</span>
          </div>
        </div>
      </footer>

      {/* Floating Call & WhatsApp Desk Actions */}
      <FloatingActions />

      {/* Primary detail overlay modal for services */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenConsultation={(name) => handleOpenConsultation(name)}
      />

      {/* Auxiliary popup directories and policies */}
      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <SitemapModal
        isOpen={sitemapOpen}
        onClose={() => setSitemapOpen(false)}
        onNavigate={(id) => handleScrollToSection(id)}
      />

      {/* Quick backup-to-top circular action */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-9 z-40 p-2.5 bg-neutral-900 border border-neutral-800 text-gold hover:text-white rounded-full opacity-60 hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer shadow"
        aria-label="Scroll back to top"
        id="scroll-to-top-btn"
      >
        <ArrowUp size={16} />
      </button>

    </div>
  );
}
