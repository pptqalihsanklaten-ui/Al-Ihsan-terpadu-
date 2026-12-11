-- PPTQ Al Ihsan Terpadu - Supabase Schema
-- Jalankan di Supabase SQL Editor
create table if not exists santri (id text primary key, nama text not null, nis text, kelas text, kamar text, wali text, hp text, syahriah text default 'mandiri', nominal int default 250000, created_at timestamptz default now());
create table if not exists kode_wali (kode text primary key, nama text, santri_ids jsonb default '[]', aktif boolean default true, created_at timestamptz default now());
create table if not exists sangu (id bigint generated always as identity primary key, santri_id text references santri(id), jenis text, ket text, jumlah int, tanggal text, created_at timestamptz default now());
create table if not exists syahriah (id bigint generated always as identity primary key, santri_id text references santri(id), bulan int, tahun int, tanggal text, jumlah int, status text, ket text, created_at timestamptz default now());
create table if not exists kas (id bigint generated always as identity primary key, santri_id text references santri(id), bulan int, tahun int, tanggal text, jumlah int default 10000, status text, ket text, created_at timestamptz default now());
create table if not exists penilaian (id bigint generated always as identity primary key, santri_id text references santri(id), kategori text, nilai text, cat text, tanggal text, created_at timestamptz default now());
create table if not exists notifikasi (id bigint generated always as identity primary key, santri_id text, judul text, isi text, kategori text, waktu text, dibaca boolean default false, created_at timestamptz default now());
-- RLS: aktifkan untuk demo, ganti dengan policy sesuai kebutuhan produksi
alter table santri enable row level security;
alter table kode_wali enable row level security;
alter table sangu enable row level security;
alter table syahriah enable row level security;
alter table kas enable row level security;
alter table penilaian enable row level security;
alter table notifikasi enable row level security;
-- Policy demo (baca/tulis untuk anon) - untuk produksi, batasi dengan auth
create policy "allow all" on santri for all using (true) with check (true);
create policy "allow all" on kode_wali for all using (true) with check (true);
create policy "allow all" on sangu for all using (true) with check (true);
create policy "allow all" on syahriah for all using (true) with check (true);
create policy "allow all" on kas for all using (true) with check (true);
create policy "allow all" on penilaian for all using (true) with check (true);
create policy "allow all" on notifikasi for all using (true) with check (true);
-- Data awal
insert into santri (id,nama,syahriah,nominal) values ('s1','Salahudin Al Ayyubi','none',0),('s2','Abdullah Muqaff','none',0),('s3','Zainal Abidin','none',0),('s4','Rozaq','group-rozaq-ridho',300000),('s5','Ridho','group-rozaq-ridho',300000),('s6','Muqit','group-muqit-fadlan',250000),('s7','Fadlan','group-muqit-fadlan',250000) on conflict (id) do nothing;
insert into kode_wali (kode,nama,santri_ids,aktif) values ('ROZAQ-RIDHO','Rozaq & Ridho','["s4","s5"]',true),('MUQIT-FADLAN','Muqit & Fadlan','["s6","s7"]',true) on conflict (kode) do nothing;
