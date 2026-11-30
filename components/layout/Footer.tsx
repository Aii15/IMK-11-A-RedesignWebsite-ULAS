import Link from "next/link";

const columns = [
  {
    title: "LAYANAN",
    links: [
      { label: "Kirim Aspirasi", href: "/kirim-aspirasi" },
      { label: "Lacak Aduan", href: "/#lacak-aduan" },
      { label: "WBS", href: "/wbs" },
    ],
  },
  {
    title: "ALUR PENGADUAN",
    links: [
      { label: "Dasar Hukum ULAS", href: "/dasar-hukum" },
      { label: "Laporan ULAS", href: "/laporan" },
      { label: "SOP Pengaduan ULAS", href: "/sop" },
    ],
  },
  {
    title: "BANTUAN",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Hubungi Kami", href: "/hubungi-kami" },
      { label: "Helpdesk", href: "/helpdesk" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="text-2xl font-extrabold tracking-tight text-brand-red">
              ulas<span className="text-brand-ink">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-muted">
              Unit Layanan Aduan Surakarta — kanal resmi warga untuk
              menyampaikan laporan dan aspirasi kepada Pemerintah Kota Surakarta.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold tracking-wider text-brand-ink">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-base text-brand-muted transition-colors hover:text-brand-red"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-brand-line pt-6 text-center text-sm text-brand-muted">
          Pemerintah Kota Surakarta | ULAS
        </div>
      </div>
    </footer>
  );
}