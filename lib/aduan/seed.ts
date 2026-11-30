import { disposisiUntuk } from "./kategori";
import type { Aduan, Respon } from "./types";

/*
  DATA DUMMY untuk praktik (bukan aduan warga sungguhan).
  Judul dan kategori mengikuti situs acuan; nama pelapor fiktif kecuali yang
  sudah dipakai di kartu "Aduan terbaru" pada halaman utama. ID 2026000101,
  2026007879, 2026000202, 2026000303, 2026008025, dan 2026000404 sengaja sama
  dengan kartu di halaman utama supaya link-nya membuka detail yang benar.
*/

type SeedInput = {
  id: string;
  kategori: string;
  judul: string;
  isi: string;
  pelapor: string;
  createdAt: string;
  sumber?: string;
  status?: Aduan["status"];
  kecamatan?: string;
  kelurahan?: string;
  alamat?: string;
  respon?: Respon[];
  rating?: number;
};

function seed(i: SeedInput): Aduan {
  return {
    id: i.id,
    kategori: i.kategori,
    judul: i.judul,
    isi: i.isi,
    pelapor: i.pelapor,
    telepon: "628120000xxxx",
    sumber: i.sumber ?? "Mobile",
    status: i.status ?? "process",
    sifat: "publik",
    disposisi: disposisiUntuk(i.kategori),
    kecamatan: i.kecamatan ?? "",
    kelurahan: i.kelurahan ?? "",
    alamat: i.alamat ?? "",
    createdAt: i.createdAt,
    respon: i.respon ?? [],
    rating: i.rating ?? 0,
  };
}

