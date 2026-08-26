import React from 'react';
import { Wifi, Utensils, Droplets, BedSingle, Clock, MapPin } from 'lucide-react';

export const InfoStrip: React.FC = () => {
  const highlights = [
    {
      icon: BedSingle,
      title: "20 AC Suite Rooms",
      subtitle: "Plush beds & air conditioning",
    },
    {
      icon: Utensils,
      title: "24 Hrs. Room Service",
      subtitle: "Round-the-clock staff support",
    },
    {
      icon: Droplets,
      title: "24 Hrs. Hot & Cold Water",
      subtitle: "Attached geyser bathrooms",
    },
    {
      icon: Wifi,
      title: "Free High-Speed Wi-Fi",
      subtitle: "Continuous study & work network",
    },
    {
      icon: Clock,
      title: "11 Noon Checkout",
      subtitle: "Relaxed morning departure",
    },
    {
      icon: MapPin,
      title: "Near Shri Ram College",
      subtitle: "Kuber Parishar, Jabalpur",
    },
  ];

  return (
    <section className="relative z-20 -mt-6 sm:-mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-card border border-[#D4AF37]/25 p-4 sm:p-6 lg:p-7">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-stone-100">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center text-center p-2 sm:p-3 ${
                  idx > 0 ? 'pt-4 sm:pt-3' : ''
                }`}
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FAF7F2] border border-[#D4AF37]/30 flex items-center justify-center text-[#A88420] mb-2.5 shadow-sm group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-[#280826]" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-stone-900 leading-tight">
                  {item.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-stone-500 mt-0.5 leading-snug">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
