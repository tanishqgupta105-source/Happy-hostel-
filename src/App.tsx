import React, { useState } from 'react';
import { HostelProvider } from './context/HostelContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InfoStrip } from './components/InfoStrip';
import { OffersSection } from './components/OffersSection';
import { About } from './components/About';
import { Rooms } from './components/Rooms';
import { RateEstimator } from './components/RateEstimator';
import { Facilities } from './components/Facilities';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { FAQSection } from './components/FAQSection';
import { BookingCTA } from './components/BookingCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { BookingModal } from './components/BookingModal';
import { RoomDetailModal } from './components/RoomDetailModal';
import { AdminModal } from './components/admin/AdminModal';
import { RoomType } from './types';

function MainApp() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedStayType, setSelectedStayType] = useState<string | undefined>(undefined);
  const [selectedRoomName, setSelectedRoomName] = useState<string | undefined>(undefined);
  const [detailModalRoom, setDetailModalRoom] = useState<RoomType | null>(null);

  const handleOpenBooking = () => {
    setSelectedStayType(undefined);
    setSelectedRoomName(undefined);
    setBookingModalOpen(true);
  };

  const handleSelectOffer = (duration: string) => {
    setSelectedStayType(`${duration} Stay Offer`);
    setSelectedRoomName(undefined);
    setBookingModalOpen(true);
  };

  const handleSelectRoom = (room: RoomType) => {
    setSelectedStayType(undefined);
    setSelectedRoomName(room.name);
    setBookingModalOpen(true);
  };

  const handleOpenBookingWithPreset = (preset: string) => {
    setSelectedStayType(preset);
    setSelectedRoomName(undefined);
    setBookingModalOpen(true);
  };

  const handleViewRoomDetails = (room: RoomType) => {
    setDetailModalRoom(room);
  };

  const handleBookFromDetailModal = (room: RoomType) => {
    setDetailModalRoom(null);
    handleSelectRoom(room);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-800 selection:bg-[#D4AF37]/30 selection:text-[#280826]">
      {/* Sticky Header Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* Compact Quick Information Strip */}
        <InfoStrip />

        {/* Inauguration Offers & Tariffs */}
        <OffersSection onSelectOffer={handleSelectOffer} />

        {/* About Happy Stay Hostel */}
        <About onOpenBooking={handleOpenBooking} />

        {/* Rooms & Accommodation */}
        <Rooms
          onSelectRoom={handleSelectRoom}
          onViewRoomDetails={handleViewRoomDetails}
        />

        {/* Interactive Stay Rate Estimator */}
        <RateEstimator onOpenBookingWithPreset={handleOpenBookingWithPreset} />

        {/* Verified Facilities */}
        <Facilities />

        {/* Why Choose Us */}
        <WhyChooseUs onOpenBooking={handleOpenBooking} />

        {/* Photo Gallery & Lightbox */}
        <Gallery />

        {/* Location & Maps */}
        <Location />

        {/* FAQs */}
        <FAQSection />

        {/* Final Conversion Callout */}
        <BookingCTA onOpenBooking={handleOpenBooking} />

        {/* Contact Details & Inquiry Form */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Mobile-Only Floating Action Bar */}
      <StickyMobileBar onOpenBooking={handleOpenBooking} />

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialStayType={selectedStayType}
        initialRoomName={selectedRoomName}
      />

      {/* Room Detail Modal */}
      <RoomDetailModal
        room={detailModalRoom}
        onClose={() => setDetailModalRoom(null)}
        onBookRoom={handleBookFromDetailModal}
      />

      {/* Admin Operations Modal */}
      <AdminModal />
    </div>
  );
}

export default function App() {
  return (
    <HostelProvider>
      <MainApp />
    </HostelProvider>
  );
}
