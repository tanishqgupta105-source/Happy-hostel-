import React from 'react';
import { hostelInfo } from '../data/hostelData';
import { Phone, MessageCircle, BedDouble, Sparkles, ShieldCheck } from 'lucide-react';

interface BookingCTAProps {
  onOpenBooking: () => void;
}

export const BookingCTA: React.FC<BookingCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-[#1E051D] via-[#280826] to-[#170316] text-white relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#380C35]/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F6E7B8] text-xs sm:text-sm font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>20 AC Suite Rooms · 24/7 Hospitality</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
          Ready to Make Your <br className="hidden sm:inline" />
          <span className="font-serif italic text-[#F6E7B8]">Stay Happy?</span>
        </h2>

        <p className="text-stone-300 text-sm sm:text-lg max-w-2xl mx-auto font-light leading-relaxed mb-8 sm:mb-10 text-balance">
          Get in touch with us to check availability and plan your stay. Instant confirmation on hourly, daily, and monthly accommodations.
        </p>

        {/* Buttons Grid */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 max-w-xl mx-auto">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm sm:text-base tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <BedDouble className="w-4 h-4" />
            <span>Book Your Stay</span>
          </button>

          <a
            href={`tel:${hostelInfo.phone}`}
            className="w-full sm:w-auto px-7 py-4 rounded-full font-bold text-sm sm:text-base text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <span>Call Now ({hostelInfo.phoneDisplay})</span>
          </a>

          <a
            href={`https://wa.me/${hostelInfo.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Happy Stay Hostel, I want to book a room.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-4 rounded-full font-bold text-sm sm:text-base text-[#25D366] bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Reassurance text */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-stone-400">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
          <span>Zero hidden charges · Instant check-in available · 11:00 AM Checkout</span>
        </div>
      </div>
    </section>
  );
};
