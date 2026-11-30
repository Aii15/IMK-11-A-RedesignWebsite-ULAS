import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DocumentCard from "@/components/documents/DocumentCard";
import type { HalamanDokumen } from "@/lib/data/dokumen";

export default function DocumentPage({ halaman }: { halaman: HalamanDokumen }) {
  return (
    <main>
      <Navbar />

      {/* min-h-[506px] + pb-[90px]: tinggi area konten sama dengan situs asli,
          jadi footer tidak naik ke atas saat daftar dokumennya sedikit. */}
      <section className="mx-auto min-h-[506px] max-w-7xl px-4 pb-[90px] pt-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
          {halaman.judul}
        </h1>
        <p className="mt-3 text-base text-brand-ink/80 sm:text-lg">{halaman.subjudul}</p>

        <ul
          className={`grid gap-5 lg:grid-cols-2 ${
            halaman.jarakLebar ? "mt-14 lg:mt-[112px]" : "mt-14 lg:mt-[60px]"
          }`}
        >
          {halaman.dokumen.map((dokumen) => (
            <li key={dokumen.id}>
              <DocumentCard dokumen={dokumen} />
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}