# 📚 Santri Pasir API - Complete Documentation

Base URL: `http://localhost:3000`

---

## 🏠 General Endpoints

### Get Welcome Message
```http
GET /
```

**Response:**
```json
{
  "message": "Welcome to Santri Pasir API",
  "version": "1.0.0",
  "endpoints": {
    "health": "/api/health",
    "auth": "/api/auth",
    "santri": "/api/santri"
  }
}
```

---

### Get API Information
```http
GET /api
```

**Response:**
```json
{
  "success": true,
  "message": "Santri Pasir API",
  "version": "1.0.0",
  "endpoints": {
    "health": "GET /api/health",
    "auth": {
      "login": "POST /api/auth/login",
      "refresh": "POST /api/auth/refresh",
      "logout": "POST /api/auth/logout"
    },
    "santri": {
      "list": "GET /api/santri",
      "detail": "GET /api/santri/:id",
      "create": "POST /api/santri (ADMIN)",
      "update": "PUT /api/santri/:id (ADMIN)",
      "delete": "DELETE /api/santri/:id (ADMIN)"
    }
  }
}
```

---

### Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "OK",
  "message": "API is running"
}
```

---

## 🔐 Authentication Endpoints

### 1. Login
```http
POST /api/auth/login
Content-Type: application/json
```

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "admin",
      "email": "admin@santripasir.com",
      "roles": [
        {
          "kode": "ADMIN",
          "nama": "Administrator"
        }
      ]
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "msg": "Username is required",
      "param": "username",
      "location": "body"
    }
  ]
}
```

---

