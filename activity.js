const chart = document.querySelector('#year-chart');
const week = document.querySelector('#chart-week');
const output = document.querySelector('#week-total');
const view = document.querySelector('#chart-view');
const weeks = 26;
const days = 7;
const activity = Array.from({ length: weeks }, (_, x) =>
  Array.from({ length: days }, (_, y) => {
    const spread = 0.89 + 0.45 * Math.sin(x / 2.3);
    return Math.max(0, Math.round(Math.sin(x * 4.2 + y * 17.03) * 5.25 * spread + 3.8 - y * 0.48));
  })
);
let flat = false;

function shape(ctx, fill, points) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}
function draw() {
  const ctx = chart.getContext('2d');
  const width = chart.width;
  const height = chart.height;
  const current = Number(week.value) - 1;
  const total = activity[current].reduce((sum, value) => sum + value, 0);
  output.textContent = 'Week ' + (current + 1) + ' · ' + total + ' contributions';
  ctx.clearRect(0, 0, width, height);
  for (let day = 0; day < days; day++) {
    for (let column = 0; column < weeks; column++) {
      const count = activity[column][day];
      const selected = column === current;
      if (flat) {
        const x = 34 + column * 31;
        const y = 26 + day * 43;
        ctx.fillStyle = count ? 'hsl(145 64% ' + (20 + count * 3) + '%)' : '#193a35';
        ctx.fillRect(x, y, 27, 37);
        if (selected) {
          ctx.strokeStyle = '#d9ff9c';
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 27, 37);
        }
        continue;
      }
      const x = 148 + column * 26 - day * 20;
      const y = 134 + column * 4 + day * 17;
      const lift = count * 9;
      const top = y - lift;
      const shade = selected ? 70 : 26 + count * 3;
      shape(ctx, count ? 'hsl(149 63% ' + shade + '%)' : '#2f5446', [
        [x, top],
        [x + 22, top + 4],
        [x + 8, top + 17],
        [x - 14, top + 13],
      ]);
      if (lift) {
        shape(ctx, 'hsl(155 58% ' + (shade - 14) + '%)', [
          [x - 14, top + 13],
          [x + 8, top + 17],
          [x + 8, y + 17],
          [x - 14, y + 13],
        ]);
        shape(ctx, 'hsl(155 59% ' + (shade - 22) + '%)', [
          [x + 22, top + 4],
          [x + 8, top + 17],
          [x + 8, y + 17],
          [x + 22, y + 4],
        ]);
      }
    }
  }
}
week.addEventListener('input', draw);
view.addEventListener('click', () => {
  flat = !flat;
  view.setAttribute('aria-pressed', String(flat));
  view.textContent = flat ? 'Switch to 3D' : 'Switch to heatmap';
  draw();
});
draw();
