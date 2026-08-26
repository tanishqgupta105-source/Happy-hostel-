import React from 'react';
import { hostelInfo } from '../data/hostelData';
import { ShieldCheck, GraduationCap, Coins, Clock4, ArrowUpRight } from 'lucide-react';

interface WhyChooseUsProps {
  onOpenBooking: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenBooking }) => {
  const benefits = [
    {
      icon: ShieldCheck,
      number: "01",
      title: "Safe & Trustworthy Stay",
      desc: "Round-the-clock reception, CCTV surveillance, secure key access, and well-managed staff ensure absolute safety for students and travelers alike.",
    },
    {
      icon: GraduationCap,
      number: "02",
      title: "Walking Distance to Shri Ram College",
      desc: "Located directly in Kuber Parishar lane opposite Kanchan Residency. Save commute time and focus on your studies and work.",
    },
    {
      icon: Coins,
      number: "03",
      title: "Flexible Hourly & Daily Pricing",
      desc: "Pay only for what you need—from ₹399/- for quick 1-hour rest to ₹699/- for whole-day AC suite stays with no hidden charges.",
    },
    {
      icon: Clock4,
      number: "04",
      title: "24/7 Dedicated Support",
      desc: "From 24-hour room service to 24-hour hot shower running water and 11:00 AM checkout, we prioritize your daily comfort.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#1E051D] text-white relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#380C35]/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#D4AF37]/30 text-[#F6E7B8] text-xs font-semibold uppercase tracking-wider mb-3">
            <span>The Happy Stay Promise</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Everything You Need for a <br className="hidden sm:inline" />
            <span className="font-serif italic text-[#F6E7B8]">Better Stay.</span>
          </h2>
          <p className="text-stone-300 text-sm sm:text-base mt-3 max-w-xl">
            Designed to bridge the gap between expensive luxury hotels and basic hostels—giving you hotel-grade AC suites at honest prices.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:bg-white/[0.08] group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#280826] to-[#380C35] border border-[#D4AF37]/40 flex items-center justify-center text-[#F6E7B8] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-2xl font-bold text-stone-500 group-hover:text-[#D4AF37] transition-colors">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#D4AF37]">
                  <span className="font-semibold">Verified Hospitality Standards</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Action strip */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm sm:text-base tracking-wide bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] shadow-xl hover:brightness-110 active:scale-95 transition-all cursor-pointer"
          >
            <span>Book Your Stay Today</span>
            <span className="text-xs opacity-75">· 24h Assistance: {hostelInfo.phoneDisplay}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