### 2. Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "admin",
      "email": "admin@santripasir.com",
      "roles": [
        {
          "kode": "ADMIN",
          "nama": "Administrator"
        }
      ]
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid or expired refresh token"
}
```

---

### 3. Logout
```http
POST /api/auth/logout
Authorization: Bearer {accessToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logout successful",
  "data": null
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "No token provided"
}
```

---

## 👥 Santri Endpoints

> **Note:** All santri endpoints require authentication. Include `Authorization: Bearer {accessToken}` header.

---

### 1. Get All Santri (List with Pagination)
```http
GET /api/santri?page=1&limit=10&search=ahmad
Authorization: Bearer {accessToken}
```

**Query Parameters:**
- `page` (optional, default: 1) - Page number
- `limit` (optional, default: 10) - Items per page
- `search` (optional) - Search by NIS, nama, or NIK

**Success Response (200):**
```json
{
  "success": true,
  "message": "Santri retrieved successfully",
  "data": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3,
    "data": [
      {
        "id": 1,
        "nis": "2024001",
        "nik": "3201012005051001",
        "nama": "Ahmad Santoso",
        "jenis_kelamin": "L",
        "tempat_lahir": "Jakarta",
        "tanggal_lahir": "2005-05-15",
        "alamat": "Jl. Pesantren No. 1",
        "nama_ayah": "Budi Santoso",
        "nama_ibu": "Siti Aminah",
        "wali": null,
        "no_hp_santri": "081234567890",
        "no_hp_ayah": "081234567891",
        "no_hp_ibu": "081234567892",
        "anak_ke": 1,
        "jumlah_saudara": 2,
        "foto": null,
        "tanggal_masuk": "2024-01-01",
        "created_at": "2025-12-30T13:30:00.000Z",
        "created_by": 1,
        "updated_at": "2025-12-30T13:30:00.000Z",
        "updated_by": 1,
        "deleted_at": null
      }
    ]
  }
}
```

---

### 2. Get Santri by ID
```http
GET /api/santri/:id
Authorization: Bearer {accessToken}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Santri retrieved successfully",
  "data": {
    "id": 1,
    "nis": "2024001",
    "nik": "3201012005051001",
    "nama": "Ahmad Santoso",
    "jenis_kelamin": "L",
    "tempat_lahir": "Jakarta",
    "tanggal_lahir": "2005-05-15",
    "alamat": "Jl. Pesantren No. 1",
    "nama_ayah": "Budi Santoso",
    "nama_ibu": "Siti Aminah",
    "wali": null,
    "no_hp_santri": "081234567890",
    "no_hp_ayah": "081234567891",
    "no_hp_ibu": "081234567892",
    "anak_ke": 1,
    "jumlah_saudara": 2,
    "foto": null,
    "tanggal_masuk": "2024-01-01",
    "created_at": "2025-12-30T13:30:00.000Z",
    "created_by": 1,
    "updated_at": "2025-12-30T13:30:00.000Z",
    "updated_by": 1,
    "deleted_at": null
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Santri not found"
}
```

---

### 3. Create Santri (ADMIN Only)
```http
POST /api/santri
Authorization: Bearer {accessToken}
Content-Type: application/json
```

**Request Body:**
```json
{
  "nis": "2024001",
  "nik": "3201012005051001",
  "nama": "Ahmad Santoso",
  "jenis_kelamin": "L",
  "tempat_lahir": "Jakarta",
  "tanggal_lahir": "2005-05-15",
  "alamat": "Jl. Pesantren No. 1, Jakarta Timur",
  "nama_ayah": "Budi Santoso",
  "nama_ibu": "Siti Aminah",
  "wali": "Ahmad Yani",
  "no_hp_santri": "081234567890",
  "no_hp_ayah": "081234567891",
  "no_hp_ibu": "081234567892",
  "anak_ke": 1,
  "jumlah_saudara": 2,
  "foto": "https://example.com/photo.jpg",
  "tanggal_masuk": "2024-01-01"
}
```

**Required Fields:**
- `nis` (string, unique)
- `nama` (string)

**Optional Fields:**
- `nik` (string)
- `jenis_kelamin` (string: "L" or "P")
- `tempat_lahir` (string)
- `tanggal_lahir` (date: YYYY-MM-DD)
- `alamat` (text)
- `nama_ayah` (string)
- `nama_ibu` (string)
- `wali` (string)
- `no_hp_santri` (string)
- `no_hp_ayah` (string)
- `no_hp_ibu` (string)
- `anak_ke` (integer, min: 1)
- `jumlah_saudara` (integer, min: 0)
- `foto` (text/url)
- `tanggal_masuk` (date: YYYY-MM-DD)

**Success Response (201):**
```json
{
  "success": true,
  "message": "Santri created successfully",
  "data": {
    "id": 1,
    "nis": "2024001",
    "nik": "3201012005051001",
    "nama": "Ahmad Santoso",
    "jenis_kelamin": "L",
    "tempat_lahir": "Jakarta",
    "tanggal_lahir": "2005-05-15",
    "alamat": "Jl. Pesantren No. 1, Jakarta Timur",
    "nama_ayah": "Budi Santoso",
    "nama_ibu": "Siti Aminah",
    "wali": "Ahmad Yani",
    "no_hp_santri": "081234567890",
    "no_hp_ayah": "081234567891",
    "no_hp_ibu": "081234567892",
    "anak_ke": 1,
    "jumlah_saudara": 2,
    "foto": "https://example.com/photo.jpg",
    "tanggal_masuk": "2024-01-01",
    "created_at": "2025-12-30T13:30:00.000Z",
    "created_by": 1,
    "updated_at": "2025-12-30T13:30:00.000Z",
    "updated_by": 1,
    "deleted_at": null
  }
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "msg": "NIS is required",
      "param": "nis",
      "location": "body"
    },
    {
      "msg": "Nama is required",
      "param": "nama",
      "location": "body"
    },
    {
      "msg": "Jenis kelamin must be L or P",
      "param": "jenis_kelamin",
      "location": "body"
    }
  ]
}
```

**Permission Error (403):**
```json
{
  "success": false,
  "message": "Forbidden: Insufficient permissions"
}
```

---

### 4. Update Santri (ADMIN Only)
```http
PUT /api/santri/:id
Authorization: Bearer {accessToken}
Content-Type: application/json
```

**Request Body (partial update allowed):**
```json
{
  "nama": "Ahmad Santoso Updated",
  "alamat": "Jl. Pesantren Baru No. 2",
  "no_hp_santri": "081234567999"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Santri updated successfully",
  "data": {
    "id": 1,
    "nis": "2024001",
    "nama": "Ahmad Santoso Updated",
    "alamat": "Jl. Pesantren Baru No. 2",
    "no_hp_santri": "081234567999",
    "updated_at": "2025-12-30T14:00:00.000Z",
    "updated_by": 1,
    ...
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Santri not found"
}
```

---

### 5. Delete Santri - Soft Delete (ADMIN Only)
```http
DELETE /api/santri/:id
Authorization: Bearer {accessToken}
Content-Type: application/json
```

**Request Body (optional):**
```json
{
  "reason": "Sudah lulus dari pesantren"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Santri deleted successfully",
  "data": null
}
```

**Note:** This is a soft delete. The record is marked as deleted but not removed from database. Fields populated:
- `deleted_at` - timestamp
- `deleted_by` - user ID who deleted
- `delete_reason` - reason provided

**Error Response (404):**
```json
{
  "success": false,
  "message": "Santri not found"
}
```

---

## 🔒 Authorization & Roles

### Available Roles:
- `ADMIN` - Full access to all endpoints
- `SANTRI` - Student role
- `PENGURUS` - Organization member
- `ASATID` - Teacher/Ustadz
- `KAFIL` - Guardian/Sponsor

### Protected Endpoints:

**Requires Authentication (any logged-in user):**
- `GET /api/santri` - List santri
- `GET /api/santri/:id` - View santri detail

**Requires ADMIN Role:**
- `POST /api/santri` - Create santri
- `PUT /api/santri/:id` - Update santri
- `DELETE /api/santri/:id` - Delete santri

---

## 🚨 Error Responses

### 400 - Bad Request (Validation Error)
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [...]
}
```

### 401 - Unauthorized (No/Invalid Token)
```json
{
  "success": false,
  "message": "No token provided"
}
```
or
```json
{
  "success": false,
  "message": "Invalid token"
}
```
or
```json
{
  "success": false,
  "message": "Token expired"
}
```

### 403 - Forbidden (Insufficient Permissions)
```json
{
  "success": false,
  "message": "Forbidden: Insufficient permissions"
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Endpoint not found"
}
```
or
```json
{
  "success": false,
  "message": "Santri not found"
}
```

### 500 - Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## 📝 Standard Response Format

### Success Response:
```json
{
  "success": true,
  "message": "Success message",
  "data": {...} or [...] or null
}
```

### Error Response:
```json
{
  "success": false,
  "message": "Error message",
  "errors": [...] // optional, for validation errors
}
```

---

## 🧪 Testing Examples

### Using cURL:

**1. Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**2. Get Santri List:**
```bash
curl http://localhost:3000/api/santri?page=1&limit=10 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

**3. Create Santri:**
```bash
curl -X POST http://localhost:3000/api/santri \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "nis": "2024001",
    "nama": "Ahmad Santoso",
    "jenis_kelamin": "L",
    "tanggal_lahir": "2005-05-15"
  }'
