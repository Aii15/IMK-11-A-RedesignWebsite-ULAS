-- ============================================================================
-- Migrasi 2: kebutuhan halaman Aspirasi (daftar, detail, komentar, respon)
-- Jalankan di SQL Editor SETELAH schema.sql. Aman dijalankan berulang kali.
-- ============================================================================

-- 1. Kolom tambahan di tabel aduan ------------------------------------------
alter table public.aduan
  add column if not exists sumber text not null default 'Website',
  add column if not exists disposisi text,
  add column if not exists alamat text not null default '',
  add column if not exists rating numeric(3,2) not null default 0;

-- Nomor telepon yang sudah disamarkan (4 digit terakhir menjadi xxxx), dihitung
-- otomatis oleh database. Ini satu-satunya bentuk nomor telepon yang boleh dilihat publik.
alter table public.aduan
  add column if not exists telepon_samar text generated always as (
    case
      when char_length(regexp_replace(nomor_telepon, '\D', '', 'g')) <= 4 then 'xxxx'
      when regexp_replace(nomor_telepon, '\D', '', 'g') like '0%'
        then left('62' || substr(regexp_replace(nomor_telepon, '\D', '', 'g'), 2), -4) || 'xxxx'
      else left(regexp_replace(nomor_telepon, '\D', '', 'g'), -4) || 'xxxx'
    end
  ) stored;

-- 2. Batasan isi data (dicek database, bukan hanya form) --------------------
alter table public.aduan drop constraint if exists aduan_sifat_check;
alter table public.aduan add constraint aduan_sifat_check
  check (sifat in ('publik', 'privat'));

alter table public.aduan drop constraint if exists aduan_status_check;
alter table public.aduan add constraint aduan_status_check
  check (status in ('masuk', 'process', 'selesai'));

alter table public.aduan drop constraint if exists aduan_rating_check;
alter table public.aduan add constraint aduan_rating_check
  check (rating between 0 and 5);

alter table public.aduan drop constraint if exists aduan_panjang_check;
alter table public.aduan add constraint aduan_panjang_check
  check (
    char_length(btrim(judul)) between 3 and 150
    and char_length(btrim(isi_aduan)) between 10 and 2000
    and char_length(btrim(nama_pelapor)) between 2 and 100
  );

create index if not exists aduan_publik_terbaru_idx
  on public.aduan (sifat, created_at desc);

-- 3. Tabel komentar publik ---------------------------------------------------
create table if not exists public.komentar (
  id uuid primary key default gen_random_uuid(),
  aduan_nomor text not null references public.aduan (nomor_aduan) on delete cascade,
  nama text not null check (char_length(btrim(nama)) between 2 and 60),
  isi text not null check (char_length(btrim(isi)) between 5 and 500),
  created_at timestamptz not null default now()
);

create index if not exists komentar_aduan_idx
  on public.komentar (aduan_nomor, created_at desc);

-- 4. Tabel respon dinas (diisi lewat SQL Editor / admin, bukan oleh publik) ---
create table if not exists public.respon (
  id uuid primary key default gen_random_uuid(),
  aduan_nomor text not null references public.aduan (nomor_aduan) on delete cascade,
  oleh text not null,
  isi text not null,
  created_at timestamptz not null default now()
);

create index if not exists respon_aduan_idx
  on public.respon (aduan_nomor, created_at);

-- 5. Row Level Security ------------------------------------------------------
alter table public.aduan enable row level security;
alter table public.komentar enable row level security;
alter table public.respon enable row level security;

drop policy if exists "Aduan publik dapat dibaca semua orang" on public.aduan;
drop policy if exists "Pengguna terautentikasi dapat membuat aduan" on public.aduan;
drop policy if exists "Siapa saja boleh mengirim aduan" on public.aduan;

create policy "Aduan publik dapat dibaca semua orang"
  on public.aduan for select
  to anon, authenticated
  using (sifat = 'publik');

-- Masa uji coba: tester tanpa login boleh mengirim aduan.
-- Saat login sudah dipakai, ganti "anon, authenticated" menjadi "authenticated".
create policy "Siapa saja boleh mengirim aduan"
  on public.aduan for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Komentar aduan publik dapat dibaca" on public.komentar;
drop policy if exists "Komentar boleh ditambahkan ke aduan publik" on public.komentar;

create policy "Komentar aduan publik dapat dibaca"
  on public.komentar for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.aduan a
      where a.nomor_aduan = komentar.aduan_nomor and a.sifat = 'publik'
    )
  );

create policy "Komentar boleh ditambahkan ke aduan publik"
  on public.komentar for insert
  to anon, authenticated
  with check (
    exists (
      select 1 from public.aduan a
      where a.nomor_aduan = komentar.aduan_nomor and a.sifat = 'publik'
    )
  );

drop policy if exists "Respon aduan publik dapat dibaca" on public.respon;

create policy "Respon aduan publik dapat dibaca"
  on public.respon for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.aduan a
      where a.nomor_aduan = respon.aduan_nomor and a.sifat = 'publik'
    )
  );

-- 6. Hak akses per kolom ------------------------------------------------------
-- Tanpa ini, siapa pun yang memegang publishable key bisa membaca email dan nomor
-- telepon asli semua pelapor dari aduan publik. Publik hanya boleh melihat kolom
-- aman (telepon_samar, bukan nomor_telepon) dan hanya boleh mengisi kolom data
-- pelapor; status, disposisi, rating, dan waktu selalu diisi database.
revoke all on public.aduan from anon, authenticated;

grant select (
  id, nomor_aduan, kategori, judul, isi_aduan, nama_pelapor, telepon_samar,
  sumber, status, sifat, disposisi, kecamatan, kelurahan, alamat, rating, created_at
) on public.aduan to anon, authenticated;

grant insert (
  nomor_aduan, kategori, judul, isi_aduan, nama_pelapor, jenis_kelamin, email,
  nomor_telepon, domisili, kecamatan, kelurahan, alamat, sifat
) on public.aduan to anon, authenticated;

revoke all on public.komentar from anon, authenticated;
grant select (id, aduan_nomor, nama, isi, created_at) on public.komentar to anon, authenticated;
grant insert (id, aduan_nomor, nama, isi) on public.komentar to anon, authenticated;

revoke all on public.respon from anon, authenticated;
grant select (id, aduan_nomor, oleh, isi, created_at) on public.respon to anon, authenticated;