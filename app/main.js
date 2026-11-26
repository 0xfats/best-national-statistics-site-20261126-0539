// NusaStat views — hash router and page renderers.
// One job: turn the data in data.js into pages. Every control on every page
// works: navigation, the home chart switcher, province search and sorting.

import { META, KPIS, SERIES, SECTORS_2024, SECTORS_NOTE, TRADE, PROVINCES, SOCIAL, RELEASES, SOURCES, fmtId } from "./data.js";
import { barChart, lineChart, hbarChart } from "./charts.js";

const app = document.getElementById("app");
const TOTAL_POP_2024 = 281.6;

const NAV = [
  { route: "", label: "Beranda" },
  { route: "penduduk", label: "Penduduk" },
  { route: "ekonomi", label: "Ekonomi" },
  { route: "sosial", label: "Sosial" },
  { route: "provinsi", label: "Provinsi" },
  { route: "sumber", label: "Sumber Data" },
];

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function kpiCard(k) {
  return `<article class="kpi"><p class="kpi-label">${esc(k.label)}</p>
    <p class="kpi-value">${esc(k.value)}</p>
    <p class="kpi-sub">${esc(k.sub)}</p>
    <p class="kpi-src">${esc(k.source)} · ${k.year}</p></article>`;
}

function seriesTable(series) {
  const rows = series.points.map((p) => `<tr><td>${p.year}</td><td class="num">${fmtId(p.value)}</td></tr>`).join("");
  return `<table class="data-table"><thead><tr><th>Tahun</th><th class="num">${esc(series.unit)}</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="src">Sumber: ${esc(series.source)}.</p>`;
}

function chartCard(id, title, source) {
  return `<section class="card chart-card"><h2>${esc(title)}</h2>
    <canvas id="${id}" role="img" aria-label="${esc(title)}"></canvas>
    <p class="src">Sumber: ${esc(source)}</p></section>`;
}

// ---------- pages ----------

function homePage() {
  return `
  <section class="hero">
    <p class="eyebrow">Portal statistik nasional · Indonesia</p>
    <h1>${esc(META.tagline)}</h1>
    <p class="lede">Delapan angka kunci, lima deret waktu 2020–2024, struktur ekonomi, perdagangan,
    dan 12 provinsi terpadat — semuanya dari rilis resmi Badan Pusat Statistik, lengkap dengan
    sumber dan tahunnya. Tanpa iklan, tanpa login, tanpa unduhan.</p>
    <p class="hero-actions"><a class="btn" href="#/penduduk">Lihat penduduk</a>
    <a class="btn ghost" href="#/ekonomi">Lihat ekonomi</a></p>
  </section>

  <section class="kpi-grid" aria-label="Indikator utama">${KPIS.map(kpiCard).join("")}</section>

  <section class="card">
    <div class="card-head"><h2>Tren lima tahun, 2020–2024</h2>
      <label class="switcher">Tampilkan
        <select id="home-series" aria-label="Pilih deret data">
          <option value="population">Jumlah penduduk</option>
          <option value="gdpGrowth">Pertumbuhan ekonomi</option>
          <option value="inflation">Inflasi tahunan</option>
          <option value="poverty">Tingkat kemiskinan</option>
        </select>
      </label></div>
    <canvas id="home-chart" role="img" aria-label="Grafik tren lima tahun"></canvas>
    <p class="src" id="home-chart-src"></p>
  </section>

  <div class="two-col">
    <section class="card"><h2>Rilis terbaru yang dipakai situs ini</h2>
      <ul class="releases">${RELEASES.map((r) => `<li><strong>${esc(r.date)}</strong> — ${esc(r.title)}<br><span class="src">${esc(r.source)}</span></li>`).join("")}</ul>
    </section>
    <section class="card"><h2>Sekilas Indonesia, 2024</h2>
      <dl class="facts">
        <div><dt>Penduduk</dt><dd>281,6 juta jiwa — negara ke-4 terpadat di dunia</dd></div>
        <div><dt>Ekonomi</dt><dd>PDB Rp22.139 triliun, tumbuh 5,03%</dd></div>
        <div><dt>Perdagangan</dt><dd>Surplus US$31,04 miliar, bulan ke-56 beruntun sejak Mei 2020</dd></div>
        <div><dt>Pembangunan manusia</dt><dd>IPM 75,02 — kategori tinggi, naik dari 74,39 (2023)</dd></div>
        <div><dt>Kemiskinan</dt><dd>8,57% — terendah sejak data kemiskinan pertama dirilis (1960)</dd></div>
      </dl>
      <p class="src">Sumber: BPS, 2024–2025. Lihat <a href="#/sumber">halaman Sumber Data</a> untuk rincian tiap angka.</p>
    </section>
  </div>
  <p class="update-note">${esc(META.updatedNote)}</p>`;
}

