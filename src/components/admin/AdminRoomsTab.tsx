import React, { useState } from 'react';
import { useHostel } from '../../context/HostelContext';
import { RoomInventoryItem } from '../../types';
import {
  BedDouble,
  Users,
  CheckCircle2,
  Clock,
  Wrench,
  Sparkles,
  Phone,
  Edit2,
  Check,
  X,
  Plus,
} from 'lucide-react';

export const AdminRoomsTab: React.FC = () => {
  const { roomsInventory, updateRoomInventoryStatus, info } = useHostel();
  const [selectedFloor, setSelectedFloor] = useState<'all' | 1 | 2>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | RoomInventoryItem['status']>('all');
  const [editingRoom, setEditingRoom] = useState<RoomInventoryItem | null>(null);

  const [formState, setFormState] = useState<{
    status: RoomInventoryItem['status'];
    guestName: string;
    guestPhone: string;
    stayType: string;
    expectedCheckout: string;
    notes: string;
  }>({
    status: 'available',
    guestName: '',
    guestPhone: '',
    stayType: 'Whole Day Stay (₹699)',
    expectedCheckout: '11:00 AM',
    notes: '',
  });

  const filteredRooms = roomsInventory.filter((room) => {
    if (selectedFloor !== 'all' && room.floor !== selectedFloor) return false;
    if (statusFilter !== 'all' && room.status !== statusFilter) return false;
    return true;
  });

  const handleOpenEdit = (room: RoomInventoryItem) => {
    setEditingRoom(room);
    setFormState({
      status: room.status,
      guestName: room.guestName || '',
      guestPhone: room.guestPhone || '',
      stayType: room.stayType || 'Whole Day Stay (₹699)',
      expectedCheckout: room.expectedCheckout || info.highlights.checkoutTime || '11:00 AM',
      notes: room.notes || '',
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoom) return;

    updateRoomInventoryStatus(
      editingRoom.roomNumber,
      formState.status,
      formState.status === 'occupied' ? formState.guestName : undefined,
      formState.status === 'occupied' ? formState.guestPhone : undefined,
      formState.status === 'occupied' ? formState.stayType : undefined,
      formState.status === 'occupied' ? formState.expectedCheckout : undefined,
      formState.notes || undefined
    );
    setEditingRoom(null);
  };

  const handleQuickStatusChange = (
    roomNumber: string,
    newStatus: RoomInventoryItem['status']
  ) => {
    updateRoomInventoryStatus(roomNumber, newStatus);
  };

  return (
    <div className="space-y-6">
      {/* Top Filter & Stats Bar */}
      <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl font-bold text-stone-900">
            20 AC Suite Inventory & Status Manager
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Click any room to assign guests, update checkout time, or toggle cleaning status.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Floor selector */}
          <div className="flex items-center bg-[#FAF7F2] p-1 rounded-xl border border-stone-200 text-xs">
            <button
              onClick={() => setSelectedFloor('all')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                selectedFloor === 'all'
                  ? 'bg-[#280826] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Floors
            </button>
            <button
              onClick={() => setSelectedFloor(1)}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                selectedFloor === 1
                  ? 'bg-[#280826] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              1st Floor (101-110)
            </button>
            <button
              onClick={() => setSelectedFloor(2)}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                selectedFloor === 2
                  ? 'bg-[#280826] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              2nd Floor (201-210)
            </button>
          </div>

          {/* Status selector */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-xs font-medium text-stone-800 focus:outline-none focus:border-[#280826]"
          >
            <option value="all">All Statuses</option>
            <option value="available">🟢 Available Only</option>
            <option value="occupied">🟣 Occupied Only</option>
            <option value="cleaning">🔵 Cleaning Only</option>
            <option value="maintenance">⚪ Maintenance Only</option>
          </select>
        </div>
      </div>

      {/* 20 Rooms Visual Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredRooms.map((room) => {
          const isOccupied = room.status === 'occupied';
          const isCleaning = room.status === 'cleaning';
          const isMaintenance = room.status === 'maintenance';
          const isAvailable = room.status === 'available';

          return (
            <div
              key={room.roomNumber}
              className={`p-5 rounded-3xl border transition-all duration-200 flex flex-col justify-between relative ${
                isOccupied
                  ? 'bg-[#FAF2F9] border-[#280826]/30 shadow-sm'
                  : isCleaning
                  ? 'bg-sky-50/70 border-sky-200'
                  : isMaintenance
                  ? 'bg-stone-100 border-stone-300 opacity-80'
                  : 'bg-white border-stone-200 hover:border-emerald-400 hover:shadow-soft'
              }`}
            >
              <div>
                {/* Room Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-2xl font-bold text-stone-900">
                        Room {room.roomNumber}
                      </span>
                      <span className="text-[10px] font-semibold text-stone-400">
                        Floor {room.floor}
                      </span>
                    </div>
                    <span className="text-[11px] text-stone-500 font-medium block">
                      {room.type} · {room.bedType}
                    </span>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      isOccupied
                        ? 'bg-[#280826] text-[#F6E7B8]'
                        : isCleaning
                        ? 'bg-sky-100 text-sky-800 border border-sky-300'
                        : isMaintenance
                        ? 'bg-stone-200 text-stone-700'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    }`}
                  >
                    {room.status}
                  </span>
                </div>

                {/* Details Section */}
                {isOccupied && (
                  <div className="p-3 rounded-2xl bg-white/80 border border-[#280826]/10 space-y-1.5 text-xs my-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-stone-900 truncate">
                        {room.guestName || 'Guest Occupied'}
                      </span>
                      {room.guestPhone && (
                        <a
                          href={`tel:${room.guestPhone}`}
                          className="text-[#280826] hover:underline text-[11px] font-mono flex items-center gap-1"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{room.guestPhone}</span>
                        </a>
                      )}
                    </div>
                    <div className="text-[11px] text-stone-500 flex items-center justify-between">
                      <span>{room.stayType || 'Whole Day'}</span>
                      <span className="font-semibold text-stone-700">
                        Out: {room.expectedCheckout || '11:00 AM'}
                      </span>
                    </div>
                  </div>
                )}

                {isCleaning && (
                  <div className="p-3 rounded-2xl bg-sky-100/50 border border-sky-200 text-xs text-sky-800 my-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 flex-shrink-0 text-sky-600" />
                    <span>Linen change & sanitization ongoing</span>
                  </div>
                )}

                {isMaintenance && (
                  <div className="p-3 rounded-2xl bg-stone-200/60 border border-stone-300 text-xs text-stone-600 my-2 flex items-center gap-2">
                    <Wrench className="w-4 h-4 flex-shrink-0 text-stone-500" />
                    <span>{room.notes || 'Room under inspection/repairs'}</span>
                  </div>
                )}

                {isAvailable && (
                  <div className="p-3 rounded-2xl bg-emerald-50/50 border border-emerald-100 text-xs text-emerald-800 my-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                    <span>Clean & ready for immediate guest check-in</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 mt-2 border-t border-stone-100 flex items-center justify-between gap-1">
                {/* Fast Quick Status Switcher */}
                <div className="flex items-center gap-1">
                  {isOccupied && (
                    <button
                      onClick={() => handleQuickStatusChange(room.roomNumber, 'cleaning')}
                      className="px-2 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-800 text-[10px] font-semibold transition-colors cursor-pointer"
                      title="Mark for Cleaning after checkout"
                    >
                      Checkout → Clean
                    </button>
                  )}
                  {isCleaning && (
                    <button
                      onClick={() => handleQuickStatusChange(room.roomNumber, 'available')}
                      className="px-2 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-[10px] font-semibold transition-colors cursor-pointer"
                      title="Mark Ready for Guests"
                    >
                      Mark Ready
                    </button>
                  )}
                  {isAvailable && (
                    <button
                      onClick={() => handleOpenEdit(room)}
                      className="px-2 py-1 rounded-lg bg-[#280826] hover:bg-[#3B0C38] text-white text-[10px] font-semibold transition-colors cursor-pointer"
                      title="Assign Guest to this room"
                    >
                      + Check-In Guest
                    </button>
                  )}
                </div>

                <button
                  onClick={() => handleOpenEdit(room)}
                  className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs transition-colors flex items-center gap-1 cursor-pointer"
                  title="Full Room Details"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-medium">Edit</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Room Drawer/Modal */}
      {editingRoom && (
        <div
          onClick={() => setEditingRoom(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-4">
              <div>
                <h4 className="font-serif text-xl font-bold text-stone-900">
                  Update Room {editingRoom.roomNumber}
                </h4>
                <p className="text-xs text-stone-500">
                  {editingRoom.type} · Floor {editingRoom.floor}
                </p>
              </div>
              <button
                onClick={() => setEditingRoom(null)}
                className="p-2 rounded-full hover:bg-stone-100 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Room Status
                </label>
                <select
                  value={formState.status}
                  onChange={(e) =>
                    setFormState({ ...formState, status: e.target.value as any })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 font-semibold text-stone-900 focus:outline-none focus:border-[#280826]"
                >
                  <option value="available">🟢 Available (Ready for Guest)</option>
                  <option value="occupied">🟣 Occupied (Active Stay)</option>
                  <option value="cleaning">🔵 Cleaning (Housekeeping)</option>
                  <option value="maintenance">⚪ Maintenance (Repair/Off-grid)</option>
                </select>
              </div>

              {formState.status === 'occupied' && (
                <>
                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Guest Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rohan Sharma"
                      value={formState.guestName}
                      onChange={(e) =>
                        setFormState({ ...formState, guestName: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Guest Mobile Number
                    </label>
                    <input
                      type="tel"
                      placeholder="10-digit number"
                      value={formState.guestPhone}
                      onChange={(e) =>
                        setFormState({ ...formState, guestPhone: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Stay Plan
                      </label>
                      <select
                        value={formState.stayType}
                        onChange={(e) =>
                          setFormState({ ...formState, stayType: e.target.value })
                        }
                        className="w-full px-2 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                      >
                        <option value="Whole Day Stay (₹699)">Whole Day (₹699)</option>
                        <option value="4 Hours Rest (₹499)">4 Hours (₹499)</option>
                        <option value="1 Hour Rest (₹399)">1 Hour (₹399)</option>
                        <option value="Monthly Student PG">Monthly Student PG</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Expected Checkout
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 11:00 AM"
                        value={formState.expectedCheckout}
                        onChange={(e) =>
                          setFormState({ ...formState, expectedCheckout: e.target.value })
                        }
                        className="w-full px-2 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Room Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Extra pillow provided, AC remote serviced"
                  value={formState.notes}
                  onChange={(e) =>
                    setFormState({ ...formState, notes: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826] resize-none"
                />
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingRoom(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#280826] text-[#F6E7B8] font-bold shadow hover:bg-[#3B0C38]"
                >
                  Save Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
