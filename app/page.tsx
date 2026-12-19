import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroCarousel from "@/components/home/HeroCarousel";
import AnnouncementBar from "@/components/home/AnnouncementBar";
import AboutSection from "@/components/home/AboutSection";
import PrincipalMessage from "@/components/home/PrincipalMessage";
import TeachersSection from "@/components/home/TeachersSection";
import AcademicProgrammes from "@/components/home/AcademicProgrammes";
import WhyChooseUs from "@/components/home/WhyChooseUs";
// import LifeLiteracyWheel from "@/components/home/LifeLiteracyWheel";
import FacilitiesSection from "@/components/home/FacilitiesSection";
import AdmissionSection from "@/components/home/AdmissionSection";
import NoticesSection from "@/components/home/NoticesSection";
import ContactSection from "@/components/home/ContactSection";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import BackToTop from "@/components/common/BackToTop";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-16 lg:pt-[116px]">
        <HeroCarousel />
        <AnnouncementBar />
        <AboutSection />
        <PrincipalMessage />
        <TeachersSection />
        <AcademicProgrammes />
        <WhyChooseUs />
        {/* Life Literacy section on hold */}
        {/* <LifeLiteracyWheel /> */}
        <FacilitiesSection />
        <AdmissionSection />
        <NoticesSection />
        <ContactSection />
      </main>
      
      <Footer />
      
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
