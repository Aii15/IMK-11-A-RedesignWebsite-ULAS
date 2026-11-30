import type { Dokumen } from "@/lib/data/dokumen";

function PdfIcon() {
  return (
    <svg
      width="30"
      height="34"
      viewBox="0 0 30 34"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 3h14l8 8v18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <path d="M18 3v8h8" />
      <path d="M8 17h12M8 22h12M8 27h7" />
    </svg>
  );
}

// "27-01-2022" -> "2022-01-27" untuk atribut dateTime
function toIso(tanggal: string) {
  const [d, m, y] = tanggal.split("-");
  return `${y}-${m}-${d}`;
}

export default function DocumentCard({ dokumen }: { dokumen: Dokumen }) {
  const fileName = dokumen.file.split("/").pop();

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-brand-line bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:gap-5">
      {/* Ikon PDF */}
      <div className="relative h-[75px] w-[65px] shrink-0">
        <div className="flex h-full w-full items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
          <PdfIcon />
        </div>
        <span className="absolute -bottom-[7px] -right-[7px] rounded-md bg-brand-red px-[7px] py-0.5 text-[11px] font-bold leading-4 text-white">
          PDF
        </span>
      </div>

      {/* Judul + tanggal */}
      <div className="min-w-0 flex-1">
        <h2 className="text-base font-semibold leading-snug text-brand-ink">{dokumen.judul}</h2>
        <time
          dateTime={toIso(dokumen.tanggal)}
          className="mt-1.5 block font-mono text-sm text-brand-muted"
        >
          {dokumen.tanggal}
        </time>
      </div>

      {/* Tombol: Lihat membuka PDF di tab baru, Unduh langsung menyimpan file */}
      <div className="flex shrink-0 gap-2.5">
        <a
          href={dokumen.file}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Lihat ${dokumen.judul} (PDF, buka di tab baru)`}
          className="inline-flex h-11 items-center rounded-lg border border-brand-ink bg-white px-4 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-ink hover:text-white"
        >
          Lihat
        </a>
        <a
          href={dokumen.file}
          download={fileName}
          aria-label={`Unduh ${dokumen.judul} (PDF)`}
          className="inline-flex h-11 items-center rounded-lg bg-brand-red px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark active:scale-[0.97]"
        >
          Unduh
        </a>
      </div>
    </article>
  );
}