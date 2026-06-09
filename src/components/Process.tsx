import { PROCESS_STEPS } from '../data';
import { CalendarDays, Network, PenTool, Home } from 'lucide-react';

export default function Process() {
  
  // Custom step icon helpers
  const getStepIcon = (step: string) => {
    switch (step) {
      case '01':
        return <CalendarDays size={20} />;
      case '02':
        return <PenTool size={20} />;
      case '03':
        return <Network size={20} />;
      case '04':
        return <Home size={20} />;
      default:
        return <CalendarDays size={20} />;
    }
  };

  return (
    <section className="py-20 bg-neutral-50 relative overflow-hidden" id="process">
      
      {/* Background visual watermarks */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-200 -translate-y-1/2 hidden lg:block z-0 max-w-5xl mx-auto"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold block font-mono">
            WORK TIMELINE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight">
            Our 4-Step Working Process
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto rounded-full"></div>
          <p className="text-neutral-500 text-sm md:text-base">
            An organized, transparent milestone journey engineered to maintain budget outlines and project delivery timelines. Here is how we transform your interior space.
          </p>
        </div>

        {/* Timeline Horizontal / Vertical layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative" id="process-timeline-mesh">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.step}
              className="group bg-white rounded-lg border border-neutral-150 p-8 shadow-sm hover:shadow-lg transition-all duration-300 relative flex flex-col justify-between"
              id={`process-node-${step.step}`}
            >
              <div className="space-y-6">
                
                {/* Upper row: icon, step index */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-neutral-900 border border-neutral-800 text-gold rounded-full shadow">
                    {getStepIcon(step.step)}
                  </div>
                  <span className="font-serif text-4xl font-extrabold text-neutral-100 group-hover:text-gold-soft transition-colors tracking-tight font-mono">
                    {step.step}
                  </span>
                </div>

                {/* Text details */}
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-charcoal group-hover:text-gold-dark transition-colors duration-250">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

              </div>

              {/* Bottom graphic decorative check line */}
              <div className="w-full h-1 bg-neutral-100 group-hover:bg-gold rounded-full mt-8 transition-colors duration-300"></div>

              {/* Desktop connected dots connector badge */}
              <div className="absolute top-1/2 -right-4 w-8 h-8 rounded-full border-2 border-dashed border-neutral-300 bg-neutral-50 hidden lg:flex items-center justify-center -translate-y-1/2 group-last:hidden z-10">
                <span className="w-2.5 h-2.5 bg-gold rounded-full animate-ping"></span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
