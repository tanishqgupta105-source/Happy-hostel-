import React, { useState } from 'react';
import { useHostel } from '../context/HostelContext';
import { X, Calendar, Clock, Phone, MessageCircle, BedDouble, Check, Sparkles } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStayType?: string;
  initialRoomName?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialStayType,
  initialRoomName,
}) => {
  const { info, addInquiry } = useHostel();

  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    stayType: initialStayType || initialRoomName || 'Whole Day AC Suite Stay (₹699)',
    checkInDate: new Date().toISOString().split('T')[0],
    checkInTime: '12:00',
    guestsCount: '1',
    specialRequests: '',
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    // Add to Admin inquiries store
    addInquiry({
      guestName: formData.fullName,
      phone: formData.phone,
      stayType: formData.stayType,
      roomName: initialRoomName,
      checkInDate: formData.checkInDate,
      checkInTime: formData.checkInTime,
      guestsCount: formData.guestsCount,
      notes: formData.specialRequests || 'Website modal reservation',
      source: 'website_modal',
    });

    const message = `*Room Booking Inquiry - ${info.name}*
*Name:* ${formData.fullName}
*Phone:* ${formData.phone}
*Stay Plan:* ${formData.stayType}
*Check-in Date:* ${formData.checkInDate}
*Expected Time:* ${formData.checkInTime}
*Guests:* ${formData.guestsCount}
*Notes:* ${formData.specialRequests || 'None'}`;

    const url = `https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setIsSuccess(true);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 relative my-auto p-6 sm:p-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-900">
              Booking Request Prepared!
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-sm mx-auto">
              Your inquiry has been sent to our WhatsApp desk and registered in our property front-desk records. Our reception team will confirm room availability right away.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`tel:${info.phone}`}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#280826] text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Us Now: {info.phoneDisplay}</span>
              </a>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A88420] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Direct Hostel Reservation</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Book Your Stay
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                {info.name} · {info.highlights.roomTypeLabel} · Jabalpur
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-200 focus:outline-none focus:border-[#280826] text-sm text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-200 focus:outline-none focus:border-[#280826] text-sm text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Stay Option / Tariff
                </label>
                <select
                  value={formData.stayType}
                  onChange={(e) => setFormData({ ...formData, stayType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-stone-200 focus:outline-none focus:border-[#280826] text-sm text-stone-900"
                >
                  <option value="Whole Day AC Suite Stay (₹699)">Whole Day AC Suite Stay (₹699/-)</option>
                  <option value="4 Hours Day Rest Slot (₹499)">4 Hours Day Rest Slot (₹499/-)</option>
                  <option value="1 Hour Quick Rest (₹399)">1 Hour Quick Rest Slot (₹399/-)</option>
                  <option value="Multi-Day AC Suite Stay">Multi-Day AC Suite Stay</option>
                  <option value="Monthly Student / PG Stay">Monthly Student / Executive PG Stay</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Check-in Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={formData.checkInDate}
                      onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 focus:outline-none focus:border-[#280826] text-xs sm:text-sm text-stone-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Estimated Time
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      value={formData.checkInTime}
                      onChange={(e) => setFormData({ ...formData, checkInTime: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 focus:outline-none focus:border-[#280826] text-xs sm:text-sm text-stone-900"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Number of Guests
                </label>
                <select
                  value={formData.guestsCount}
                  onChange={(e) => setFormData({ ...formData, guestsCount: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 focus:outline-none focus:border-[#280826] text-sm text-stone-900"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3+">3+ Guests (Multiple Rooms)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Special Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Student of Shri Ram College, late check-in, etc."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 focus:outline-none focus:border-[#280826] text-xs sm:text-sm text-stone-900"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold text-sm tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] shadow-md hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm & Send via WhatsApp</span>
                </button>
              </div>
            </form>

            <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <span>Instant Call:</span>
              <a
                href={`tel:${info.phone}`}
                className="font-bold text-[#280826] hover:underline"
              >
                {info.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
