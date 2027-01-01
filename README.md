# bikinevents.com

Landing page dan API untuk memperkenalkan visi bikinevents.com: platform untuk membuat website, terutama website acara, dengan komponen yang bisa digunakan secara terpisah.

## Struktur

```text
frontend/  Landing page Next.js
backend/   API Go dengan chi
```

Konfigurasi lokal setiap aplikasi disimpan terpisah di `frontend/.env.local` dan `backend/.env`.

## Menjalankan lokal

### Backend

```sh
cd backend
cp .env.example .env
go run .
```

API berjalan pada `http://localhost:8080`. Endpoint `GET /health` memeriksa status layanan dan `GET /api/v1/components` menyediakan katalog komponen yang direncanakan untuk ekosistem.

### Frontend

```sh
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Pemeriksaan

```sh
cd frontend
npm run typecheck
npm run build

cd ../backend
go test ./...
go vet ./...
```
