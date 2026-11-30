import type { Metadata } from "next";
import DocumentPage from "@/components/documents/DocumentPage";
import { halamanSop } from "@/lib/data/dokumen";

export const metadata: Metadata = {
  title: "SOP Pengaduan ULAS - ULAS Surakarta",
  description: "SOP dan buku panduan penggunaan Unit Layanan Aduan Surakarta.",
};

export default function SopPage() {
  return <DocumentPage halaman={halamanSop} />;
}