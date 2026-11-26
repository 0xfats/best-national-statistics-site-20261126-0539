// NusaStat charts — small dependency-free canvas charts.
// One job: turn a list of {label, value} points into a readable bar or line
// chart. No network, no library, no framework.

const INK = "#16324f";
const MUTED = "#5b6b7a";
const TEAL = "#0e7c7b";
const AMBER = "#e8912d";
const GRID = "#dde5ec";

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(widthCss * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = heightCss + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, widthCss, heightCss);
  return { ctx, w: widthCss, h: heightCss };
}

function niceMax(max) {
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return nice * pow;
}

function drawAxes(ctx, w, h, pad, min, max, unit) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    const y = pad.t + ((h - pad.t - pad.b) * (4 - i)) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(v.toLocaleString("id-ID"), pad.l - 6, y + 4);
  }
  if (unit) {
    ctx.textAlign = "left";
    ctx.fillText(unit, pad.l, pad.t - 8);
  }
}

// Vertical bars. points: [{label, value}]. options: {color, format}
export function barChart(canvas, points, options = {}) {
  const { ctx, w, h } = setupCanvas(canvas, options.height || 260);
  const pad = { t: 26, r: 12, b: 30, l: 52 };
  const max = niceMax(Math.max(...points.map((p) => p.value)) * 1.08);
  drawAxes(ctx, w, h, pad, 0, max, options.unit || "");
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;
  const slot = plotW / points.length;
  const barW = Math.min(56, slot * 0.62);
  ctx.font = "12px system-ui, sans-serif";
  points.forEach((p, i) => {
    const x = pad.l + slot * i + (slot - barW) / 2;
    const bh = (p.value / max) * plotH;
    const y = pad.t + plotH - bh;
    ctx.fillStyle = i === points.length - 1 ? AMBER : options.color || TEAL;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, bh, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.fillText(
      (options.format || ((v) => v.toLocaleString("id-ID")))(p.value),
      x + barW / 2,
      y - 6,
    );
    ctx.fillStyle = MUTED;
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText(p.label, x + barW / 2, h - 10);
    ctx.font = "12px system-ui, sans-serif";
  });
}

// Line chart with dots and value labels. points: [{label, value}]
export function lineChart(canvas, points, options = {}) {
  const { ctx, w, h } = setupCanvas(canvas, options.height || 260);
  const pad = { t: 26, r: 16, b: 30, l: 52 };
  const values = points.map((p) => p.value);
  const lo = Math.min(0, ...values);
  const hi = Math.max(...values);
  const max = lo < 0 ? niceMax(hi * 1.1) : niceMax(hi * 1.08);
  const min = lo < 0 ? -niceMax(Math.abs(lo) * 1.15) : 0;
  drawAxes(ctx, w, h, pad, min, max, options.unit || "");
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;
  const xAt = (i) => pad.l + (plotW * i) / (points.length - 1);
  const yAt = (v) => pad.t + plotH - ((v - min) / (max - min)) * plotH;
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();
  ctx.font = "12px system-ui, sans-serif";
  points.forEach((p, i) => {
    ctx.fillStyle = i === points.length - 1 ? AMBER : TEAL;
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.fillText(
      (options.format || ((v) => v.toLocaleString("id-ID")))(p.value),
      xAt(i),
      yAt(p.value) - 10,
    );
    ctx.fillStyle = MUTED;
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText(p.label, xAt(i), h - 10);
    ctx.font = "12px system-ui, sans-serif";
  });
}

// Horizontal bars for ranked lists (sectors, provinces).
// rows: [{label, value, note}]
export function hbarChart(canvas, rows, options = {}) {
  const rowH = 34;
  const height = rows.length * rowH + 34;
  const { ctx, w, h } = setupCanvas(canvas, height);
  const pad = { t: 8, r: 64, b: 8, l: 8 };
  const max = Math.max(...rows.map((r) => r.value)) * 1.05;
  // On a phone-width canvas the labels must shrink or the bars vanish:
  // cap the label column at 42% of the canvas width.
  const labelW = Math.min(options.labelWidth || 210, Math.round(w * 0.42));
  const barX = pad.l + labelW;
  const barMaxW = w - barX - pad.r;
  ctx.font = "12px system-ui, sans-serif";
  rows.forEach((r, i) => {
    const y = pad.t + i * rowH;
    ctx.fillStyle = INK;
    ctx.textAlign = "right";
    const maxChars = labelW < 150 ? 17 : 30;
    const label = r.label.length > maxChars ? r.label.slice(0, maxChars - 1) + "…" : r.label;
    ctx.fillText(label, barX - 10, y + 15);
    const bw = (r.value / max) * barMaxW;
    ctx.fillStyle = i === 0 ? AMBER : TEAL;
    ctx.beginPath();
    ctx.roundRect(barX, y + 4, Math.max(2, bw), 18, [0, 4, 4, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.fillText(
      (options.format || ((v) => v.toLocaleString("id-ID")))(r.value) + (options.suffix || ""),
      barX + bw + 8,
      y + 18,
    );
  });
  void h;
}