function populationPage() {
  const s = SERIES.population;
  const rows = PROVINCES.map((p) => {
    const share = (p.pop / TOTAL_POP_2024) * 100;
    return { name: p.name, pop: p.pop, share };
  });
  return `
  <section class="page-head"><p class="eyebrow">Penduduk</p>
    <h1>Penduduk Indonesia: 281,6 juta jiwa</h1>
    <p class="lede">Pertengahan 2024, Indonesia berpenduduk 281,60 juta jiwa dan tumbuh 1,04% dari 2023.
    Lebih dari separuh penduduk tinggal di Pulau Jawa; Jawa Barat adalah provinsi terpadat.</p></section>
  ${chartCard("pop-line", s.title, s.source)}
  <div class="two-col">
    <section class="card"><h2>12 provinsi terpadat, 2024</h2>
      <canvas id="prov-bars" role="img" aria-label="Penduduk 12 provinsi terpadat"></canvas>
      <p class="src">Sumber: BPS — Proyeksi Penduduk 2020–2035 (pertengahan 2024).</p></section>
    <section class="card"><h2>Jumlah penduduk per tahun</h2>${seriesTable(s)}
      <p>Dari 270,20 juta (2020) ke 281,60 juta (2024): bertambah 11,40 juta jiwa dalam lima tahun,
      rata-rata sekitar 2,3 juta jiwa per tahun.</p></section>
  </div>
  <section class="card"><h2>Sebaran provinsi</h2>
    <table class="data-table"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk (jt)</th><th class="num">Pangsa nasional</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${esc(r.name)}</td><td>${esc(PROVINCES.find((p) => p.name === r.name).capital)}</td><td class="num">${fmtId(r.pop)}</td><td class="num">${fmtId(r.share, 1)}%</td></tr>`).join("")}</tbody></table>
    <p class="src">Sumber: BPS — Proyeksi Penduduk, pertengahan 2024. Pangsa dihitung dari total nasional 281,60 juta jiwa.</p></section>`;
}

function economyPage() {
  const tradeRows = TRADE.map((t) => {
    const bal = t.exports - t.imports;
    return `<tr><td>${t.year}</td><td class="num">${fmtId(t.exports)}</td><td class="num">${fmtId(t.imports)}</td><td class="num">${fmtId(bal)}</td></tr>`;
  }).join("");
  return `
  <section class="page-head"><p class="eyebrow">Ekonomi</p>
    <h1>Ekonomi tumbuh 5,03% pada 2024</h1>
    <p class="lede">PDB atas dasar harga berlaku mencapai Rp22.139,0 triliun dengan PDB per kapita Rp78,6 juta
    (US$4.960,3). Industri pengolahan tetap penopang terbesar dengan pangsa 18,98% PDB.</p></section>
  <div class="two-col">
    ${chartCard("gdp-bars", SERIES.gdpGrowth.title, SERIES.gdpGrowth.source)}
    ${chartCard("inf-line", SERIES.inflation.title, SERIES.inflation.source)}
  </div>
  <div class="two-col">
    <section class="card"><h2>Lima lapangan usaha terbesar, 2024</h2>
      <canvas id="sector-bars" role="img" aria-label="Pangsa PDB lima lapangan usaha terbesar"></canvas>
      <p class="src">${esc(SECTORS_NOTE)}</p></section>
    <section class="card"><h2>Perdagangan luar negeri (US$ miliar)</h2>
      <table class="data-table"><thead><tr><th>Tahun</th><th class="num">Ekspor</th><th class="num">Impor</th><th class="num">Neraca</th></tr></thead>
      <tbody>${tradeRows}</tbody></table>
      <p class="src">Sumber: BPS — Neraca Perdagangan. Neraca 2024 surplus US$31,04 miliar.</p>
      <p>Ekspor 2024 naik 2,2% dari 2023; impor naik 5,3%. Surplus sudah berjalan 56 bulan beruntun sejak Mei 2020.</p></section>
  </div>
  <section class="card"><h2>Pertumbuhan per tahun</h2>${seriesTable(SERIES.gdpGrowth)}
    <p>Setelah kontraksi −2,07% pada 2020, ekonomi pulih ke 3,70% (2021), memuncak 5,31% (2022),
    lalu stabil di kisaran 5%: 5,05% (2023) dan 5,03% (2024).</p></section>`;
}

function socialPage() {
  return `
  <section class="page-head"><p class="eyebrow">Sosial</p>
    <h1>Kemiskinan terendah sepanjang sejarah pencatatan</h1>
    <p class="lede">Tingkat kemiskinan September 2024 sebesar 8,57% — 24,06 juta orang — adalah yang terendah
    sejak BPS pertama kali merilis data kemiskinan pada 1960. Pengangguran terbuka turun ke 4,91%.</p></section>
  <div class="two-col">
    ${chartCard("pov-line", SERIES.poverty.title, SERIES.poverty.source)}
    ${chartCard("tpt-line", SERIES.unemployment.title, SERIES.unemployment.source)}
  </div>
  <div class="two-col">
    ${chartCard("hdi-line", SERIES.hdi.title, SERIES.hdi.source)}
    <section class="card"><h2>Indikator sosial lainnya</h2>
      <dl class="facts">${SOCIAL.map((s) => `<div><dt>${esc(s.label)}</dt><dd><strong>${esc(s.value)}</strong> — ${esc(s.sub)}<br><span class="src">${esc(s.source)}</span></dd></div>`).join("")}</dl>
    </section>
  </div>
  <section class="card"><h2>Kemiskinan per tahun (September)</h2>${seriesTable(SERIES.poverty)}
    <p>Dari 10,19% (2020) ke 8,57% (2024): turun 1,62 poin dalam lima tahun. Garis kemiskinan September 2024
    adalah Rp595.242 per kapita per bulan; beras, rokok, perumahan, dan bahan bakar adalah penyumbang terbesarnya.</p></section>`;
}

function provincesPage() {
  return `
  <section class="page-head"><p class="eyebrow">Provinsi</p>
    <h1>12 provinsi terpadat di Indonesia</h1>
    <p class="lede">Cari provinsi berdasarkan nama, atau urutkan berdasarkan jumlah penduduk. Angka adalah
    proyeksi pertengahan 2024 dari BPS.</p></section>
  <section class="card">
    <div class="controls">
      <label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa Barat" autocomplete="off"></label>
      <label>Urutkan
        <select id="prov-sort" aria-label="Urutkan provinsi">
          <option value="pop-desc">Penduduk: terbanyak dulu</option>
          <option value="pop-asc">Penduduk: tersedikit dulu</option>
          <option value="name">Nama: A–Z</option>
        </select>
      </label>
    </div>
    <p class="result-count" id="prov-count" aria-live="polite"></p>
    <div class="table-wrap"><table class="data-table" id="prov-table">
      <thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk (jt)</th><th class="num">Pangsa nasional</th></tr></thead>
      <tbody id="prov-body"></tbody></table></div>
    <p class="src">Sumber: BPS — Proyeksi Penduduk 2020–2035, pertengahan 2024. Pangsa dihitung dari total nasional 281,60 juta jiwa.</p>
  </section>
  <section class="card"><h2>Grafik: penduduk 12 provinsi terpadat</h2>
    <canvas id="prov-bars-2" role="img" aria-label="Penduduk 12 provinsi terpadat"></canvas>
    <p class="src">Sumber: BPS — Proyeksi Penduduk, pertengahan 2024.</p></section>`;
}

function sourcesPage() {
  return `
  <section class="page-head"><p class="eyebrow">Sumber Data</p>
    <h1>Dari mana angka-angka ini berasal</h1>
    <p class="lede">Semua angka di NusaStat berasal dari publikasi resmi Badan Pusat Statistik (BPS).
    Setiap kartu dan grafik di situs ini mencantumkan sumber dan tahunnya; daftar lengkapnya ada di bawah.</p></section>
  <section class="card"><h2>Daftar sumber</h2>
    <ol class="sources">${SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong><br>${esc(s.detail)}</li>`).join("")}</ol></section>
  <div class="two-col">
    <section class="card"><h2>Metode dan catatan</h2>
      <ul class="notes">
        <li>Angka penduduk adalah proyeksi pertengahan tahun (BPS, Proyeksi Penduduk 2020–2035), bukan hasil sensus.</li>
        <li>Pertumbuhan ekonomi memakai PDB atas dasar harga konstan 2010 (c-to-c); nilai PDB memakai harga berlaku.</li>
        <li>Tingkat kemiskinan memakai rilis September; TPT memakai Sakernas Agustus; inflasi memakai Desember (y-on-y).</li>
        <li>Angka dibulatkan untuk dibaca: penduduk ke 0,01 juta, persentase ke 0,01 poin. Nilai persisnya ada di data situs.</li>
        <li>Situs ini berjalan sepenuhnya dari berkasnya sendiri (offline): tidak ada permintaan jaringan saat dibuka.</li>
      </ul></section>
    <section class="card"><h2>Cara mengutip</h2>
      <p>Contoh kutipan untuk angka di situs ini:</p>
      <blockquote>“Jumlah penduduk Indonesia pertengahan 2024 sebesar 281,60 juta jiwa (BPS, Proyeksi Penduduk 2020–2035).”</blockquote>
      <blockquote>“Ekonomi Indonesia 2024 tumbuh 5,03 persen; PDB atas dasar harga berlaku Rp22.139,0 triliun (BPS, BRS 5 Februari 2025).”</blockquote>
      <p>NusaStat adalah situs independen yang menyusun ulang data publik BPS; situs ini bukan situs resmi BPS dan tidak berafiliasi dengannya.</p></section>
  </div>`;
}

