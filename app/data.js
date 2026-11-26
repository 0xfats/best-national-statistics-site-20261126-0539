// NusaStat data — every figure below is a real published figure, with its
// source and reference period named next to it in the site's Sources page.
// Primary source throughout: Badan Pusat Statistik (BPS), bps.go.id.
// Figures were checked against BPS press releases (BRS) and BPS publications
// in November 2026. Values are shown rounded on the site; the exact published
// value is kept here.

export const META = {
  siteName: "NusaStat",
  country: "Indonesia",
  tagline: "Statistik Indonesia, dibaca dalam satu halaman.",
  updatedNote: "Angka terakhir diperbarui dari rilis BPS Februari 2025 (data tahun 2024).",
};

// Headline indicators shown on the home page.
export const KPIS = [
  { id: "pop", label: "Jumlah penduduk", value: "281,6 jt", sub: "pertengahan 2024", source: "BPS, Proyeksi Penduduk", year: 2024 },
  { id: "gdp", label: "PDB harga berlaku", value: "Rp22.139 T", sub: "tumbuh 5,03% (c-to-c)", source: "BPS, BRS 5 Feb 2025", year: 2024 },
  { id: "gdppc", label: "PDB per kapita", value: "Rp78,6 jt", sub: "setara US$4.960,3", source: "BPS, BRS 5 Feb 2025", year: 2024 },
  { id: "inf", label: "Inflasi tahunan", value: "1,57%", sub: "Des 2024 (y-on-y)", source: "BPS, BRS 2 Jan 2025", year: 2024 },
  { id: "tpt", label: "Pengangguran terbuka (TPT)", value: "4,91%", sub: "7,47 jt orang", source: "BPS Sakernas, Agu 2024", year: 2024 },
  { id: "poor", label: "Penduduk miskin", value: "8,57%", sub: "24,06 jt orang", source: "BPS, BRS 15 Jan 2025", year: 2024 },
  { id: "hdi", label: "Indeks Pembangunan Manusia", value: "75,02", sub: "kategori tinggi", source: "BPS, IPM 2024", year: 2024 },
  { id: "exp", label: "Ekspor barang", value: "US$264,70 M", sub: "surplus dagang US$31,04 M", source: "BPS, Neraca Perdagangan 2024", year: 2024 },
];

