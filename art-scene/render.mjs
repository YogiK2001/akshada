// Renders the stone, lamps and frame used on the site, then writes them to public/scene. Needs Blender and an NVIDIA card: node art-scene/render.mjs [names] [--draft]
import { execFileSync } from "node:child_process"; import { mkdirSync } from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import sharp from "sharp"; import { kolam, svg } from "../src/lib/kolam.mjs";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, ".."), raw = path.join(here, "raw"), pub = path.join(root, "public", "scene"); mkdirSync(raw, { recursive: true }); mkdirSync(pub, { recursive: true });
const blender = process.env.BLENDER ?? "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe"; const draft = process.argv.includes("--draft"); const names = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const art = path.join(root, "images", "shop", "devotion-plain.jpg"), strand = path.join(raw, "strand.png"); const q = draft ? 0.5 : 1, spp = (n) => String(draft ? 48 : n); const px = (n) => String(Math.round(n * q));
const run = (script, args) => { const o = execFileSync(blender, ["-b", "-P", path.join(here, script), "--", ...args], { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] }); if (/Traceback|Error:/.test(o)) throw new Error(o.slice(-1800)); };
// the soft glow a camera sees round a flame
const glow = async (file) => { const m = await sharp(file).metadata(); const hot = await sharp(file).removeAlpha().linear(4.2, -800).toBuffer(); const b = async (s, k) => ({ input: await sharp(hot).blur(s).linear(k, 0).toBuffer(), blend: "screen" }); return sharp(await sharp(file).removeAlpha().composite([await b(m.width / 500, 0.7), await b(m.width / 130, 0.75), await b(m.width / 40, 0.9)]).png().toBuffer()); };
// the unlit picture keeps the burning flames of the lit one, so when it fades away the light spreads out from them
const kindle = async (view, w, h, y0, y1) => {
  const lit = await sharp(path.join(raw, `${view}.png`)).removeAlpha().resize(w, h).raw().toBuffer(), out = await sharp(path.join(raw, `${view}-unlit.png`)).removeAlpha().resize(w, h).raw().toBuffer();
  const mask = Buffer.alloc(w * h); for (let y = Math.round(y0 * h); y < y1 * h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 3, t = Math.max(0, Math.min(1, (Math.min(lit[i], lit[i + 1]) - 175) / 50)); mask[y * w + x] = 255 * t * t * (3 - 2 * t); }
  const halo = await sharp(mask, { raw: { width: w, height: h, channels: 1 } }).blur(h / 48).extractChannel(0).raw().toBuffer();
  for (let k = 0; k < w * h; k++) { const m = mask[k] / 255, g = Math.min(1, (halo[k] / 255) * 2.2); [1, 0.5, 0.17].forEach((c, q) => { const i = k * 3 + q, v = out[i] + (255 - out[i]) * g * c * 0.75; out[i] = v + (lit[i] - v) * m; }); }
  await sharp(out, { raw: { width: w, height: h, channels: 3 } }).webp({ quality: 66, effort: 6 }).toFile(path.join(pub, `shrine-${view}-unlit.webp`));
};
const jobs = {
  wide: async () => { const f = path.join(raw, "wide.png"); run("shrine.py", [art, f, "wide", px(2880), px(1200), spp(420), "1"]); const g = await (await glow(f)).png().toBuffer(); for (const w of [1920, 2880]) await sharp(g).resize(w).webp({ quality: 74, effort: 6 }).toFile(path.join(pub, `shrine-wide-${w}.webp`)); },
  "wide-unlit": async () => { const f = path.join(raw, "wide-unlit.png"); run("shrine.py", [art, f, "wide", px(1440), px(600), spp(300), "0"]); await jobs["wide-flames"](); },
  tall: async () => { const f = path.join(raw, "tall.png"); run("shrine.py", [art, f, "tall", px(1080), px(2090), spp(420), "1"]); const g = await (await glow(f)).png().toBuffer(); for (const w of [780, 1080]) await sharp(g).resize(w).webp({ quality: 74, effort: 6 }).toFile(path.join(pub, `shrine-tall-${w}.webp`)); },
  "tall-unlit": async () => { const f = path.join(raw, "tall-unlit.png"); run("shrine.py", [art, f, "tall", px(560), px(1084), spp(300), "0"]); await jobs["tall-flames"](); },
  "wide-flames": () => kindle("wide", 1440, 600, 0.84, 0.94), "tall-flames": () => kindle("tall", 560, 1084, 0.86, 0.95),
  ledge: async () => { await sharp(Buffer.from(svg(kolam([".#.".repeat(14).replace(/\.\./g, ".") , "#".repeat(29), ".#.".repeat(14).replace(/\.\./g, ".")]), { px: 70, sw: 0.15, dot: 0.15 }))).png().toFile(strand); const f = path.join(raw, "ledge.png"); run("shrine.py", [strand, f, "ledge", px(2880), px(900), spp(420), "1"]); const g = await (await glow(f)).png().toBuffer(); for (const w of [1440, 2880]) await sharp(g).resize(w).webp({ quality: 72, effort: 6 }).toFile(path.join(pub, `ledge-${w}.webp`)); },
  frame: async () => { const f = path.join(raw, "frame.png"); run("day.py", ["frame", f, spp(300)]); await sharp(f).resize(600).webp({ quality: 86, alphaQuality: 100, effort: 6 }).toFile(path.join(pub, "frame.webp")); },
  shelf: async () => { const f = path.join(raw, "shelf.png"); run("day.py", ["shelf", f, spp(300)]); // the wall shade above the shelf goes, the shadow under it fades out before the crop ends
    const { data, info } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); const { width: w, height: h } = info; let top = 0, bot = 0;
    for (let y = 0; y < h; y++) { let solid = 0; for (let x = 0; x < w; x += 16) if (data[(y * w + x) * 4 + 3] > 250) solid++; if (solid > w / 32) { if (!top) top = y; bot = y; } }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (data[i + 3] > 250) continue; const k = y <= bot ? (y < top + 8 ? 0 : data[i + 3] / 255) : Math.max(0, 1 - (y - bot) / (h - bot - 4)) ** 1.6; data[i] = 58; data[i + 1] = 34; data[i + 2] = 18; data[i + 3] = y <= bot ? k * 255 : data[i + 3] * k; }
    console.log("shelf top", top - 6, "front bottom", bot, "of", h); await sharp(data, { raw: info }).extract({ left: 0, top: Math.max(0, top - 6), width: w, height: h - Math.max(0, top - 6) }).webp({ quality: 78, effort: 6 }).toFile(path.join(pub, "shelf.webp")); },
};
// lime plaster: a seamless tile, lit from the top left
jobs.plaster = async () => {
  const N = 720, h = new Float32Array(N * N); let a = 1;
  for (const c of [6, 12, 24, 60, 120, 240]) { let s = c * 97 + 5; const g = Float32Array.from({ length: c * c }, () => ((s = (s * 16807) % 2147483647) / 2147483647)); const f = (t) => t * t * (3 - 2 * t);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = (x / N) * c, v = (y / N) * c, i = u | 0, j = v | 0, fu = f(u - i), fv = f(v - j), G = (p, q) => g[(q % c) * c + (p % c)]; h[y * N + x] += a * ((G(i, j) * (1 - fu) + G(i + 1, j) * fu) * (1 - fv) + (G(i, j + 1) * (1 - fu) + G(i + 1, j + 1) * fu) * fv - 0.5); } a *= c < 24 ? 0.62 : 0.5; }
  const out = Buffer.alloc(N * N * 3);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const d = h[y * N + x] - h[((y + 1) % N) * N + ((x + 1) % N)]; const k = 1 + Math.max(-0.05, Math.min(0.04, d * 0.42)) + h[y * N + x] * 0.014; const i = (y * N + x) * 3; [244, 235, 217].forEach((v, q) => (out[i + q] = Math.max(0, Math.min(255, v * (1 + (k - 1) * (1 + q * 0.12)))))); }
  await sharp(out, { raw: { width: N, height: N, channels: 3 } }).webp({ quality: 62, effort: 6 }).toFile(path.join(pub, "plaster.webp"));
};
for (const n of names.length ? names : Object.keys(jobs)) { const t = Date.now(); await jobs[n](); console.log(n, ((Date.now() - t) / 1000).toFixed(0) + "s"); }
