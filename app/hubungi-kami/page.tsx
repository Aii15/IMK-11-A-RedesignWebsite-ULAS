import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Hubungi Kami - ULAS Surakarta",
  description:
    "Alamat, telepon, dan surel Dinas Komunikasi Informatika Statistik dan Persandian Kota Surakarta.",
};

/*
  Peta: embed Google Maps berdasarkan nama tempat (tanpa API key).
  Kalau mau tampilan kartu info yang persis sama dengan situs asli, buka Google Maps,
  cari tempatnya, klik Bagikan > Sematkan peta, lalu tempel isi src="..." di bawah ini.
*/
const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=Dinas+Komunikasi+Informatika+Statistik+dan+Persandian+Kota+Surakarta&output=embed&hl=id";

const kontak = [
  {
    label: "Alamat",
    value: "Jl.Jendral Sudirman No 2 Surakarta, Jawa Tengah, Indonesia",
  },
  {
    label: "Telp./Fax",
    value: "(0271) 2931669",
    href: "tel:+622712931669",
  },
  {
    label: "Surel",
    value: "diskominfosp@surakarta.go.id",
    href: "mailto:diskominfosp@surakarta.go.id",
    accent: true,
  },
];

export default function HubungiKamiPage() {
  return (
    <main>
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8 lg:pb-28">
        <h1 className="text-4xl font-extrabold tracking-tight text-brand-ink sm:text-5xl">
          Hubungi Kami
        </h1>

        <h2 className="mt-8 text-lg font-bold text-brand-ink">Peta</h2>

        {/* lg:w-[98%] meniru situs asli (peta sedikit lebih pendek dari kolom teks).
            Hapus kelas itu kalau mau peta selebar penuh. */}
        <div className="h-[360px] w-full overflow-hidden bg-brand-line sm:h-[460px] lg:h-[563px] lg:w-[98%]">
          <iframe
            src={MAP_EMBED_SRC}
            title="Peta lokasi Dinas Komunikasi Informatika Statistik dan Persandian Kota Surakarta"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        <div className="mt-5 grid gap-8 text-base leading-[1.7] text-brand-ink lg:grid-cols-2 lg:items-start lg:gap-x-[26px]">
          {/* Kolom kiri */}
          <div className="md:text-justify">
            <p>
              Kami adalah Tim yang menampung aspirasi Anda agar bisa kita wujudkan
              bersama untuk Indonesia yang maju dan sejahtera. Melalui Aplikasi ini
              kami ingin berbagi, kami ingin anda menceritakan, memberitahu kami,
              memberi kami informasi terkini mengenai aspirasi yang anda harapkan.
              Kami memiliki unit yang akan siap merespon anda selama 24 jam, kami
              membangun layanan untuk memberi kebutuhan untuk Anda, agar bisa lebih
              dekat, lebih bisa mengontrol kinerja kami dan mampu memberi saran dan
              masukan bagi pengembangan kami dimasa depan.
            </p>
            <p className="mt-3">Terima kasih.</p>
          </div>

          {/* Kolom kanan */}
          <dl className="space-y-3">
            {kontak.map((item) => (
              <div key={item.label}>
                <dt className="font-bold">{item.label}</dt>
                <dd>
                  {item.href ? (
                    <a
                      href={item.href}
                      className={
                        item.accent
                          ? "text-brand-red hover:underline"
                          : "transition-colors hover:text-brand-red"
                      }
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Footer />
    </main>
  );
}