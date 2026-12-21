// Deterministic Blue Ridge silhouettes. The same seed always produces the
// same paths, so the server-rendered SVG and the browser agree.

export const SCENE_W = 1440;
export const SCENE_H = 520;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Midpoint displacement: rounded, old-mountain ridgelines. */
function ridgeHeights(rand: () => number, base: number, amp: number, roughness: number) {
  const n = 64;
  const h = new Array<number>(n + 1);
  h[0] = base + (rand() - 0.5) * amp;
  h[n] = base + (rand() - 0.5) * amp;
  let disp = amp;
  for (let step = n; step > 1; step /= 2) {
    const half = step / 2;
    for (let i = half; i < n; i += step) {
      h[i] = (h[i - half] + h[i + half]) / 2 + (rand() - 0.5) * disp;
    }
    disp *= roughness;
  }
  return h;
}

// Ridges run a little past both edges so the pointer parallax never shows a gap.
const BLEED = 48;

function toPoints(h: number[], width: number) {
  return h.map((y, i) => [-BLEED + (i / (h.length - 1)) * (width + BLEED * 2), y] as [number, number]);
}

/** Catmull-Rom spline through the points, as cubic Bézier segments. */
function smoothPath(pts: [number, number][]) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

export type Ridge = {
  d: string;
  depth: number;
  mist: number;
  crest: [number, number][];
};

const LAYERS = [
  { base: 170, amp: 150, rough: 0.52, mist: 0.55 },
  { base: 228, amp: 140, rough: 0.54, mist: 0.45 },
  { base: 286, amp: 130, rough: 0.56, mist: 0.38 },
  { base: 344, amp: 120, rough: 0.57, mist: 0.3 },
  { base: 402, amp: 105, rough: 0.58, mist: 0.2 },
  { base: 462, amp: 80, rough: 0.6, mist: 0 },
];

export function buildRidges(seed = 20260521, width = SCENE_W, height = SCENE_H): Ridge[] {
  const rand = mulberry32(seed);
  return LAYERS.map((layer, i) => {
    const crest = toPoints(ridgeHeights(rand, layer.base, layer.amp, layer.rough), width);
    const d = `${smoothPath(crest)} L${width + BLEED} ${height} L${-BLEED} ${height} Z`;
    return { d, depth: i + 1, mist: layer.mist, crest };
  });
}

/** Small pine silhouettes clustered along a crest. */
export function buildTrees(crest: [number, number][], seed = 7) {
  const rand = mulberry32(seed);
  const trees: string[] = [];
  const x0 = crest[0][0];
  const x1 = crest[crest.length - 1][0];
  const width = x1 + x0; // the visible width (crest runs from -BLEED to width + BLEED)
  const yAt = (x: number) => {
    const t = ((x - x0) / (x1 - x0)) * (crest.length - 1);
    const i = Math.min(crest.length - 2, Math.floor(t));
    const f = t - i;
    return crest[i][1] * (1 - f) + crest[i + 1][1] * f;
  };
  for (let cluster = 0; cluster < 7; cluster++) {
    const cx = rand() * width;
    const count = 3 + Math.floor(rand() * 6);
    for (let k = 0; k < count; k++) {
      const x = cx + (rand() - 0.5) * 120;
      if (x < 8 || x > width - 8) continue;
      const h = 16 + rand() * 18;
      const w = h * (0.42 + rand() * 0.12);
      const y = yAt(x) + 6;
      trees.push(
        `M${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w / 2).toFixed(1)} ${y.toFixed(1)} L${(x - w / 2).toFixed(1)} ${y.toFixed(1)} Z`
      );
    }
  }
  return trees.join(" ");
}

export function buildStars(count = 80, seed = 3) {
  const rand = mulberry32(seed);
  return Array.from({ length: count }, () => ({
    x: rand() * 100,
    y: rand() * 70,
    r: 0.6 + rand() * 1.3,
    o: 0.35 + rand() * 0.6,
  }));
}

/** A single low ridge sized to its own box, for edges like the footer. */
export function buildEdge(seed: number, width: number, height: number) {
  const rand = mulberry32(seed);
  const crest = toPoints(ridgeHeights(rand, height * 0.5, height * 0.75, 0.55), width);
  return `${smoothPath(crest)} L${width + BLEED} ${height} L${-BLEED} ${height} Z`;
}
