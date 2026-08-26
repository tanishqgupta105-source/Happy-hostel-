import React, { useState } from 'react';
import { useHostel } from '../context/HostelContext';
import { Calculator, Clock, Bed, ArrowRight, MessageCircle, Sparkles, Check } from 'lucide-react';

interface RateEstimatorProps {
  onOpenBookingWithPreset: (stayType: string) => void;
}

export const RateEstimator: React.FC<RateEstimatorProps> = ({ onOpenBookingWithPreset }) => {
  const { info, offers, addInquiry } = useHostel();

  const [stayPlan, setStayPlan] = useState<'1hr' | '4hr' | '1day' | 'multiday' | 'pg'>('1day');
  const [daysCount, setDaysCount] = useState<number>(2);
  const [roomsCount, setRoomsCount] = useState<number>(1);

  const price1hr = offers.find((o) => o.duration.includes('1'))?.price || 399;
  const price4hr = offers.find((o) => o.duration.includes('4'))?.price || 499;
  const priceWholeDay = offers.find((o) => o.duration.toLowerCase().includes('whole'))?.price || 699;

  const calculateEstimate = () => {
    switch (stayPlan) {
      case '1hr':
        return {
          total: price1hr * roomsCount,
          label: `1 Hour Quick Rest Slot (₹${price1hr})`,
          desc: 'Immediate check-in, AC suite access, fresh towels & sanitized bathroom',
        };
      case '4hr':
        return {
          total: price4hr * roomsCount,
          label: `4 Hours Day Study & Rest Slot (₹${price4hr})`,
          desc: 'Chilled AC environment, high-speed Wi-Fi, work desk & room service',
        };
      case '1day':
        return {
          total: priceWholeDay * roomsCount,
          label: `Whole Day AC Suite Stay (₹${priceWholeDay})`,
          desc: `Overnight stay with ${info.highlights.checkoutTime} next morning + all facilities`,
        };
      case 'multiday':
        return {
          total: priceWholeDay * daysCount * roomsCount,
          label: `${daysCount} Days Stay (${daysCount} Nights)`,
          desc: `Full AC suite accommodation for ${daysCount} nights with daily housekeeping`,
        };
      case 'pg':
        return {
          total: null,
          label: 'Monthly PG Residency Package',
          desc: 'Long-term student & executive accommodation near Shri Ram College with special tariff',
        };
      default:
        return { total: priceWholeDay, label: 'Standard Rate', desc: '' };
    }
  };

  const estimate = calculateEstimate();

  const handleWhatsAppBooking = () => {
    // Record into Admin Inquiries
    addInquiry({
      guestName: 'Website Estimator Visitor',
      phone: info.phoneDisplay,
      stayType: estimate.label,
      checkInDate: new Date().toISOString().split('T')[0],
      checkInTime: '12:00',
      guestsCount: String(roomsCount),
      notes: `Calculated quote for ${roomsCount} room(s)${stayPlan === 'multiday' ? `, ${daysCount} days` : ''}.`,
      estimatedTariff: estimate.total || undefined,
      source: 'rate_estimator',
    });

    const message = `Hello ${info.name}, I calculated a stay rate on your website:
- Plan: ${estimate.label}
- Rooms: ${roomsCount}
${stayPlan === 'multiday' ? `- Duration: ${daysCount} Days` : ''}
${estimate.total ? `- Estimated Total: ₹${estimate.total}/-` : '- Requesting monthly rate quote'}

Please let me know if rooms are available!`;

    const url = `https://wa.me/${info.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#FAF7F2] via-white to-[#FAF7F2] rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#D4AF37]/30 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Col: Selector Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#280826]/5 text-[#280826] text-xs font-semibold uppercase tracking-wider mb-2">
                  <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Interactive Rate Estimator</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900">
                  Estimate Your Stay Cost Instantly
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm mt-1">
                  Choose your expected duration to view the exact price based on our current inauguration rates.
                </p>
              </div>

              {/* Duration Buttons Grid */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2.5">
                  Select Stay Type:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <button
                    onClick={() => setStayPlan('1hr')}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                      stayPlan === '1hr'
                        ? 'bg-[#280826] text-white border-[#280826] shadow-sm'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">1 Hour</span>
                      <span className={`text-xs font-serif font-bold ${stayPlan === '1hr' ? 'text-[#F6E7B8]' : 'text-[#280826]'}`}>₹{price1hr}</span>
                    </div>
                    <p className={`text-[10px] mt-0.5 ${stayPlan === '1hr' ? 'text-stone-300' : 'text-stone-500'}`}>Quick refresh</p>
                  </button>

                  <button
                    onClick={() => setStayPlan('4hr')}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                      stayPlan === '4hr'
                        ? 'bg-[#280826] text-white border-[#280826] shadow-sm'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">4 Hours</span>
                      <span className={`text-xs font-serif font-bold ${stayPlan === '4hr' ? 'text-[#F6E7B8]' : 'text-[#280826]'}`}>₹{price4hr}</span>
                    </div>
                    <p className={`text-[10px] mt-0.5 ${stayPlan === '4hr' ? 'text-stone-300' : 'text-stone-500'}`}>Day study / work</p>
                  </button>

                  <button
                    onClick={() => setStayPlan('1day')}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                      stayPlan === '1day'
                        ? 'bg-[#280826] text-white border-[#280826] shadow-sm'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Whole Day</span>
                      <span className={`text-xs font-serif font-bold ${stayPlan === '1day' ? 'text-[#F6E7B8]' : 'text-[#280826]'}`}>₹{priceWholeDay}</span>
                    </div>
                    <p className={`text-[10px] mt-0.5 ${stayPlan === '1day' ? 'text-stone-300' : 'text-stone-500'}`}>Overnight Suite</p>
                  </button>

                  <button
                    onClick={() => setStayPlan('multiday')}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                      stayPlan === 'multiday'
                        ? 'bg-[#280826] text-white border-[#280826] shadow-sm'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Multi-Day</span>
                      <span className={`text-xs font-serif font-bold ${stayPlan === 'multiday' ? 'text-[#F6E7B8]' : 'text-[#280826]'}`}>₹{priceWholeDay}/d</span>
                    </div>
                    <p className={`text-[10px] mt-0.5 ${stayPlan === 'multiday' ? 'text-stone-300' : 'text-stone-500'}`}>Extended stay</p>
                  </button>

                  <button
                    onClick={() => setStayPlan('pg')}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer sm:col-span-2 ${
                      stayPlan === 'pg'
                        ? 'bg-[#280826] text-white border-[#280826] shadow-sm'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Monthly Student PG</span>
                      <span className={`text-xs font-semibold ${stayPlan === 'pg' ? 'text-[#F6E7B8]' : 'text-[#A88420]'}`}>Best Rates</span>
                    </div>
                    <p className={`text-[10px] mt-0.5 ${stayPlan === 'pg' ? 'text-stone-300' : 'text-stone-500'}`}>Near {info.address.landmark}</p>
                  </button>
                </div>
              </div>

              {/* Adjusters for Multiday and Room Counts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {stayPlan === 'multiday' && (
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Number of Days / Nights:
                    </label>
                    <div className="flex items-center gap-3">
                      {[2, 3, 5, 7].map((d) => (
                        <button
                          key={d}
                          onClick={() => setDaysCount(d)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                            daysCount === d
                              ? 'bg-[#280826] text-[#F6E7B8] border-[#280826]'
                              : 'bg-white text-stone-700 border-stone-200'
                          }`}
                        >
                          {d} Days
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Rooms Required:
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3].map((r) => (
                      <button
                        key={r}
                        onClick={() => setRoomsCount(r)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                          roomsCount === r
                            ? 'bg-[#280826] text-[#F6E7B8] border-[#280826]'
                            : 'bg-white text-stone-700 border-stone-200'
                        }`}
                      >
                        {r} {r === 1 ? 'Room' : 'Rooms'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Price Summary Card */}
            <div className="lg:col-span-5 bg-[#280826] text-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#D4AF37]">
                    Calculated Summary
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-white/10 text-stone-300">
                    {info.highlights.roomTypeLabel}
                  </span>
                </div>

                <div className="my-6">
                  <p className="text-xs text-stone-300 font-medium">
                    {estimate.label}
                  </p>
                  {estimate.total !== null ? (
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl sm:text-5xl font-extrabold font-serif text-[#F6E7B8]">
                        ₹{estimate.total}
                      </span>
                      <span className="text-xs text-stone-400">
                        Total net price
                      </span>
                    </div>
                  ) : (
                    <div className="mt-1">
                      <span className="text-2xl sm:text-3xl font-bold font-serif text-[#F6E7B8]">
                        Contact for Quote
                      </span>
                      <p className="text-xs text-stone-300 mt-1">
                        Tailored for {info.address.landmark} students
                      </p>
                    </div>
                  )}

                  <p className="text-xs text-stone-300 mt-3 leading-relaxed">
                    {estimate.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-white/10 text-xs text-stone-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Free Wi-Fi & 24h Hot Water Included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{info.highlights.roomServiceHours}</span>
                  </div>
                  {stayPlan !== '1hr' && stayPlan !== '4hr' && (
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{info.highlights.checkoutTime}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 space-y-2.5">
                <button
                  onClick={handleWhatsAppBooking}
                  className="w-full py-3.5 rounded-xl font-bold text-sm tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] hover:brightness-110 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Reserve via WhatsApp</span>
                </button>

                <button
                  onClick={() => onOpenBookingWithPreset(estimate.label)}
                  className="w-full py-2.5 rounded-xl font-medium text-xs text-stone-300 hover:text-white border border-white/20 hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Open Inquiry Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
