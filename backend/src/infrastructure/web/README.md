# Web Layer

Berisi kode terkait **HTTP (Express.js)**.

## Isi
- `controllers/` → Menangani request/response. Panggil usecase lalu balikan response dengan format standar.
- `routes/` → Definisi endpoint API (mapping URL → controller).
- `server.js` → Entry point untuk inisialisasi Express app.

## Tujuan
- Menjadi pintu masuk request.
- Tidak berisi aturan bisnis, hanya fokus ke komunikasi HTTP.
