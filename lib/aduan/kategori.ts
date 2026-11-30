/** Kategori aduan beserta OPD tujuan disposisinya (data dummy). */
const disposisiPerKategori: Record<string, string> = {
  Bansos: "Dinas Sosial",
  "Jalan Dan Drainase": "Dinas Pekerjaan Umum dan Penataan Ruang",
  "Jalan Lingkungan": "Dinas Pekerjaan Umum dan Penataan Ruang",
  Kehumasan: "DISKOMINFO SP",
  Ketenagakerjaan: "Dinas Tenaga Kerja",
  "Ketentraman Dan Ketertiban": "Satuan Polisi Pamong Praja",
  "Lingkungan Hidup": "Dinas Lingkungan Hidup",
  "Pelayanan Kecamatan/Kelurahan Wilayah": "Kecamatan Jebres",
  "Pelayanan PDAM": "PERUMDA Air Minum",
  Pendidikan: "Dinas Pendidikan",
  "Penerangan Jalan Umum": "Dinas Perhubungan",
  Perhubungan: "Dinas Perhubungan",
  Pertamanan: "Dinas Lingkungan Hidup",
};

export const daftarKategori = Object.keys(disposisiPerKategori);

export function disposisiUntuk(kategori: string): string | null {
  return disposisiPerKategori[kategori] ?? null;
}