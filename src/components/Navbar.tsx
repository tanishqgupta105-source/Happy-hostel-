import React, { useState, useEffect } from 'react';
import { useHostel } from '../context/HostelContext';
import { Phone, MessageCircle, Menu, X, BedDouble, Shield, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const { info, openAdminModal, isAdminAuthenticated } = useHostel();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#280826]/95 backdrop-blur-md shadow-lg border-b border-[#D4AF37]/20 py-3'
            : 'bg-gradient-to-b from-[#1E051D]/90 via-[#280826]/70 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Branding */}
          <a
            href="#home"
            id="nav-logo"
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#FAF7F2] to-[#F6E7B8] p-0.5 shadow-md flex items-center justify-center border border-[#D4AF37]/40 flex-shrink-0 group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-full bg-[#280826] flex items-center justify-center">
                <span className="font-serif font-bold text-lg sm:text-xl text-[#F6E7B8] tracking-tight">H</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-bold text-lg sm:text-xl tracking-wide text-white group-hover:text-[#F6E7B8] transition-colors leading-none">
                  HAPPY STAY
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] text-[#D4AF37] uppercase leading-tight mt-0.5">
                Hostels & PG · Jabalpur
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2 bg-[#1A0419]/40 border border-[#D4AF37]/20 backdrop-blur-md px-4 py-1.5 rounded-full">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1 text-sm font-medium text-stone-200 hover:text-[#F6E7B8] hover:bg-white/5 rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={openAdminModal}
              id="nav-admin-btn"
              className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[#F6E7B8] hover:text-white bg-[#280826]/80 hover:bg-[#3B0C38] border border-[#D4AF37]/40 transition-colors cursor-pointer shadow-xs"
              title="Admin & Operations Portal"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Admin {isAdminAuthenticated ? '✓' : ''}</span>
            </button>

            <a
              href={`tel:${info.phone}`}
              id="nav-call-btn"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-stone-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
              title="Call Reception"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{info.phoneDisplay}</span>
            </a>

            <a
              href={`https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Happy Stay Hostel, I want to inquire about room availability.')}`}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-btn"
              className="p-2 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/30 transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenBooking}
              id="nav-book-btn"
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] hover:brightness-110 active:scale-95 shadow-md transition-all duration-150 cursor-pointer flex items-center gap-1.5"
            >
              <BedDouble className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={openAdminModal}
              className="px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-white/10 text-[#F6E7B8] border border-[#D4AF37]/30 flex items-center gap-1"
              title="Admin Portal"
            >
              <Shield className="w-3 h-3 text-[#D4AF37]" />
              <span>Admin</span>
            </button>

            <button
              onClick={onOpenBooking}
              className="sm:hidden px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#D4AF37] to-[#C39A2C] text-[#280826] active:scale-95"
            >
              Book
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
              className="p-2 rounded-lg bg-white/10 text-stone-200 hover:text-white border border-white/15 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-between bg-[#1F061E]/98 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="p-5 border-b border-[#D4AF37]/20 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#280826] border border-[#D4AF37]/40 flex items-center justify-center">
                <span className="font-serif font-bold text-base text-[#F6E7B8]">H</span>
              </div>
              <div>
                <span className="font-serif font-bold text-base text-white">HAPPY STAY HOSTEL</span>
                <p className="text-[10px] text-[#D4AF37] tracking-wider uppercase">Jabalpur · Near Shri Ram College</p>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-full bg-white/10 text-stone-200 hover:text-white cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-6 py-6 overflow-y-auto space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 text-lg font-medium text-stone-200 hover:text-[#F6E7B8] hover:bg-white/5 rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openAdminModal();
              }}
              className="w-full text-left px-4 py-3 text-lg font-medium text-[#F6E7B8] hover:bg-white/5 rounded-xl transition-colors flex items-center justify-between"
            >
              <span>Hostel Admin Portal</span>
              <Shield className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>

          <div className="p-6 border-t border-[#D4AF37]/20 space-y-3 bg-[#170316]">
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${info.phone}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 text-stone-100 font-medium text-sm border border-white/10"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Call Us</span>
              </a>
              <a
                href={`https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Happy Stay Hostel, I want to inquire about room booking.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366]/20 text-[#25D366] font-medium text-sm border border-[#25D366]/30"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 rounded-xl font-bold text-sm tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <BedDouble className="w-4 h-4" />
              <span>Book Your Stay Now</span>
            </button>
            <p className="text-center text-xs text-stone-400">
              Direct Contact: <span className="text-stone-200 font-semibold">{info.phoneDisplay}</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
};
