import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { maskTelepon } from "./format";
import { KODE_TERLALU_BANYAK_PERCOBAAN, type AduanRepository } from "./repository";
import type { Aduan, Komentar, StatusAduan } from "./types";

/*
  Implementasi database sungguhan (Supabase). Kolom yang dibaca hanya kolom "aman":
  nomor telepon asli dan email tidak pernah diminta (database juga menolaknya,
  lihat supabase/schema-aspirasi.sql).
*/

const KOLOM_LIST =
  "nomor_aduan, kategori, judul, isi_aduan, nama_pelapor, telepon_samar, sumber, status, sifat, disposisi, kecamatan, kelurahan, alamat, rating, created_at";
const KOLOM_DETAIL = `${KOLOM_LIST}, respon(id, oleh, isi, created_at)`;

type BarisAduan = {
  nomor_aduan: string;
  kategori: string;
  judul: string;
  isi_aduan: string;
  nama_pelapor: string;
  telepon_samar: string;
  sumber: string;
  status: string;
  sifat: string;
  disposisi: string | null;
  kecamatan: string;
  kelurahan: string;
  alamat: string;
  rating: number | string;
  created_at: string;
  respon?: { id: string; oleh: string; isi: string; created_at: string }[] | null;
};

type BarisKomentar = { id: string; nama: string; isi: string; created_at: string };

const STATUS_VALID: StatusAduan[] = ["masuk", "process", "selesai"];

function keAduan(b: BarisAduan): Aduan {
  return {
    id: b.nomor_aduan,
    kategori: b.kategori,
    judul: b.judul,
    isi: b.isi_aduan,
    pelapor: b.nama_pelapor,
    telepon: b.telepon_samar,
    sumber: b.sumber,
    status: STATUS_VALID.includes(b.status as StatusAduan) ? (b.status as StatusAduan) : "masuk",
    sifat: b.sifat === "privat" ? "privat" : "publik",
    disposisi: b.disposisi,
    kecamatan: b.kecamatan,
    kelurahan: b.kelurahan,
    alamat: b.alamat,
    createdAt: b.created_at,
    respon: (b.respon ?? []).map((r) => ({
      id: r.id,
      oleh: r.oleh,
      isi: r.isi,
      createdAt: r.created_at,
    })),
    rating: Number(b.rating) || 0,
  };
}

