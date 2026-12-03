/**
 * Guilloché: the fine line-work of a banknote, drawn as real SVG paths the way
 * a geometric lathe cuts a note plate (DESIGN.md, Shapes). Ported from the
 * Ringgit stylescape. Shared by the React and Astro brand components; the
 * registry installs this file as components/ui/guilloche.variants.ts.
 *
 * Pure maths, no DOM. Paths are computed once and kept, with relative
 * commands and few points so each drawing stays under about 40KB.
 */

/** Hairlines in the current colour, 0.6px however large the drawing is. */
export const guilloche_class =
  "fill-none stroke-current [stroke-width:0.6px] [&_*]:[vector-effect:non-scaling-stroke]";

/** A 4.6px line of repeated capitals between two 0.5px rules. Decoration only. */
export const microtext_class =
  "block overflow-hidden whitespace-nowrap border-y-[0.5px] border-current py-[1.5px] font-body text-[4.6px] leading-none font-semibold tracking-[0.28em] uppercase select-none";

/**
 * An officer header bar: Biru Dalam, 56px of controls with a microtext line
 * beneath. Add `data-surface="brand"` and a Microtext with
 * `brand_bar_microtext_class`.
 */
export const brand_bar_class =
  "bg-bg-brand text-txt-on-brand relative h-[66px] pb-[10px]";

export const brand_bar_microtext_class =
  "text-txt-on-brand/60 pointer-events-none absolute inset-x-3 bottom-px";

/** The solid mark's five bunga raya petals, on a 100 × 100 face. */
export const mark_petals_path =
  "M50 50L47.9 47.4L41.5 37.6L39.2 32.0L37.9 27.0L38.2 23.7L39.5 22.2L40.6 19.9L41.8 16.7L43.6 14.8L45.8 15.3L47.9 15.6L50.0 14.0L52.3 12.6L54.4 13.7L56.3 15.7L58.3 16.2L60.5 16.2L62.0 18.3L62.4 22.4L62.5 26.1L62.4 29.4L60.4 34.9L52.4 47.0ZM50 50L51.9 47.2L59.1 38.1L63.7 34.1L68.2 31.4L71.3 30.7L73.2 31.4L75.7 31.8L79.2 31.9L81.5 33.0L81.7 35.3L82.1 37.4L84.2 38.9L86.2 40.6L85.9 43.0L84.6 45.4L84.7 47.5L85.4 49.6L83.8 51.6L80.1 53.3L76.6 54.5L73.4 55.4L67.6 55.2L53.6 51.3ZM50 50L53.2 50.9L64.2 55.0L69.3 58.2L73.3 61.5L75.0 64.3L74.9 66.3L75.3 68.8L76.2 72.2L75.9 74.7L73.8 75.6L71.9 76.6L71.2 79.1L70.1 81.6L67.8 82.0L65.1 81.4L63.1 82.2L61.4 83.5L58.9 82.7L56.2 79.7L53.9 76.7L52.1 73.9L50.5 68.3L49.9 53.8ZM50 50L50.1 53.3L49.6 65.0L48.2 70.9L46.2 75.7L44.1 78.2L42.2 78.7L39.9 79.8L37.0 81.8L34.5 82.2L33.0 80.6L31.4 79.1L28.8 79.1L26.2 78.9L25.1 76.8L24.8 74.1L23.4 72.4L21.6 71.2L21.7 68.6L23.7 65.1L25.8 62.0L27.9 59.3L32.7 56.1L46.3 51.1ZM50 50L46.9 51.1L35.6 54.3L29.6 54.8L24.4 54.4L21.4 53.1L20.3 51.4L18.5 49.6L15.8 47.5L14.6 45.2L15.7 43.3L16.6 41.3L15.8 38.9L15.2 36.3L16.8 34.6L19.3 33.4L20.4 31.7L21.1 29.6L23.6 28.8L27.6 29.7L31.1 30.7L34.3 31.9L38.9 35.5L47.8 46.8Z";

type Point = [number, number];

const TAU = Math.PI * 2;

const memo = <T>(draw: (key: string) => T) => {
  const drawn = new Map<string, T>();
  return (key: string): T => {
    let value = drawn.get(key);
    if (value === undefined) drawn.set(key, (value = draw(key)));
    return value;
  };
};

/** `M x y` then relative line segments, rounded to `places` decimals. */
function line(points: Point[], places = 0, closed = false): string {
  const unit = 10 ** places;
  let d = "";
  let last: Point = [0, 0];
  points.forEach(([x, y], i) => {
    const next: Point = [Math.round(x * unit), Math.round(y * unit)];
    const dx = (next[0] - last[0]) / unit;
    const dy = (next[1] - last[1]) / unit;
    const pair = `${dx}${dy < 0 ? "" : " "}${dy}`;
    if (i === 0) d += `M${pair}`;
    else if (i === 1) d += `l${pair}`;
    else d += `${dx < 0 ? "" : " "}${pair}`;
    last = next;
  });
  return closed ? `${d}z` : d;
}

const sample = (count: number, at: (t: number) => Point) =>
  Array.from({ length: count + 1 }, (_, i) => at(i / count));

/** `count` closed curves `r = radius(t, k)` around the origin. */
function family(
  count: number,
  points: number,
  radius: (t: number, k: number) => number,
  places = 0,
): string {
  let d = "";
  for (let k = 0; k < count; k++) {
    d += line(
      sample(points, (u) => {
        const t = u * TAU;
        const r = radius(t, k);
        return [r * Math.cos(t), r * Math.sin(t)];
      }).slice(0, -1),
      places,
      true,
    );
  }
  return d;
}

