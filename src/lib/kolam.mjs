// Draws sikku kolams: one line looping round a set of dots. rows: "#" is a dot. Returns an SVG path in dot units (spacing 2) plus the dots.
export function kolam(rows, { edge = 0.78, wobble = 0.03, seed = 3 } = {}) {
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5) * 2 * wobble;
  const has = (r, c) => rows[r]?.[c] === "#"; const dots = [], segs = [];
  const sides = [[0, -1], [1, 0], [0, 1], [-1, 0]]; const jit = new Map();
  rows.forEach((row, r) => [...row].forEach((ch, c) => {
    if (ch !== "#") return; const x = c * 2, y = r * 2; dots.push([x, y]);
    sides.forEach(([ax, ay], i) => {
      const [bx, by] = sides[(i + 1) % 4]; const nA = has(r + ay, c + ax), nB = has(r + by, c + bx);
      const pt = (dx, dy, n) => { const d = n ? 1 : edge; const k = `${x + dx},${y + dy}`; if (!jit.has(k)) jit.set(k, [rnd(), rnd()]); const [jx, jy] = jit.get(k); return [x + dx * d + jx, y + dy * d + jy]; };
      const A = pt(ax, ay, nA), B = pt(bx, by, nB), q = Math.SQRT1_2;
      // direction of travel where the line leaves A and arrives at B: 45 degrees through a crossing, straight along an open side
      const dA = nA ? [(bx - ax) * q, (by - ay) * q] : [bx, by]; const dB = nB ? [(bx - ax) * q, (by - ay) * q] : [-ax, -ay];
      const kA = nA ? 0.42 : 0.46, kB = nB ? 0.42 : 0.46; const f = (n) => n.toFixed(3);
      segs.push(`M${f(A[0])} ${f(A[1])}C${f(A[0] + dA[0] * kA)} ${f(A[1] + dA[1] * kA)} ${f(B[0] - dB[0] * kB)} ${f(B[1] - dB[1] * kB)} ${f(B[0])} ${f(B[1])}`);
    });
  }));
  const w = Math.max(...rows.map((r) => r.length)) * 2, h = rows.length * 2;
  return { d: segs.join(""), dots, box: [-1.1, -1.1, w + 0.2, h + 0.2] };
}
export const svg = (k, { stroke = "#fff", sw = 0.13, dot = 0.13, dotFill = stroke, px = 60, pad = 0 } = {}) => {
  const [x, y, w, h] = k.box; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x - pad} ${y - pad} ${w + 2 * pad} ${h + 2 * pad}" width="${(w + 2 * pad) * px}" height="${(h + 2 * pad) * px}"><path d="${k.d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/><g fill="${dotFill}">${k.dots.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${dot}"/>`).join("")}</g></svg>`;
};