/** Buang karakter yang punya arti khusus di filter PostgREST / pola LIKE. */
function bersihkanKataKunci(q: string): string {
  return q.replace(/[%_\\",()*]/g, " ").replace(/\s+/g, " ").trim();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function terapkanFilter(builder: any, kategori: string, kata: string) {
  let b = builder.eq("sifat", "publik");
  if (kategori) b = b.eq("kategori", kategori);
  if (kata) {
    const pola = `"%${kata}%"`;
    b = b.or(
      [
        `judul.ilike.${pola}`,
        `isi_aduan.ilike.${pola}`,
        `nama_pelapor.ilike.${pola}`,
        `nomor_aduan.ilike.${pola}`,
        `kategori.ilike.${pola}`,
      ].join(","),
    );
  }
  return b;
}

function nomorBaru(): string {
  const tahun = new Date().getFullYear();
  return `${tahun}${String(Math.floor(Math.random() * 1_000_000)).padStart(6, "0")}`;
}

export function buatSupabaseAduanRepository(ambilKlien: () => SupabaseClient): AduanRepository {
  const pendengar = new Set<() => void>();
  const beritahu = () => pendengar.forEach((fn) => fn());

  return {
    async list({ q, kategori, page, perPage }) {
      const db = ambilKlien();
      const kata = bersihkanKataKunci(q);

      // 1) hitung dulu supaya nomor halaman bisa dibatasi ke halaman terakhir
      const hitung = await terapkanFilter(
        db.from("aduan").select("nomor_aduan", { count: "exact", head: true }),
        kategori,
        kata,
      );
      if (hitung.error) throw new Error(hitung.error.message);

      const total: number = hitung.count ?? 0;
      const jumlahHalaman = Math.max(1, Math.ceil(total / perPage));
      const halaman = Math.min(Math.max(1, page), jumlahHalaman);
      if (total === 0) return { items: [], total: 0, page: 1 };

      // 2) ambil isi halaman
      const mulai = (halaman - 1) * perPage;
      const hasil = await terapkanFilter(db.from("aduan").select(KOLOM_LIST), kategori, kata)
        .order("created_at", { ascending: false })
        .range(mulai, mulai + perPage - 1);
      if (hasil.error) throw new Error(hasil.error.message);

      return { items: (hasil.data as BarisAduan[]).map(keAduan), total, page: halaman };
    },

    async get(id) {
      const { data, error } = await ambilKlien()
        .from("aduan")
        .select(KOLOM_DETAIL)
        .eq("nomor_aduan", id)
        .order("created_at", { referencedTable: "respon", ascending: true })
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data ? keAduan(data as unknown as BarisAduan) : null;
    },

    async lacak(nomor, hp4) {
      const { data, error } = await ambilKlien().rpc("lacak_aduan", {
        p_nomor: nomor,
        p_hp4: hp4,
      });
      if (error) {
        if (error.message.includes(KODE_TERLALU_BANYAK_PERCOBAAN)) {
          throw new Error(KODE_TERLALU_BANYAK_PERCOBAAN);
        }
        throw new Error(error.message);
      }
      const baris = (data as BarisAduan[] | null)?.[0];
      return baris ? keAduan(baris) : null;
    },

    async create(input) {
      const db = ambilKlien();

      for (let percobaan = 0; percobaan < 5; percobaan++) {
        const nomor = nomorBaru();
        const { error } = await db.from("aduan").insert({
          nomor_aduan: nomor,
          kategori: input.kategori,
          judul: input.judul.trim(),
          isi_aduan: input.isi.trim(),
          nama_pelapor: input.pelapor.trim(),
          jenis_kelamin: input.jenisKelamin,
          email: input.email.trim(),
          nomor_telepon: input.telepon.trim(),
          domisili: input.domisili,
          kecamatan: input.kecamatan.trim(),
          kelurahan: input.kelurahan.trim(),
          alamat: input.alamat?.trim() ?? "",
          sifat: input.sifat,
        });

        if (!error) {
          beritahu();
          // Dibentuk di sini (tanpa select ulang): aduan privat memang tidak boleh dibaca balik.
          return {
            id: nomor,
            kategori: input.kategori,
            judul: input.judul.trim(),
            isi: input.isi.trim(),
            pelapor: input.pelapor.trim(),
            telepon: maskTelepon(input.telepon),
            sumber: "Website",
            status: "masuk",
            sifat: input.sifat,
            disposisi: null,
            kecamatan: input.kecamatan.trim(),
            kelurahan: input.kelurahan.trim(),
            alamat: input.alamat?.trim() ?? "",
            createdAt: new Date().toISOString(),
            respon: [],
            rating: 0,
          } satisfies Aduan;
        }
        // 23505 = nomor bentrok dengan aduan lain, coba nomor lain
        if (error.code !== "23505") throw new Error(error.message);
      }
      throw new Error("Gagal membuat nomor aduan yang unik. Coba kirim lagi.");
    },

    async listKomentar(aduanId) {
      const { data, error } = await ambilKlien()
        .from("komentar")
        .select("id, nama, isi, created_at")
        .eq("aduan_nomor", aduanId)
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return (data as BarisKomentar[]).map(
        (k): Komentar => ({ id: k.id, nama: k.nama, isi: k.isi, createdAt: k.created_at }),
      );
    },

    async addKomentar(aduanId, input) {
      const { error } = await ambilKlien()
        .from("komentar")
        .insert({ aduan_nomor: aduanId, nama: input.nama.trim(), isi: input.isi.trim() });
      if (error) throw new Error(error.message);

      beritahu();
      return {
        id: `baru-${Date.now()}`,
        nama: input.nama.trim(),
        isi: input.isi.trim(),
        createdAt: new Date().toISOString(),
      };
    },

    subscribe(onChange) {
      pendengar.add(onChange);
      // Muat ulang saat tab kembali difokuskan, supaya perubahan dari perangkat lain terlihat.
      const onFocus = () => onChange();
      if (typeof window !== "undefined") window.addEventListener("focus", onFocus);
      return () => {
        pendengar.delete(onChange);
        if (typeof window !== "undefined") window.removeEventListener("focus", onFocus);
      };
    },
  };
}

export const supabaseAduanRepository = buatSupabaseAduanRepository(createClient);