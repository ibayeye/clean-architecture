# Interfaces Layer

Berisi **kontrak (interface)** yang mendefinisikan fungsi-fungsi repository.

## Isi
- `UserRepository.js` → Interface untuk repository user (misalnya `findByEmail`, `create`, `update`, dll).

## Tujuan
- Memberikan kontrak agar `usecases` tidak bergantung ke implementasi spesifik (MySQL, MongoDB, dll).
- Memudahkan testing dengan mock/fake repository.
