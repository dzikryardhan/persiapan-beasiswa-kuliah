# Persiapan Beasiswa Kuliah

Aplikasi persiapan beasiswa S2 Ilmu Komunikasi: rencana TOEFL ITP, latihan Inggris, jalur beasiswa, dokumen, dan bank jawaban wawancara yang bisa diedit. Login dengan nama pengguna dan PIN 6 digit; progres tersimpan per akun.

Cloudflare Worker + static assets + D1. Frontend tanpa build step.

## Jalankan lokal
```
npm install
npm run dev        # http://localhost:8787
npm run smoke      # uji API (server harus jalan)
```

## Deploy
Hubungkan repo ini di Cloudflare: Workers & Pages → Create → Connect to Git. Deploy command `npx wrangler deploy`. Database D1 sudah terikat lewat `wrangler.toml`; tabel dibuat otomatis pada permintaan pertama.

PIN tidak bisa dipulihkan. Salah PIN 5 kali mengunci akun 15 menit.
