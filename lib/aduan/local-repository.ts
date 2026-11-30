import { maskTelepon } from "./format";
import type { AduanRepository } from "./repository";
import { seedAduan } from "./seed";
import type { Aduan, Komentar, ListParams, ListResult } from "./types";

/*
  Implementasi dummy: data awal dari seed.ts, ditambah semua yang diinput
  user tester (aduan baru dan komentar) yang disimpan di localStorage browser.
  Refresh halaman tidak menghilangkan input tester.
*/

const KEY_ADUAN = "ulas:aduan:v1";
const KEY_KOMENTAR = "ulas:komentar:v1";
const KEY_HP4 = "ulas:hp4:v1";
const CHANGED_EVENT = "ulas:aduan-changed";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Penyimpanan penuh atau diblokir (mode privat): data hanya hidup selama tab terbuka.
  }
  window.dispatchEvent(new Event(CHANGED_EVENT));
}

const terbaruDulu = (a: Aduan, b: Aduan) => b.createdAt.localeCompare(a.createdAt);

function semuaAduan(): Aduan[] {
  // Aduan buatan tester selalu di atas data seed, apa pun jam di perangkatnya,
  // supaya langsung terlihat setelah dikirim.
  const buatanTester = readJson<Aduan[]>(KEY_ADUAN, []).sort(terbaruDulu);
  return [...buatanTester, ...[...seedAduan].sort(terbaruDulu)];
}

function nomorBaru(dipakai: Set<string>): string {
  for (;;) {
    const nomor = `2026${String(Math.floor(Math.random() * 1_000_000)).padStart(6, "0")}`;
    if (!dipakai.has(nomor)) return nomor;
  }
}

function idBaru(prefix: string): string {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export const localAduanRepository: AduanRepository = {
  async list({ q, kategori, page, perPage }: ListParams): Promise<ListResult> {
    const kata = q.trim().toLowerCase();
    const cocok = semuaAduan().filter((a) => {
      if (a.sifat !== "publik") return false;
      if (kategori && a.kategori !== kategori) return false;
      if (!kata) return true;
      return [a.id, a.judul, a.isi, a.pelapor, a.kategori].some((f) =>
        f.toLowerCase().includes(kata),
      );
    });

    const jumlahHalaman = Math.max(1, Math.ceil(cocok.length / perPage));
    const halaman = Math.min(Math.max(1, page), jumlahHalaman);
    const mulai = (halaman - 1) * perPage;
    return {
      items: cocok.slice(mulai, mulai + perPage),
      total: cocok.length,
      page: halaman,
    };
  },

  async get(id) {
    return semuaAduan().find((a) => a.id === id) ?? null;
  },

  async create(input) {
    const tersimpan = readJson<Aduan[]>(KEY_ADUAN, []);
    const dipakai = new Set(semuaAduan().map((a) => a.id));

    const aduan: Aduan = {
      id: nomorBaru(dipakai),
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
    };

    // 4 digit terakhir HP disimpan terpisah (tidak ikut ditampilkan) untuk fitur lacak.
    const hp4 = readJson<Record<string, string>>(KEY_HP4, {});
    writeJson(KEY_HP4, { ...hp4, [aduan.id]: input.telepon.replace(/\D/g, "").slice(-4) });
    writeJson(KEY_ADUAN, [aduan, ...tersimpan]);
    return aduan;
  },

  async lacak(nomor, hp4) {
    const aduan = semuaAduan().find((a) => a.id === nomor);
    if (!aduan) return null;
    // Data seed memakai nomor 628120000000, jadi 4 digit terakhirnya "0000"
    const benar = readJson<Record<string, string>>(KEY_HP4, {})[aduan.id] ?? "0000";
    return benar === hp4 ? aduan : null;
  },

  async listKomentar(aduanId) {
    const semua = readJson<Record<string, Komentar[]>>(KEY_KOMENTAR, {});
    return semua[aduanId] ?? [];
  },

  async addKomentar(aduanId, input) {
    const semua = readJson<Record<string, Komentar[]>>(KEY_KOMENTAR, {});
    const komentar: Komentar = {
      id: idBaru("k"),
      nama: input.nama.trim(),
      isi: input.isi.trim(),
      createdAt: new Date().toISOString(),
    };
    writeJson(KEY_KOMENTAR, {
      ...semua,
      [aduanId]: [komentar, ...(semua[aduanId] ?? [])],
    });
    return komentar;
  },

  subscribe(onChange) {
    if (typeof window === "undefined") return () => {};
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY_ADUAN || e.key === KEY_KOMENTAR) onChange();
    };
    window.addEventListener(CHANGED_EVENT, onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(CHANGED_EVENT, onChange);
      window.removeEventListener("storage", onStorage);
    };
  },
};