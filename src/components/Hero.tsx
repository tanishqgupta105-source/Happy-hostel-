import React from 'react';
import { useHostel } from '../context/HostelContext';
import { Sparkles, MapPin, Bed, Clock, ArrowRight, ShieldCheck, PhoneCall, MessageSquare } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const { info } = useHostel();

  return (
    <section id="home" className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#1E051D]">
      {/* Background Photography with Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=2000&q=85"
          alt="Happy Stay Hostel AC Suite Bedroom with luxury bedding and ambient lighting"
          className="w-full h-full object-cover object-center scale-105 animate-subtle filter brightness-90"
        />
        {/* Layered Gradient Overlays to match Brand Wine & Plum */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0419]/95 via-[#280826]/85 to-[#1A0419]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0419] via-transparent to-[#1A0419]/70" />
        {/* Subtle Decorative Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Filigree & Brand Monogram Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#D4AF37]/30 text-[#F6E7B8] text-xs sm:text-sm font-medium mb-5 animate-in fade-in slide-in-from-top-4 duration-700">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="tracking-wide">Hostel & PG Accommodation in Jabalpur</span>
        </div>

        {/* Brand Name Title */}
        <div className="mb-2">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F6E7B8] tracking-widest uppercase font-bold">
            {info.name}
          </h2>
          <div className="flex items-center justify-center gap-3 my-2 text-[#D4AF37]">
            <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase">HOSTELS & PG</span>
            <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Emotionally Appealing Headline from reference */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-bold tracking-tight leading-tight sm:leading-none max-w-3xl mb-4 text-balance">
          Comfort that feels like <span className="font-serif italic font-normal text-[#F6E7B8]">Home</span>
        </h1>

        {/* Supporting concise, authentic value text */}
        <p className="text-stone-200 text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed mb-6 sm:mb-8 text-balance">
          Safe, quiet, and fully air-conditioned suite rooms located conveniently near <span className="text-[#F6E7B8] font-medium">{info.address.landmark}</span>. Enjoy {info.highlights.roomServiceHours}, uninterrupted hot water, and flexible hourly or daily stays.
        </p>

        {/* Key Real Highlights Pill Strip */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mb-8 w-full max-w-2xl">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-stone-200">
            <Bed className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
            <span className="font-semibold text-white">{info.highlights.roomTypeLabel}</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-stone-200">
            <Clock className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
            <span><strong className="text-white">{info.highlights.checkoutTime}</strong></span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-stone-200">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
            <span>{info.highlights.roomServiceHours}</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-stone-200">
            <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
            <span>{info.address.landmark}, {info.address.city}</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenBooking}
            id="hero-book-btn"
            className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] shadow-xl hover:shadow-[#D4AF37]/25 hover:brightness-110 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>Book Your Stay</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#offers"
            id="hero-offers-btn"
            className="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-full font-medium text-sm sm:text-base text-stone-200 hover:text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span>Explore Rooms & Rates</span>
          </a>
        </div>

        {/* Quick Contact & Verified Phone Trust Indicator */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-5 text-xs text-stone-300">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-300 font-medium">Open 24/7 for Inquiries</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${info.phone}`}
              className="flex items-center gap-1.5 text-stone-200 hover:text-[#F6E7B8] transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Call Reception: <strong>{info.phoneDisplay}</strong></span>
            </a>
            <a
              href={`https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Happy Stay Hostel, I am interested in booking a room.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#25D366] hover:underline"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
