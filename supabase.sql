-- supabase.sql - Jalankan 1x di Supabase Project BARU (PPTQ Al Ihsan Baru) > SQL Editor
-- 1. Matikan RLS biar aplikasi bisa baca (ini yang bikin dashboard 0 kemarin)
alter table if exists santri disable row level security;
alter table if exists kode_wali disable row level security;
alter table if exists sangu disable row level security;
alter table if exists syahriah disable row level security;
alter table if exists kas disable row level security;
alter table if exists penilaian disable row level security;
alter table if exists notifikasi disable row level security;
-- 2. Data awal 4 santri + 2 kode wali (hapus dulu biar bersih, baru isi)
-- Jalankan yang di bawah ini kalau mau reset total:
-- delete from kode_wali; delete from santri;
-- insert into santri (id, nama, kelas) values ('s1','Rozaq','Tahfidz 1'),('s2','Ridho','Tahfidz 1'),('s3','Muqit','Tahfidz 1'),('s4','Fadlan','Tahfidz 1');
-- insert into kode_wali (id, kode, santri_ids, nama, aktif) values ('k1','ROZAQ-RIDHO','{s1,s2}','Rozaq, Ridho',true),('k2','MUQIT-FADLAN','{s3,s4}','Muqit, Fadlan',true);
