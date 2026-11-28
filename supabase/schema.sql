create table if not exists public.aduan (
  id uuid primary key default gen_random_uuid(),
  nomor_aduan text unique not null,
  kategori text not null,
  judul text not null,
  isi_aduan text not null,
  nama_pelapor text not null,
  jenis_kelamin text not null,
  email text not null,
  nomor_telepon text not null,
  domisili text not null,
  kecamatan text not null,
  kelurahan text not null,
  sifat text not null default 'publik',
  status text not null default 'masuk',
  created_at timestamptz not null default now()
);

alter table public.aduan enable row level security;

create policy "Aduan publik dapat dibaca semua orang"
  on public.aduan for select
  using (sifat = 'publik');

create policy "Pengguna terautentikasi dapat membuat aduan"
  on public.aduan for insert
  to authenticated
  with check (true);