// Yearly series, 2020-2024. Population in millions (mid-year, BPS projection).
export const SERIES = {
  population: {
    title: "Jumlah penduduk (juta jiwa)",
    unit: "juta jiwa",
    source: "BPS — Proyeksi Penduduk Indonesia 2020–2035",
    points: [
      { year: 2020, value: 270.2 }, { year: 2021, value: 272.68 },
      { year: 2022, value: 275.77 }, { year: 2023, value: 278.7 },
      { year: 2024, value: 281.6 },
    ],
  },
  gdpGrowth: {
    title: "Pertumbuhan ekonomi (% y-on-y)",
    unit: "%",
    source: "BPS — Berita Resmi Statistik, Pertumbuhan Ekonomi",
    points: [
      { year: 2020, value: -2.07 }, { year: 2021, value: 3.7 },
      { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 },
    ],
  },
  inflation: {
    title: "Inflasi tahunan (% y-on-y, Desember)",
    unit: "%",
    source: "BPS — Berita Resmi Statistik, Inflasi",
    points: [
      { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
      { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 },
    ],
  },
  poverty: {
    title: "Tingkat kemiskinan (% penduduk, September)",
    unit: "%",
    source: "BPS — Berita Resmi Statistik, Kemiskinan",
    points: [
      { year: 2020, value: 10.19 }, { year: 2021, value: 9.71 },
      { year: 2022, value: 9.57 }, { year: 2023, value: 9.03 },
      { year: 2024, value: 8.57 },
    ],
  },
  unemployment: {
    title: "Tingkat Pengangguran Terbuka (% angkatan kerja, Agustus)",
    unit: "%",
    source: "BPS — Sakernas Agustus, Booklet Sakernas 2024",
    points: [
      { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
      { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
      { year: 2024, value: 4.91 },
    ],
  },
  hdi: {
    title: "Indeks Pembangunan Manusia",
    unit: "indeks",
    source: "BPS — Indeks Pembangunan Manusia (IPM)",
    points: [
      { year: 2020, value: 71.94 }, { year: 2021, value: 72.29 },
      { year: 2022, value: 73.37 }, { year: 2023, value: 74.39 },
      { year: 2024, value: 75.02 },
    ],
  },
};

// GDP structure, 2024 — share of GDP at current prices (BPS, BRS 5 Feb 2025).
export const SECTORS_2024 = [
  { name: "Industri pengolahan", share: 18.98, growth: 4.43 },
  { name: "Perdagangan besar dan eceran", share: 13.07, growth: 4.86 },
  { name: "Pertanian, kehutanan, dan perikanan", share: 12.61, growth: 0.67 },
  { name: "Konstruksi", share: 10.09, growth: 7.48 },
  { name: "Pertambangan dan penggalian", share: 9.15, growth: 3.82 },
];
export const SECTORS_NOTE =
  "Lima lapangan usaha terbesar menyumbang 63,90% PDB 2024. Lapangan usaha dengan pertumbuhan tertinggi 2024 adalah Jasa Lainnya (9,80%). Sumber: BPS, BRS Pertumbuhan Ekonomi 5 Feb 2025.";

// Foreign trade, US$ billion (BPS).
export const TRADE = [
  { year: 2021, exports: 231.61, imports: 196.27 },
  { year: 2022, exports: 291.9, imports: 237.44 },
  { year: 2023, exports: 258.82, imports: 221.93 },
  { year: 2024, exports: 264.7, imports: 233.66 },
];

// Twelve most populous provinces, mid-2024 (millions, BPS projection).
// Shares are computed on the site from the 2024 national total (281,60 jt).
export const PROVINCES = [
  { name: "Jawa Barat", pop: 50.35, capital: "Bandung" },
  { name: "Jawa Timur", pop: 41.81, capital: "Surabaya" },
  { name: "Jawa Tengah", pop: 38.09, capital: "Semarang" },
  { name: "Sumatera Utara", pop: 16.11, capital: "Medan" },
  { name: "Banten", pop: 12.43, capital: "Serang" },
  { name: "DKI Jakarta", pop: 10.68, capital: "Jakarta" },
  { name: "Sulawesi Selatan", pop: 9.46, capital: "Makassar" },
  { name: "Lampung", pop: 9.26, capital: "Bandar Lampung" },
  { name: "Sumatera Selatan", pop: 8.96, capital: "Palembang" },
  { name: "Riau", pop: 7.07, capital: "Pekanbaru" },
  { name: "Sumatera Barat", pop: 6.16, capital: "Padang" },
  { name: "Aceh", pop: 5.58, capital: "Banda Aceh" },
];

// Social indicators beyond the headline KPIs.
export const SOCIAL = [
  { label: "Garis kemiskinan", value: "Rp595.242", sub: "per kapita per bulan, Sep 2024", source: "BPS, BRS 15 Jan 2025" },
  { label: "Rasio gini", value: "0,381", sub: "Sep 2024 (ketimpangan pengeluaran)", source: "BPS, 2024" },
  { label: "Angka harapan hidup", value: "74,15 th", sub: "2024", source: "BPS, IPM 2024" },
  { label: "Upah rata-rata buruh/karyawan", value: "Rp3,27 jt", sub: "per bulan, Agu 2024", source: "BPS Sakernas, Agu 2024" },
  { label: "Angkatan kerja", value: "152,11 jt", sub: "Agu 2024; TPAK 70,63%", source: "BPS Sakernas, Agu 2024" },
  { label: "Penduduk bekerja", value: "144,64 jt", sub: "Agu 2024", source: "BPS Sakernas, Agu 2024" },
];

// Latest BPS releases the site is built from.
export const RELEASES = [
  { date: "5 Feb 2025", title: "Ekonomi Indonesia 2024 tumbuh 5,03%; PDB Rp22.139,0 triliun", source: "BPS — BRS Pertumbuhan Ekonomi" },
  { date: "2 Jan 2025", title: "Inflasi 2024 sebesar 1,57% (y-on-y)", source: "BPS — BRS Inflasi" },
  { date: "15 Jan 2025", title: "Kemiskinan Sep 2024: 8,57%, terendah sejak data dirilis 1960", source: "BPS — BRS Kemiskinan" },
  { date: "15 Nov 2024", title: "IPM 2024 mencapai 75,02", source: "BPS — Indeks Pembangunan Manusia" },
  { date: "5 Nov 2024", title: "TPT Agustus 2024 sebesar 4,91%; 7,47 jt penganggur", source: "BPS — Sakernas Agustus 2024" },
];

export const SOURCES = [
  { name: "Badan Pusat Statistik (BPS) — bps.go.id", detail: "Sumber utama semua angka di situs ini: Berita Resmi Statistik (BRS), Sakernas, Proyeksi Penduduk 2020–2035, dan publikasi IPM." },
  { name: "BRS Pertumbuhan Ekonomi, 5 Februari 2025", detail: "PDB 2024 Rp22.139,0 triliun; PDB per kapita Rp78,6 jt (US$4.960,3); pertumbuhan 5,03%; struktur lapangan usaha; Jasa Lainnya tumbuh 9,80%." },
  { name: "BRS Inflasi, 2 Januari 2025", detail: "Inflasi tahun kalender 2024 sebesar 1,57%." },
  { name: "BRS Kemiskinan, 15 Januari 2025", detail: "Tingkat kemiskinan September 2024 8,57% (24,06 jt orang); garis kemiskinan Rp595.242 per kapita per bulan." },
  { name: "Booklet Sakernas Agustus 2024 (BPS, Des 2024)", detail: "TPT 4,91%; angkatan kerja 152,11 jt; penduduk bekerja 144,64 jt; upah rata-rata Rp3,27 jt per bulan." },
  { name: "BPS — Indeks Pembangunan Manusia 2024", detail: "IPM 75,02; angka harapan hidup 74,15 tahun." },
  { name: "BPS — Neraca Perdagangan 2024", detail: "Ekspor US$264,70 miliar; impor US$233,66 miliar; surplus US$31,04 miliar; surplus 56 bulan beruntun sejak Mei 2020." },
  { name: "BPS — Proyeksi Penduduk 2020–2035", detail: "Jumlah penduduk pertengahan tahun dan sebaran per provinsi, 2020–2024." },
];

export function fmtId(n, decimals = 2) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