/** The hem repeats every 36px, so it is drawn as one tile and tiled to any width. */
export const hem_period = 36;

/**
 * One repeat of the five-strand interlaced border, `height` px tall. It runs
 * 3px past each side of the tile, so the strands join without a seam.
 */
export const hemPath = (height = 12) => hem(String(height));
const hem = memo((height) => {
  const middle = Number(height) / 2;
  const swing = (4.6 * Number(height)) / 12;
  let d = "";
  for (let k = 0; k < 5; k++) {
    d += line(
      sample((hem_period + 6) / 3, (u) => {
        const x = u * (hem_period + 6) - 3;
        return [
          x,
          middle + swing * Math.sin((TAU * x) / hem_period + (k * TAU) / 5),
        ];
      }),
      1,
    );
  }
  return d;
});

/** The line field behind a note plate, on a 1600 × 640 box. */
export const fieldPaths = () => field("field");
const field = memo(() => {
  let d = "";
  for (let i = 0; i < 56; i++) {
    const y0 = -24 + i * 12.2;
    d += line(
      sample(100, (u) => {
        const x = u * 1600;
        const swell = 0.55 + 0.45 * Math.sin((TAU * x) / 1600 + 1.3);
        return [
          x,
          y0 +
            34 * Math.sin((TAU * x) / 560 + i * 0.125) * swell +
            9 * Math.sin((TAU * x) / 190 - i * 0.29),
        ];
      }),
    );
  }
  return d;
});

export type RosetteKind = "a" | "s";

interface Rosette {
  viewBox: string;
  d: string;
  /** Plain rings around and inside the woven bands. */
  rings: number[];
}

/** `a` is the large plate rosette, `s` the small corner one. */
export const rosettePaths = (kind: RosetteKind) => rosette(kind) as Rosette;
const rosette = memo((kind): Rosette => {
  if (kind === "s") {
    return {
      viewBox: "-100 -100 200 200",
      d:
        family(
          14,
          150,
          (t, k) => 80 + 11 * Math.sin(12 * t + (k * TAU) / 14),
          1,
        ) + family(10, 150, (t, k) => 38 + 26 * Math.cos(5 * t + k * 0.084), 1),
      rings: [94, 10],
    };
  }
  const heart = sample(420, (u) => {
    const t = u * 14 * Math.PI;
    return [
      0.62 * (65 * Math.cos(t) + 58 * Math.cos((65 / 35) * t)),
      0.62 * (65 * Math.sin(t) - 58 * Math.sin((65 / 35) * t)),
    ];
  });
  return {
    viewBox: "-500 -500 1000 1000",
    d:
      family(12, 192, (t, k) => 438 + 26 * Math.sin(24 * t + (k * TAU) / 12)) +
      family(
        8,
        240,
        (t, k) =>
          312 +
          46 * Math.sin(10 * t + (k * TAU) / 8) +
          8 * Math.sin(40 * t - (k * TAU) / 8),
      ) +
      family(
        8,
        180,
        (t, k) =>
          176 +
          64 * Math.cos(5 * t + k * 0.146) +
          10 * Math.cos(25 * t - k * 0.78),
      ) +
      line(heart),
    rings: [474, 468, 402, 396],
  };
});

/** One bunga raya petal (`index` 0–4) in polar form, from the centre out. */
export function petal(index: number, radius: number, scale = 1): string {
  const axis = ((-90 + 72 * index) * Math.PI) / 180;
  const edge = sample(36, (s) => {
    const u = -1 + 2 * s;
    const theta = axis + 0.663 * u;
    const r =
      radius *
      scale *
      (0.1 + 0.9 * Math.pow(1 - Math.pow(Math.abs(u), 2.6), 0.6)) *
      (1 + 0.035 * Math.sin(5 * Math.PI * u)) *
      (1 + 0.07 * u);
    return [r * Math.cos(theta), r * Math.sin(theta)];
  });
  return line([[0, 0], ...edge], radius < 200 ? 1 : 0, true);
}

const FIVE = [0, 1, 2, 3, 4];

/**
 * The engraved mark, on a -500 -500 1000 1000 box: the guilloché ring, five
 * petals cut in contour lines, and the staminal column.
 */
export const medallion = () => engraving("medallion");
const engraving = memo(() => ({
  ring: family(18, 220, (t, k) => 430 + 34 * Math.sin(30 * t + (k * TAU) / 18)),
  rings: [482, 472, 388, 380],
  inner: family(
    10,
    140,
    (t, k) => 300 + 40 * Math.cos(10 * t + (k * TAU) / 10),
  ),
  petals: FIVE.map((j) => ({
    outline: petal(j, 350),
    contours: Array.from({ length: 9 }, (_, c) =>
      petal(j, 350, 1 - (c + 1) * 0.095),
    ).join(""),
  })),
  stigmas: FIVE.map((j) => {
    const angle = ((-54 + 72 * j) * Math.PI) / 180;
    return {
      cx: Math.round(70 * Math.cos(angle)),
      cy: Math.round(70 * Math.sin(angle)),
    };
  }),
}));

/** The tonal bunga raya in the watermark window, on a -120 -120 240 240 box. */
export const watermarkPaths = () => watermark("watermark");
const watermark = memo(() => ({
  flower: FIVE.map((j) => petal(j, 100)).join(""),
  veins: FIVE.map((j) => petal(j, 100, 0.72) + petal(j, 100, 0.42)).join(""),
}));
