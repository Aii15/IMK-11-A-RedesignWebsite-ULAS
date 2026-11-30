-- Dibuat otomatis oleh scripts/generate-seed-sql.ts dari lib/aduan/seed.ts.
-- Data contoh (dummy). Aman dijalankan berulang: baris yang sudah ada dilewati.

insert into public.aduan
  (nomor_aduan, kategori, judul, isi_aduan, nama_pelapor, jenis_kelamin, email, nomor_telepon,
   domisili, kecamatan, kelurahan, alamat, sifat, status, sumber, disposisi, rating, created_at)
values
  ('2026008072', 'Ketenagakerjaan', 'PROGRAM JEPANG', 'Lapor Mas Wali : selamat malam pak izin bertanya,apakah program ke jepang yang disosialisasikan itu masih ada nggih dan jikapun masih gimana step awal untuk mendaftar? bapak terimakasih mohon maaf sebelumnya 🙏 Kelurahan aduan: saya berasal dari kelurahan gilingan Isi aduan: izin bertanya apakah masih ada kesempatan buat mengikuti program kerja dijepang 🙏', 'Bima Pratama', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Tenaga Kerja', 0, '2026-11-29T05:30:26+07:00'),
  ('2026008071', 'Pertamanan', 'KONDISI TAMAN', 'Lapor Mas Wali : Pak wali, udah hampir 2 bulan saya lewat taman ini dan rumputnya belum dipangkas, bangku taman juga ada yang patah. Mohon dibantu dirapikan supaya warga nyaman olahraga pagi.', 'Citra Maharani', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Lingkungan Hidup', 0, '2026-11-29T05:29:25+07:00'),
  ('2026008070', 'Ketentraman Dan Ketertiban', 'Pengamen Dan Pengemis', 'tolong dong pemkot atasi pengamen dan pengemis yang banyak sekali di lampu merah dan warung makan malam hari. Pengunjung merasa tidak nyaman dan beberapa anak kecil ikut dipekerjakan.', 'Eko S.', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Website', 'Satuan Polisi Pamong Praja', 0, '2026-11-29T01:29:13+07:00'),
  ('2026008066', 'Jalan Dan Drainase', 'SELOKAN BOCOR', 'Lapor Mas Wali : selamat sore pak, bisa minta tolong buat memperbaiki selokan yang bocor di depan gang? Air meluber ke jalan setiap hujan dan membuat jalan licin.', 'Rendra Agung', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Pekerjaan Umum dan Penataan Ruang', 0, '2026-11-28T21:09:03+07:00'),
  ('2026008064', 'Penerangan Jalan Umum', 'Lampu PJU Perum Puncak Solo Padam/Mati', 'Mohon pihak terkait tentang Penerangan Jalan Umum padam setelah dilakukan pemeliharaan jaringan minggu lalu. Jalan utama perumahan gelap dan rawan kecelakaan di malam hari.', 'Perum Puncak', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Website', 'Dinas Perhubungan', 0, '2026-11-28T19:54:48+07:00'),
  ('2026008062', 'Jalan Lingkungan', 'Ide Gagasan Keselamatan', 'Asalamu''alaikum saya sering menyaksikan sering terjadinya Lakalantas di Jalan Kiai Mojo karena tikungan yang minim rambu. Usul saya dipasang cermin cembung dan marka peringatan kecepatan.', 'Dimas Aryanto', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Pekerjaan Umum dan Penataan Ruang', 0, '2026-11-28T19:33:21+07:00'),
  ('2026000101', 'Jalan Dan Drainase', 'PROJECT SEKITAR FLYOVER', 'Lapor Mas Wali : Met siang... nanya pak... jln pembagi dibawah flying over manahan pekerjaan apa ya ? Sdh sebulan kok tdk selesai-selesai, arus kendaraan jadi tersendat dan debu mengganggu pedagang sekitar.', 'Sony', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Pekerjaan Umum dan Penataan Ruang', 0, '2026-11-28T16:13:10+07:00'),
  ('2026007879', 'Perhubungan', 'LAMPU MERAH LANJUTAN ADUAN 2026007879', 'Lapor Mas Wali : POV : Minggu ke 3 lapor mas wali https://storage.example.co.id/whatsapp/folder/690da240a4adf1c7 lampu merah di persimpangan masih mati dan belum ada petugas yang mengatur lalu lintas.', 'Aditya Febrilistyanto', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Perhubungan', 0, '2026-11-28T13:20:12+07:00'),
  ('2026000202', 'Pelayanan PDAM', 'PERBAIKAN BEKAS INSTALASI', 'Lapor Mas Wali : Lapor Kelurahan aduan: Isi aduan: Mohon ada kejelasan dr PDAM siapa yg akan memperbaiki jalan yg dibongkar untuk pemasangan pipa, sekarang hanya ditutup tanah dan berlubang.', 'Muladi Juniyatno', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'PERUMDA Air Minum', 0, '2026-11-28T13:16:57+07:00'),
  ('2026000303', 'Pelayanan Kecamatan/Kelurahan Wilayah', 'PENGAMBILAN SAMPAH UNTUK SAMPAH KHUSUS', 'Lapor Mas Wali : Kelurahan aduan: Sondakan Isi aduan: Saya ada kendala. Beberapa hari ini tukang sampah di RT saya tidak mengambil sampah khusus seperti kasur bekas dan potongan pohon. Bagaimana prosedurnya?', 'Dyah Ayu', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', 'Jebres', 'Sudiroprajan', '', 'publik', 'process', 'Mobile', 'Kecamatan Jebres', 0, '2026-11-28T08:49:59+07:00'),
  ('2026008025', 'Pelayanan PDAM', 'PEMASANGAN BARU LANJUTAN ADUAN ID. 2026008025', 'Lapor Mas Wali : image https://storage.example.co.id/whatsapp/folder/690da240a4adf1c7 dokumentasi lapangan terlampir, pemasangan sambungan baru sudah diajukan dua minggu lalu dan belum ada kabar.', 'Tri Haryani', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'PERUMDA Air Minum', 0, '2026-11-28T08:32:34+07:00'),
  ('2026000404', 'Pendidikan', 'PENGGUNAAN GADGET UNTUK TRY OUT TKA', 'Lapor Mas Wali : Kelurahan aduan: jebres Isi aduan: selamat siang bapak respati, pak disini saya ingin menyampaikan keluhan saya terkait penggunaan gadget untuk try out TKA yang membebani orang tua yang belum punya perangkat.', 'Sri Lestari', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', 'Jebres', '', 'publik', 'process', 'Mobile', 'Dinas Pendidikan', 0, '2026-11-27T20:41:43+07:00'),
  ('2026008001', 'Kehumasan', 'UNDANGAN PELETAKAN BATU PERTAMA', 'Lapor Mas Wali : undangan untuk memberi sambutan dan mengawali peletakan batu pertama pembangunan balai warga RW 05, kegiatan direncanakan awal Desember. Mohon konfirmasi kehadiran.', 'Drs. Suparno', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Website', 'DISKOMINFO SP', 0, '2026-11-27T20:38:07+07:00'),
  ('2026008002', 'Jalan Dan Drainase', 'PENGECETAN JEMBATAN', 'Lapor Mas Wali : Format nya gimana Kelurahan aduan: Proyek pengecatan jembatan penyeberangan di dekat pasar, apakah ada jadwalnya? Catnya sudah banyak mengelupas dan berkarat.', 'Muhammad Ihsan', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Pekerjaan Umum dan Penataan Ruang', 0, '2026-11-27T20:33:22+07:00'),
  ('2026008003', 'Perhubungan', 'PEMBERIAN POLISI KEJUT', 'Lapor Mas Wali : Sore Mau memberi usulan bisa kak Apakah polisi tidur bisa dipasang di depan sekolah dasar, karena banyak kendaraan melaju kencang saat anak-anak pulang sekolah.', 'Esha Hani', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Perhubungan', 0, '2026-11-27T20:31:19+07:00'),
  ('2026008004', 'Penerangan Jalan Umum', 'Kondisi Cctv', 'Dari sekian banyak cctv, hanya beberapa yg bisa dilihat scr langsung oleh warga. Mohon dipertimbangkan agar lebih banyak titik yang bisa diakses publik supaya rasa aman meningkat.', 'Asrori Arafat', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Perhubungan', 0, '2026-11-27T20:30:40+07:00'),
  ('2026008005', 'Pertamanan', 'TAMAN TIDAK TERAWAT', 'Lapor Mas Wali : Nama lengkap: zulfa nurul Alamat lengkap: prawit Taman di lingkungan kami tidak terawat, lampunya mati dan banyak sampah plastik berserakan.', 'Zulfa Nurul', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Lingkungan Hidup', 0, '2026-11-27T20:29:59+07:00'),
  ('2026007147', 'Lingkungan Hidup', 'POT DIHANCURKAN TERUS-TERUSAN LANJUTAN ADUAN ID. 2026007147', 'Lapor Mas Wali : image https://storage.example.co.id/whatsapp/folder/690da240a4adf1c7 pot tanaman di sepanjang trotoar kembali dirusak orang tidak bertanggung jawab. Mohon ada pengawasan.', 'Thesa Paska', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Lingkungan Hidup', 0, '2026-11-27T20:27:38+07:00'),
  ('2026008006', 'Bansos', 'PORTAL PERLINSOS', 'Lapor Mas Wali : Injin pak wali punya saya dapat notif dari portal perlindungan sosial tapi tidak tahu langkah selanjutnya. Mohon petunjuk pendaftaran dan syarat dokumennya.', 'Teguh Purwanto', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Sosial', 0, '2026-11-27T20:26:04+07:00'),
  ('2026007914', 'Jalan Dan Drainase', 'PENATAAN KABEL SEMRAWUT LANJUTAN ADUAN ID. 2026007914', 'Lapor Mas Wali : Berikut min https://maps.app.example/abc kabel semrawut dan menjuntai rendah di Jalan Slamet Riyadi, membahayakan pengendara motor.', 'Hafidz Dhany', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Pekerjaan Umum dan Penataan Ruang', 0, '2026-11-27T20:22:41+07:00'),
  ('2026007901', 'Jalan Dan Drainase', 'JALAN BERLUBANG DI JL. SLAMET RIYADI', 'Lapor Mas Wali : Lubang cukup dalam di lajur kiri Jalan Slamet Riyadi depan toko buku, sudah memakan korban pengendara motor. Mohon segera ditambal.', 'Ardhi Wicaksono', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'selesai', 'Mobile', 'Dinas Pekerjaan Umum dan Penataan Ruang', 4, '2026-11-26T17:05:10+07:00'),
  ('2026007895', 'Lingkungan Hidup', 'SAMPAH MENUMPUK DI TPS', 'Lapor Mas Wali : Sampah di TPS dekat pasar sudah tiga hari tidak diangkut, bau menyengat dan banyak lalat. Mohon segera diangkut.', 'Lina Marlina', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Lingkungan Hidup', 0, '2026-11-26T11:48:33+07:00'),
  ('2026007880', 'Bansos', 'PERMOHONAN BANTUAN SOSIAL LANSIA', 'Lapor Mas Wali : Mohon informasi cara mengajukan bantuan sosial untuk lansia yang hidup sendiri di lingkungan kami. Beliau belum terdata.', 'Sutrisno', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Website', 'Dinas Sosial', 0, '2026-11-26T09:20:47+07:00'),
  ('2026007866', 'Penerangan Jalan Umum', 'LAMPU JALAN MATI DI JL. DR. RADJIMAN', 'Lapor Mas Wali : Tiga tiang lampu berturut-turut di Jalan Dr. Radjiman mati sejak seminggu lalu. Rawan jambret karena gelap.', 'Nanda Kusuma', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'selesai', 'Mobile', 'Dinas Perhubungan', 5, '2026-11-25T19:15:02+07:00'),
  ('2026007850', 'Perhubungan', 'PUNGUTAN LIAR PARKIR', 'Lapor Mas Wali : Ada juru parkir tanpa seragam menarik tarif di atas ketentuan di sekitar alun-alun. Mohon dilakukan penertiban.', 'Yoga Saputra', 'Laki-laki', 'dummy@example.com', '628120000000',
   'Dalam Kota Surakarta', '', '', '', 'publik', 'process', 'Mobile', 'Dinas Perhubungan', 0, '2026-11-25T12:40:18+07:00')
on conflict (nomor_aduan) do nothing;

insert into public.respon (aduan_nomor, oleh, isi, created_at)
select v.aduan_nomor, v.oleh, v.isi, v.created_at::timestamptz
from (values
  ('2026007901', 'Dinas Pekerjaan Umum dan Penataan Ruang', 'Terima kasih atas laporannya. Lubang sudah ditambal oleh tim kami pada tanggal 27 November 2026.', '2026-11-27T09:12:00+07:00'),
  ('2026007866', 'Dinas Perhubungan', 'Lampu telah diperbaiki dan dipastikan menyala normal. Terima kasih atas partisipasi Anda.', '2026-11-26T08:30:00+07:00')
) as v (aduan_nomor, oleh, isi, created_at)
where not exists (
  select 1 from public.respon x where x.aduan_nomor = v.aduan_nomor and x.oleh = v.oleh
);
