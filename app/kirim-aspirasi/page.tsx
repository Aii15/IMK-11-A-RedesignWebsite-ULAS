import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import KirimAspirasi from "@/components/home/KirimAspirasi";

export const metadata: Metadata = {
  title: "Kirim Aspirasi - ULAS Surakarta",
  description: "Sampaikan aduan dan aspirasi Anda kepada Pemerintah Kota Surakarta.",
};

export default function KirimAspirasiPage() {
  return (
    <main>
      <Navbar />
      <KirimAspirasi />
      <Footer />
    </main>
  );
}