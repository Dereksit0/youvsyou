import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProExperience from "@/components/ProExperience";
import ReelsSection from "@/components/ReelsSection";
import ReglamentoSection from "@/components/ReglamentoSection";
import HorariosSection from "@/components/HorariosSection";
import ComunidadSection from "@/components/ComunidadSection";
import UbicacionSection from "@/components/UbicacionSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProExperience />
        <ReelsSection />
        <ReglamentoSection />
        <HorariosSection />
        <ComunidadSection />
        <UbicacionSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
