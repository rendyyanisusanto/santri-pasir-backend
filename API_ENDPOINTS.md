# 📚 Santri Pasir API - Complete Endpoint Documentation

**Base URL:** `http://localhost:3000/api`

---

## 🔐 Authentication Endpoints

### Login
```
POST /api/auth/login
Body: { "username": "admin", "password": "admin123" }
Response: { accessToken, refreshToken, user }
```

### Refresh Token
```
POST /api/auth/refresh
Body: { "refreshToken": "..." }
Response: { accessToken, user }
```

### Logout
```
POST /api/auth/logout
Header: Authorization: Bearer {token}
Body: { "refreshToken": "..." }
```

---

## 👥 Santri Endpoints

### List Santri
```
GET /api/santri?page=1&limit=10&search=ahmad
Header: Authorization: Bearer {token}
Response: { total, page, limit, totalPages, data: [...] }
```

### Get Santri by ID
```
GET /api/santri/:id
Header: Authorization: Bearer {token}
```

### Create Santri (ADMIN only)
```
POST /api/santri
Header: Authorization: Bearer {token}
Body: {
  "nis": "2024001",
  "nama": "Ahmad Santoso",
  "jenis_kelamin": "L",
  "tempat_lahir": "Jakarta",
  "tanggal_lahir": "2005-05-15",
  "alamat": "...",
  "nama_ayah": "...",
  "nama_ibu": "...",
  ... (optional fields)
}
```

### Update Santri (ADMIN only)
```
PUT /api/santri/:id
Header: Authorization: Bearer {token}
Body: { "nama": "Updated Name", ... }
```

### Delete Santri (ADMIN only)
```
DELETE /api/santri/:id
Header: Authorization: Bearer {token}
Body: { "reason": "Sudah lulus" } (optional)
```

---

## 🏢 Asrama (Dormitory) Endpoints

### List Asrama
```
GET /api/asrama?page=1&limit=10&search=putra
Header: Authorization: Bearer {token}
```

### Get Asrama by ID
```
GET /api/asrama/:id
Header: Authorization: Bearer {token}
Response: Includes related kamars (rooms)
```

### Create Asrama (ADMIN only)
```
POST /api/asrama
Header: Authorization: Bearer {token}
Body: {
  "kode": "ASR001",
  "nama": "Asrama Putra 1"
}
```

### Update Asrama (ADMIN only)
```
PUT /api/asrama/:id
Header: Authorization: Bearer {token}
Body: { "nama": "Updated Name" }
```

### Delete Asrama (ADMIN only)
```
DELETE /api/asrama/:id
Header: Authorization: Bearer {token}
```

---

## 🚪 Kamar (Room) Endpoints

### List Kamar
```
GET /api/kamar?page=1&limit=10&search=101&asrama_id=1
Header: Authorization: Bearer {token}
Query Params:
  - asrama_id (optional): Filter by dormitory
```

### Get Kamar by ID
```
GET /api/kamar/:id
Header: Authorization: Bearer {token}
Response: Includes related asrama data
```

### Create Kamar (ADMIN only)
```
POST /api/kamar
Header: Authorization: Bearer {token}
Body: {
  "kode": "KMR101",
  "nama": "Kamar 101",
  "asrama_id": 1
}
```

### Update Kamar (ADMIN only)
```
PUT /api/kamar/:id
Header: Authorization: Bearer {token}
Body: { "nama": "Updated Name", "asrama_id": 2 }
```

### Delete Kamar (ADMIN only)
```
DELETE /api/kamar/:id
Header: Authorization: Bearer {token}
```

---

## 🏫 Sekolah (School) Endpoints

### List Sekolah
```
GET /api/sekolah?page=1&limit=10&search=smp
Header: Authorization: Bearer {token}
```

### Get Sekolah by ID
```
GET /api/sekolah/:id
Header: Authorization: Bearer {token}
```

### Create Sekolah (ADMIN only)
```
POST /api/sekolah
Header: Authorization: Bearer {token}
Body: {
  "kode": "SMP01",
  "nama": "SMP Negeri 1"
}
```

### Update Sekolah (ADMIN only)
```
PUT /api/sekolah/:id
Header: Authorization: Bearer {token}
Body: { "nama": "Updated Name" }
```

### Delete Sekolah (ADMIN only)
```
DELETE /api/sekolah/:id
Header: Authorization: Bearer {token}
```

---

## 📖 Kelas Madin (Islamic Education Class) Endpoints

### List Kelas Madin
```
GET /api/kelas-madin?page=1&limit=10&search=1
Header: Authorization: Bearer {token}
```

### Get Kelas Madin by ID
```
GET /api/kelas-madin/:id
Header: Authorization: Bearer {token}
```

### Create Kelas Madin (ADMIN only)
```
POST /api/kelas-madin
Header: Authorization: Bearer {token}
Body: {
  "kode": "MDN1",
  "nama": "Kelas Madin 1"
}
```

### Update Kelas Madin (ADMIN only)
```
PUT /api/kelas-madin/:id
Header: Authorization: Bearer {token}
Body: { "nama": "Updated Name" }
```

### Delete Kelas Madin (ADMIN only)
```
DELETE /api/kelas-madin/:id
Header: Authorization: Bearer {token}
```

---

## 📕 Kelas Tahfidz (Quran Memorization Class) Endpoints

### List Kelas Tahfidz
```
GET /api/kelas-tahfidz?page=1&limit=10&search=juz
Header: Authorization: Bearer {token}
```

### Get Kelas Tahfidz by ID
```
GET /api/kelas-tahfidz/:id
Header: Authorization: Bearer {token}
```

