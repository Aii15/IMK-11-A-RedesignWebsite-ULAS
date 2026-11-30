import type { Metadata } from "next";
import DocumentPage from "@/components/documents/DocumentPage";
import { halamanDasarHukum } from "@/lib/data/dokumen";

export const metadata: Metadata = {
  title: "Dasar Hukum ULAS - ULAS Surakarta",
  description: "Daftar dasar hukum penyelenggaraan Unit Layanan Aduan Surakarta.",
};

export default function DasarHukumPage() {
  return <DocumentPage halaman={halamanDasarHukum} />;
}