import React from 'react';
import { facilitiesList } from '../data/hostelData';
import { Wifi, Utensils, Droplets, Wind, Clock, ShieldCheck, Sparkles, MapPin, CheckCircle } from 'lucide-react';

export const Facilities: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wifi': return Wifi;
      case 'Bell': return Utensils;
      case 'Droplets': return Droplets;
      case 'Wind': return Wind;
      case 'Clock': return Clock;
      case 'ShieldCheck': return ShieldCheck;
      case 'Sparkles': return Sparkles;
      case 'MapPin': return MapPin;
      default: return CheckCircle;
    }
  };

  return (
    <section id="facilities" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#280826]/5 text-[#280826] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Modern Amenities</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold tracking-tight">
            Thoughtful Facilities for <br className="hidden sm:inline" />
            <span className="font-serif italic text-[#280826]">Effortless Living</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Every amenity at Happy Stay Hostel is designed to ensure maximum comfort, academic focus, and peace of mind.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilitiesList.map((facility) => {
            const Icon = getIcon(facility.iconName);
            return (
              <div
                key={facility.id}
                className={`p-6 rounded-2xl sm:rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                  facility.highlight
                    ? 'bg-gradient-to-b from-[#FAF7F2] to-white border-[#D4AF37]/40 shadow-soft hover:shadow-card hover:-translate-y-1'
                    : 'bg-white border-stone-200 hover:border-[#D4AF37]/30 hover:shadow-soft hover:-translate-y-1'
                }`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${
                    facility.highlight
                      ? 'bg-[#280826] text-[#F6E7B8] shadow-sm'
                      : 'bg-[#FAF7F2] text-[#280826] border border-stone-200'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>

                {facility.highlight && (
                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center gap-1.5 text-[11px] font-bold text-[#A88420]">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Verified Guest Facility</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