### Create Kelas Tahfidz (ADMIN only)
```
POST /api/kelas-tahfidz
Header: Authorization: Bearer {token}
Body: {
  "kode": "TFZ1",
  "nama": "Tahfidz Juz 1"
}
```

### Update Kelas Tahfidz (ADMIN only)
```
PUT /api/kelas-tahfidz/:id
Header: Authorization: Bearer {token}
Body: { "nama": "Updated Name" }
```

### Delete Kelas Tahfidz (ADMIN only)
```
DELETE /api/kelas-tahfidz/:id
Header: Authorization: Bearer {token}
```

---

## 🏛️ Bidang (Organization Department) Endpoints

### List Bidang
```
GET /api/bidang?page=1&limit=10&search=pendidikan
Header: Authorization: Bearer {token}
```

### Get Bidang by ID
```
GET /api/bidang/:id
Header: Authorization: Bearer {token}
```

### Create Bidang (ADMIN only)
```
POST /api/bidang
Header: Authorization: Bearer {token}
Body: {
  "kode": "BDG01",
  "nama": "Bidang Pendidikan"
}
```

### Update Bidang (ADMIN only)
```
PUT /api/bidang/:id
Header: Authorization: Bearer {token}
Body: { "nama": "Updated Name" }
```

### Delete Bidang (ADMIN only)
```
DELETE /api/bidang/:id
Header: Authorization: Bearer {token}
```

---

## 👨‍🏫 Asatid (Teacher) Endpoints

### List Asatid
```
GET /api/asatid?page=1&limit=10&status_aktif=true
Header: Authorization: Bearer {token}
Query Params:
  - status_aktif (optional): true/false
Response: Includes santri data
```

### Get Asatid by ID
```
GET /api/asatid/:id
Header: Authorization: Bearer {token}
Response: Includes santri data
```

### Create Asatid (ADMIN only)
```
POST /api/asatid
Header: Authorization: Bearer {token}
Body: {
  "santri_id": 1,
  "status_aktif": true
}
```

### Update Asatid (ADMIN only)
```
PUT /api/asatid/:id
Header: Authorization: Bearer {token}
Body: { "status_aktif": false }
```

### Delete Asatid (ADMIN only)
```
DELETE /api/asatid/:id
Header: Authorization: Bearer {token}
```

---

## 👥 Pengurus (Organization Member) Endpoints

### List Pengurus
```
GET /api/pengurus?page=1&limit=10&status_aktif=true&bidang_id=1
Header: Authorization: Bearer {token}
Query Params:
  - status_aktif (optional): true/false
  - bidang_id (optional): Filter by department
Response: Includes santri and bidang data
```

### Get Pengurus by ID
```
GET /api/pengurus/:id
Header: Authorization: Bearer {token}
Response: Includes santri and bidang data
```

### Create Pengurus (ADMIN only)
```
POST /api/pengurus
Header: Authorization: Bearer {token}
Body: {
  "santri_id": 1,
  "bidang_id": 1,
  "status_aktif": true
}
```

### Update Pengurus (ADMIN only)
```
PUT /api/pengurus/:id
Header: Authorization: Bearer {token}
Body: { "bidang_id": 2, "status_aktif": false }
```

### Delete Pengurus (ADMIN only)
```
DELETE /api/pengurus/:id
Header: Authorization: Bearer {token}
```

---

## 🤝 Kafil (Guardian/Sponsor) Endpoints

### List Kafil
```
GET /api/kafil?page=1&limit=10&status_aktif=true
Header: Authorization: Bearer {token}
Query Params:
  - status_aktif (optional): true/false
Response: Includes santri data
```

### Get Kafil by ID
```
GET /api/kafil/:id
Header: Authorization: Bearer {token}
Response: Includes santri data
```

### Create Kafil (ADMIN only)
```
POST /api/kafil
Header: Authorization: Bearer {token}
Body: {
  "santri_id": 1,
  "status_aktif": true
}
```

### Update Kafil (ADMIN only)
```
PUT /api/kafil/:id
Header: Authorization: Bearer {token}
Body: { "status_aktif": false }
```

### Delete Kafil (ADMIN only)
```
DELETE /api/kafil/:id
Header: Authorization: Bearer {token}
```

---

## 📊 Summary

### Total Endpoints: 56

**Authentication:** 3 endpoints
- Login, Refresh, Logout

**Master Data (8 modules × 5 CRUD):** 40 endpoints
- Santri (with soft delete & audit)
- Asrama
- Kamar (with asrama filter)
- Sekolah
- Kelas Madin
- Kelas Tahfidz
- Bidang

**Organization (3 modules × 5 CRUD):** 15 endpoints
- Asatid (with santri relation)
- Pengurus (with santri & bidang relations)
- Kafil (with santri relation)

**Info:** 2 endpoints
- GET /api (API info)
- GET /api/health (Health check)

---

## 🔒 Authorization

**Public:**
- All auth endpoints (login, refresh)

**Authenticated Users (All Roles):**
- GET endpoints (list & detail)

**ADMIN Only:**
- POST, PUT, DELETE endpoints

---

## 📝 Standard Response Format

### Success
```json
{
  "success": true,
  "message": "Success message",
  "data": {...}
}
```

### Error
```json
{
  "success": false,
  "message": "Error message",
  "errors": [...] // for validation errors
}
```

---

## 🧪 Quick Test

```bash
# 1. Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# 2. Get data (replace TOKEN)
curl http://localhost:3000/api/santri \
  -H "Authorization: Bearer TOKEN"

# 3. Create asrama (ADMIN only)
curl -X POST http://localhost:3000/api/asrama \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"kode":"ASR001","nama":"Asrama Putra 1"}'
```

---

**API Version:** 1.0.0  
**Last Updated:** 2025-12-30  
**Server:** http://localhost:3000
