import React, { useState } from 'react';
import { useHostel } from '../../context/HostelContext';
import { AdminDashboardTab } from './AdminDashboardTab';
import { AdminRoomsTab } from './AdminRoomsTab';
import { AdminInquiriesTab } from './AdminInquiriesTab';
import { AdminPricingTab } from './AdminPricingTab';
import { AdminSettingsTab } from './AdminSettingsTab';
import {
  X,
  Lock,
  KeyRound,
  LayoutDashboard,
  BedDouble,
  ClipboardList,
  Tag,
  Settings,
  LogOut,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';

export const AdminModal: React.FC = () => {
  const {
    isAdminModalOpen,
    closeAdminModal,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin,
    inquiries,
    info,
  } = useHostel();

  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'rooms' | 'inquiries' | 'pricing' | 'settings'
  >('dashboard');

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [isAddWalkInOpen, setIsAddWalkInOpen] = useState(false);

  if (!isAdminModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(pinInput);
    if (success) {
      setPinInput('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleQuickDemoLogin = () => {
    loginAdmin('1234');
    setPinInput('');
    setPinError(false);
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div
      onClick={closeAdminModal}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF8F5] rounded-3xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-2xl border border-stone-300 relative overflow-hidden my-auto"
      >
        {/* If NOT Authenticated: PIN Login Box */}
        {!isAdminAuthenticated ? (
          <div className="p-8 sm:p-12 max-w-md w-full mx-auto my-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-[#280826] text-[#F6E7B8] flex items-center justify-center mx-auto shadow-md border border-[#D4AF37]/40">
              <KeyRound className="w-8 h-8" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#280826]/5 text-[#280826] text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Restricted Access</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Hostel Owner Portal
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Enter your administrative PIN to manage rooms, inquiries & property rates.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Security PIN / Passcode
                </label>
                <div className="relative">
                  <input
                    type="password"
                    autoFocus
                    placeholder="Enter PIN (Default: 1234)"
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value);
                      setPinError(false);
                    }}
                    className={`w-full px-4 py-3 rounded-2xl bg-white border text-center font-mono text-lg tracking-widest text-stone-900 focus:outline-none ${
                      pinError
                        ? 'border-rose-400 focus:border-rose-500 ring-1 ring-rose-300'
                        : 'border-stone-300 focus:border-[#280826]'
                    }`}
                  />
                  <Lock className="w-4 h-4 text-stone-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
                {pinError && (
                  <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Incorrect PIN. Try 1234 or click Quick Demo Access.</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#280826] hover:bg-[#3B0C38] text-[#F6E7B8] font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                Authorize & Open Portal
              </button>

              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="w-full py-2.5 rounded-2xl bg-[#FAF2F9] text-[#280826] hover:bg-[#F3E5F1] text-xs font-semibold transition-colors border border-[#280826]/10 cursor-pointer"
              >
                Quick Demo Login (PIN: 1234)
              </button>
            </form>

            <button
              onClick={closeAdminModal}
              className="text-xs text-stone-400 hover:text-stone-600 cursor-pointer"
            >
              Cancel & Return to Public Website
            </button>
          </div>
        ) : (
          /* Authenticated Dashboard View */
          <>
            {/* Admin Header */}
            <div className="bg-[#1E051D] text-white px-6 py-4 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#280826] border border-[#D4AF37]/50 flex items-center justify-center text-[#F6E7B8] font-serif font-bold text-lg shadow-sm">
                  H
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif font-bold text-lg text-white">
                      Happy Stay Admin Portal
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F6E7B8] text-[10px] font-bold uppercase tracking-wider">
                      Live
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400">
                    Jabalpur, MP · Near Shri Ram College
                  </p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-1 bg-white/10 p-1 rounded-2xl border border-white/10 overflow-x-auto max-w-full">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    activeTab === 'dashboard'
                      ? 'bg-[#D4AF37] text-[#280826] font-bold shadow'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab('rooms')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    activeTab === 'rooms'
                      ? 'bg-[#D4AF37] text-[#280826] font-bold shadow'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  <BedDouble className="w-3.5 h-3.5" />
                  <span>20 Rooms Grid</span>
                </button>

                <button
                  onClick={() => setActiveTab('inquiries')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap relative ${
                    activeTab === 'inquiries'
                      ? 'bg-[#D4AF37] text-[#280826] font-bold shadow'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span>Inquiries</span>
                  {newInquiriesCount > 0 && (
                    <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center ml-0.5">
                      {newInquiriesCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('pricing')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    activeTab === 'pricing'
                      ? 'bg-[#D4AF37] text-[#280826] font-bold shadow'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>Tariffs & Offers</span>
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    activeTab === 'settings'
                      ? 'bg-[#D4AF37] text-[#280826] font-bold shadow'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Settings</span>
                </button>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={logoutAdmin}
                  className="p-2 rounded-xl bg-white/10 hover:bg-rose-500/20 text-stone-300 hover:text-rose-300 transition-colors text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
                <button
                  onClick={closeAdminModal}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  aria-label="Close admin modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto flex-1 bg-[#FAF8F5]">
              {activeTab === 'dashboard' && (
                <AdminDashboardTab
                  onNavigateTab={(tab) => setActiveTab(tab)}
                  onOpenNewBooking={() => {
                    setActiveTab('inquiries');
                    setIsAddWalkInOpen(true);
                  }}
                />
              )}

              {activeTab === 'rooms' && <AdminRoomsTab />}

              {activeTab === 'inquiries' && (
                <AdminInquiriesTab
                  isAddModalOpen={isAddWalkInOpen}
                  onCloseAddModal={() => setIsAddWalkInOpen(false)}
                />
              )}

              {activeTab === 'pricing' && <AdminPricingTab />}

              {activeTab === 'settings' && <AdminSettingsTab />}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
