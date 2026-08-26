import React, { useState } from 'react';
import { roomsData, hostelInfo } from '../data/hostelData';
import { RoomType } from '../types';
import { Bed, Users, Wind, Wifi, Droplets, Bell, ArrowRight, Eye, Sparkles } from 'lucide-react';

interface RoomsProps {
  onSelectRoom: (room: RoomType) => void;
  onViewRoomDetails: (room: RoomType) => void;
}

export const Rooms: React.FC<RoomsProps> = ({ onSelectRoom, onViewRoomDetails }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'suite' | 'hourly' | 'pg'>('all');

  const filteredRooms = activeCategory === 'all'
    ? roomsData
    : roomsData.filter(room => room.category === activeCategory);

  return (
    <section id="rooms" className="py-16 sm:py-24 bg-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#280826]/5 text-[#280826] text-xs font-semibold uppercase tracking-wider mb-3">
              <Bed className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Rooms & Accommodations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold tracking-tight">
              Find Your <span className="font-serif italic text-[#280826]">Perfect Stay</span>
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-xl">
              From quick hourly rest slots to comfortable overnight suites and monthly PG accommodations in Jabalpur.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-6 md:mt-0 bg-white/80 p-1.5 rounded-2xl border border-stone-200 shadow-sm">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#280826] text-[#F6E7B8] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              All Accommodations
            </button>
            <button
              onClick={() => setActiveCategory('suite')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'suite'
                  ? 'bg-[#280826] text-[#F6E7B8] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              AC Suites
            </button>
            <button
              onClick={() => setActiveCategory('hourly')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'hourly'
                  ? 'bg-[#280826] text-[#F6E7B8] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              Hourly Rest Slots
            </button>
            <button
              onClick={() => setActiveCategory('pg')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'pg'
                  ? 'bg-[#280826] text-[#F6E7B8] shadow-sm'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              Monthly Student PG
            </button>
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-3xl overflow-hidden shadow-card border border-stone-200 hover:border-[#D4AF37]/50 hover:shadow-hover transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image Container with Badges */}
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Badge */}
                  {room.badge && (
                    <div className="absolute top-3.5 left-3.5">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#280826]/90 backdrop-blur-md text-[#F6E7B8] border border-[#D4AF37]/30 shadow-sm">
                        {room.badge}
                      </span>
                    </div>
                  )}

                  {/* Pricing Overlay Badge */}
                  <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-stone-100">
                    <p className="text-xs font-bold text-[#280826] font-serif">
                      {room.priceDisplay}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-stone-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#A88420]" />
                      {room.capacity}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5 text-[#A88420]" />
                      {room.bedType}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-[#280826] transition-colors">
                    {room.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                    {room.description}
                  </p>

                  {/* Feature Icon Badges */}
                  <div className="grid grid-cols-2 gap-2 my-5 pt-4 border-t border-stone-100 text-xs text-stone-600">
                    <div className="flex items-center gap-1.5">
                      <Wind className="w-3.5 h-3.5 text-[#280826]" />
                      <span>Air Conditioned</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Wifi className="w-3.5 h-3.5 text-[#280826]" />
                      <span>High-Speed Wi-Fi</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5 text-[#280826]" />
                      <span>24h Hot Shower</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-[#280826]" />
                      <span>24h Room Service</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 space-y-2">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => onViewRoomDetails(room)}
                    className="py-2.5 px-3 rounded-xl border border-stone-200 hover:border-stone-300 hover:bg-stone-50 text-stone-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-stone-500" />
                    <span>View Details</span>
                  </button>

                  <button
                    onClick={() => onSelectRoom(room)}
                    className="py-2.5 px-3 rounded-xl bg-[#280826] hover:bg-[#380C35] text-[#F6E7B8] font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                {room.priceNote && (
                  <p className="text-[11px] text-center text-stone-400">
                    {room.priceNote}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
