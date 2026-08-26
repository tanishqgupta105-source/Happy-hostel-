import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  HostelInfo,
  PricingOffer,
  RoomType,
  RoomInventoryItem,
  AdminInquiry,
} from '../types';
import {
  hostelInfo as defaultHostelInfo,
  specialOffers as defaultSpecialOffers,
  roomsData as defaultRoomsData,
  initialRoomsInventory,
  initialInquiries,
} from '../data/hostelData';

interface HostelContextType {
  info: HostelInfo;
  offers: PricingOffer[];
  rooms: RoomType[];
  roomsInventory: RoomInventoryItem[];
  inquiries: AdminInquiry[];
  isAdminAuthenticated: boolean;
  isAdminModalOpen: boolean;
  openAdminModal: () => void;
  closeAdminModal: () => void;
  loginAdmin: (pin: string) => boolean;
  logoutAdmin: () => void;
  updateInfo: (newInfo: Partial<HostelInfo>) => void;
  updateOffer: (index: number, newOffer: Partial<PricingOffer>) => void;
  updateRoom: (roomId: string, updatedData: Partial<RoomType>) => void;
  updateRoomInventoryStatus: (
    roomNumber: string,
    status: RoomInventoryItem['status'],
    guestName?: string,
    guestPhone?: string,
    stayType?: string,
    expectedCheckout?: string,
    notes?: string
  ) => void;
  addInquiry: (
    inquiry: Omit<AdminInquiry, 'id' | 'createdAt' | 'status'>
  ) => void;
  updateInquiryStatus: (id: string, status: AdminInquiry['status']) => void;
  deleteInquiry: (id: string) => void;
  resetAllToDefault: () => void;
}

const HostelContext = createContext<HostelContextType | undefined>(undefined);

const STORAGE_KEYS = {
  INFO: 'happystay_hostel_info_v1',
  OFFERS: 'happystay_offers_v1',
  ROOMS: 'happystay_rooms_v1',
  INVENTORY: 'happystay_inventory_v1',
  INQUIRIES: 'happystay_inquiries_v1',
  ADMIN_AUTH: 'happystay_admin_auth_v1',
};

const DEFAULT_PIN = '1234';

