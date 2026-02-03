import { User } from "./auth";
import { Account, LaporanProduksiHarian, LaporanPenjualanSales, Salesperson } from "./api";

// --- DUMMY USERS ---
export const DUMMY_USERS: User[] = [
  {
    id: "1",
    username: "superadmin_dummy",
    role: "SUPER_ADMIN",
    division_id: undefined,
    division_name: undefined,
    perusahaan_id: 1,
    status: "active",
  },
  {
    id: "2",
    username: "keuangan_divisi_a",
    role: "ADMIN_DIVISI",
    division_id: 1,
    division_name: "Keuangan Divisi A",
    perusahaan_id: 1,
    status: "active",
  },
  {
    id: "3",
    username: "produksi_divisi_a",
    role: "ADMIN_DIVISI",
    division_id: 2,
    division_name: "Produksi Divisi A",
    perusahaan_id: 1,
    status: "active",
  },
  {
    id: "4",
    username: "pemasaran",
    role: "ADMIN_DIVISI",
    division_id: 3,
    division_name: "Pemasaran",
    perusahaan_id: 1,
    status: "active",
  },
  {
    id: "5",
    username: "hrd",
    role: "ADMIN_DIVISI",
    division_id: 4,
    division_name: "HRD",
    perusahaan_id: 1,
    status: "active",
  },
];

// --- DUMMY DIVISIONS ---
export const DUMMY_DIVISIONS = [
  { id: 1, name: "Keuangan Divisi A" },
  { id: 2, name: "Produksi Divisi A" },
  { id: 3, name: "Pemasaran" },
  { id: 4, name: "HRD" },
];