export const seedAduan: Aduan[] = [
  seed({
    id: "2026008072",
    kategori: "Ketenagakerjaan",
    judul: "PROGRAM JEPANG",
    pelapor: "Bima Pratama",
    createdAt: "2026-11-29T05:30:26+07:00",
    isi: "Lapor Mas Wali : selamat malam pak izin bertanya,apakah program ke jepang yang disosialisasikan itu masih ada nggih dan jikapun masih gimana step awal untuk mendaftar? bapak terimakasih mohon maaf sebelumnya 🙏 Kelurahan aduan: saya berasal dari kelurahan gilingan Isi aduan: izin bertanya apakah masih ada kesempatan buat mengikuti program kerja dijepang 🙏",
  }),
  seed({
    id: "2026008071",
    kategori: "Pertamanan",
    judul: "KONDISI TAMAN",
    pelapor: "Citra Maharani",
    createdAt: "2026-11-29T05:29:25+07:00",
    isi: "Lapor Mas Wali : Pak wali, udah hampir 2 bulan saya lewat taman ini dan rumputnya belum dipangkas, bangku taman juga ada yang patah. Mohon dibantu dirapikan supaya warga nyaman olahraga pagi.",
  }),
  seed({
    id: "2026008070",
    kategori: "Ketentraman Dan Ketertiban",
    judul: "Pengamen Dan Pengemis",
    pelapor: "Eko S.",
    createdAt: "2026-11-29T01:29:13+07:00",
    sumber: "Website",
    isi: "tolong dong pemkot atasi pengamen dan pengemis yang banyak sekali di lampu merah dan warung makan malam hari. Pengunjung merasa tidak nyaman dan beberapa anak kecil ikut dipekerjakan.",
  }),
  seed({
    id: "2026008066",
    kategori: "Jalan Dan Drainase",
    judul: "SELOKAN BOCOR",
    pelapor: "Rendra Agung",
    createdAt: "2026-11-28T21:09:03+07:00",
    isi: "Lapor Mas Wali : selamat sore pak, bisa minta tolong buat memperbaiki selokan yang bocor di depan gang? Air meluber ke jalan setiap hujan dan membuat jalan licin.",
  }),
  seed({
    id: "2026008064",
    kategori: "Penerangan Jalan Umum",
    judul: "Lampu PJU Perum Puncak Solo Padam/Mati",
    pelapor: "Perum Puncak",
    createdAt: "2026-11-28T19:54:48+07:00",
    sumber: "Website",
    isi: "Mohon pihak terkait tentang Penerangan Jalan Umum padam setelah dilakukan pemeliharaan jaringan minggu lalu. Jalan utama perumahan gelap dan rawan kecelakaan di malam hari.",
  }),
  seed({
    id: "2026008062",
    kategori: "Jalan Lingkungan",
    judul: "Ide Gagasan Keselamatan",
    pelapor: "Dimas Aryanto",
    createdAt: "2026-11-28T19:33:21+07:00",
    isi: "Asalamu'alaikum saya sering menyaksikan sering terjadinya Lakalantas di Jalan Kiai Mojo karena tikungan yang minim rambu. Usul saya dipasang cermin cembung dan marka peringatan kecepatan.",
  }),
  seed({
    id: "2026000101",
    kategori: "Jalan Dan Drainase",
    judul: "PROJECT SEKITAR FLYOVER",
    pelapor: "Sony",
    createdAt: "2026-11-28T16:13:10+07:00",
    isi: "Lapor Mas Wali : Met siang... nanya pak... jln pembagi dibawah flying over manahan pekerjaan apa ya ? Sdh sebulan kok tdk selesai-selesai, arus kendaraan jadi tersendat dan debu mengganggu pedagang sekitar.",
  }),
  seed({
    id: "2026007879",
    kategori: "Perhubungan",
    judul: "LAMPU MERAH LANJUTAN ADUAN 2026007879",
    pelapor: "Aditya Febrilistyanto",
    createdAt: "2026-11-28T13:20:12+07:00",
    isi: "Lapor Mas Wali : POV : Minggu ke 3 lapor mas wali https://storage.example.co.id/whatsapp/folder/690da240a4adf1c7 lampu merah di persimpangan masih mati dan belum ada petugas yang mengatur lalu lintas.",
  }),
  seed({
    id: "2026000202",
    kategori: "Pelayanan PDAM",
    judul: "PERBAIKAN BEKAS INSTALASI",
    pelapor: "Muladi Juniyatno",
    createdAt: "2026-11-28T13:16:57+07:00",
    isi: "Lapor Mas Wali : Lapor Kelurahan aduan: Isi aduan: Mohon ada kejelasan dr PDAM siapa yg akan memperbaiki jalan yg dibongkar untuk pemasangan pipa, sekarang hanya ditutup tanah dan berlubang.",
  }),
  seed({
    id: "2026000303",
    kategori: "Pelayanan Kecamatan/Kelurahan Wilayah",
    judul: "PENGAMBILAN SAMPAH UNTUK SAMPAH KHUSUS",
    pelapor: "Dyah Ayu",
    createdAt: "2026-11-28T08:49:59+07:00",
    kecamatan: "Jebres",
    kelurahan: "Sudiroprajan",
    isi: "Lapor Mas Wali : Kelurahan aduan: Sondakan Isi aduan: Saya ada kendala. Beberapa hari ini tukang sampah di RT saya tidak mengambil sampah khusus seperti kasur bekas dan potongan pohon. Bagaimana prosedurnya?",
  }),
  seed({
    id: "2026008025",
    kategori: "Pelayanan PDAM",
    judul: "PEMASANGAN BARU LANJUTAN ADUAN ID. 2026008025",
    pelapor: "Tri Haryani",
    createdAt: "2026-11-28T08:32:34+07:00",
    isi: "Lapor Mas Wali : image https://storage.example.co.id/whatsapp/folder/690da240a4adf1c7 dokumentasi lapangan terlampir, pemasangan sambungan baru sudah diajukan dua minggu lalu dan belum ada kabar.",
  }),
  seed({
    id: "2026000404",
    kategori: "Pendidikan",
    judul: "PENGGUNAAN GADGET UNTUK TRY OUT TKA",
    pelapor: "Sri Lestari",
    createdAt: "2026-11-27T20:41:43+07:00",
    kelurahan: "Jebres",
    isi: "Lapor Mas Wali : Kelurahan aduan: jebres Isi aduan: selamat siang bapak respati, pak disini saya ingin menyampaikan keluhan saya terkait penggunaan gadget untuk try out TKA yang membebani orang tua yang belum punya perangkat.",
  }),
  seed({
    id: "2026008001",
    kategori: "Kehumasan",
    judul: "UNDANGAN PELETAKAN BATU PERTAMA",
    pelapor: "Drs. Suparno",
    createdAt: "2026-11-27T20:38:07+07:00",
    sumber: "Website",
    isi: "Lapor Mas Wali : undangan untuk memberi sambutan dan mengawali peletakan batu pertama pembangunan balai warga RW 05, kegiatan direncanakan awal Desember. Mohon konfirmasi kehadiran.",
  }),
  seed({
    id: "2026008002",
    kategori: "Jalan Dan Drainase",
    judul: "PENGECETAN JEMBATAN",
    pelapor: "Muhammad Ihsan",
    createdAt: "2026-11-27T20:33:22+07:00",
    isi: "Lapor Mas Wali : Format nya gimana Kelurahan aduan: Proyek pengecatan jembatan penyeberangan di dekat pasar, apakah ada jadwalnya? Catnya sudah banyak mengelupas dan berkarat.",
  }),
  seed({
    id: "2026008003",
    kategori: "Perhubungan",
    judul: "PEMBERIAN POLISI KEJUT",
    pelapor: "Esha Hani",
    createdAt: "2026-11-27T20:31:19+07:00",
    isi: "Lapor Mas Wali : Sore Mau memberi usulan bisa kak Apakah polisi tidur bisa dipasang di depan sekolah dasar, karena banyak kendaraan melaju kencang saat anak-anak pulang sekolah.",
  }),
  seed({
    id: "2026008004",
    kategori: "Penerangan Jalan Umum",
    judul: "Kondisi Cctv",
    pelapor: "Asrori Arafat",
    createdAt: "2026-11-27T20:30:40+07:00",
    isi: "Dari sekian banyak cctv, hanya beberapa yg bisa dilihat scr langsung oleh warga. Mohon dipertimbangkan agar lebih banyak titik yang bisa diakses publik supaya rasa aman meningkat.",
  }),
  seed({
    id: "2026008005",
    kategori: "Pertamanan",
    judul: "TAMAN TIDAK TERAWAT",
    pelapor: "Zulfa Nurul",
    createdAt: "2026-11-27T20:29:59+07:00",
    isi: "Lapor Mas Wali : Nama lengkap: zulfa nurul Alamat lengkap: prawit Taman di lingkungan kami tidak terawat, lampunya mati dan banyak sampah plastik berserakan.",
  }),
  seed({
    id: "2026007147",
    kategori: "Lingkungan Hidup",
    judul: "POT DIHANCURKAN TERUS-TERUSAN LANJUTAN ADUAN ID. 2026007147",
    pelapor: "Thesa Paska",
    createdAt: "2026-11-27T20:27:38+07:00",
    isi: "Lapor Mas Wali : image https://storage.example.co.id/whatsapp/folder/690da240a4adf1c7 pot tanaman di sepanjang trotoar kembali dirusak orang tidak bertanggung jawab. Mohon ada pengawasan.",
  }),
  seed({
    id: "2026008006",
    kategori: "Bansos",
    judul: "PORTAL PERLINSOS",
    pelapor: "Teguh Purwanto",
    createdAt: "2026-11-27T20:26:04+07:00",
    isi: "Lapor Mas Wali : Injin pak wali punya saya dapat notif dari portal perlindungan sosial tapi tidak tahu langkah selanjutnya. Mohon petunjuk pendaftaran dan syarat dokumennya.",
  }),
  seed({
    id: "2026007914",
    kategori: "Jalan Dan Drainase",
    judul: "PENATAAN KABEL SEMRAWUT LANJUTAN ADUAN ID. 2026007914",
    pelapor: "Hafidz Dhany",
    createdAt: "2026-11-27T20:22:41+07:00",
    isi: "Lapor Mas Wali : Berikut min https://maps.app.example/abc kabel semrawut dan menjuntai rendah di Jalan Slamet Riyadi, membahayakan pengendara motor.",
  }),
  seed({
    id: "2026007901",
    kategori: "Jalan Dan Drainase",
    judul: "JALAN BERLUBANG DI JL. SLAMET RIYADI",
    pelapor: "Ardhi Wicaksono",
    createdAt: "2026-11-26T17:05:10+07:00",
    status: "selesai",
    rating: 4,
    isi: "Lapor Mas Wali : Lubang cukup dalam di lajur kiri Jalan Slamet Riyadi depan toko buku, sudah memakan korban pengendara motor. Mohon segera ditambal.",
    respon: [
      {
        id: "r1",
        oleh: "Dinas Pekerjaan Umum dan Penataan Ruang",
        createdAt: "2026-11-27T09:12:00+07:00",
        isi: "Terima kasih atas laporannya. Lubang sudah ditambal oleh tim kami pada tanggal 27 November 2026.",
      },
    ],
  }),
  seed({
    id: "2026007895",
    kategori: "Lingkungan Hidup",
    judul: "SAMPAH MENUMPUK DI TPS",
    pelapor: "Lina Marlina",
    createdAt: "2026-11-26T11:48:33+07:00",
    isi: "Lapor Mas Wali : Sampah di TPS dekat pasar sudah tiga hari tidak diangkut, bau menyengat dan banyak lalat. Mohon segera diangkut.",
  }),
  seed({
    id: "2026007880",
    kategori: "Bansos",
    judul: "PERMOHONAN BANTUAN SOSIAL LANSIA",
    pelapor: "Sutrisno",
    createdAt: "2026-11-26T09:20:47+07:00",
    sumber: "Website",
    isi: "Lapor Mas Wali : Mohon informasi cara mengajukan bantuan sosial untuk lansia yang hidup sendiri di lingkungan kami. Beliau belum terdata.",
  }),
  seed({
    id: "2026007866",
    kategori: "Penerangan Jalan Umum",
    judul: "LAMPU JALAN MATI DI JL. DR. RADJIMAN",
    pelapor: "Nanda Kusuma",
    createdAt: "2026-11-25T19:15:02+07:00",
    status: "selesai",
    rating: 5,
    isi: "Lapor Mas Wali : Tiga tiang lampu berturut-turut di Jalan Dr. Radjiman mati sejak seminggu lalu. Rawan jambret karena gelap.",
    respon: [
      {
        id: "r2",
        oleh: "Dinas Perhubungan",
        createdAt: "2026-11-26T08:30:00+07:00",
        isi: "Lampu telah diperbaiki dan dipastikan menyala normal. Terima kasih atas partisipasi Anda.",
      },
    ],
  }),
  seed({
    id: "2026007850",
    kategori: "Perhubungan",
    judul: "PUNGUTAN LIAR PARKIR",
    pelapor: "Yoga Saputra",
    createdAt: "2026-11-25T12:40:18+07:00",
    isi: "Lapor Mas Wali : Ada juru parkir tanpa seragam menarik tarif di atas ketentuan di sekitar alun-alun. Mohon dilakukan penertiban.",
  }),
];