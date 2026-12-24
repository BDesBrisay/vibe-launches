const golden = Math.PI * (3 - Math.sqrt(5));

/** Percent position for a rank: a spiral out from the core, so first place sits nearest the middle. */
export function sectorPosition(index, count) {
  const radius = 11 + 33 * Math.sqrt(index / Math.max(1, count - 1));
  const angle = index * golden - 0.9;
  // Rounded so the server and browser write the same style attribute.
  return { x: +(50 + Math.cos(angle) * radius).toFixed(2), y: +(50 + Math.sin(angle) * radius).toFixed(2) };
}

const colors = ['#ffb878', '#c69bc2', '#b2a4e4', '#df927c'];

export function drawSector(context, width, height, stars, active) {
  const at = (index) => {
    const { x, y } = sectorPosition(index, stars.length);
    return [(x / 100) * width, (y / 100) * height];
  };
  const [cx, cy] = [width / 2, height / 2];
  const size = Math.min(width, height);
  context.clearRect(0, 0, width, height);

  // Background stars from a fixed seed, so a repaint doesn't reshuffle the sky.
  let seed = 47;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 230; i += 1) {
    context.globalAlpha = 0.15 + random() * 0.6;
    context.fillStyle = i % 5 ? '#ffe9cf' : '#b2a4e4';
    context.beginPath();
    context.arc(random() * width, random() * height, 0.35 + random() ** 3 * 1.3, 0, 7);
    context.fill();
  }

  context.globalAlpha = 1;
  const core = context.createRadialGradient(cx, cy, 0, cx, cy, size * 0.3);
  core.addColorStop(0, '#ffcf9a70');
  core.addColorStop(0.3, '#c69bc22e');
  core.addColorStop(1, '#0000');
  context.fillStyle = core;
  context.fillRect(0, 0, width, height);

  context.lineWidth = 1;
  context.strokeStyle = '#705773';
  for (const ring of [0.11, 0.22, 0.33, 0.44, 0.48]) {
    context.beginPath();
    context.arc(cx, cy, size * ring, 0, 7);
    context.stroke();
  }
  for (let tick = 0; tick < 72; tick += 1) {
    const angle = (tick / 72) * Math.PI * 2;
    const inner = tick % 6 ? 0.465 : 0.11;
    context.globalAlpha = tick % 6 ? 1 : 0.45;
    context.beginPath();
    context.moveTo(cx + Math.cos(angle) * size * inner, cy + Math.sin(angle) * size * inner);
    context.lineTo(cx + Math.cos(angle) * size * 0.48, cy + Math.sin(angle) * size * 0.48);
    context.stroke();
  }

  stars.forEach((count, index) => {
    const [x, y] = at(index);
    const reach = size * (0.055 + Math.min(count, 25) * 0.012);
    const glow = context.createRadialGradient(x, y, 0, x, y, reach);
    glow.addColorStop(0, colors[index % colors.length] + 'b0');
    glow.addColorStop(1, colors[index % colors.length] + '00');
    context.globalAlpha = 1;
    context.fillStyle = glow;
    context.fillRect(x - reach, y - reach, reach * 2, reach * 2);
  });

  // Course from the core to the selected project.
  const [x, y] = at(active);
  context.strokeStyle = '#fff0cf';
  context.setLineDash([5, 5]);
  context.beginPath();
  context.moveTo(cx, cy);
  context.lineTo(x, y);
  context.stroke();
  context.setLineDash([]);
  context.lineWidth = 2;
  for (let side = 0; side < 4; side += 1) {
    context.beginPath();
    context.arc(x, y, 25, side * (Math.PI / 2) + 0.35, (side + 1) * (Math.PI / 2) - 0.35);
    context.stroke();
  }
}
