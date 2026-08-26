export interface RoomType {
  id: string;
  name: string;
  category: 'suite' | 'hourly' | 'pg';
  tagline: string;
  description: string;
  image: string;
  additionalImages?: string[];
  capacity: string;
  bedType: string;
  priceDisplay: string;
  priceNote?: string;
  badge?: string;
  features: string[];
  specs: {
    ac: boolean;
    wifi: boolean;
    hotWater: boolean;
    roomService: boolean;
    checkoutTime?: string;
  };
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight?: boolean;
}

export interface PricingOffer {
  duration: string;
  durationLabel: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  description: string;
  includes: string[];
  popular?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Rooms' | 'Facilities' | 'Ambience';
  image: string;
  description?: string;
}

export interface HostelInfo {
  name: string;
  legalName: string;
  brandTitle: string;
  tagline: string;
  subTagline: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappDisplay: string;
  instagram: string;
  instagramHandle: string;
  address: {
    landmark: string;
    street: string;
    colony: string;
    opposite: string;
    city: string;
    state: string;
    fullAddress: string;
    googleMapsUrl: string;
  };
  highlights: {
    totalRooms: number;
    roomTypeLabel: string;
    checkoutTime: string;
    roomServiceHours: string;
    hotColdWaterHours: string;
  };
}

export interface RoomInventoryItem {
  roomNumber: string;
  floor: number;
  type: string;
  bedType: string;
  status: 'available' | 'occupied' | 'cleaning' | 'maintenance';
  guestName?: string;
  guestPhone?: string;
  stayType?: string;
  checkInTime?: string;
  expectedCheckout?: string;
  notes?: string;
  pricePerDay: number;
}

export interface AdminInquiry {
  id: string;
  guestName: string;
  phone: string;
  stayType: string;
  roomName?: string;
  checkInDate: string;
  checkInTime?: string;
  guestsCount: string | number;
  notes?: string;
  status: 'new' | 'confirmed' | 'checked_in' | 'completed' | 'cancelled';
  createdAt: string;
  estimatedTariff?: number;
  source: 'website_modal' | 'contact_form' | 'rate_estimator' | 'walk_in';
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  email?: string;
  stayType: '1-hour' | '4-hours' | 'whole-day' | 'multiple-days' | 'monthly-pg';
  roomCategory: string;
  checkInDate: string;
  checkInTime: string;
  guestsCount: number;
  specialRequests?: string;
}
