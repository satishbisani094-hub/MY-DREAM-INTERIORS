import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Phone, MessageSquare } from 'lucide-react';
import { Service } from '../types';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onOpenConsultation: (serviceName: string) => void;
}

export default function ServiceDetailModal({ service, onClose, onOpenConsultation }: ServiceDetailModalProps) {
  if (!service) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="service-detail-modal-overlay">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          id="service-detail-modal-backdrop"
        />

        {/* Content Box */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl bg-white dark:bg-dark-card border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col z-10"
          id="service-detail-modal-content"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-gold text-white rounded-full transition-colors duration-200 cursor-pointer"
            aria-label="Close modal"
            id="close-service-modal-btn"
          >
            <X size={20} />
          </button>

          {/* Body Scrollable Area */}
          <div className="overflow-y-auto flex-1">
            {/* Header banner */}
            <div className="relative h-64 md:h-80 w-full" id="service-modal-banner">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent flex items-end p-6 md:p-8">
                <div>
                  <span className="text-gold uppercase tracking-widest text-xs font-semibold px-2.5 py-1 bg-gold/10 border border-gold/30 rounded-full mb-3 inline-block">
                    Super Premium Service
                  </span>
                  <h3 className="font-serif text-2xl md:text-4xl text-white font-semibold">
                    {service.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-6" id="service-modal-body">
              {/* Descriptions */}
              <div>
                <h4 className="text-xs uppercase text-gold tracking-widest font-semibold mb-2">Service Overview</h4>
                <p className="text-gray-700 dark:text-neutral-300 md:text-lg leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              {/* Service Details checklist */}
              <div className="bg-gold-soft border border-gold/20 p-5 rounded-lg">
                <h4 className="font-serif text-lg text-charcoal font-semibold mb-4 border-b border-gold/20 pb-2">
                  What is Included under our Premium Package
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {service.details.map((detail, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-neutral-700">
                      <span className="text-gold shrink-0 mt-0.5">
                        <Check size={16} className="stroke-[3]" />
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center pt-2">
                <div className="border border-neutral-100 p-4 rounded-lg bg-neutral-50">
                  <span className="text-xs text-neutral-400 uppercase tracking-wider block mb-1">Execution Time</span>
                  <span className="font-semibold text-charcoal text-base">15 - 25 Days</span>
                </div>
                <div className="border border-neutral-100 p-4 rounded-lg bg-neutral-50">
                  <span className="text-xs text-neutral-400 uppercase tracking-wider block mb-1">Materials Warranty</span>
                  <span className="font-semibold text-charcoal text-base">Up to 10 Years</span>
                </div>
                <div className="border border-neutral-100 p-4 rounded-lg bg-neutral-50">
                  <span className="text-xs text-neutral-400 uppercase tracking-wider block mb-1">Service Locations</span>
                  <span className="font-semibold text-charcoal text-base">All Hyderabad</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky footer actions */}
          <div className="border-t border-neutral-200 dark:border-neutral-800 p-4 bg-neutral-50 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0" id="service-modal-footer">
            <p className="text-xs text-neutral-500 text-center sm:text-left">
              *All projects include dedicated design consultations, 2D + 3D visuals, and certified premium grade plywood checks.
            </p>
            <div className="flex gap-3 w-full sm:w-auto">
              {/* Whatsapp */}
              <a
                href={`https://wa.me/919989412422?text=Hi%20My%20Dream%20Interiors,%20I'm%20interested%20in%20your%20*${encodeURIComponent(service.title)}*%20services.`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2 border border-emerald-500 bg-white hover:bg-emerald-50 text-emerald-600 rounded text-sm font-medium transition-colors w-1/2 sm:w-auto cursor-pointer"
                id="modal-wa-btn"
              >
                <MessageSquare size={16} />
                <span>WhatsApp</span>
              </a>
              {/* Primary Action */}
              <button
                onClick={() => {
                  onClose();
                  onOpenConsultation(service.title);
                }}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-hover text-neutral-900 rounded font-semibold text-sm transition-colors w-1/2 sm:w-auto cursor-pointer shadow-md shadow-gold/20"
                id="modal-consult-btn"
              >
                <Phone size={16} />
                <span>Book Free Consult</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
