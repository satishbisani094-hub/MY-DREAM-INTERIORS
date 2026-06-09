import { Phone, MessageSquare } from 'lucide-react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3.5" id="floating-actions-bar">
      
      {/* Floating WhatsApp Action with visual gold-emerald pulse halos */}
      <a
        href="https://wa.me/919989412422?text=Hi%2520My%2520Dream%2520Interiors,%2520I'm%2520looking%2520to%2520get%2520a%2520free%2520home%2520design%2520consultation."
        target="_blank"
        rel="noreferrer"
        className="relative group w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
        aria-label="Direct WhatsApp Chat"
        id="float-whatsapp-btn"
      >
        <MessageSquare size={26} className="relative z-10" />
        {/* Animated radar rings */}
        <span className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-40 -z-0"></span>
        <span className="absolute -inset-1 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-10 transition-opacity"></span>
        
        {/* Info label hover tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-neutral-900 border border-neutral-800 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-xl">
          WhatsApp Desk
        </span>
      </a>

      {/* Floating Phone Call Action with custom gold pulsing halo */}
      <a
        href="tel:+919989412422"
        className="relative group w-14 h-14 bg-gold text-neutral-950 rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border-2 border-white"
        aria-label="Direct Call Studio Desk"
        id="float-call-btn"
      >
        <Phone size={24} className="relative z-10 stroke-[2.5]" />
        {/* Animated radar rings */}
        <span className="absolute inset-0 bg-gold rounded-full animate-pulse opacity-40 -z-0"></span>

        {/* Info label hover tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-neutral-900 border border-neutral-800 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-xl">
          Call Studio: 9989412422
        </span>
      </a>

    </div>
  );
}
