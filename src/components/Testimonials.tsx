import { TESTIMONIALS } from '../data';
import { Star, MessageSquare } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold block font-mono">
            VERIFIED CLIENT REVIEWS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight">
            Hear From Our Happy Clients
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto rounded-full"></div>
          <p className="text-neutral-500 text-sm md:text-base">
            Take a look at what our wonderful community of Hyderabadi homeowners has to say about our professional modular installations, bespoke furniture works, and turnkey handovers.
          </p>
        </div>

        {/* Testimonials List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-feed">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="relative p-8 bg-neutral-50 rounded-lg border border-neutral-150 hover:shadow-xl hover:border-gold/30 transition-all duration-300 flex flex-col justify-between"
              id={`testimonial-card-${review.id}`}
            >
              {/* Star Rating details */}
              <div className="space-y-4 flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex text-gold">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={15} className="fill-current fill-gold text-gold" />
                    ))}
                  </div>
                  <MessageSquare className="text-neutral-300" size={20} />
                </div>

                <p className="text-sm text-neutral-600 leading-relaxed italic font-light pt-2">
                  "{review.comment}"
                </p>
              </div>

              {/* Profile card section */}
              <div className="flex items-center space-x-3 pt-6 border-t border-neutral-200/50 mt-6 shrink-0">
                {/* Initials avatar badge */}
                <div className="w-11 h-11 bg-charcoal border-2 border-gold rounded-full flex items-center justify-center font-bold text-sm tracking-wide text-gold shadow-sm">
                  {review.image}
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-charcoal leading-tight">
                    {review.name}
                  </h4>
                  <span className="text-[10px] text-neutral-400 font-medium">
                    📍 {review.location}
                  </span>
                </div>
              </div>

              {/* Verified badge */}
              <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-600 font-mono text-[9px] font-bold px-2 py-0.5 border border-emerald-200 rounded">
                VERIFIED HOUSE
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
