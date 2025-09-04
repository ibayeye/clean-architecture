# Domain Layer

Folder ini berisi **entity** dan **business rules** murni.  
Tidak ada kode database, HTTP, atau framework di sini.

## Isi

- `User.js` → Entity User, berisi aturan validasi (misalnya minimal panjang password, format email).
- `errors/DomainError.js` → Custom error untuk aturan domain.

## Tujuan

- Menjadi **jantung aplikasi**: semua aturan bisnis ditulis di sini.
- Reusable dan tidak tergantung teknologi (framework, database, dll).
