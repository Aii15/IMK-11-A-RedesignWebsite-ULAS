import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import LacakAduan from "@/components/home/LacakAduan";
import StatistikAduan from "@/components/home/StatistikAduan";
import AduanTerbaru from "@/components/home/AduanTerbaru";
import KirimAspirasi from "@/components/home/KirimAspirasi";
import KinerjaOpd from "@/components/home/KinerjaOpd";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />

      <div
        id="lacak-aduan"
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24"
      >
        <LacakAduan />
      </div>

      <StatistikAduan />
      <AduanTerbaru />
      <KirimAspirasi />
      <KinerjaOpd />

      <Footer />
    </main>
  );
}