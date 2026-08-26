import React from 'react';
import { useHostel } from '../context/HostelContext';
import { Phone, MessageCircle, BedDouble } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenBooking: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOpenBooking }) => {
  const { info } = useHostel();

  return (
    <div
      id="mobile-bottom-bar"
      className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-[#1E051D]/95 backdrop-blur-lg border-t border-[#D4AF37]/30 px-3 py-2.5 shadow-2xl safe-area-pb"
    >
      <div className="grid grid-cols-3 gap-2">
        {/* Call Button */}
        <a
          href={`tel:${info.phone}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white/10 text-white active:bg-white/20 transition-colors text-center"
        >
          <Phone className="w-4 h-4 text-[#D4AF37] mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">Call Us</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Happy Stay Hostel, I would like to inquire about room booking.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#25D366]/20 text-[#25D366] active:bg-[#25D366]/30 border border-[#25D366]/30 transition-colors text-center"
        >
          <MessageCircle className="w-4 h-4 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">WhatsApp</span>
        </a>

        {/* Instant Book Button */}
        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C39A2C] text-[#280826] active:scale-95 transition-all text-center shadow-md font-bold cursor-pointer"
        >
          <BedDouble className="w-4 h-4 mb-0.5" />
          <span className="text-[11px] tracking-tight">Book Now</span>
        </button>
      </div>
    </div>
  );
};
