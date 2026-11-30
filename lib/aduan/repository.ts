import type {
  Aduan,
  Komentar,
  ListParams,
  ListResult,
  NewAduan,
  NewKomentar,
} from "./types";

/** Pesan error saat terlalu banyak percobaan lacak yang gagal untuk satu nomor aduan. */
export const KODE_TERLALU_BANYAK_PERCOBAAN = "terlalu_banyak_percobaan";

/**
 * Satu-satunya pintu akses data aduan untuk seluruh UI.
 * Sekarang diimplementasikan oleh `local-repository.ts` (data dummy + localStorage).
 * Nanti cukup tulis `supabase-repository.ts` dengan kontrak yang sama lalu ganti
 * satu baris di `lib/aduan/index.ts`, tanpa mengubah komponen apa pun.
 */
export interface AduanRepository {
  /** Daftar aduan publik, terbaru lebih dulu. Mendukung pencarian teks dan filter kategori. */
  list(params: ListParams): Promise<ListResult>;
  /** Satu aduan berdasarkan nomor aduan, null kalau tidak ada. */
  get(id: string): Promise<Aduan | null>;
  /**
   * Lacak aduan lewat nomor aduan + 4 digit terakhir HP pelapor. Berlaku juga untuk aduan privat.
   * null kalau tidak cocok. Melempar Error(KODE_TERLALU_BANYAK_PERCOBAAN) kalau dibatasi.
   */
  lacak(nomor: string, hp4: string): Promise<Aduan | null>;
  /** Simpan aduan baru dari form "Kirim Aspirasi". */
  create(input: NewAduan): Promise<Aduan>;
  /** Komentar publik sebuah aduan, terbaru lebih dulu. */
  listKomentar(aduanId: string): Promise<Komentar[]>;
  /** Simpan komentar baru dari form "Berikan Komentar". */
  addKomentar(aduanId: string, input: NewKomentar): Promise<Komentar>;
  /** Dipanggil setiap data berubah (juga dari tab lain). Mengembalikan fungsi untuk berhenti. */
  subscribe(onChange: () => void): () => void;
}