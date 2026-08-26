import React from 'react';
import { useHostel } from '../../context/HostelContext';
import {
  BedDouble,
  Users,
  CheckCircle2,
  Clock,
  TrendingUp,
  AlertCircle,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Plus,
} from 'lucide-react';

interface AdminDashboardTabProps {
  onNavigateTab: (tab: 'dashboard' | 'rooms' | 'inquiries' | 'pricing' | 'settings') => void;
  onOpenNewBooking: () => void;
}

export const AdminDashboardTab: React.FC<AdminDashboardTabProps> = ({
  onNavigateTab,
  onOpenNewBooking,
}) => {
  const { info, roomsInventory, inquiries, updateInquiryStatus } = useHostel();

  const totalRooms = roomsInventory.length;
  const occupiedRooms = roomsInventory.filter((r) => r.status === 'occupied').length;
  const availableRooms = roomsInventory.filter((r) => r.status === 'available').length;
  const cleaningRooms = roomsInventory.filter((r) => r.status === 'cleaning').length;
  const maintenanceRooms = roomsInventory.filter((r) => r.status === 'maintenance').length;

  const occupancyRate = Math.round((occupiedRooms / totalRooms) * 100);

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;
  const confirmedCount = inquiries.filter((i) => i.status === 'confirmed').length;

  // Approximate today's active tariff revenue from occupied rooms & confirmed bookings
  const estimatedRevenue = roomsInventory
    .filter((r) => r.status === 'occupied')
    .reduce((sum, r) => sum + (r.pricePerDay || 699), 0);

  const recentInquiries = inquiries.slice(0, 5);

  const handleSendWhatsAppConfirmation = (inq: typeof inquiries[0]) => {
    const msg = `*HAPPY STAY HOSTEL - Booking Update*
Dear ${inq.guestName},

Thank you for choosing Happy Stay Hostel (Jabalpur, near Shri Ram College).
Your reservation request for *${inq.stayType}* on *${inq.checkInDate}* (${inq.checkInTime || '12:00 PM'}) is confirmed.

📍 *Address:* Near Shri Ram College, Kuber Parishar lane, Opposite Kanchan Residency, Jabalpur.
📞 *Front Desk:* ${info.phoneDisplay}
🕒 *Checkout:* ${info.highlights.checkoutTime}

We look forward to welcoming you!`;

    const cleanPhone = inq.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome */}
      <div className="bg-gradient-to-r from-[#280826] via-[#3B0C38] to-[#280826] text-white p-6 rounded-3xl border border-[#D4AF37]/30 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F6E7B8] text-xs font-semibold uppercase tracking-wider mb-2">
            <span>Live Property Operations</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {info.name} Management
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-xl">
            {info.highlights.roomTypeLabel} · Front Desk: {info.phoneDisplay} · Standard Checkout: {info.highlights.checkoutTime}
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <button
            onClick={onOpenNewBooking}
            className="flex-1 md:flex-initial px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C39A2C] text-[#280826] font-bold text-xs shadow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Walk-in / Phone Guest</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total & Occupancy */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Occupancy Rate</span>
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-[#280826] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              {occupancyRate}%
            </span>
            <span className="text-xs text-stone-500">
              ({occupiedRooms}/{totalRooms} Rooms)
            </span>
          </div>
          <div className="w-full bg-stone-100 rounded-full h-2 mt-3 overflow-hidden">
            <div
              className="bg-[#280826] h-full rounded-full transition-all duration-500"
              style={{ width: `${occupancyRate}%` }}
            />
          </div>
        </div>

        {/* Available Rooms */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Available Now</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-emerald-700">
              {availableRooms}
            </span>
            <span className="text-xs text-stone-500">
              AC Suite Units Ready
            </span>
          </div>
          <p className="text-[11px] text-stone-400 mt-2">
            {cleaningRooms} in cleaning · {maintenanceRooms} in maintenance
          </p>
        </div>

        {/* New Inquiries */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Inquiries</span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-800">
              {newInquiriesCount}
            </span>
            <span className="text-xs text-stone-500">
              ({confirmedCount} Confirmed)
            </span>
          </div>
          <p className="text-[11px] text-stone-400 mt-2">
            Total {inquiries.length} customer records
          </p>
        </div>

        {/* Daily Active Revenue Estimate */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Current Room Value</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center">
              <span className="text-sm font-serif font-bold">₹</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-[#280826]">
              ₹{estimatedRevenue}
            </span>
            <span className="text-xs text-stone-500">
              Active stays
            </span>
          </div>
          <p className="text-[11px] text-stone-400 mt-2">
            Based on current ₹699/day & hourly tariffs
          </p>
        </div>
      </div>

      {/* Grid: 20-Room Quick Status Snapshot + Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 20-Room Visual Snapshot */}
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  20 AC Suite Inventory Status
                </h3>
                <p className="text-xs text-stone-500">
                  Instant room board (Floor 1 & 2)
                </p>
              </div>
              <button
                onClick={() => onNavigateTab('rooms')}
                className="text-xs font-bold text-[#280826] hover:text-[#D4AF37] flex items-center gap-1 cursor-pointer"
              >
                <span>Manage All</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Room Pills Grid */}
            <div className="grid grid-cols-5 sm:grid-cols-5 gap-2 my-4">
              {roomsInventory.map((room) => {
                let badgeStyle = 'bg-emerald-50 text-emerald-800 border-emerald-200';
                if (room.status === 'occupied') {
                  badgeStyle = 'bg-[#280826] text-[#F6E7B8] border-[#280826]';
                } else if (room.status === 'cleaning') {
                  badgeStyle = 'bg-sky-50 text-sky-800 border-sky-200';
                } else if (room.status === 'maintenance') {
                  badgeStyle = 'bg-stone-100 text-stone-500 border-stone-300';
                }

                return (
                  <div
                    key={room.roomNumber}
                    className={`p-2.5 rounded-xl border text-center transition-all ${badgeStyle}`}
                  >
                    <span className="block text-xs font-bold font-serif">{room.roomNumber}</span>
                    <span className="block text-[9px] uppercase tracking-tight font-medium opacity-90 truncate">
                      {room.status === 'occupied' ? (room.guestName?.split(' ')[0] || 'Occupied') : room.status}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-stone-100 text-[11px] text-stone-600">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Available ({availableRooms})
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#280826]" /> Occupied ({occupiedRooms})
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Cleaning ({cleaningRooms})
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-stone-400" /> Maintenance ({maintenanceRooms})
              </span>
            </div>
          </div>
        </div>

        {/* Recent Inquiries List */}
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Recent Booking Inquiries
                </h3>
                <p className="text-xs text-stone-500">
                  Latest customer requests from website
                </p>
              </div>
              <button
                onClick={() => onNavigateTab('inquiries')}
                className="text-xs font-bold text-[#280826] hover:text-[#D4AF37] flex items-center gap-1 cursor-pointer"
              >
                <span>View All ({inquiries.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {recentInquiries.length === 0 ? (
                <p className="text-xs text-stone-400 py-6 text-center">
                  No inquiries recorded yet.
                </p>
              ) : (
                recentInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-3 rounded-2xl bg-[#FAF7F2] border border-stone-200 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-stone-900 truncate">
                          {inq.guestName}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                            inq.status === 'confirmed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : inq.status === 'checked_in'
                              ? 'bg-purple-100 text-[#280826]'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {inq.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-stone-500 text-[11px] truncate mt-0.5">
                        {inq.stayType} · {inq.checkInDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <a
                        href={`tel:${inq.phone}`}
                        className="p-1.5 rounded-lg bg-stone-200 hover:bg-stone-300 text-stone-800 transition-colors"
                        title="Call Guest"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => handleSendWhatsAppConfirmation(inq)}
                        className="p-1.5 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] transition-colors cursor-pointer"
                        title="Send WhatsApp Confirmation"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          updateInquiryStatus(
                            inq.id,
                            inq.status === 'new' ? 'confirmed' : 'checked_in'
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#280826] hover:bg-[#3B0C38] text-white text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        {inq.status === 'new' ? 'Confirm' : 'Check-in'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
            <span>Fast Actions:</span>
            <button
              onClick={() => onNavigateTab('pricing')}
              className="text-xs text-[#280826] font-semibold hover:underline cursor-pointer"
            >
              Update Pricing Tariffs →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
