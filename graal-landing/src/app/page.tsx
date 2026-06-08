import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import EventTypesSection from "@/components/EventTypesSection";
import GallerySection from "@/components/GallerySection";
import FoodExperienceSection from "@/components/FoodExperienceSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BookingProcessSection from "@/components/BookingProcessSection";
import CtaBannerSection from "@/components/CtaBannerSection";
import ContactFormSection from "@/components/ContactFormSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <EventTypesSection />
        <GallerySection />
        <FoodExperienceSection />
        <TestimonialsSection />
        <BookingProcessSection />
        <CtaBannerSection />
        <ContactFormSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
