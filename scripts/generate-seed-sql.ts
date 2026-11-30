/*
  Membuat supabase/seed.sql dari data dummy di lib/aduan/seed.ts.
  Jalankan:  npx tsx scripts/generate-seed-sql.ts
  Lalu salin isi supabase/seed.sql ke SQL Editor Supabase dan klik Run.
*/
import { writeFileSync } from "node:fs";
import { seedAduan } from "../lib/aduan/seed";

const q = (s: string) => `'${s.replace(/'/g, "''")}'`;

const baris = seedAduan.map(
  (a) =>
    `  (${q(a.id)}, ${q(a.kategori)}, ${q(a.judul)}, ${q(a.isi)}, ${q(a.pelapor)}, 'Laki-laki', 'dummy@example.com', '628120000000',\n` +
    `   'Dalam Kota Surakarta', ${q(a.kecamatan)}, ${q(a.kelurahan)}, ${q(a.alamat)}, 'publik', ${q(a.status)}, ${q(a.sumber)}, ${
      a.disposisi ? q(a.disposisi) : "null"
    }, ${a.rating}, ${q(a.createdAt)})`,
);

const respon = seedAduan.flatMap((a) => a.respon.map((r) => ({ nomor: a.id, ...r })));

const sql = [
  `-- Dibuat otomatis oleh scripts/generate-seed-sql.ts dari lib/aduan/seed.ts.`,
  `-- Data contoh (dummy). Aman dijalankan berulang: baris yang sudah ada dilewati.`,
  ``,
  `insert into public.aduan`,
  `  (nomor_aduan, kategori, judul, isi_aduan, nama_pelapor, jenis_kelamin, email, nomor_telepon,`,
  `   domisili, kecamatan, kelurahan, alamat, sifat, status, sumber, disposisi, rating, created_at)`,
  `values`,
  baris.join(",\n"),
  `on conflict (nomor_aduan) do nothing;`,
  ``,
  ...(respon.length
    ? [
        `insert into public.respon (aduan_nomor, oleh, isi, created_at)`,
        `select v.aduan_nomor, v.oleh, v.isi, v.created_at::timestamptz`,
        `from (values`,
        respon.map((r) => `  (${q(r.nomor)}, ${q(r.oleh)}, ${q(r.isi)}, ${q(r.createdAt)})`).join(",\n"),
        `) as v (aduan_nomor, oleh, isi, created_at)`,
        `where not exists (`,
        `  select 1 from public.respon x where x.aduan_nomor = v.aduan_nomor and x.oleh = v.oleh`,
        `);`,
        ``,
      ]
    : []),
].join("\n");

writeFileSync("supabase/seed.sql", sql, "utf8");
console.log(`supabase/seed.sql dibuat: ${seedAduan.length} aduan, ${respon.length} respon.`);