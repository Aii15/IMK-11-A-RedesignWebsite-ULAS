import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AspirasiDetail from "@/components/aspirasi/AspirasiDetail";
import { DetailSkeleton } from "@/components/aspirasi/Skeletons";

export const metadata: Metadata = {
  title: "Detail Aspirasi - ULAS Surakarta",
  description: "Detail aduan warga beserta status, disposisi, dan komentar publik.",
};

export default function AspirasiDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main>
      {/* Halaman ini punya parameter dinamis (id) yang belum diketahui saat build, jadi
          komponen yang membaca URL (Navbar dan detail) dibungkus Suspense. */}
      <Suspense fallback={<div className="h-[114px] border-b border-brand-line bg-white" />}>
        <Navbar />
      </Suspense>
      <Suspense fallback={<DetailSkeleton />}>
        <AspirasiDetail params={params} />
      </Suspense>
      <Footer />
    </main>
  );
}