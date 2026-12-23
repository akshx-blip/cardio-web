import { useCallback, useState } from 'react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServicesSection } from './components/ServicesSection';
import { ComparisonSection } from './components/ComparisonSection';
import { MilestonesSection } from './components/MilestonesSection';
import { AboutSection } from './components/AboutSection';
import { ClinicTourSection } from './components/ClinicTourSection';
import { DoctorsSection } from './components/DoctorsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { BookingModal } from './components/BookingModal';
import type { CardiacProcedure } from './types/cardiology';

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [selectedProcedure, setSelectedProcedure] =
    useState<CardiacProcedure | null>(null);
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    service?: string;
    doctor?: string;
  }>({ open: false });

  const dismissSplash = useCallback(() => setShowSplash(false), []);

  const openBooking = useCallback((service?: string, doctor?: string) => {
    setBookingState({ open: true, service, doctor });
  }, []);

  const preselectService = useCallback((service: string) => {
    setBookingState((prev) => ({ ...prev, service }));
  }, []);

  const closeBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-cream text-pine">
      {/* 0. Top Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 1. Splash Screen (Pre-Loader Overlay) */}
      <SplashScreen visible={showSplash} onDismiss={dismissSplash} />

      {/* 2. Top Utility Strip & Sticky Navigation Bar */}
      <Navbar
        onOpenBooking={(service) => openBooking(service)}
        onSelectProcedure={(proc) => setSelectedProcedure(proc)}
      />

      <main>
        {/* 3. Hero Section (Belief Quote + Quick Intent Router) */}
        <HeroSection
          onOpenBooking={(service) => openBooking(service)}
          onPreselectService={preselectService}
        />

        {/* 4. Testimonials & Early Social Proof (Placed Near Top) */}
        <TestimonialsSection />

        {/* 5. Services: Specialized Cardiac Procedures & General Cardiology */}
        <ServicesSection
          selectedProcedure={selectedProcedure}
          onSelectProcedure={setSelectedProcedure}
          onBookService={(service) => openBooking(service)}
        />

        {/* 6. Service Comparison & Clinical Standards */}
        <ComparisonSection onBookService={(service) => openBooking(service)} />

        {/* 7. Treated Patients & Milestones (Rolling Number Counters) */}
        <MilestonesSection />

        {/* 8. About the Lead Cardiologist + Interactive Image Carousel */}
        <AboutSection onOpenBooking={(service) => openBooking(service)} />

        {/* 9. Clinic Tour & High-Tech Facilities + Lightbox */}
        <ClinicTourSection />

        {/* 10. Specialist Doctors & Team Listing */}
        <DoctorsSection
          onBookWithDoctor={(doctorName) =>
            openBooking('General Cardiology Consultation', doctorName)
          }
        />

        {/* 11. Contact & WhatsApp Appointment Section */}
        <ContactSection preselectedService={bookingState.service} />
      </main>

      {/* 12. Footer & Mobile Sticky Action Bar */}
      <Footer onSelectProcedure={(proc) => setSelectedProcedure(proc)} />
      <MobileActionBar />

      {/* Global Booking Modal */}
      <BookingModal
        isOpen={bookingState.open}
        initialService={bookingState.service}
        initialDoctor={bookingState.doctor}
        onClose={closeBooking}
      />
    </div>
  );
}

export default App;
