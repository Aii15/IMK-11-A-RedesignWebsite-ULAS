import { localAduanRepository } from "./local-repository";
import type { AduanRepository } from "./repository";
import { supabaseAduanRepository } from "./supabase-repository";

/*
  Sumber data dipilih otomatis:
  - Supabase, kalau NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY terisi.
  - Dummy (localStorage), kalau tidak.
  Untuk memaksa salah satunya, isi NEXT_PUBLIC_ADUAN_SOURCE=local atau =supabase di .env.local.
*/
const otomatis =
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    ? "supabase"
    : "local";
export const sumberAduan: "local" | "supabase" =
  process.env.NEXT_PUBLIC_ADUAN_SOURCE === "local" ||
  process.env.NEXT_PUBLIC_ADUAN_SOURCE === "supabase"
    ? process.env.NEXT_PUBLIC_ADUAN_SOURCE
    : otomatis;

export const aduanRepo: AduanRepository =
  sumberAduan === "supabase" ? supabaseAduanRepository : localAduanRepository;

export { KODE_TERLALU_BANYAK_PERCOBAAN } from "./repository";
export type { AduanRepository } from "./repository";
export type * from "./types";
export { daftarKategori, disposisiUntuk } from "./kategori";
export { formatWaktu, maskTelepon, ringkas, statusLabel } from "./format";