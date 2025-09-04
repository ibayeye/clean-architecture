# Use Cases Layer

Berisi **application logic** atau skenario bisnis.  
Setiap file mewakili **satu use case**.

## Isi

- `CreateUser.js` → Daftarkan user baru.
- `CreateAdmin.js` → Daftarkan admin baru.
- `FindByEmail.js` → Cari user berdasarkan email (digunakan login).
- `GetAllUsers.js` → Ambil semua user.
- `GetUserById.js` → Ambil user berdasarkan ID.
- `UpdateUser.js` → Update data user.
- `DeleteUser.js` → Hapus user.

## Tujuan

- Mengorkestrasi entity + repository sesuai aturan bisnis.
- Satu file = satu aksi nyata di aplikasi.
