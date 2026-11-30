import type { Metadata } from "next";
import DocumentPage from "@/components/documents/DocumentPage";
import { halamanLaporan } from "@/lib/data/dokumen";

export const metadata: Metadata = {
  title: "Laporan ULAS - ULAS Surakarta",
  description: "Laporan analisis Unit Layanan Aduan Surakarta.",
};

export default function LaporanPage() {
  return <DocumentPage halaman={halamanLaporan} />;
}