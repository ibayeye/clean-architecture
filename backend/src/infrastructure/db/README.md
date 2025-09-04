# Infrastructure - Database

Berisi implementasi yang berhubungan dengan **database**.

## Isi
- `db.js` → Konfigurasi koneksi Sequelize.
- `models/` → Definisi tabel/entitas database dengan Sequelize.
- `seeders/` → Script untuk mengisi data awal (contoh: admin default).
- `UserRepositoryMySQL.js` → Implementasi repository khusus MySQL/Sequelize.

## Tujuan
- Menyediakan **akses data** sesuai kebutuhan `usecases`.
- Memisahkan logic domain dari detail teknis database.
