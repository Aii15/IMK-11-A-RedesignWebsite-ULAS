import type { StatusAduan } from "./types";

const waktuFormat = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/** "2026-11-29T05:30:26+07:00" -> "29 November 2026, 05:30:26" (tambah " WIB" kalau withWib) */
export function formatWaktu(iso: string, withWib = false): string {
  const p: Record<string, string> = {};
  for (const part of waktuFormat.formatToParts(new Date(iso))) p[part.type] = part.value;
  return `${p.day} ${p.month} ${p.year}, ${p.hour}:${p.minute}:${p.second}${withWib ? " WIB" : ""}`;
}

/** Potong teks panjang untuk kartu, contoh: "Lapor Mas Wali : selamat malam ..." */
export function ringkas(teks: string, maks = 90): string {
  const rapi = teks.replace(/\s+/g, " ").trim();
  return rapi.length > maks ? `${rapi.slice(0, maks).trimEnd()} ...` : rapi;
}

/** "08123456789012" -> "628123456789xxxx" (4 digit terakhir disamarkan) */
export function maskTelepon(telepon: string): string {
  let digits = telepon.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  if (digits.length <= 4) return "xxxx";
  return `${digits.slice(0, -4)}xxxx`;
}

export const statusLabel: Record<StatusAduan, string> = {
  masuk: "Masuk",
  process: "Process",
  selesai: "Selesai",
};