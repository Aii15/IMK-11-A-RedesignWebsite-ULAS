-- ============================================================================
-- Migrasi 3: Lacak Aduan (nomor aduan + 4 digit terakhir HP)
-- Jalankan di SQL Editor SETELAH schema-aspirasi.sql. Aman dijalankan berulang kali.
-- ============================================================================

-- Catatan percobaan lacak yang gagal, dipakai untuk membatasi tebak-tebakan.
-- Tidak bisa diakses publik sama sekali; hanya fungsi di bawah yang menulis/membacanya.
create table if not exists public.lacak_percobaan (
  id bigint generated always as identity primary key,
  nomor text not null,
  waktu timestamptz not null default now()
);

create index if not exists lacak_percobaan_nomor_waktu_idx
  on public.lacak_percobaan (nomor, waktu desc);

alter table public.lacak_percobaan enable row level security;
revoke all on public.lacak_percobaan from anon, authenticated;

-- Fungsi lacak. "security definer" membuatnya boleh membaca nomor_telepon asli untuk
-- mencocokkan 4 digit terakhir, padahal kolom itu tertutup untuk publik. Yang keluar
-- hanya kolom aman (telepon_samar, bukan nomor asli) milik aduan yang cocok.
-- Aduan privat juga bisa dilacak, karena pelacak membuktikan dirinya lewat 4 digit HP.
create or replace function public.lacak_aduan(p_nomor text, p_hp4 text)
returns table (
  nomor_aduan text,
  kategori text,
  judul text,
  isi_aduan text,
  nama_pelapor text,
  telepon_samar text,
  sumber text,
  status text,
  sifat text,
  disposisi text,
  kecamatan text,
  kelurahan text,
  alamat text,
  rating numeric,
  created_at timestamptz,
  respon jsonb
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_nomor text := btrim(coalesce(p_nomor, ''));
  v_hp4 text := btrim(coalesce(p_hp4, ''));
  v_gagal integer;
begin
  -- Format salah: kosongkan saja, tanpa dicatat sebagai percobaan
  if v_nomor !~ '^[0-9]{6,12}$' or v_hp4 !~ '^[0-9]{4}$' then
    return;
  end if;

  -- Maksimal 5 percobaan gagal per nomor aduan dalam 15 menit
  select count(*) into v_gagal
  from public.lacak_percobaan lp
  where lp.nomor = v_nomor and lp.waktu > now() - interval '15 minutes';

  if v_gagal >= 5 then
    raise exception 'terlalu_banyak_percobaan' using errcode = 'P0001';
  end if;

  return query
  select
    a.nomor_aduan, a.kategori, a.judul, a.isi_aduan, a.nama_pelapor,
    a.telepon_samar, a.sumber, a.status, a.sifat, a.disposisi,
    a.kecamatan, a.kelurahan, a.alamat, a.rating, a.created_at,
    coalesce(
      (
        select jsonb_agg(
          jsonb_build_object('id', r.id, 'oleh', r.oleh, 'isi', r.isi, 'created_at', r.created_at)
          order by r.created_at
        )
        from public.respon r
        where r.aduan_nomor = a.nomor_aduan
      ),
      '[]'::jsonb
    )
  from public.aduan a
  where a.nomor_aduan = v_nomor
    and right(regexp_replace(a.nomor_telepon, '\D', '', 'g'), 4) = v_hp4;

  if not found then
    insert into public.lacak_percobaan (nomor) values (v_nomor);
    delete from public.lacak_percobaan where waktu < now() - interval '1 day';
  end if;
end;
$$;

revoke all on function public.lacak_aduan(text, text) from public;
grant execute on function public.lacak_aduan(text, text) to anon, authenticated;