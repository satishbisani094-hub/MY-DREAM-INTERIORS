import * as Icons from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (service: Service) => void;
  onOpenConsultation: (serviceName: string) => void;
}

export default function Services({ onSelectService, onOpenConsultation }: ServicesProps) {
  
  // Custom helper to dynamically render Lucide Icons by name string
  const renderIcon = (name: string) => {
    // Falls back to Pencil if not found
    const IconComponent = (Icons as any)[name] || Icons.Paintbrush;
    return <IconComponent size={24} className="text-gold" />;
  };

  return (
    <section className="py-20 bg-neutral-50" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold block font-mono">
            WHAT WE CRATE FOR YOU
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight">
            Our Premium Interior Services
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto rounded-full"></div>
          <p className="text-neutral-500 text-sm md:text-base leading-relaxed">
            We deliver exquisite craftsmanship, customized engineering layouts, and certified raw materials for dynamic homes across Hyderabad. Discover our specialization tracks.
          </p>
        </div>

        {/* Services Grid (8 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8" id="services-grid">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-lg border border-neutral-150 overflow-hidden shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-300 flex flex-col justify-between"
              id={`service-card-${service.id}`}
            >
              <div className="relative">
                {/* Product Image */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-neutral-900/0 transition-colors duration-300" />
                </div>

                {/* Floating Icon Frame */}
                <div className="absolute -bottom-6 left-6 p-3 bg-neutral-900 rounded-lg shadow-lg border border-neutral-800 transition-transform duration-300 group-hover:-translate-y-1">
                  {renderIcon(service.iconName)}
                </div>
              </div>

              {/* Text content details */}
              <div className="p-6 pt-10 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-charcoal group-hover:text-gold transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed max-h-[85px] overflow-hidden line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Card actions */}
                <div className="pt-4 flex items-center justify-between gap-2 border-t border-neutral-50 mt-4">
                  <button
                    onClick={() => onSelectService(service)}
                    className="text-xs text-gold dark:text-gold font-bold hover:text-gold-hover flex items-center space-x-1 uppercase group/link cursor-pointer"
                    id={`service-learn-more-${service.id}`}
                  >
                    <span>Learn More</span>
                    <span className="transform translate-x-0 group-hover/link:translate-x-1 transition-transform duration-150">
                      &rarr;
                    </span>
                  </button>
                  <button
                    onClick={() => onOpenConsultation(service.title)}
                    className="text-[10px] bg-neutral-50 hover:bg-gold-soft border border-neutral-200 hover:border-gold/40 px-2.5 py-1.5 rounded text-neutral-600 hover:text-gold-dark font-medium transition-colors cursor-pointer"
                    id={`service-consult-${service.id}`}
                  >
                    Inquire Desk
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
