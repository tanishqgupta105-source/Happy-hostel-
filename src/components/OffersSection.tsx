import React from 'react';
import { useHostel } from '../context/HostelContext';
import { Check, Sparkles, MessageCircle, ArrowRight, Clock, Shield } from 'lucide-react';

interface OffersSectionProps {
  onSelectOffer: (duration: string) => void;
}

export const OffersSection: React.FC<OffersSectionProps> = ({ onSelectOffer }) => {
  const { offers, info } = useHostel();

  return (
    <section id="offers" className="py-16 sm:py-24 bg-[#FAF7F2] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#280826]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#280826]/5 border border-[#D4AF37]/40 text-[#280826] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Special Inauguration Offer</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold tracking-tight">
            Transparent Stays. <span className="font-serif italic text-[#280826]">Unbeatable Value.</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Enjoy fully air-conditioned suite rooms with attached modern bathrooms, 24-hour room service, and hot & cold water at our special rates.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-12">
          {offers.map((offer, index) => {
            const isWholeDay = offer.duration === "Whole Day" || offer.popular;
            return (
              <div
                key={index}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isWholeDay
                    ? 'bg-gradient-to-b from-[#280826] to-[#1E051D] text-white shadow-hover border-2 border-[#D4AF37] md:-translate-y-2'
                    : 'bg-white text-stone-800 shadow-card border border-stone-200 hover:border-[#D4AF37]/50 hover:-translate-y-1'
                }`}
              >
                {/* Badge */}
                {offer.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span
                      className={`px-4 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm ${
                        isWholeDay
                          ? 'bg-gradient-to-r from-[#D4AF37] via-[#F6E7B8] to-[#C39A2C] text-[#280826]'
                          : 'bg-[#280826] text-[#F6E7B8]'
                      }`}
                    >
                      {offer.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Duration Title */}
                  <div className="flex items-center justify-between gap-2 mb-2 pt-2">
                    <h3
                      className={`font-serif text-2xl sm:text-3xl font-bold ${
                        isWholeDay ? 'text-white' : 'text-stone-900'
                      }`}
                    >
                      {offer.duration}
                    </h3>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                        isWholeDay ? 'bg-white/10 text-stone-300' : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      <Clock className="w-3 h-3 inline mr-1" />
                      {offer.durationLabel}
                    </span>
                  </div>

                  <p className={`text-xs sm:text-sm mb-6 ${isWholeDay ? 'text-stone-300' : 'text-stone-600'}`}>
                    {offer.description}
                  </p>

                  {/* Price Tag */}
                  <div className="mb-6 pb-6 border-b border-dashed border-stone-300/30">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-4xl sm:text-5xl font-extrabold tracking-tight font-serif ${
                        isWholeDay ? 'text-[#F6E7B8]' : 'text-[#280826]'
                      }`}>
                        ₹{offer.price}
                      </span>
                      <span className={`text-sm ${isWholeDay ? 'text-stone-400' : 'text-stone-500'}`}>
                        / {offer.duration.toLowerCase()}
                      </span>
                    </div>
                    {offer.originalPrice && (
                      <p className={`text-xs mt-1 ${isWholeDay ? 'text-stone-400' : 'text-stone-400'}`}>
                        Regular Price: <span className="line-through">₹{offer.originalPrice}</span> · Instant Confirmation
                      </p>
                    )}
                  </div>

                  {/* Included List */}
                  <div className="space-y-3 mb-8">
                    <p className={`text-xs font-semibold uppercase tracking-wider ${
                      isWholeDay ? 'text-[#D4AF37]' : 'text-[#280826]'
                    }`}>
                      Included with Stay:
                    </p>
                    {offer.includes.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <div className={`mt-0.5 rounded-full p-0.5 ${
                          isWholeDay ? 'bg-[#D4AF37]/20 text-[#F6E7B8]' : 'bg-[#280826]/10 text-[#280826]'
                        }`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className={isWholeDay ? 'text-stone-200' : 'text-stone-700'}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2.5">
                  <button
                    onClick={() => onSelectOffer(offer.duration)}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                      isWholeDay
                        ? 'bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] hover:brightness-110 shadow-md'
                        : 'bg-[#280826] text-white hover:bg-[#380C35]'
                    }`}
                  >
                    <span>Book {offer.duration} Stay</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={`https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello Happy Stay Hostel, I want to book the ${offer.duration} stay for ₹${offer.price}/-. Is it available?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 border transition-colors ${
                      isWholeDay
                        ? 'text-stone-300 hover:text-white border-white/20 hover:bg-white/10'
                        : 'text-stone-600 hover:text-stone-900 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Monthly PG Stay Callout Banner */}
        <div className="bg-gradient-to-r from-[#280826] via-[#380C35] to-[#280826] rounded-3xl p-6 sm:p-8 text-white border border-[#D4AF37]/30 shadow-card flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center flex-shrink-0 text-[#F6E7B8]">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#F6E7B8] text-[11px] font-semibold uppercase tracking-wider mb-1">
                <span>Shri Ram College Students & Working Professionals</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold">
                Looking for Long-Term Monthly Hostel & PG in Jabalpur?
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-2xl">
                Get monthly student/executive PG packages including AC room, study space, high-speed Wi-Fi, 24/7 water, and security right opposite Kanchan Residency.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <a
              href={`tel:${info.phone}`}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-colors text-center"
            >
              Call: {info.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Happy Stay Hostel, I want to inquire about monthly PG and long-term accommodation for students.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C39A2C] text-[#280826] font-bold text-xs sm:text-sm hover:brightness-110 transition-all text-center flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#280826]" />
              <span>Inquire Monthly PG Rates</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
