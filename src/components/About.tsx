import { motion } from 'motion/react';
import { ShieldCheck, Compass, Users } from 'lucide-react';

export default function About() {
  const stats = [
    { number: '12+', text: 'Years Combined Design Experience' },
    { number: '450+', text: 'Luxury Homes Delivered' },
    { number: '10-Year', text: 'Stellar Material Warranty' },
    { number: '100%', text: 'Customized & Bespoke Planning' },
  ];

  return (
    <section className="py-20 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Photos Left Assembly (Cols 1 to 5) */}
          <div className="lg:col-span-5 relative" id="about-photos">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border border-neutral-100 divide-y divide-neutral-200">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"
                alt="Architect planning modern residential luxury duplex works"
                className="w-full h-80 object-cover"
              />
              <div className="bg-neutral-900 text-white p-6 relative">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold block mb-1">
                  OUR PHILOSOPHY
                </span>
                <p className="font-serif text-lg italic text-neutral-200">
                  "Good design is not just what it looks like; it's how beautifully it integrates with your personal daily rhythm."
                </p>
                <div className="absolute right-6 bottom-4 w-12 h-12 border-b-2 border-r-2 border-gold/40 rounded-br"></div>
              </div>
            </div>

            {/* Behind layout decoration */}
            <div className="absolute -left-4 -top-4 w-28 h-28 border-l-4 border-t-4 border-gold/30 rounded-tl -z-0"></div>
            <div className="absolute -right-4 -bottom-4 w-28 h-28 border-r-4 border-b-4 border-gold/30 rounded-br -z-0"></div>
          </div>

          {/* Copy Right Assembly (Cols 6 to 12) */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8" id="about-copy">
            <div>
              <span className="text-gold uppercase tracking-widest text-xs font-semibold block mb-2 font-mono">
                DISCOVER OUR STUDIO
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight">
                About My Dream Interiors
              </h2>
            </div>

            <p className="text-neutral-600 text-base md:text-lg leading-relaxed font-light">
              We specialize in creating beautiful, functional, and luxurious living spaces. From modular kitchens and wardrobes to complete home renovations, we deliver high-quality craftsmanship and modern designs tailored to every client. Our philosophy is rooted in custom engineering, premium select hardware, and absolute delivery schedule guarantees.
            </p>

            {/* Quick highlight points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold py-2">
              <div className="flex items-center space-x-2 text-charcoal">
                <ShieldCheck className="text-gold shrink-0" size={18} />
                <span>Certified Standard Plywood</span>
              </div>
              <div className="flex items-center space-x-2 text-charcoal">
                <Compass className="text-gold shrink-0" size={18} />
                <span>3D Spatial Visualization</span>
              </div>
              <div className="flex items-center space-x-2 text-charcoal">
                <Users className="text-gold shrink-0" size={18} />
                <span>Experienced Field Crew</span>
              </div>
            </div>

            {/* Stats list */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-neutral-100" id="about-stats-container">
              {stats.map((stat, i) => (
                <div key={i} className="p-4 bg-neutral-50 rounded border border-neutral-150 text-center flex flex-col justify-center">
                  <span className="font-serif text-2xl md:text-3xl font-bold text-gold tracking-tight block">
                    {stat.number}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-medium tracking-wide uppercase mt-1 block leading-tight">
                    {stat.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
