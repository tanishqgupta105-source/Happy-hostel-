import React from 'react';
import { useHostel } from '../context/HostelContext';
import { nearbyLandmarks } from '../data/hostelData';
import { MapPin, Navigation, Compass, GraduationCap, Building2, Phone, ExternalLink } from 'lucide-react';

export const Location: React.FC = () => {
  const { info } = useHostel();

  return (
    <section id="location" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#280826]/5 text-[#280826] text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Prime {info.address.city} Location</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold tracking-tight">
            Stay Close to <span className="font-serif italic text-[#280826]">What Matters</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Conveniently situated right next to {info.address.landmark} in the peaceful neighborhood of {info.address.street}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Address & Landmark Details Card */}
          <div className="lg:col-span-5 bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/30 shadow-soft flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#280826] text-[#F6E7B8] flex items-center justify-center mb-6 shadow-sm">
                <Compass className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-stone-900 mb-2">
                Property Address
              </h3>

              {/* Exact Address formatted */}
              <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm mb-6 space-y-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#280826] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-stone-900">
                      {info.name}
                    </p>
                    <p className="text-xs sm:text-sm text-stone-700 font-medium mt-1">
                      {info.address.landmark},
                    </p>
                    <p className="text-xs text-stone-600">
                      {info.address.street},
                    </p>
                    <p className="text-xs text-stone-600">
                      {info.address.opposite},
                    </p>
                    <p className="text-xs font-semibold text-stone-800 mt-1">
                      {info.address.city}, {info.address.state}
                    </p>
                  </div>
                </div>
              </div>

              {/* Nearby Landmarks */}
              <h4 className="text-xs font-bold text-[#280826] uppercase tracking-wider mb-3">
                Key Proximities
              </h4>
              <div className="space-y-2.5">
                {nearbyLandmarks.map((lm, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-stone-100 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      {lm.type === 'Education' ? (
                        <GraduationCap className="w-4 h-4 text-[#A88420]" />
                      ) : (
                        <Building2 className="w-4 h-4 text-[#280826]" />
                      )}
                      <span className="font-semibold text-stone-900">{lm.name}</span>
                    </div>
                    <span className="text-stone-500 font-medium">{lm.distance}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direction Action Buttons */}
            <div className="mt-8 pt-6 border-t border-stone-200/80 space-y-2.5">
              <a
                href={info.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-[#280826] hover:bg-[#380C35] text-[#F6E7B8] font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href={`tel:${info.phone}`}
                className="w-full py-2.5 rounded-xl bg-white hover:bg-stone-50 text-stone-700 font-semibold text-xs border border-stone-200 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#280826]" />
                <span>Need help locating? Call {info.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Visual Presentation */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-card border border-stone-200 relative min-h-[380px] lg:min-h-[480px] bg-stone-100 flex flex-col">
            {/* Embedded Google Map */}
            <iframe
              title="Happy Stay Hostel Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14674.887265882635!2d79.9405626!3d23.1437894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981ad6631ad0153%3A0xe54dcf9c3b8eb419!2sShri%20Ram%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1708890000000!5m2!1sen!2sin"
              className="w-full h-full min-h-[380px] lg:min-h-full border-0 flex-1"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 right-4 sm:right-auto max-w-sm bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-hover border border-[#D4AF37]/30">
              <div className="flex items-center gap-2 text-[#280826] font-serif font-bold text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{info.name}</span>
              </div>
              <p className="text-xs text-stone-600 mt-1">
                Near {info.address.landmark}, {info.address.street}, {info.address.opposite}, {info.address.city}
              </p>
              <a
                href={info.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#A88420] hover:underline"
              >
                <span>Open in Maps App</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
