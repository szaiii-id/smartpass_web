# SmartPass Admin (SvelteKit)

Panel admin web untuk SmartPass. Semua data diambil dari API Go (`smartpass_api`) melalui server SvelteKit; browser tidak pernah memegang bearer token.

## Menjalankan

```bash
# 1. Backend + database
cd ../smartpass_api
docker compose up -d
go run ./cmd/api            # http://127.0.0.1:8000

# 2. Admin
cd ../smartpass_admin
cp .env.example .env        # opsional: API_BASE_URL
npm install
npm run dev                # http://127.0.0.1:5173
```

Login demo: `admin@smartpass.id` / `admin123`.

## Arsitektur

- **Auth**: `POST /login` (form action) memanggil API Go, lalu menyimpan token di cookie `admin_session` (`httpOnly`, `sameSite=lax`, `secure` hanya di production). `hooks.server.ts` menjaga semua rute selain `/login`.
- **API client**: `src/lib/server/api.ts` (server-only). `guarded()` menghapus cookie dan redirect ke login saat menerima 401.
- **IP asli**: request login meneruskan `X-Forwarded-For: event.getClientAddress()`; API Go harus mempercayai alamat server ini lewat `TRUSTED_PROXIES`.
- **Bukti bayar**: `/orders/[id]/proof` memproksi file dari API dengan header Authorization; path file diambil dari order, bukan dari query.
- **Env**: `API_BASE_URL` didefinisikan di `src/env.ts` (default `http://127.0.0.1:8000`).

## Rute

| Rute | Isi |
|---|---|
| `/login` | Form login admin |
| `/dashboard` | Ringkasan event, pendapatan 30 hari, order, tiket |
| `/events` | CRUD event (create/edit/delete, search, pagination) |
| `/orders` | Daftar order + filter status/pembayaran |
| `/orders/[id]` | Detail order, bukti bayar, approve/reject |
| `/users` | Kelola role dan status aktif user |
| `/reports` | Laporan penjualan per event + export CSV |

## Verifikasi

```bash
npm run check     # svelte-check
npm run build     # production build
```
