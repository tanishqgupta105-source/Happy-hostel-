import React from 'react';
import { useHostel } from '../context/HostelContext';
import { CheckCircle2, MapPin, Sparkles, HeartHandshake, Bed, Phone } from 'lucide-react';

interface AboutProps {
  onOpenBooking: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  const { info } = useHostel();

  const keyPillars = [
    {
      title: "Comfortable Accommodation",
      desc: `${info.highlights.roomTypeLabel} featuring quality mattresses, fresh linens, and calming lighting.`,
    },
    {
      title: "Clean & Well-Maintained",
      desc: "Rigorous daily housekeeping, fresh sanitized linens, and spotless private attached bathrooms.",
    },
    {
      title: "Essential Everyday Amenities",
      desc: `Round-the-clock hot & cold water, high-speed Wi-Fi, and ${info.highlights.roomServiceHours}.`,
    },
    {
      title: "Prime Campus Location",
      desc: `Located in the lane of ${info.address.landmark}, opposite ${info.address.colony}, steps from colleges.`,
    },
    {
      title: "Guest-Focused Experience",
      desc: `Friendly on-site management ready to accommodate your schedule with flexible ${info.highlights.checkoutTime}.`,
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Asymmetric Image Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              {/* Primary Large Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-card border-4 border-white aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
                  alt="Happy Stay Hostel Bedroom with plush king bed and warm lighting"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F6E7B8] px-2.5 py-1 rounded bg-[#280826]/80 backdrop-blur-md">
                    {info.highlights.roomTypeLabel}
                  </span>
                </div>
              </div>

              {/* Overlapping Secondary Card (Bottom Right) */}
              <div className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-6 w-3/5 sm:w-1/2 rounded-2xl overflow-hidden shadow-hover border-4 border-white bg-white">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
                  alt="Clean modern attached bathroom with 24h hot water"
                  className="w-full h-28 sm:h-36 object-cover"
                />
                <div className="p-3 bg-[#280826] text-white">
                  <div className="flex items-center gap-1.5 text-[#F6E7B8] text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>24h Hot & Cold Water</span>
                  </div>
                  <p className="text-[10px] text-stone-300 mt-0.5">Attached private restrooms</p>
                </div>
              </div>

              {/* Overlapping Monogram Floating Pill (Top Left) */}
              <div className="absolute -top-4 -left-2 sm:-top-6 sm:-left-6 bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-card border border-[#D4AF37]/30 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#280826] flex items-center justify-center text-[#F6E7B8]">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900 leading-tight">Comfort That Feels</p>
                  <p className="text-xs font-serif italic text-[#A88420]">Like Home</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6 pt-6 lg:pt-0">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#280826]/5 text-[#280826] text-xs font-semibold uppercase tracking-wider mb-3">
                <Bed className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>About {info.name}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold tracking-tight leading-tight">
                Stay Comfortable. <br className="hidden sm:inline" />
                <span className="font-serif italic text-[#280826]">Feel at Home.</span>
              </h2>
            </div>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Located in {info.address.city} right near <strong>{info.address.landmark}</strong>, {info.name} was created to offer students, working professionals, and transit travelers a calm, secure, and thoughtfully equipped living environment.
            </p>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Whether you need an air-conditioned room for an hourly study break, a peaceful overnight stay with an {info.highlights.checkoutTime}, or a comfortable long-term PG stay near your college campus, we make sure every guest enjoys attentive {info.highlights.roomServiceHours} and reliable hospitality.
            </p>

            {/* Why Happy Stay Features Checklist */}
            <div className="pt-2">
              <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-4 text-[#280826]">
                Why Choose {info.name}?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {keyPillars.map((pillar, index) => (
                  <div key={index} className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-[#FAF7F2] transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-stone-900">{pillar.title}</h4>
                      <p className="text-[11px] text-stone-500 leading-snug mt-0.5">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Quick CTA */}
            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-xl bg-[#280826] text-white hover:bg-[#380C35] font-bold text-sm shadow-md transition-colors cursor-pointer text-center"
              >
                Book Your Stay
              </button>
              <a
                href={`tel:${info.phone}`}
                className="px-5 py-3 rounded-xl bg-[#FAF7F2] hover:bg-stone-200/70 text-stone-800 font-semibold text-sm border border-stone-200 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#280826]" />
                <span>Call {info.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
