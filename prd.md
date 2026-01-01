

================================================
TECH STACK WAJIB
================================================
- Node.js
- Express.js
- MySQL
- Sequelize ORM + Sequelize CLI
- REST API
- JWT Authentication (Access Token + Refresh Token)
- Database Migration (TANPA export/import manual)
- Soft Delete + Audit Field
- Modular & scalable folder structure

================================================
STRUKTUR FOLDER WAJIB
================================================
Gunakan struktur berikut:

src/
├── app.js
├── server.js
│
├── config/
│   ├── env.js
│   ├── database.js
│   └── jwt.js
│
├── modules/
│   ├── auth/
│   │   ├── auth.routes.js
│   │   ├── auth.controller.js
│   │   ├── auth.service.js
│   │   └── auth.validator.js
│   │
│   ├── santri/
│   │   ├── santri.routes.js
│   │   ├── santri.controller.js
│   │   ├── santri.service.js
│   │   ├── santri.repository.js
│   │   ├── santri.model.js
│   │   └── santri.validator.js
│
├── middlewares/
│   ├── auth.middleware.js
│   ├── role.middleware.js
│   ├── error.middleware.js
│   └── softDelete.middleware.js
│
├── utils/
│   ├── response.js
│   ├── hash.js
│   ├── token.js
│
├── constants/
│   └── roles.js
│
├── routes.js
├── migrations/
├── seeders/
└── models/

================================================
DATABASE FINAL (WAJIB DIPATUHI)
================================================

Table santri {
  id int PK AI
  nis varchar UNIQUE NOT NULL
  nik varchar
  nama varchar NOT NULL
  jenis_kelamin varchar(1)
  tempat_lahir varchar
  tanggal_lahir date
  alamat text
  nama_ayah varchar
  nama_ibu varchar
  wali varchar
  no_hp_santri varchar
  no_hp_ayah varchar
  no_hp_ibu varchar
  anak_ke int
  jumlah_saudara int
  foto text
  tanggal_masuk date
  created_at timestamp
  created_by int
  updated_at timestamp
  updated_by int
  deleted_at timestamp
  deleted_by int
  delete_reason text
}

Table asrama { id, kode, nama }
Table kamar { id, kode, nama, asrama_id }
Table sekolah { id, kode, nama }
Table kelas_madin { id, kode, nama }
Table kelas_tahfidz { id, kode, nama }

Table pendidikan_santri {
  id
  santri_id
  kelas_madin_id
  kelas_tahfidz_id
  sekolah_id
}

Table kamar_santri {
  id
  santri_id
  kamar_id
  tahun
}

Table bidang {
  id
  kode
  nama
}

Table pengurus {
  id
  santri_id
  bidang_id
  status_aktif boolean
}

Table asatid {
  id
  santri_id
  status_aktif boolean
}

Table kafil {
  id
  santri_id
  status_aktif boolean
}

Table users {
  id
  username UNIQUE NOT NULL
  email UNIQUE
  password NOT NULL
  santri_id
  is_active boolean
  last_login_at timestamp
  created_at timestamp
  updated_at timestamp
}

Table roles {
  id
  kode UNIQUE NOT NULL
  nama NOT NULL
}

Table user_roles {
  id
  user_id
  role_id
  created_at timestamp
}

Table refresh_tokens {
  id
  user_id
  token
  expires_at timestamp
  revoked_at timestamp
  created_at timestamp
}

================================================
AUTHENTICATION
================================================
- Gunakan JWT access token (short lived)
- Gunakan refresh token (long lived)
- Refresh token disimpan di tabel refresh_tokens
- Refresh token di-hash sebelum disimpan
- Support multi-device login
- Logout = revoke refresh token

Endpoint minimal:
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout

================================================
ROLE & AUTHORIZATION
================================================
Role:
- ADMIN
- SANTRI
- PENGURUS
- ASATID
- KAFIL

Gunakan:
- authMiddleware (JWT)
- roleMiddleware (RBAC)

================================================
DATABASE MIGRATION
================================================
- Semua tabel dibuat via Sequelize migration
- Sertakan migration untuk:
  - santri
  - users
  - roles
  - user_roles
  - refresh_tokens
- Sertakan seeder untuk:
  - roles default
  - admin user awal

================================================
API RESPONSE STANDARD
================================================
SUCCESS:
{
  "success": true,
  "message": "Success",
  "data": {...}
}

ERROR:
{
  "success": false,
  "message": "Unauthorized"
}

================================================
OUTPUT YANG SAYA MAU
================================================
1. Setup Express app
2. Setup Sequelize + MySQL
3. Migration sesuai database di atas
4. Seeder roles & admin
5. Auth JWT + refresh token
6. CRUD Santri (list & create)
7. Middleware auth & role
8. Penjelasan singkat tiap file

================================================
LARANGAN
================================================
- Jangan export/import SQL manual
- Jangan hard delete data
- Jangan hardcode role
- Jangan pakai enum database
- Jangan overengineering