```

**4. Update Santri:**
```bash
curl -X PUT http://localhost:3000/api/santri/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"nama": "Ahmad Updated"}'
```

**5. Delete Santri:**
```bash
curl -X DELETE http://localhost:3000/api/santri/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"reason": "Sudah lulus"}'
```

---

## 🔑 Authentication Flow

1. **Login** to get access token & refresh token
2. **Use access token** in Authorization header for protected endpoints
3. When access token expires (15 min), **use refresh token** to get new access token
4. **Logout** to revoke refresh token

### Token Expiry:
- **Access Token:** 15 minutes
- **Refresh Token:** 7 days

---

## 📊 Database Tables

All endpoints above interact with these tables:

**Authentication:**
- `users` - User accounts
- `roles` - Available roles
- `user_roles` - User-role assignments
- `refresh_tokens` - Refresh token storage

**Core Data:**
- `santri` - Student information

**Future Endpoints (Tables Ready):**
- `asrama` - Dormitories
- `kamar` - Rooms
- `sekolah` - Schools
- `kelas_madin` - Islamic classes
- `kelas_tahfidz` - Quran memorization classes
- `pendidikan_santri` - Student education mapping
- `kamar_santri` - Student room assignments
- `bidang` - Organization departments
- `pengurus` - Organization members
- `asatid` - Teachers
- `kafil` - Guardians/Sponsors

---

## 💡 Tips

1. **Always include** `Authorization: Bearer {token}` header for protected endpoints
2. **Store tokens securely** in your client application
3. **Handle token expiry** by implementing refresh token flow
4. **Check response status** to handle errors appropriately
5. **Use pagination** for list endpoints to improve performance
6. **Validate input** on client-side before sending to API

---

**API Version:** 1.0.0  
**Base URL:** http://localhost:3000  
**Documentation Updated:** 2025-12-30
