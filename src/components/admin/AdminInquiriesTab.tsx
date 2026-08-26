import React, { useState } from 'react';
import { useHostel } from '../../context/HostelContext';
import { AdminInquiry } from '../../types';
import {
  Search,
  Filter,
  Phone,
  MessageCircle,
  Trash2,
  CheckCircle2,
  Clock,
  Download,
  Plus,
  X,
  Sparkles,
  Calendar,
  User,
} from 'lucide-react';

interface AdminInquiriesTabProps {
  isAddModalOpen?: boolean;
  onCloseAddModal?: () => void;
}

export const AdminInquiriesTab: React.FC<AdminInquiriesTabProps> = ({
  isAddModalOpen: externalAddModalOpen,
  onCloseAddModal: externalCloseAddModal,
}) => {
  const { inquiries, updateInquiryStatus, deleteInquiry, addInquiry, info } = useHostel();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | AdminInquiry['status']>('all');
  const [internalAddModalOpen, setInternalAddModalOpen] = useState(false);

  const isModalOpen = externalAddModalOpen || internalAddModalOpen;
  const handleCloseModal = () => {
    setInternalAddModalOpen(false);
    if (externalCloseAddModal) externalCloseAddModal();
  };

  const [newGuestForm, setNewGuestForm] = useState({
    guestName: '',
    phone: '',
    stayType: 'Whole Day AC Suite Stay (₹699)',
    checkInDate: new Date().toISOString().split('T')[0],
    checkInTime: '12:00',
    guestsCount: '1',
    notes: '',
    estimatedTariff: 699,
  });

  const filteredInquiries = inquiries.filter((inq) => {
    if (statusFilter !== 'all' && inq.status !== statusFilter) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      return (
        inq.guestName.toLowerCase().includes(q) ||
        inq.phone.includes(q) ||
        inq.stayType.toLowerCase().includes(q) ||
        (inq.notes && inq.notes.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handleSendWhatsAppSlip = (inq: AdminInquiry) => {
    const message = `*HAPPY STAY HOSTEL & PG - BOOKING CONFIRMATION*
Dear *${inq.guestName}*,

Greetings from Happy Stay Hostel, Jabalpur.
Your reservation has been confirmed:

• *Stay Package:* ${inq.stayType}
• *Check-in Date:* ${inq.checkInDate}
• *Expected Time:* ${inq.checkInTime || 'Standard'}
• *Guests:* ${inq.guestsCount}
• *Tariff Status:* Inauguration Special Offer Active

🏢 *Location:* Near Shri Ram College, In the lane of Kuber Parishar, Opposite Kanchan Residency, Jabalpur (MP).
📞 *Reception Desk:* ${info.phoneDisplay}
🕒 *Checkout Policy:* ${info.highlights.checkoutTime}

Have a peaceful & comfortable stay!`;

    const cleanPhone = inq.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Guest Name', 'Phone', 'Stay Type', 'Date', 'Time', 'Guests', 'Status', 'Notes', 'Created At'];
    const rows = inquiries.map((i) => [
      i.id,
      `"${i.guestName}"`,
      `"${i.phone}"`,
      `"${i.stayType}"`,
      i.checkInDate,
      i.checkInTime || '',
      i.guestsCount,
      i.status,
      `"${(i.notes || '').replace(/"/g, '""')}"`,
      i.createdAt,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `happystay_bookings_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCreateWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestForm.guestName || !newGuestForm.phone) return;

    addInquiry({
      guestName: newGuestForm.guestName,
      phone: newGuestForm.phone,
      stayType: newGuestForm.stayType,
      checkInDate: newGuestForm.checkInDate,
      checkInTime: newGuestForm.checkInTime,
      guestsCount: newGuestForm.guestsCount,
      notes: newGuestForm.notes || 'Direct walk-in / reception booking',
      estimatedTariff: Number(newGuestForm.estimatedTariff) || 699,
      source: 'walk_in',
    });

    handleCloseModal();
    setNewGuestForm({
      guestName: '',
      phone: '',
      stayType: 'Whole Day AC Suite Stay (₹699)',
      checkInDate: new Date().toISOString().split('T')[0],
      checkInTime: '12:00',
      guestsCount: '1',
      notes: '',
      estimatedTariff: 699,
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Action Controls */}
      <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl font-bold text-stone-900">
            Guest Reservations & Inquiries ({inquiries.length})
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Manage incoming web inquiries, confirm bookings via WhatsApp, and track guest arrivals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setInternalAddModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-[#280826] text-[#F6E7B8] font-bold text-xs shadow hover:bg-[#3B0C38] transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Walk-In Guest</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Download CSV spreadsheet"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Search & Status Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by guest name, phone, or stay plan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-white border border-stone-200 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#280826]"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              { key: 'all', label: 'All' },
              { key: 'new', label: 'New' },
              { key: 'confirmed', label: 'Confirmed' },
              { key: 'checked_in', label: 'Checked-In' },
              { key: 'completed', label: 'Completed' },
              { key: 'cancelled', label: 'Cancelled' },
            ] as const
          ).map((st) => (
            <button
              key={st.key}
              onClick={() => setStatusFilter(st.key)}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer ${
                statusFilter === st.key
                  ? 'bg-[#280826] text-white shadow-xs'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Inquiries Table / List */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        {filteredInquiries.length === 0 ? (
          <div className="p-12 text-center text-stone-400 text-xs">
            No booking inquiries found matching your filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FAF7F2] border-b border-stone-200 text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Guest Details</th>
                  <th className="py-3.5 px-4">Stay Plan</th>
                  <th className="py-3.5 px-4">Date & Time</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Source / Notes</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredInquiries.map((inq) => (
                  <tr key={inq.id} className="hover:bg-stone-50/60 transition-colors">
                    {/* Guest Details */}
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-stone-900">{inq.guestName}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <a
                          href={`tel:${inq.phone}`}
                          className="text-[#280826] hover:underline font-mono text-[11px] flex items-center gap-1"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{inq.phone}</span>
                        </a>
                      </div>
                    </td>

                    {/* Stay Plan */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-stone-800">{inq.stayType}</div>
                      <div className="text-[11px] text-stone-400">
                        {inq.guestsCount} Guest(s) {inq.estimatedTariff ? `· ₹${inq.estimatedTariff}` : ''}
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-stone-800 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-stone-400" />
                        <span>{inq.checkInDate}</span>
                      </div>
                      <div className="text-[11px] text-stone-400 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3 text-stone-400" />
                        <span>{inq.checkInTime || 'Flexible'}</span>
                      </div>
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3.5 px-4">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          updateInquiryStatus(inq.id, e.target.value as AdminInquiry['status'])
                        }
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold uppercase tracking-wider border focus:outline-none cursor-pointer ${
                          inq.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : inq.status === 'checked_in'
                            ? 'bg-purple-100 text-[#280826] border-purple-300'
                            : inq.status === 'completed'
                            ? 'bg-stone-100 text-stone-600 border-stone-300'
                            : inq.status === 'cancelled'
                            ? 'bg-rose-100 text-rose-800 border-rose-300'
                            : 'bg-amber-100 text-amber-800 border-amber-300'
                        }`}
                      >
                        <option value="new">🟡 New</option>
                        <option value="confirmed">🟢 Confirmed</option>
                        <option value="checked_in">🟣 Checked In</option>
                        <option value="completed">⚪ Completed</option>
                        <option value="cancelled">🔴 Cancelled</option>
                      </select>
                    </td>

                    {/* Notes & Source */}
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="text-stone-600 text-[11px] line-clamp-2">
                        {inq.notes || 'No special requests'}
                      </p>
                      <span className="text-[10px] text-stone-400 uppercase tracking-tight">
                        Via {inq.source.replace('_', ' ')}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Call */}
                        <a
                          href={`tel:${inq.phone}`}
                          className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                          title="Call Guest"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>

                        {/* WhatsApp Slip */}
                        <button
                          onClick={() => handleSendWhatsAppSlip(inq)}
                          className="p-1.5 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] transition-colors cursor-pointer"
                          title="Send WhatsApp Confirmation Slip"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete reservation record for ${inq.guestName}?`)) {
                              deleteInquiry(inq.id);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer"
                          title="Delete Record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Walk-in Modal */}
      {isModalOpen && (
        <div
          onClick={handleCloseModal}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-5">
              <div>
                <h4 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  Register Walk-in / Phone Guest
                </h4>
                <p className="text-xs text-stone-500">
                  Manually log a direct reservation into property records
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-2 rounded-full hover:bg-stone-100 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateWalkIn} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Guest Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={newGuestForm.guestName}
                    onChange={(e) =>
                      setNewGuestForm({ ...newGuestForm, guestName: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile"
                    value={newGuestForm.phone}
                    onChange={(e) =>
                      setNewGuestForm({ ...newGuestForm, phone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Stay Package / Tariff
                </label>
                <select
                  value={newGuestForm.stayType}
                  onChange={(e) =>
                    setNewGuestForm({ ...newGuestForm, stayType: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                >
                  <option value="Whole Day AC Suite Stay (₹699)">Whole Day AC Suite Stay (₹699/-)</option>
                  <option value="4 Hours Day Rest Slot (₹499)">4 Hours Day Rest Slot (₹499/-)</option>
                  <option value="1 Hour Quick Rest (₹399)">1 Hour Quick Rest Slot (₹399/-)</option>
                  <option value="Multi-Day AC Suite Stay">Multi-Day AC Suite Stay</option>
                  <option value="Monthly Student / PG Stay">Monthly Student / Executive PG Stay</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={newGuestForm.checkInDate}
                    onChange={(e) =>
                      setNewGuestForm({ ...newGuestForm, checkInDate: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Check-in Time
                  </label>
                  <input
                    type="time"
                    value={newGuestForm.checkInTime}
                    onChange={(e) =>
                      setNewGuestForm({ ...newGuestForm, checkInTime: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Guest Notes or Room Assignment (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Assigned Room 102, paid in cash / UPI"
                  value={newGuestForm.notes}
                  onChange={(e) =>
                    setNewGuestForm({ ...newGuestForm, notes: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826] resize-none"
                />
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2.5 rounded-xl bg-stone-100 text-stone-700 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#280826] text-[#F6E7B8] font-bold shadow hover:bg-[#3B0C38] cursor-pointer"
                >
                  Save Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
