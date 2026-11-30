import { statusLabel } from "@/lib/aduan";
import type { StatusAduan } from "@/lib/aduan";

const warna: Record<StatusAduan, string> = {
  masuk: "bg-amber-500",
  process: "bg-[#0a8ce9]",
  selesai: "bg-emerald-600",
};

export default function StatusBadge({ status }: { status: StatusAduan }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-bold text-white ${warna[status]}`}
    >
      {statusLabel[status]}
    </span>
  );
}