// ---------- router ----------

const PAGES = {
  "": { html: homePage, draw: drawHome },
  penduduk: { html: populationPage, draw: drawPopulation },
  ekonomi: { html: economyPage, draw: drawEconomy },
  sosial: { html: socialPage, draw: drawSocial },
  provinsi: { html: provincesPage, draw: drawProvinces },
  sumber: { html: sourcesPage, draw: () => {} },
};

function pointsOf(key) {
  return SERIES[key].points.map((p) => ({ label: String(p.year), value: p.value }));
}

function drawHome() {
  const select = document.getElementById("home-series");
  const src = document.getElementById("home-chart-src");
  const canvas = document.getElementById("home-chart");
  const render = () => {
    const key = select.value;
    const series = SERIES[key];
    const pts = pointsOf(key);
    if (key === "inflation" || key === "poverty") {
      barChart(canvas, pts, { unit: series.unit, format: (v) => fmtId(v) + "%" });
    } else if (key === "gdpGrowth") {
      lineChart(canvas, pts, { unit: series.unit, format: (v) => fmtId(v) + "%" });
    } else {
      lineChart(canvas, pts, { unit: series.unit, format: (v) => fmtId(v, 1) });
    }
    src.textContent = "Sumber: " + series.source + ".";
  };
  select.addEventListener("change", render);
  render();
}