export const HostelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [info, setInfo] = useState<HostelInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INFO);
      return saved ? JSON.parse(saved) : defaultHostelInfo;
    } catch {
      return defaultHostelInfo;
    }
  });

  const [offers, setOffers] = useState<PricingOffer[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.OFFERS);
      return saved ? JSON.parse(saved) : defaultSpecialOffers;
    } catch {
      return defaultSpecialOffers;
    }
  });

  const [rooms, setRooms] = useState<RoomType[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ROOMS);
      return saved ? JSON.parse(saved) : defaultRoomsData;
    } catch {
      return defaultRoomsData;
    }
  });

  const [roomsInventory, setRoomsInventory] = useState<RoomInventoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INVENTORY);
      return saved ? JSON.parse(saved) : initialRoomsInventory;
    } catch {
      return initialRoomsInventory;
    }
  });

  const [inquiries, setInquiries] = useState<AdminInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      return saved ? JSON.parse(saved) : initialInquiries;
    } catch {
      return initialInquiries;
    }
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
    } catch {
      return false;
    }
  });

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INFO, JSON.stringify(info));
    } catch (e) {
      console.error(e);
    }
  }, [info]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.OFFERS, JSON.stringify(offers));
    } catch (e) {
      console.error(e);
    }
  }, [offers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
    } catch (e) {
      console.error(e);
    }
  }, [rooms]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(roomsInventory));
    } catch (e) {
      console.error(e);
    }
  }, [roomsInventory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    } catch (e) {
      console.error(e);
    }
  }, [inquiries]);

  const openAdminModal = () => setIsAdminModalOpen(true);
  const closeAdminModal = () => setIsAdminModalOpen(false);

  const loginAdmin = (pin: string): boolean => {
    const trimmed = pin.trim();
    if (trimmed === DEFAULT_PIN || trimmed.toLowerCase() === 'happystay') {
      setIsAdminAuthenticated(true);
      try {
        sessionStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
      } catch (e) {
        console.error(e);
      }
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
    } catch (e) {
      console.error(e);
    }
  };

  const updateInfo = (newInfo: Partial<HostelInfo>) => {
    setInfo((prev) => ({
      ...prev,
      ...newInfo,
      address: {
        ...prev.address,
        ...(newInfo.address || {}),
      },
      highlights: {
        ...prev.highlights,
        ...(newInfo.highlights || {}),
      },
    }));
  };

  const updateOffer = (index: number, newOffer: Partial<PricingOffer>) => {
    setOffers((prev) => {
      const next = [...prev];
      if (next[index]) {
        next[index] = { ...next[index], ...newOffer };
      }
      return next;
    });
  };

  const updateRoom = (roomId: string, updatedData: Partial<RoomType>) => {
    setRooms((prev) =>
      prev.map((r) => (r.id === roomId ? { ...r, ...updatedData } : r))
    );
  };

  const updateRoomInventoryStatus = (
    roomNumber: string,
    status: RoomInventoryItem['status'],
    guestName?: string,
    guestPhone?: string,
    stayType?: string,
    expectedCheckout?: string,
    notes?: string
  ) => {
    setRoomsInventory((prev) =>
      prev.map((room) => {
        if (room.roomNumber === roomNumber) {
          if (status === 'available') {
            return {
              ...room,
              status,
              guestName: undefined,
              guestPhone: undefined,
              stayType: undefined,
              checkInTime: undefined,
              expectedCheckout: undefined,
              notes: notes || undefined,
            };
          }
          return {
            ...room,
            status,
            guestName: guestName !== undefined ? guestName : room.guestName,
            guestPhone: guestPhone !== undefined ? guestPhone : room.guestPhone,
            stayType: stayType !== undefined ? stayType : room.stayType,
            expectedCheckout: expectedCheckout !== undefined ? expectedCheckout : room.expectedCheckout,
            notes: notes !== undefined ? notes : room.notes,
            checkInTime: room.checkInTime || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
        }
        return room;
      })
    );
  };

  const addInquiry = (inquiry: Omit<AdminInquiry, 'id' | 'createdAt' | 'status'>) => {
    const newRecord: AdminInquiry = {
      ...inquiry,
      id: `inq-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    setInquiries((prev) => [newRecord, ...prev]);
  };

  const updateInquiryStatus = (id: string, status: AdminInquiry['status']) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
  };

  const deleteInquiry = (id: string) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  };

  const resetAllToDefault = () => {
    setInfo(defaultHostelInfo);
    setOffers(defaultSpecialOffers);
    setRooms(defaultRoomsData);
    setRoomsInventory(initialRoomsInventory);
    setInquiries(initialInquiries);
    localStorage.removeItem(STORAGE_KEYS.INFO);
    localStorage.removeItem(STORAGE_KEYS.OFFERS);
    localStorage.removeItem(STORAGE_KEYS.ROOMS);
    localStorage.removeItem(STORAGE_KEYS.INVENTORY);
    localStorage.removeItem(STORAGE_KEYS.INQUIRIES);
  };

  return (
    <HostelContext.Provider
      value={{
        info,
        offers,
        rooms,
        roomsInventory,
        inquiries,
        isAdminAuthenticated,
        isAdminModalOpen,
        openAdminModal,
        closeAdminModal,
        loginAdmin,
        logoutAdmin,
        updateInfo,
        updateOffer,
        updateRoom,
        updateRoomInventoryStatus,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        resetAllToDefault,
      }}
    >
      {children}
    </HostelContext.Provider>
  );
};

export const useHostel = () => {
  const context = useContext(HostelContext);
  if (!context) {
    throw new Error('useHostel must be used within a HostelProvider');
  }
  return context;
};
