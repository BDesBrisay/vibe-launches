// Landscape renderer adapted from Bryce DesBrisay’s Nocturne Atlas.
// https://github.com/BDesBrisay/nocturne-atlas/blob/main/index.html
const scenes = [
  {
    title: ['Desert', 'Moonrise'],
    place: 'High desert',
    tag: 'Wind & low strings',
    desc: 'Warm wind drifts through a canyon of sleeping stone.',
    note: 'The moon clears the rim just as the last heat leaves the rock. A low string hums beneath the wind. Along the ridge, the saguaros cast shadows long enough to touch.',
    sky: ['#141827', '#514052', '#b46d67', '#edab77'],
    land: ['#ac756d', '#8b5455', '#703e43', '#442d38', '#27222e', '#151923'],
    moon: '#f3c795',
    seed: 726,
    root: 146.83,
    tones: [0, 3, 5, 7, 10],
  },
  {
    title: ['Polar', 'Veil'],
    place: 'Arctic coast',
    tag: 'Air & glass bells',
    desc: 'Ribbons of green unfold above a silent shelf of ice.',
    note: 'A seam of green appears in the north. It folds back on itself, and for a moment the ice has a second sky beneath it. A glass bell rings once across the inlet.',
    sky: ['#0a1826', '#173d46', '#357370', '#9bb6a2'],
    land: ['#83a5a6', '#659195', '#487879', '#30545f', '#203c4a', '#152633'],
    moon: '#dbdfbb',
    seed: 82,
    root: 196,
    tones: [0, 2, 7, 9, 14],
  },
  {
    title: ['Blue', 'Hollow'],
    place: 'Alpine lake',
    tag: 'Water & soft reeds',
    desc: 'Beyond the pines, a still lake holds the last blue light.',
    note: 'Water laps at the black roots of the pines. Across the hollow a single reed catches the wind, then another, until the hillside sounds like a slow breath.',
    sky: ['#121a33', '#3d476d', '#7b7798', '#b29bb0'],
    land: ['#888aa7', '#696d90', '#545878', '#404660', '#2a354f', '#192638'],
    moon: '#e2d8cc',
    seed: 387,
    root: 130.81,
    tones: [0, 5, 7, 10, 12],
  },
];
function random(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function mix(a, b, t) {
  const c = [1, 3, 5].map((i) =>
    Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
  );
  return 'rgb(' + c.join(',') + ')';
}
function path(g, pts, fill, stroke) {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  if (fill) {
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  }
  if (stroke) {
    g.strokeStyle = stroke;
    g.stroke();
  }
}
const starPos = [
  [0.57, 0.22],
  [0.63, 0.135],
  [0.684, 0.205],
  [0.736, 0.14],
  [0.783, 0.177],
];
function constellation(w, h, small) {
  return starPos.map(([x, y]) => [
    w * (small ? 0.32 + (x - 0.57) * 2.6 : x),
    h * (small ? 0.13 + (y - 0.135) * 1.7 : y),
  ]);
}
function paintLandscape(canvas, idx, thumb = false) {
  const s = scenes[idx],
    box = canvas.getBoundingClientRect(),
    w = Math.round(box.width),
    h = Math.round(box.height);
  if (!w || !h) return;
  const d = Math.min(devicePixelRatio || 1, 1.75);
  canvas.width = w * d;
  canvas.height = h * d;
  const g = canvas.getContext('2d');
  g.scale(d, d);
  const rand = random(s.seed),
    small = w < 660 && !thumb;
  let grad = g.createLinearGradient(0, 0, 0, h);
  s.sky.forEach((c, i) => grad.addColorStop([0, 0.34, 0.67, 0.92][i], c));
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  const xx = thumb ? 0.72 * w : (small ? 0.76 : 0.746) * w,
    yy = (thumb ? 0.34 : small ? 0.245 : 0.35) * h;
  if (idx === 1) {
    g.save();
    g.globalCompositeOperation = 'screen';
    for (let j = 0; j < 2; j++) {
      for (let x = 0; x < w; x += 2) {
        let u = x / w,
          y = h * (0.22 + 0.07 * Math.sin(7 * u + j) + 0.05 * Math.cos(13 * u + j) + j * 0.1);
        const l = h * (0.16 + 0.06 * Math.sin(u * 29 + j));
        let a = g.createLinearGradient(0, y - l, 0, y);
        a.addColorStop(0, '#69f4b000');
        a.addColorStop(0.7, '#5fe9ab16');
        a.addColorStop(1, '#87fbc846');
        g.fillStyle = a;
        g.fillRect(x, y - l, 2.4, l);
      }
    }
    g.restore();
  }
  for (let i = 0; i < (w * h) / 440; i++) {
    const x = rand() * w,
      y = Math.pow(rand(), 1.4) * h * 0.75,
      r = (rand() * 0.75 + 0.22) * (thumb ? 0.68 : 1);
    g.fillStyle = 'rgba(255,240,213,' + (0.15 + rand() * 0.6) * (1 - y / h) + ')';
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  }
  const r =
    idx === 0
      ? Math.min(w * (thumb ? 0.105 : 0.15), h * (thumb ? 0.27 : 0.199))
      : Math.min(w * 0.09, h * (idx === 1 ? 0.08 : 0.115));
  const halo = g.createRadialGradient(xx, yy, r * 0.97, xx, yy, r * 2.1);
  halo.addColorStop(0, '#ffc78d30');
  halo.addColorStop(0.4, '#ffc78d0d');
  halo.addColorStop(1, '#ffc78d00');
  g.fillStyle = halo;
  g.fillRect(xx - r * 2.1, yy - r * 2.1, r * 4.2, r * 4.2);
  g.save();
  g.beginPath();
  g.arc(xx, yy, r, 0, Math.PI * 2);
  g.clip();
  grad = g.createLinearGradient(xx - r, yy - r, xx + r, yy + r);
  grad.addColorStop(0, '#fff2cf');
  grad.addColorStop(0.48, s.moon);
  grad.addColorStop(1, idx === 0 ? '#d18a68' : '#a8b0bb');
  g.fillStyle = grad;
  g.fillRect(xx - r, yy - r, 2 * r, 2 * r);
  // Stippled lunar maria, with broken arcs of light along the crater rims.
  for (let i = 0; i < 68; i++) {
    let x = xx + (rand() * 2 - 1) * r,
      y = yy + (rand() * 2 - 1) * r,
      size = r * (0.02 + rand() ** 3 * 0.22);
    g.save();
    g.translate(x, y);
    g.rotate(rand() * 4);
    g.scale(0.6 + rand() * 0.6, 1);
    g.fillStyle = 'rgba(139,91,84,' + (0.035 + rand() * 0.11) + ')';
    g.beginPath();
    g.arc(0, 0, size, 0, 7);
    g.fill();
    g.strokeStyle = '#fff4d22b';
    g.lineWidth = Math.max(0.4, r / 85);
    g.beginPath();
    g.arc(0, 0, size, 0.5, 2.9);
    g.stroke();
    g.restore();
  }
  for (let i = 0; i < r * r * 1.1; i++) {
    let x = rand() * 2 - 1,
      y = rand() * 2 - 1;
    let sea =
      Math.sin(8 * x + 3 * Math.cos(5 * y)) + Math.sin(9 * y + 3 * x) + 0.7 * Math.cos(14 * x - 5 * y);
    g.fillStyle = sea > 0.65 ? '#865b5647' : '#ffe2b578';
    g.fillRect(xx + x * r, yy + y * r, 0.5 + rand() * 1.3, 0.4 + rand() * 0.9);
  }
  g.restore();
  if (!thumb) {
    const pts = constellation(w, h, small);
    g.save();
    g.setLineDash([2, 4]);
    g.lineWidth = 0.8;
    path(g, pts, null, '#e7ceaf80');
    g.restore();
  }
  function ridge(points, base, amp, rough) {
    return points.map((v, i) => [
      (i * w) / (points.length - 1),
      h * (base - v * amp) + (rand() - 0.5) * rough,
    ]);
  }
  const mesas = [
    0, 0.05, 0.1, 0.11, 0.2, 0.19, 0.22, 0.63, 0.64, 0.68, 0.65, 0.35, 0.28, 0.23, 0.24, 0.39, 0.42,
    0.45, 0.65, 0.67, 0.65, 0.85, 0.88, 0.87, 0.54, 0.52, 0.26, 0.22, 0.25, 0.31, 0.33, 0.65, 0.68, 0.72,
    0.7, 0.72, 0.42, 0.38, 0.32, 0.45, 0.48,
  ];
  function layer(pts, col, level) {
    path(g, [[0, h], ...pts, [w, h]], col);
    for (let i = 1; i < pts.length; i++) {
      let [x, y] = pts[i - 1],
        [x2, y2] = pts[i];
      const drop = h * (0.05 + rand() * 0.13);
      path(
        g,
        [
          [x, y],
          [x2, y2],
          [x2 + (rand() - 0.7) * w * 0.045, y2 + drop],
          [x + (rand() - 0.8) * w * 0.025, y + drop * 0.65],
        ],
        y2 < y ? mix(col, '#ffcfac', 0.04 + rand() * 0.1) : mix(col, '#21162c', 0.03 + rand() * 0.14)
      );
    }
    if (idx === 0) {
      for (let j = 0; j < pts.length * 4; j++) {
        const i = Math.floor(rand() * (pts.length - 1)),
          t = rand(),
          x = pts[i][0] * (1 - t) + pts[i + 1][0] * t,
          y = pts[i][1] * (1 - t) + pts[i + 1][1] * t;
        g.strokeStyle = j % 3 ? '#3c26341c' : '#ffd7a41c';
        g.lineWidth = 0.65 + rand();
        g.beginPath();
        g.moveTo(x, y + rand() * 4);
        g.lineTo(x + (rand() - 0.5) * w * 0.012, y + h * (0.012 + rand() * 0.11));
        g.stroke();
      }
    }
  }
  for (let l = 0; l < 5; l++) {
    let n = idx === 0 ? mesas.length : 36,
      pts = [];
    for (let i = 0; i < n; i++) {
      let f = i / (n - 1);
      let v =
        idx === 0
          ? mesas[(i + 6 * l) % n] * (0.65 + 0.28 * Math.sin(i * 0.13 + l)) +
            0.13 * Math.sin(i * 0.45 + l)
          : Math.abs(Math.sin(i * 0.21 + 1.1 * l) * Math.cos(i * 0.35 + 0.7 * l)) *
            (0.62 + rand() * 0.55);
      pts.push(v);
    }
    let base = idx === 0 ? 0.57 + l * 0.095 : 0.63 + l * 0.073,
      amp = idx === 0 ? 0.175 : 0.245;
    if (idx === 0 && l > 2) {
      amp *= 0.72;
    }
    let p = ridge(pts, base, amp, h * 0.012);
    if (idx === 0 && l === 2) {
      const profile = [
        [0, 0.72],
        [0.09, 0.69],
        [0.21, 0.65],
        [0.29, 0.68],
        [0.37, 0.73],
        [0.45, 0.7],
        [0.54, 0.66],
        [0.602, 0.62],
        [0.626, 0.575],
        [0.635, 0.51],
        [0.647, 0.505],
        [0.651, 0.449],
        [0.666, 0.448],
        [0.668, 0.486],
        [0.704, 0.487],
        [0.709, 0.521],
        [0.725, 0.536],
        [0.729, 0.577],
        [0.751, 0.612],
        [0.785, 0.65],
        [0.826, 0.66],
        [0.87, 0.645],
        [0.895, 0.6],
        [0.903, 0.55],
        [0.94, 0.536],
        [0.95, 0.5],
        [1, 0.49],
      ];
      p = profile.map(([x, y]) => [x * w, y * h]);
    }
    layer(p, s.land[l], l);
    if (idx !== 0 && l === 2) {
      let line = h * 0.765;
      const water = g.createLinearGradient(0, line, 0, h);
      water.addColorStop(0, s.land[1]);
      water.addColorStop(1, s.land[4]);
      g.fillStyle = water;
      g.fillRect(0, line, w, h - line);
      for (let k = 0; k < w / 2; k++) {
        const x = rand() * w,
          y = line + rand() * (h - line);
        g.fillStyle = rand() > 0.4 ? '#e0ddcb32' : '#25384a49';
        g.fillRect(x, y, 1 + rand() * w * 0.035, 0.6);
      }
    }
  }
  // The near ridge carries the silhouettes of the habitat.
  function ground(x) {
    return h * (0.97 - 0.055 * Math.sin((x / w) * 7 + 0.1) - 0.045 * Math.cos((x / w) * 13));
  }
  let rim = [];
  for (let i = 0; i <= 100; i++) {
    let x = (w * i) / 100;
    rim.push([x, ground(x) - rand() * h * 0.007]);
  }
  path(g, [[0, h], ...rim, [w, h]], s.land[5]);
  function cactus(x, y, H) {
    g.save();
    g.translate(x, y);
    g.scale(H, H);
    g.strokeStyle = s.land[5];
    g.lineCap = 'round';
    g.lineWidth = 0.106;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0.006, -0.95);
    g.stroke();
    for (let side of [-1, 1]) {
      let height = side === 1 ? 0.65 : 0.5;
      g.lineWidth = 0.064;
      g.beginPath();
      g.moveTo(0, -height + 0.18);
      g.quadraticCurveTo(side * 0.19, -height + 0.16, side * 0.18, -height);
      g.lineTo(side * 0.18, -height - 0.14);
      g.stroke();
    }
    g.restore();
  }
  function pine(x, y, H) {
    g.fillStyle = s.land[5];
    g.fillRect(x - H * 0.024, y - H, H * 0.048, H);
    for (let k = 0; k < 6; k++) {
      let cy = y - H + H * k * 0.13,
        bw = H * (0.055 + 0.021 * k);
      path(
        g,
        [
          [x, cy],
          [x + bw, cy + H * 0.32],
          [x, cy + H * 0.27],
          [x - bw, cy + H * 0.32],
        ],
        s.land[5]
      );
    }
  }
  if (idx === 0) {
    for (const [f, z] of [
      [0.055, 0.085],
      [0.15, 0.044],
      [0.87, 0.078],
      [0.908, 0.216],
      [0.948, 0.09],
      [0.981, 0.044],
    ]) {
      cactus(f * w, ground(f * w) + 2, h * z);
    }
  } else if (idx === 2) {
    for (let i = 0; i < 110; i++) {
      let x = rand() * w;
      if (x < w * 0.25 || x > w * 0.64) pine(x, ground(x) + 2, h * (0.035 + rand() ** 2 * 0.19));
    }
  }
  // Fine print grain gives the whole frame a shared paper surface.
  const grain = document.createElement('canvas');
  grain.width = grain.height = 142;
  const ng = grain.getContext('2d'),
    pixels = ng.createImageData(142, 142);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const n = rand() > 0.5 ? 255 : 0;
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = n;
    pixels.data[i + 3] = Math.floor(rand() * 24);
  }
  ng.putImageData(pixels, 0, 0);
  g.fillStyle = g.createPattern(grain, 'repeat');
  g.fillRect(0, 0, w, h);
}

const art = document.querySelector('.night-art');
const selectors = Array.from(document.querySelectorAll('[data-night]'));
let current = 0;
function paintPreview() {
  paintLandscape(art, current);
}
for (const button of selectors) {
  button.addEventListener('click', () => {
    current = Number(button.dataset.night);
    for (const option of selectors) option.setAttribute('aria-pressed', String(option === button));
    paintPreview();
  });
}
new ResizeObserver(paintPreview).observe(art);