function drawPopulation() {
  lineChart(document.getElementById("pop-line"), pointsOf("population"), { unit: "juta jiwa", format: (v) => fmtId(v, 1) });
  hbarChart(
    document.getElementById("prov-bars"),
    PROVINCES.map((p) => ({ label: p.name, value: p.pop })),
    { labelWidth: 150, format: (v) => fmtId(v, 2) + " jt" },
  );
}

function drawEconomy() {
  lineChart(document.getElementById("gdp-bars"), pointsOf("gdpGrowth"), { unit: "%", format: (v) => fmtId(v) + "%" });
  barChart(document.getElementById("inf-line"), pointsOf("inflation"), { unit: "%", format: (v) => fmtId(v) + "%" });
  hbarChart(
    document.getElementById("sector-bars"),
    SECTORS_2024.map((s) => ({ label: s.name, value: s.share })),
    { labelWidth: 210, format: (v) => fmtId(v) + "%", suffix: "" },
  );
}

function drawSocial() {
  lineChart(document.getElementById("pov-line"), pointsOf("poverty"), { unit: "%", format: (v) => fmtId(v) + "%" });
  lineChart(document.getElementById("tpt-line"), pointsOf("unemployment"), { unit: "%", format: (v) => fmtId(v) + "%" });
  lineChart(document.getElementById("hdi-line"), pointsOf("hdi"), { unit: "indeks", format: (v) => fmtId(v) });
}

function renderProvinceRows(list) {
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  body.innerHTML = list
    .map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td class="num">${fmtId(p.pop)}</td><td class="num">${fmtId((p.pop / TOTAL_POP_2024) * 100, 1)}%</td></tr>`)
    .join("");
  count.textContent = list.length === PROVINCES.length
    ? `Menampilkan ${list.length} provinsi terpadat.`
    : `Menampilkan ${list.length} dari ${PROVINCES.length} provinsi.`;
}

function drawProvinces() {
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let list = PROVINCES.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
    if (sort.value === "pop-asc") list = [...list].sort((a, b) => a.pop - b.pop);
    else if (sort.value === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "id"));
    else list = [...list].sort((a, b) => b.pop - a.pop);
    renderProvinceRows(list);
  };
  search.addEventListener("input", apply);
  sort.addEventListener("change", apply);
  apply();
  hbarChart(
    document.getElementById("prov-bars-2"),
    PROVINCES.map((p) => ({ label: p.name, value: p.pop })),
    { labelWidth: 150, format: (v) => fmtId(v, 2) + " jt" },
  );
}

function render() {
  const route = location.hash.replace(/^#\/?/, "").split("/")[0];
  const page = PAGES[route] || PAGES[""];
  document.querySelectorAll("nav a").forEach((a) => {
    const r = a.getAttribute("href").replace(/^#\/?/, "");
    a.classList.toggle("active", r === route || (r === "" && route === ""));
    if (r === route || (r === "" && route === "")) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  app.innerHTML = page.html();
  page.draw();
  window.scrollTo(0, 0);
}

let resizeTimer = null;
window.addEventListener("hashchange", render);
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(render, 200);
});

render();
