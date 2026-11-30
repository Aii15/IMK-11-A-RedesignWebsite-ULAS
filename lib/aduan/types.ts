export type StatusAduan = "masuk" | "process" | "selesai";
export type Sifat = "publik" | "privat";

export type Respon = {
  id: string;
  oleh: string;
  isi: string;
  /** ISO 8601 */
  createdAt: string;
};

export type Aduan = {
  /** Nomor aduan, sekaligus alamat halaman detail: /aspirasi/[id] */
  id: string;
  kategori: string;
  judul: string;
  isi: string;
  pelapor: string;
  /** Sudah disamarkan, contoh "628564140xxxx" */
  telepon: string;
  /** Asal laporan: "Mobile" atau "Website" */
  sumber: string;
  status: StatusAduan;
  sifat: Sifat;
  /** Nama OPD tujuan disposisi, null kalau belum didisposisikan */
  disposisi: string | null;
  kecamatan: string;
  kelurahan: string;
  alamat: string;
  /** ISO 8601 */
  createdAt: string;
  respon: Respon[];
  /** Rata-rata penilaian pelapor, 0 sampai 5 */
  rating: number;
};

export type Komentar = {
  id: string;
  nama: string;
  isi: string;
  /** ISO 8601 */
  createdAt: string;
};

/** Data yang dikirim dari form "Kirim Aspirasi" */
export type NewAduan = {
  kategori: string;
  judul: string;
  isi: string;
  pelapor: string;
  jenisKelamin: string;
  email: string;
  /** Nomor asli. Hanya disimpan database; publik hanya melihat versi yang disamarkan. */
  telepon: string;
  domisili: string;
  kecamatan: string;
  kelurahan: string;
  alamat?: string;
  sifat: Sifat;
};

/** Data yang dikirim dari form "Berikan Komentar" */
export type NewKomentar = {
  nama: string;
  isi: string;
};

export type ListParams = {
  q: string;
  kategori: string;
  page: number;
  perPage: number;
};

export type ListResult = {
  items: Aduan[];
  total: number;
  /** Halaman yang benar-benar dipakai (sudah dibatasi 1..jumlah halaman) */
  page: number;
};