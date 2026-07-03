// data.js
// Seluruh data aplikasi bersifat statis (hardcode) sesuai ketentuan tugas.

// ==========================================
// A. Data Ringkasan Mata Kuliah (untuk .map())
// ==========================================
export const mataKuliahList = [
  {
    id: 'MK001',
    nama: 'Pemrograman Mobile',
    kode: 'IF-401',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'MK002',
    nama: 'Basis Data Lanjut',
    kode: 'IF-312',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
  },
  {
    id: 'MK003',
    nama: 'Kecerdasan Buatan',
    kode: 'IF-405',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
  },
  {
    id: 'MK004',
    nama: 'Jaringan Komputer',
    kode: 'IF-308',
    sks: 2,
    dosen: 'Dr. Putri Indah',
  },
  {
    id: 'MK005',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'IF-402',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
  },
];

// ==========================================
// B. Data Daftar Pertemuan (untuk FlatList) - 20 item
// ==========================================
export const pertemuanList = [
  // Pemrograman Mobile
  { id: 'P001', matkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'P002', matkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'P003', matkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & Lifecycle', tanggal: '18 Sep 2025' },
  { id: 'P004', matkul: 'Pemrograman Mobile', pertemuanKe: 4, topik: 'Handling Lists & Data Rendering', tanggal: '25 Sep 2025' },

  // Basis Data Lanjut
  { id: 'P005', matkul: 'Basis Data Lanjut', pertemuanKe: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'P006', matkul: 'Basis Data Lanjut', pertemuanKe: 2, topik: 'Normalisasi Database', tanggal: '12 Sep 2025' },
  { id: 'P007', matkul: 'Basis Data Lanjut', pertemuanKe: 3, topik: 'Indexing & Optimasi Query', tanggal: '19 Sep 2025' },
  { id: 'P008', matkul: 'Basis Data Lanjut', pertemuanKe: 4, topik: 'Transaksi & Concurrency Control', tanggal: '26 Sep 2025' },

  // Kecerdasan Buatan
  { id: 'P009', matkul: 'Kecerdasan Buatan', pertemuanKe: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'P010', matkul: 'Kecerdasan Buatan', pertemuanKe: 2, topik: 'Algoritma Pencarian', tanggal: '13 Sep 2025' },
  { id: 'P011', matkul: 'Kecerdasan Buatan', pertemuanKe: 3, topik: 'Machine Learning Supervised', tanggal: '20 Sep 2025' },
  { id: 'P012', matkul: 'Kecerdasan Buatan', pertemuanKe: 4, topik: 'Neural Network Dasar', tanggal: '27 Sep 2025' },

  // Jaringan Komputer
  { id: 'P013', matkul: 'Jaringan Komputer', pertemuanKe: 1, topik: 'Konsep Dasar Jaringan', tanggal: '3 Sep 2025' },
  { id: 'P014', matkul: 'Jaringan Komputer', pertemuanKe: 2, topik: 'Model OSI & TCP/IP', tanggal: '10 Sep 2025' },
  { id: 'P015', matkul: 'Jaringan Komputer', pertemuanKe: 3, topik: 'Routing & Switching', tanggal: '17 Sep 2025' },
  { id: 'P016', matkul: 'Jaringan Komputer', pertemuanKe: 4, topik: 'Keamanan Jaringan', tanggal: '24 Sep 2025' },

  // Rekayasa Perangkat Lunak
  { id: 'P017', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 1, topik: 'Software Development Life Cycle', tanggal: '4 Sep 2025' },
  { id: 'P018', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 2, topik: 'Requirement Engineering', tanggal: '11 Sep 2025' },
  { id: 'P019', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 3, topik: 'Software Design Pattern', tanggal: '18 Sep 2025' },
  { id: 'P020', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 4, topik: 'Testing & Quality Assurance', tanggal: '25 Sep 2025' },
];

// ==========================================
// C. Data Jadwal per Hari (untuk SectionList)
// ==========================================
export const jadwalPerHari = [
  {
    title: 'Senin',
    data: [
      { id: 'J001', matkul: 'Pemrograman Mobile', ruangan: 'A201', jamMulai: '08.00', jamSelesai: '10.30' },
      { id: 'J002', matkul: 'Kecerdasan Buatan', ruangan: 'B102', jamMulai: '13.00', jamSelesai: '15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'J003', matkul: 'Basis Data Lanjut', ruangan: 'C301', jamMulai: '09.00', jamSelesai: '11.30' },
      { id: 'J004', matkul: 'Jaringan Komputer', ruangan: 'Lab Jaringan', jamMulai: '13.00', jamSelesai: '14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'J005', matkul: 'Rekayasa Perangkat Lunak', ruangan: 'A301', jamMulai: '10.00', jamSelesai: '12.30' },
    ],
  },
];