// --- DUMMY ACCOUNTS (COA) ---
export const DUMMY_ACCOUNTS: Account[] = [
  // Keuangan Divisi A Accounts
  {
    id: "101",
    accountCode: "1-1001",
    accountName: "Kas Besar",
    valueType: "NOMINAL",
    division: { id: "1", name: "Keuangan Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "102",
    accountCode: "1-1002",
    accountName: "Bank BCA",
    valueType: "NOMINAL",
    division: { id: "1", name: "Keuangan Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "103",
    accountCode: "1-1003",
    accountName: "Bank Mandiri",
    valueType: "NOMINAL",
    division: { id: "1", name: "Keuangan Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "104",
    accountCode: "1-2001",
    accountName: "Piutang Usaha",
    valueType: "NOMINAL",
    division: { id: "1", name: "Keuangan Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "105",
    accountCode: "2-1001",
    accountName: "Utang Usaha",
    valueType: "NOMINAL",
    division: { id: "1", name: "Keuangan Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  // Produksi Divisi A Accounts
  {
    id: "201",
    accountCode: "5-1001",
    accountName: "Biaya Bahan Baku",
    valueType: "NOMINAL",
    division: { id: "2", name: "Produksi Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "202",
    accountCode: "5-1002",
    accountName: "Hasil Produksi Harian",
    valueType: "KUANTITAS",
    division: { id: "2", name: "Produksi Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "203",
    accountCode: "5-1003",
    accountName: "Biaya Tenaga Kerja",
    valueType: "NOMINAL",
    division: { id: "2", name: "Produksi Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "204",
    accountCode: "5-1004",
    accountName: "Biaya Overhead Pabrik",
    valueType: "NOMINAL",
    division: { id: "2", name: "Produksi Divisi A" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  // Pemasaran Accounts
  {
    id: "301",
    accountCode: "4-1001",
    accountName: "Pendapatan Penjualan",
    valueType: "NOMINAL",
    division: { id: "3", name: "Pemasaran" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "302",
    accountCode: "4-1002",
    accountName: "Retur Penjualan",
    valueType: "NOMINAL",
    division: { id: "3", name: "Pemasaran" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "303",
    accountCode: "6-1001",
    accountName: "Biaya Pemasaran",
    valueType: "NOMINAL",
    division: { id: "3", name: "Pemasaran" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  // HRD Accounts
  {
    id: "401",
    accountCode: "6-2001",
    accountName: "Biaya Gaji Karyawan",
    valueType: "NOMINAL",
    division: { id: "4", name: "HRD" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "402",
    accountCode: "6-2002",
    accountName: "Biaya Tunjangan",
    valueType: "NOMINAL",
    division: { id: "4", name: "HRD" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
  {
    id: "403",
    accountCode: "6-2003",
    accountName: "Biaya Pelatihan",
    valueType: "NOMINAL",
    division: { id: "4", name: "HRD" },
    status: "active",
    createdBy: "system",
    createdAt: new Date().toISOString(),
  },
];

// --- DUMMY SALESPEOPLE ---
export const DUMMY_SALESPEOPLE: Salesperson[] = [
  { id: 1, nama: "Budi Sales", status: "AKTIF", division: { id: 3, name: "Pemasaran" } },
  { id: 2, nama: "Ani Marketing", status: "AKTIF", division: { id: 3, name: "Pemasaran" } },
  { id: 3, nama: "Joko Canvaser", status: "AKTIF", division: { id: 3, name: "Pemasaran" } },
];

// --- DUMMY ENTRI HARIAN ---
export const DUMMY_ENTRIES = [
  // Keuangan Entries
  {
    id: 1,
    account_id: 101,
    account: { id: 101, accountName: "Kas Besar", accountCode: "1-1001" },
    tanggal_laporan: "2026-02-01",
    transaction_type: "DEBIT",
    nominal: 5000000,
    keterangan: "Setoran Modal Awal",
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    account_id: 102,
    account: { id: 102, accountName: "Bank BCA", accountCode: "1-1002" },
    tanggal_laporan: "2026-02-02",
    transaction_type: "DEBIT",
    nominal: 3000000,
    keterangan: "Transfer dari Kas",
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    account_id: 104,
    account: { id: 104, accountName: "Piutang Usaha", accountCode: "1-2001" },
    tanggal_laporan: "2026-02-02",
    transaction_type: "DEBIT",
    nominal: 2500000,
    keterangan: "Piutang Penjualan",
    created_at: new Date().toISOString(),
  },
  // Produksi Entries
  {
    id: 4,
    account_id: 201,
    account: { id: 201, accountName: "Biaya Bahan Baku", accountCode: "5-1001" },
    tanggal_laporan: "2026-02-02",
    transaction_type: "DEBIT",
    nominal: 1500000,
    keterangan: "Pembelian Bahan Baku",
    created_at: new Date().toISOString(),
  },
  {
    id: 5,
    account_id: 203,
    account: { id: 203, accountName: "Biaya Tenaga Kerja", accountCode: "5-1003" },
    tanggal_laporan: "2026-02-03",
    transaction_type: "DEBIT",
    nominal: 800000,
    keterangan: "Upah Harian Pekerja",
    created_at: new Date().toISOString(),
  },
  {
    id: 6,
    account_id: 202,
    account: { id: 202, accountName: "Hasil Produksi Harian", accountCode: "5-1002" },
    tanggal_laporan: "2026-02-03",
    transaction_type: "DEBIT",
    nominal: 500,
    kuantitas: 500,
    keterangan: "Produksi Harian",
    created_at: new Date().toISOString(),
  },
  // Pemasaran Entries
  {
    id: 7,
    account_id: 301,
    account: { id: 301, accountName: "Pendapatan Penjualan", accountCode: "4-1001" },
    tanggal_laporan: "2026-02-03",
    transaction_type: "KREDIT",
    nominal: 8500000,
    keterangan: "Penjualan Produk",
    created_at: new Date().toISOString(),
  },
  {
    id: 8,
    account_id: 303,
    account: { id: 303, accountName: "Biaya Pemasaran", accountCode: "6-1001" },
    tanggal_laporan: "2026-02-03",
    transaction_type: "DEBIT",
    nominal: 500000,
    keterangan: "Biaya Promosi",
    created_at: new Date().toISOString(),
  },
  // HRD Entries
  {
    id: 9,
    account_id: 401,
    account: { id: 401, accountName: "Biaya Gaji Karyawan", accountCode: "6-2001" },
    tanggal_laporan: "2026-02-01",
    transaction_type: "DEBIT",
    nominal: 5000000,
    keterangan: "Gaji Bulan Januari",
    created_at: new Date().toISOString(),
  },
  {
    id: 10,
    account_id: 402,
    account: { id: 402, accountName: "Biaya Tunjangan", accountCode: "6-2002" },
    tanggal_laporan: "2026-02-01",
    transaction_type: "DEBIT",
    nominal: 1000000,
    keterangan: "Tunjangan Transport",
    created_at: new Date().toISOString(),
  },
];

// --- DUMMY PRODUCTION REPORTS ---
export const DUMMY_PRODUCTION_REPORTS: LaporanProduksiHarian[] = [
  {
    id: 1,
    tanggalLaporan: "2026-02-01",
    account: {
        id: 202,
        division: { id: 2, name: "Produksi Divisi A" },
        accountCode: "5-1002",
        accountName: "Hasil Produksi Harian",
        valueType: "KUANTITAS"
    },
    hasilProduksi: 500,
    barangGagal: 10,
    stockBarangJadi: 490,
    hpBarangJadi: 1000,
    keteranganKendala: "Mesin macet sebentar",
    createdBy: {
        id: 3,
        username: "produksi_divisi_a",
        role: "ADMIN_DIVISI",
        division: { id: 2, name: "Produksi Divisi A" }
    },
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    tanggalLaporan: "2026-02-02",
    account: {
        id: 202,
        division: { id: 2, name: "Produksi Divisi A" },
        accountCode: "5-1002",
        accountName: "Hasil Produksi Harian",
        valueType: "KUANTITAS"
    },
    hasilProduksi: 550,
    barangGagal: 5,
    stockBarangJadi: 545,
    hpBarangJadi: 1000,
    keteranganKendala: "Produksi lancar",
    createdBy: {
        id: 3,
        username: "produksi_divisi_a",
        role: "ADMIN_DIVISI",
        division: { id: 2, name: "Produksi Divisi A" }
    },
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    tanggalLaporan: "2026-02-03",
    account: {
        id: 202,
        division: { id: 2, name: "Produksi Divisi A" },
        accountCode: "5-1002",
        accountName: "Hasil Produksi Harian",
        valueType: "KUANTITAS"
    },
    hasilProduksi: 480,
    barangGagal: 8,
    stockBarangJadi: 472,
    hpBarangJadi: 1000,
    keteranganKendala: "Kurang bahan baku",
    createdBy: {
        id: 3,
        username: "produksi_divisi_a",
        role: "ADMIN_DIVISI",
        division: { id: 2, name: "Produksi Divisi A" }
    },
    createdAt: new Date().toISOString(),
  }
];

// --- DUMMY SALES REPORTS ---
export const DUMMY_SALES_REPORTS = [
    {
        id: 1,
        tanggalLaporan: "2026-02-01T00:00:00Z",
        salesperson: {
            id: 1,
            username: "Budi Sales",
        },
        targetPenjualan: 10000000,
        realisasiPenjualan: 8500000,
        returPenjualan: 0,
        keteranganKendala: "Hujan deras",
        createdBy: {
            id: 4,
            username: "pemasaran"
        },
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        tanggalLaporan: "2026-02-02T00:00:00Z",
        salesperson: {
            id: 2,
            username: "Ani Marketing",
        },
        targetPenjualan: 12000000,
        realisasiPenjualan: 11500000,
        returPenjualan: 100000,
        keteranganKendala: "Target hampir tercapai",
        createdBy: {
            id: 4,
            username: "pemasaran"
        },
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        tanggalLaporan: "2026-02-03T00:00:00Z",
        salesperson: {
            id: 3,
            username: "Joko Canvaser",
        },
        targetPenjualan: 9000000,
        realisasiPenjualan: 9500000,
        returPenjualan: 50000,
        keteranganKendala: "Melebihi target",
        createdBy: {
            id: 4,
            username: "pemasaran"
        },
        createdAt: new Date().toISOString()
    }
]
