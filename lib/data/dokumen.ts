export type Dokumen = {
  id: string;
  judul: string;
  /** Format dd-mm-yyyy, sama seperti yang tampil di situs asli */
  tanggal: string;
  /** Path file di folder public/. Taruh PDF aslinya dengan nama ini (atau ubah path-nya). */
  file: string;
};

export type HalamanDokumen = {
  judul: string;
  subjudul: string;
  /** Jarak ekstra antara subjudul dan daftar dokumen (dipakai halaman Laporan, mengikuti situs asli) */
  jarakLebar?: boolean;
  dokumen: Dokumen[];
};

export const halamanDasarHukum: HalamanDokumen = {
  judul: "Daftar Hukum ULAS",
  subjudul: "Daftar Hukum ULAS",
  dokumen: [
    {
      id: "perwali-8-1-2023",
      judul:
        "Peraturan Wali Kota Surakarta Nomor 8.1 Tahun 2023 tentang Pengelolaan Layanan Aduan Kota Surakarta",
      tanggal: "22-09-2023",
      file: "/dokumen/dasar-hukum/peraturan-wali-kota-8-1-2023.pdf",
    },
  ],
};

export const halamanLaporan: HalamanDokumen = {
  judul: "Laporan ULAS",
  subjudul: "Laporan ULAS",
  jarakLebar: true,
  dokumen: [
    {
      id: "laporan-2019",
      judul: "Laporan Analisis ULAS Tahun 2019",
      tanggal: "27-01-2022",
      file: "/dokumen/laporan/laporan-analisis-ulas-2019.pdf",
    },
    {
      id: "laporan-2023",
      judul: "Laporan Analisis ULAS Tahun 2023",
      tanggal: "30-08-2024",
      file: "/dokumen/laporan/laporan-analisis-ulas-2023.pdf",
    },
  ],
};

export const halamanSop: HalamanDokumen = {
  judul: "SOP ULAS TAHUN 2020",
  subjudul: "SOP ULAS",
  dokumen: [
    {
      id: "sop-media-sosial",
      judul: "SOP Penanganan Aduan melalui Media Sosial",
      tanggal: "27-01-2022",
      file: "/dokumen/sop/sop-penanganan-aduan-media-sosial.pdf",
    },
    {
      id: "sop-ulas-2020",
      judul: "SOP ULAS TAHUN 2020",
      tanggal: "27-01-2022",
      file: "/dokumen/sop/sop-ulas-tahun-2020.pdf",
    },
    {
      id: "sop-sp4n-lapor",
      judul: "SOP SP4N LAPOR! KOTA SURAKARTA",
      tanggal: "27-01-2022",
      file: "/dokumen/sop/sop-sp4n-lapor-kota-surakarta.pdf",
    },
    {
      id: "buku-panduan",
      judul: "Buku Panduan Penggunaan ULAS",
      tanggal: "22-09-2023",
      file: "/dokumen/sop/buku-panduan-penggunaan-ulas.pdf",
    },
  ],
};