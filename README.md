# Santri Pasir Backend API

REST API backend untuk sistem informasi pondok pesantren, dibangun dengan Node.js, Express, MySQL, dan Sequelize ORM.

## 🚀 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **Sequelize ORM** - Database ORM dengan migration support
- **JWT** - Authentication (Access Token + Refresh Token)
- **Bcrypt** - Password hashing

## 📋 Prerequisites

- Node.js >= 14.x
- MySQL >= 5.7
- npm atau yarn

## 🛠️ Installation

1. **Clone repository**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` sesuai konfigurasi Anda:
```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=santri-pasir
DB_USER=root
DB_PASSWORD=Tahutelor123

JWT_ACCESS_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret-key
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

4. **Create database**
```bash
mysql -u root -pTahutelor123 -e "CREATE DATABASE IF NOT EXISTS \`santri-pasir\`"
```

5. **Run migrations**
```bash
npm run migrate
```

6. **Run seeders**
```bash
npm run seed
```

## 🏃 Running the Application

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "user": {
      "id": 1,
      "username": "admin",
      "email": "admin@santripasir.com",
      "roles": [
        { "kode": "ADMIN", "nama": "Administrator" }
      ]
    }
  }
}
```

#### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGc..."
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "refreshToken": "eyJhbGc..."
}
```

### Santri Endpoints

#### Get All Santri (with pagination)
```http
GET /api/santri?page=1&limit=10&search=ahmad
Authorization: Bearer {accessToken}
```

#### Get Santri by ID
```http
GET /api/santri/:id
Authorization: Bearer {accessToken}
```

#### Create Santri (ADMIN only)
```http
POST /api/santri
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "nis": "2024001",
  "nama": "Ahmad Santoso",
  "jenis_kelamin": "L",
  "tempat_lahir": "Jakarta",
  "tanggal_lahir": "2005-05-15",
  "alamat": "Jl. Pesantren No. 1",
  "nama_ayah": "Budi Santoso",
  "nama_ibu": "Siti Aminah",
  "no_hp_santri": "081234567890",
  "tanggal_masuk": "2024-01-01"
}
```

#### Update Santri (ADMIN only)
```http
PUT /api/santri/:id
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "nama": "Ahmad Santoso Updated",
  "alamat": "Jl. Pesantren Baru No. 2"
}
```

#### Delete Santri - Soft Delete (ADMIN only)
```http
DELETE /api/santri/:id
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "reason": "Sudah lulus"
}
```

## 👥 Default Users

Setelah menjalankan seeder, gunakan kredensial berikut untuk login:

- **Username:** admin
- **Password:** admin123
- **Role:** ADMIN

## 🗂️ Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── env.js              # Environment variables
│   │   ├── database.js         # Sequelize config
│   │   └── jwt.js              # JWT config
│   │
│   ├── constants/
│   │   └── roles.js            # Role constants
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js  # JWT verification
│   │   ├── role.middleware.js  # RBAC
│   │   ├── error.middleware.js # Error handler
│   │   └── softDelete.middleware.js
│   │
│   ├── models/                 # Sequelize models
│   │   ├── index.js
│   │   ├── User.js
│   │   ├── Role.js
│   │   ├── Santri.js
│   │   └── ...
│   │
│   ├── migrations/             # Database migrations
│   │
│   ├── seeders/                # Database seeders
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.validator.js
│   │   │
│   │   └── santri/
│   │       ├── santri.routes.js
│   │       ├── santri.controller.js
│   │       ├── santri.service.js
│   │       ├── santri.repository.js
│   │       └── santri.validator.js
│   │
│   ├── utils/
│   │   ├── response.js         # API response helpers
│   │   ├── hash.js             # Password/token hashing
│   │   └── token.js            # JWT utilities
│   │
│   ├── routes.js               # Central route registry
│   ├── app.js                  # Express app setup
│   └── server.js               # Server entry point
│
├── .env                        # Environment variables
├── .env.example                # Environment template
├── .gitignore
├── .sequelizerc               # Sequelize CLI config
├── package.json
└── README.md
```

## 🔑 Available Roles

- `ADMIN` - Administrator dengan akses penuh
- `SANTRI` - Santri
- `PENGURUS` - Pengurus organisasi
- `ASATID` - Guru/Ustadz
- `KAFIL` - Wali/Sponsor santri

## 🗄️ Database Schema

Database schema lengkap dapat dilihat di file PRD. Beberapa tabel utama:

- `users` - User authentication
- `roles` - Role definitions
- `user_roles` - User-role mapping
- `refresh_tokens` - JWT refresh tokens
- `santri` - Data santri
- `asrama`, `kamar` - Dormitory & rooms
- `sekolah`, `kelas_madin`, `kelas_tahfidz` - Education
- `bidang`, `pengurus`, `asatid`, `kafil` - Organizations

## 📝 Migration Commands

```bash
# Run all pending migrations
npm run migrate

# Undo last migration
npm run migrate:undo

# Run all seeders
npm run seed

# Undo all seeders
npm run seed:undo
```

## ✨ Features

- ✅ JWT Authentication (Access + Refresh Token)
- ✅ Role-Based Access Control (RBAC)
- ✅ Soft Delete dengan audit trail
- ✅ Database migration dengan Sequelize
- ✅ Input validation
- ✅ Standardized API response
- ✅ Error handling
- ✅ Pagination & search
- ✅ Modular architecture

## 🐛 Troubleshooting

**Database connection error:**
- Pastikan MySQL service berjalan
- Cek kredensial database di `.env`
- Pastikan database `santri-pasir` sudah dibuat

**Migration error:**
- Drop semua tabel dan jalankan ulang migration
- Atau gunakan `npm run migrate:undo` kemudian `npm run migrate`

## 📄 License

ISC
