# SocialHub Instagram

Dashboard frontend untuk mengatur akun yang dikelola, merencanakan konten, dan memantau target secara manual.

## Jalankan
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy ke Vercel
Import repository GitHub ini ke Vercel. Framework: Vite. Build command: `npm run build`. Output directory: `dist`.

## Batasan keamanan
Versi ini adalah dashboard frontend/demo. Data tersimpan di browser perangkat (localStorage), belum memakai database, login, atau Instagram API. Tidak ada fitur auto-follow, pembuatan akun massal, atau manipulasi engagement. Untuk integrasi resmi, gunakan Instagram Graph API sesuai izin dan kebijakan Meta. Jangan memasukkan password Instagram atau access token ke source frontend.
