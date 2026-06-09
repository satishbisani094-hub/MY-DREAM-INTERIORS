import * as Icons from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  
  // Icon solver helper
  const renderIcon = (name: string) => {
    const IconComponent = (Icons as any)[name] || Icons.Compass;
    return <IconComponent size={32} className="text-gold group-hover:scale-110 transition-transform duration-300" />;
  };

  return (
    <section className="py-20 bg-white" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold block font-mono">
            OUR COMPETITIVE EDGE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight">
            Why Choose My Dream Interiors
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto rounded-full"></div>
          <p className="text-neutral-500 text-sm md:text-base leading-relaxed">
            We bridge the gap between imagination and executive precision. Our brand represents durable home interiors built with verified certified wood, timeline guarantees, and bespoke custom design.
          </p>
        </div>

        {/* Feature Grid Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" id="why-choose-grid">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={index}
              className="group p-8 bg-neutral-50 hover:bg-gold-soft border border-neutral-150 hover:border-gold/30 rounded-lg transition-all duration-300 flex flex-col justify-between"
              id={`why-choose-card-${index}`}
            >
              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className="w-16 h-16 bg-neutral-900 rounded-lg flex items-center justify-center border border-neutral-800">
                  {renderIcon(item.icon)}
                </div>

                <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-gold-dark transition-colors duration-250">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              {/* Edge highlight lines */}
              <div className="w-12 h-1 bg-gold/10 group-hover:bg-gold rounded-full mt-6 transition-all duration-300"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
