// Seluruh data di file ini adalah DUMMY DATA untuk keperluan tampilan/praktik
// (bukan data aduan warga sungguhan). Ganti dengan query ke Supabase
// (`select * from aduan`) saat diintegrasikan dengan database sungguhan.

export type StatColumn = {
  key: string;
  label: string;
  masuk: number;
  direspon: number;
  terselesaikan: number;
};

export const statistikAduan: StatColumn[] = [
  { key: "today", label: "28 NOVEMBER 2026", masuk: 8, direspon: 0, terselesaikan: 0 },
  { key: "month", label: "BULAN NOVEMBER", masuk: 822, direspon: 664, terselesaikan: 201 },
  { key: "year", label: "TAHUN 2026", masuk: 8056, direspon: 7340, terselesaikan: 380 },
  { key: "all", label: "SEMUA", masuk: 69932, direspon: 65614, terselesaikan: 380 },
];

export type AduanCard = {
  id: string;
  kategori: string;
  tanggal: string;
  judul: string;
  excerpt: string;
  pelapor: string;
};

export const aduanTerbaru: AduanCard[] = [
  {
    id: "2026000101",
    kategori: "Jalan Dan Drainase",
    tanggal: "28 November 2026",
    judul: "PROJECT SEKITAR FLYOVER",
    excerpt:
      "Lapor Mas Wali: Met siang... nanya pak... jln pembagi dibawah flying over manahan pekerjaan apa ya? Sdh sebulan kok tdk ...",
    pelapor: "Sony",
  },
  {
    id: "2026007879",
    kategori: "Perhubungan",
    tanggal: "28 November 2026",
    judul: "LAMPU MERAH LANJUTAN ADUAN 2026007879",
    excerpt:
      "Lapor Mas Wali: POV - Minggu ke 3 lapor mas wali, foto/dokumentasi terlampir pada tautan berikut ...",
    pelapor: "Aditya Febrilistyanto",
  },
  {
    id: "2026000202",
    kategori: "Pelayanan PDAM",
    tanggal: "28 November 2026",
    judul: "PERBAIKAN BEKAS INSTALASI",
    excerpt:
      "Lapor Mas Wali: Laporan Kelurahan aduan: Isi aduan: Mohon ada kejelasan dr PDAM siapa yg akan memperbaiki jalan yg di ...",
    pelapor: "Muladi Juniyatno",
  },
  {
    id: "2026000303",
    kategori: "Pelayanan Kecamatan/Kelurahan Wilayah",
    tanggal: "28 November 2026",
    judul: "PENGAMBILAN SAMPAH UNTUK SAMPAH KHUSUS",
    excerpt:
      "Lapor Mas Wali: Kelurahan aduan: Sondakan Isi aduan: Saya ada kendala. Beberapa hari ini tukang sampah di RT saya tidak ...",
    pelapor: "Dyah Ayu",
  },
  {
    id: "2026008025",
    kategori: "Pelayanan PDAM",
    tanggal: "28 November 2026",
    judul: "PEMASANGAN BARU LANJUTAN ADUAN ID. 2026008025",
    excerpt:
      "Lapor Mas Wali: image, dokumentasi lapangan terlampir pada tautan folder berikut ...",
    pelapor: "Tri Haryani",
  },
  {
    id: "2026000404",
    kategori: "Pendidikan",
    tanggal: "27 November 2026",
    judul: "PENGGUNAAN GADGET UNTUK TRY OUT TKA",
    excerpt:
      "Lapor Mas Wali: Kelurahan aduan: Jebres Isi aduan: Selamat siang bapak respati, pak disini saya ingin menyampaikan keluhan terkait ...",
    pelapor: "Sri Lestari",
  },
];

export type OpdRank = {
  nama: string;
  keterangan: string;
  nilai: string;
};

export const opdPalingResponsif: OpdRank[] = [
  { nama: "Dinas Perhubungan", keterangan: "direspon < 1x24 jam", nilai: "98,71%" },
  { nama: "Dinas Pekerjaan Umum dan Penataan Ruang", keterangan: "direspon < 1x24 jam", nilai: "81,96%" },
  { nama: "Dinas Sosial", keterangan: "direspon < 1x24 jam", nilai: "80,28%" },
  { nama: "Kecamatan Banjarsari", keterangan: "direspon < 1x24 jam", nilai: "76,41%" },
  { nama: "PERUMDA Daerah Air Minum", keterangan: "direspon < 1x24 jam", nilai: "75,84%" },
];

export const opdPerluPercepatan: OpdRank[] = [
  { nama: "Dinas Sosial", keterangan: "waktu respons terlama", nilai: "3 hari" },
  { nama: "Satuan Polisi Pamong Praja", keterangan: "waktu respons terlama", nilai: "3 hari" },
  { nama: "Dinas Perumahan Kawasan Permukiman dan Pertanahan", keterangan: "waktu respons terlama", nilai: "2 hari" },
  { nama: "Dinas Pekerjaan Umum dan Penataan Ruang", keterangan: "waktu respons terlama", nilai: "2 hari" },
  { nama: "DISKOMINFO SP", keterangan: "waktu respons terlama", nilai: "2 hari" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Aspirasi", href: "/aspirasi" },
  { label: "Kirim Aspirasi", href: "/kirim-aspirasi" },
  { label: "Hubungi Kami", href: "/hubungi-kami" },
  { label: "WBS", href: "/wbs" },
  { label: "Anggota", href: "/anggota" },
  { label: "FAQ", href: "/faq" },
  { label: "Alur Pengaduan", href: "/alur-pengaduan" },
  { label: "Helpdesk", href: "/helpdesk" },
];