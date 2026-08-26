import React, { useState } from 'react';
import { RoomType } from '../types';
import { hostelInfo } from '../data/hostelData';
import { X, Bed, Users, Wind, Wifi, Droplets, Utensils, Check, ArrowRight, MessageCircle, Phone } from 'lucide-react';

interface RoomDetailModalProps {
  room: RoomType | null;
  onClose: () => void;
  onBookRoom: (room: RoomType) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({ room, onClose, onBookRoom }) => {
  if (!room) return null;

  const allImages = [room.image, ...(room.additionalImages || [])];
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 relative my-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery / Image Showcase */}
        <div className="relative aspect-[16/9] bg-stone-900">
          <img
            src={allImages[selectedImgIndex]}
            alt={room.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 flex gap-2">
            {allImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImgIndex(i)}
                className={`w-12 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  selectedImgIndex === i ? 'border-[#D4AF37] scale-105' : 'border-white/50 opacity-75'
                }`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          <div className="absolute top-4 left-4">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#280826]/90 backdrop-blur-md text-[#F6E7B8] border border-[#D4AF37]/40 shadow-sm">
              {room.badge || 'Executive Room'}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-stone-100">
            <div>
              <div className="flex items-center gap-3 text-xs text-stone-500 mb-1">
                <span className="flex items-center gap-1 font-medium text-stone-700">
                  <Users className="w-3.5 h-3.5 text-[#A88420]" />
                  {room.capacity}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 font-medium text-stone-700">
                  <Bed className="w-3.5 h-3.5 text-[#A88420]" />
                  {room.bedType}
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                {room.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#A88420] font-semibold mt-0.5">
                {room.tagline}
              </p>
            </div>

            <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-stone-200 text-left sm:text-right flex-shrink-0">
              <span className="text-xs text-stone-500 block">Tariff / Rate</span>
              <span className="text-xl sm:text-2xl font-serif font-bold text-[#280826]">
                {room.priceDisplay}
              </span>
              {room.priceNote && (
                <p className="text-[11px] text-stone-400 mt-0.5">{room.priceNote}</p>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider mb-2">
              Description
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {room.description}
            </p>
          </div>

          {/* Features Grid */}
          <div>
            <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider mb-3">
              Room Facilities & Amenities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {room.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-xl bg-[#FAF7F2] text-xs text-stone-700">
                  <div className="w-4 h-4 rounded-full bg-[#280826] text-[#F6E7B8] flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onBookRoom(room);
              }}
              className="flex-1 py-3.5 rounded-xl font-bold text-sm bg-[#280826] hover:bg-[#380C35] text-[#F6E7B8] shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book This Room</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`https://wa.me/${hostelInfo.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello Happy Stay Hostel, I want to inquire about availability for ${room.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-5 rounded-xl font-bold text-sm bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/30 transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`tel:${hostelInfo.phone}`}
              className="py-3.5 px-5 rounded-xl font-semibold text-sm bg-stone-100 hover:bg-stone-200 text-stone-800 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#280826]" />
              <span>Call</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
