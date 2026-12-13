# Al Firdaus Centre

Sistem pengurusan pusat pembelajaran. Fasa 1: log masuk (staf dan penjaga), pelajar, penjaga, program, pendaftaran.

Teknologi: React 19, TypeScript, Vite, Tailwind 4, Supabase.

## Mula

1. Buat projek di https://supabase.com. Di **SQL Editor**, jalankan `supabase/schema.sql`.
2. Di **Authentication > Providers > Email**, biarkan **Confirm email** dihidupkan (supaya orang lain tak boleh guna emel penjaga).
3. Salin `.env.example` ke `.env`, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (Project Settings > API).
4. `pnpm install` kemudian `pnpm dev`.

## Akaun pertama (admin)

1. Buka aplikasi, tekan **Daftar akaun** dan daftar dengan emel anda.
2. Di SQL Editor, jadikan akaun itu admin:

```sql
update profiles set role = 'admin' where id = (select id from auth.users where email = 'EMEL_ANDA');
```

Staf lain: daftar akaun dahulu, kemudian tukar `role` kepada `staff` dengan cara sama.

## Penjaga

Staf tambah penjaga (dengan emel) di tab **Penjaga**. Penjaga daftar akaun dengan emel yang sama, kemudian akan nampak anak dan program mereka sahaja.

## Fasa seterusnya

2. Billing bulanan dan rekod bayaran
3. Tunggakan dan statement PDF
4. Guru, kelas dan laporan lain
