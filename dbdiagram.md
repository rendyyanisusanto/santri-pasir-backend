table santri {
  id int [pk, increment]
  nip varchar
  nis varchar 
  nik varchar
  nama varchar [not null]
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
table kamar{
  id integer [primary key]
  kode text
  nama text
  asrama_id integer
}
table asrama{
  id integer [primary key]
  kode text
  nama text
}
table sekolah{
  id integer [primary key]
  kode text
  nama text
}
table kelas_tahfidz{
  id integer [primary key]
  kode text
  nama text
}
table kelas_madin{
  id integer [primary key]
  kode text
  nama text
}
table pendidikan_santri {
  id integer [primary key]
  santri_id integer
  kelas_madin_id integer
  kelas_tahfidz_id integer
  sekolah_id integer
}
table kamar_santri {
  id integer [primary key,increment]
  santri_id integer
  kamar_id  integer
  tahun integer
}

// PAU

table bidang{
  id integer [primary key,INCREMENT]
  kode text
  nama text

  scope_type varchar  // NONE, KAMAR, ASRAMA
}
table pengurus {
  id integer [primary key, increment]
  santri_id integer
  bidang_id integer
  kamar_id integer
  asrama_id integer
  status_aktif boolean
}
table asatid{
  id integer [primary key, increment]
  santri_id integer
  status_aktif boolean
}
table kafil{
  id integer [primary key, increment]
  santri_id integer
  status_aktif boolean
}
table users {
  id int [pk, increment]
  username varchar [unique, not null]
  email varchar [unique]
  password varchar [not null]
  santri_id int
  is_active boolean
  last_login_at timestamp
  created_at timestamp
  updated_at timestamp
}

table roles {
  id int [pk, increment]
  kode varchar [unique, not null]
  nama varchar [not null]
}

table user_roles {
  id int [pk, increment]
  user_id int
  role_id int
  created_at timestamp
}
table refresh_tokens {
  id int [pk, increment]
  user_id int [not null]
  token varchar [not null]
  expires_at timestamp
  revoked_at timestamp
  created_at timestamp
}

// presensi
table presensi_setting {
  id int [pk, increment]
  kode varchar [unique, not null] 
  nama varchar [not null] // PAGI, SIANG, MALAM
  jam_mulai time
  jam_selesai time
  is_aktif boolean
}
table presensi {
  id int [pk, increment]
  tanggal date [not null]
  presensi_setting_id int [not null]
  kamar_id int [not null]
  pengurus_id int // santri (ketua kamar) yang mengisi
  created_at timestamp
}
table presensi_detail {
  id int [pk, increment]
  presensi_id int [not null]
  santri_id int [not null]
  status varchar // HADIR, IZIN, SAKIT, ALPHA
  keterangan text
}
// Perijinan
table jenis_izin {
  id int [pk, increment]
  nama varchar [not null]  // PULANG, SAKIT, KELUARGA, DLL
  is_aktif boolean
}
table izin_santri {
  id int [pk, increment]
  santri_id int [not null]
  jenis_izin_id int [not null]
  tanggal_keluar date [not null]
  tanggal_kembali date
  alasan tinytext
  status varchar        // PENGAJUAN, DISETUJUI, DITOLAK, SELESAI
  pengurus_id int       // petugas yang memproses
  created_at timestamp
  approved_at timestamp
}

// reference

ref: refresh_tokens.user_id < users.id
ref : pengurus.kamar_id < kamar.id
ref : pengurus.asrama_id < asrama.id
ref : users.santri_id < santri.id
ref : user_roles.user_id < users.id
ref : user_roles.role_id < roles.id
ref : pengurus.bidang_id < bidang.id
ref : asatid.santri_id < santri.id
ref : pengurus.santri_id < santri.id
ref : kafil.santri_id < santri.id
ref : kamar_santri.santri_id < santri.id
ref : kamar_santri.kamar_id < kamar.id   
ref : santri.id < pendidikan_santri.santri_id
ref : kelas_madin.id < pendidikan_santri.kelas_madin_id
ref : kelas_tahfidz.id < pendidikan_santri.kelas_tahfidz_id
ref : sekolah.id < pendidikan_santri.sekolah_id
ref : asrama.id < kamar.asrama_id

ref : presensi_setting.id < presensi.presensi_setting_id
ref : kamar.id < presensi.kamar_id
ref : pengurus.id < presensi.pengurus_id
ref : presensi.id < presensi_detail.presensi_id
ref : santri.id < presensi_detail.santri_id

ref : izin_santri.santri_id < santri.id
ref : izin_santri.jenis_izin_id < jenis_izin.id
ref : izin_santri.pengurus_id < pengurus.id


