import Link from "next/link";
import { formatWaktu, ringkas } from "@/lib/aduan";
import type { Aduan } from "@/lib/aduan";
import StatusBadge from "@/components/aspirasi/StatusBadge";

export default function AspirasiCard({ aduan }: { aduan: Aduan }) {
  return (
    <Link
      href={`/aspirasi/${aduan.id}`}
      className="group flex h-full min-h-[250px] flex-col rounded-2xl border border-brand-line bg-white p-6 shadow-soft transition-all duration-300 hover:border-brand-red hover:shadow-card"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="min-w-0 truncate text-xs font-semibold text-brand-red">
          {aduan.kategori}
        </span>
        <time
          dateTime={aduan.createdAt}
          className="shrink-0 font-mono text-xs text-brand-muted"
        >
          {formatWaktu(aduan.createdAt)}
        </time>
      </div>

      <h2 className="mt-3 text-lg font-bold leading-snug text-brand-ink">{aduan.judul}</h2>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brand-muted">
        {ringkas(aduan.isi)}
      </p>

      <div className="mt-auto pt-6">
        <div className="flex items-center justify-between gap-3 border-t border-brand-line pt-4">
          <span className="min-w-0 truncate text-sm font-semibold text-brand-ink">
            {aduan.pelapor}
          </span>
          <StatusBadge status={aduan.status} />
        </div>
      </div>
    </Link>
  );
}