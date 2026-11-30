import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AspirasiList from "@/components/aspirasi/AspirasiList";
import { AspirasiGridSkeleton } from "@/components/aspirasi/Skeletons";

export const metadata: Metadata = {
  title: "Semua Aspirasi - ULAS Surakarta",
  description:
    "Aduan publik dari warga Solo beserta status tindak lanjutnya. Gunakan pencarian untuk menemukan aduan tertentu.",
};

export default function AspirasiPage() {
  return (
    <main>
      <Navbar />
      {/* AspirasiList membaca ?q=&page= dari URL (useSearchParams), jadi harus di dalam Suspense */}
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
            <AspirasiGridSkeleton />
          </div>
        }
      >
        <AspirasiList />
      </Suspense>
      <Footer />
    </main>
  );
}