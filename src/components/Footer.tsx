import React from 'react';
import { useHostel } from '../context/HostelContext';
import { Phone, MessageCircle, Instagram, MapPin, ArrowUp, BedDouble, Shield } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const { info, openAdminModal } = useHostel();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Offers', href: '#offers' },
    { label: 'About', href: '#about' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#190518] text-stone-300 border-t border-[#D4AF37]/20 pt-16 pb-24 sm:pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Col 1: Branding & Tagline */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#280826] border border-[#D4AF37]/50 flex items-center justify-center shadow-md">
                <span className="font-serif font-bold text-xl text-[#F6E7B8]">H</span>
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-white tracking-wide">
                  {info.name.toUpperCase()}
                </h3>
                <p className="text-[11px] font-semibold text-[#D4AF37] tracking-widest uppercase">
                  Hostels & PG · Jabalpur
                </p>
              </div>
            </div>

            <p className="font-serif italic text-[#F6E7B8] text-base">
              “{info.tagline}”
            </p>

            <p className="text-xs sm:text-sm text-stone-400 max-w-sm leading-relaxed">
              Providing modern AC suite accommodations, hourly rest slots, and student PG rooms right near Shri Ram College in Jabalpur, Madhya Pradesh.
            </p>

            {/* Social & Contact Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={info.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#DD2A7B] text-white flex items-center justify-center transition-colors shadow-sm"
                title={`Follow us on Instagram: ${info.instagramHandle}`}
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href={`https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Happy Stay Hostel, I have an inquiry.')}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors shadow-sm"
                title="WhatsApp Us"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              <a
                href={`tel:${info.phone}`}
                aria-label="Phone"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#280826] text-white flex items-center justify-center transition-colors shadow-sm"
                title={`Call ${info.phoneDisplay}`}
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-[#F6E7B8] uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  onClick={openAdminModal}
                  className="text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold pt-1 cursor-pointer"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Hostel Admin Portal</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Address & Booking Info */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-[#F6E7B8] uppercase tracking-wider">
              Hostel Location
            </h4>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-400">
              <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <p className="leading-relaxed">
                {info.address.fullAddress}
              </p>
            </div>

            <div className="pt-2">
              <p className="text-xs text-stone-400">
                Direct Contact: <strong className="text-white">{info.phoneDisplay}</strong>
              </p>
              <p className="text-xs text-stone-400 mt-1">
                Checkout Timing: <strong className="text-[#F6E7B8]">{info.highlights.checkoutTime}</strong>
              </p>
              <button
                onClick={onOpenBooking}
                className="mt-3 px-5 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#E6C36A] text-[#280826] font-bold text-xs shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <BedDouble className="w-3.5 h-3.5" />
                <span>Reserve a Room Now</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© 2026 {info.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={openAdminModal}
              className="text-stone-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Management Portal
            </button>
            <span>{info.highlights.roomTypeLabel} · Jabalpur, MP</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-stone-300 transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
