import React, { useState } from 'react';
import { useHostel } from '../../context/HostelContext';
import {
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Save,
  RotateCcw,
  ExternalLink,
  ShieldCheck,
  Check,
} from 'lucide-react';

export const AdminSettingsTab: React.FC = () => {
  const { info, updateInfo, resetAllToDefault } = useHostel();
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: info.name,
    tagline: info.tagline,
    phone: info.phone,
    phoneDisplay: info.phoneDisplay,
    whatsapp: info.whatsapp,
    whatsappDisplay: info.whatsappDisplay,
    instagram: info.instagram,
    instagramHandle: info.instagramHandle,
    landmark: info.address.landmark,
    street: info.address.street,
    colony: info.address.colony,
    opposite: info.address.opposite,
    city: info.address.city,
    state: info.address.state,
    fullAddress: info.address.fullAddress,
    googleMapsUrl: info.address.googleMapsUrl,
    checkoutTime: info.highlights.checkoutTime,
    roomServiceHours: info.highlights.roomServiceHours,
    totalRooms: info.highlights.totalRooms,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateInfo({
      name: formData.name,
      tagline: formData.tagline,
      phone: formData.phone,
      phoneDisplay: formData.phoneDisplay,
      whatsapp: formData.whatsapp,
      whatsappDisplay: formData.whatsappDisplay,
      instagram: formData.instagram,
      instagramHandle: formData.instagramHandle,
      address: {
        landmark: formData.landmark,
        street: formData.street,
        colony: formData.colony,
        opposite: formData.opposite,
        city: formData.city,
        state: formData.state,
        fullAddress: formData.fullAddress,
        googleMapsUrl: formData.googleMapsUrl,
      },
      highlights: {
        totalRooms: Number(formData.totalRooms) || 20,
        roomTypeLabel: `${formData.totalRooms} AC Suite Rooms`,
        checkoutTime: formData.checkoutTime,
        roomServiceHours: formData.roomServiceHours,
        hotColdWaterHours: info.highlights.hotColdWaterHours,
      },
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl font-bold text-stone-900">
            Hostel Profile & Contact Configuration
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Configure contact phone numbers, official Instagram URL, property address, and check-in/out policies.
          </p>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Settings Saved Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Social & Contact Settings */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <h4 className="font-serif text-base font-bold text-stone-900">
              Communication & Social Channels
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* Phone */}
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Direct Call Phone Number
              </label>
              <input
                type="text"
                value={formData.phoneDisplay}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phoneDisplay: e.target.value,
                    phone: e.target.value.startsWith('+') ? e.target.value : `+91${e.target.value}`,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                WhatsApp Desk Number
              </label>
              <input
                type="text"
                value={formData.whatsappDisplay}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    whatsappDisplay: e.target.value,
                    whatsapp: e.target.value.startsWith('+') ? e.target.value : `+91${e.target.value}`,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>

            {/* Instagram URL */}
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="block font-bold text-stone-700 uppercase tracking-wider">
                  Official Instagram URL
                </label>
                {formData.instagram && (
                  <a
                    href={formData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-[#DD2A7B] hover:underline flex items-center gap-1 font-semibold"
                  >
                    <span>Test Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <input
                type="url"
                required
                value={formData.instagram}
                onChange={(e) =>
                  setFormData({ ...formData, instagram: e.target.value })
                }
                placeholder="https://www.instagram.com/happy_stay_hotel_and_hostel?igsi=OWxwMnlubjl5djJk"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
              <p className="text-[11px] text-stone-400 mt-1">
                Currently linked to: <code className="text-[#DD2A7B] font-mono">{formData.instagram}</code>
              </p>
            </div>

            {/* Instagram Handle */}
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Instagram Display Handle
              </label>
              <input
                type="text"
                value={formData.instagramHandle}
                onChange={(e) =>
                  setFormData({ ...formData, instagramHandle: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>

            {/* Tagline */}
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Hostel Tagline
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) =>
                  setFormData({ ...formData, tagline: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>
          </div>
        </div>

        {/* Address & Policy Settings */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
            <MapPin className="w-4 h-4 text-[#D4AF37]" />
            <h4 className="font-serif text-base font-bold text-stone-900">
              Address, Location & Policy Timings
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Primary Landmark
              </label>
              <input
                type="text"
                value={formData.landmark}
                onChange={(e) =>
                  setFormData({ ...formData, landmark: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Colony / Lane
              </label>
              <input
                type="text"
                value={formData.street}
                onChange={(e) =>
                  setFormData({ ...formData, street: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Opposite Building
              </label>
              <input
                type="text"
                value={formData.opposite}
                onChange={(e) =>
                  setFormData({ ...formData, opposite: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Checkout Timing Policy
              </label>
              <input
                type="text"
                value={formData.checkoutTime}
                onChange={(e) =>
                  setFormData({ ...formData, checkoutTime: e.target.value })
                }
                placeholder="11:00 AM Noon Checkout"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                Full Display Address
              </label>
              <input
                type="text"
                value={formData.fullAddress}
                onChange={(e) =>
                  setFormData({ ...formData, fullAddress: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all hostel configurations, prices, and room data back to default?')) {
                resetAllToDefault();
                alert('Data reset to original defaults.');
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-rose-50 text-stone-600 hover:text-rose-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Factory Defaults</span>
          </button>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C36A] to-[#C39A2C] text-[#280826] font-bold text-sm shadow-md hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save All Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
