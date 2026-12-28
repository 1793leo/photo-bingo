// 像素風瀨戶內海背景：用低解析度畫布畫一次，再放大成大像素。深色模式是夜景。
const c = document.getElementById('scene'), g = c.getContext('2d');
const night = matchMedia('(prefers-color-scheme:dark)');

function draw() {
  const px = innerWidth < 700 ? 3 : 4;
  const W = c.width = Math.ceil(c.clientWidth / px), H = c.height = Math.ceil(c.clientHeight / px);
  const dark = night.matches, sea = Math.round(H * .7);
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const box = (x, y, w, h, color) => { g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  // 色帶之間用棋盤格過渡
  const bands = (top, bottom, colors) => {
    const h = (bottom - top) / colors.length;
    colors.forEach((color, i) => {
      const y = Math.round(top + i * h);
      box(0, y, W, h + 1, color);
      if (i) for (let r = 0; r < 2; r++) for (let x = r; x < W; x += 2) box(x, y - 1 - r * 2, 1, 1, color);
    });
  };

  bands(0, sea, dark ? ['#071a33', '#0a2442', '#0e3052', '#143e63', '#1c4e75'] : ['#5fb8e6', '#78c6ec', '#93d3f1', '#aee0f5', '#cbecf8']);
  if (dark) for (let i = 0; i < W * sea / 260; i++) box(rnd() * W, rnd() * sea * .85, 1, 1, rnd() < .3 ? '#fff' : '#7fa8cc');

  // 太陽／月亮
  const sx = Math.round(W * .84), sy = Math.round(H * .055) + 7, r = 7;
  for (let y = -r; y <= r; y++) {
    const w = Math.floor(Math.sqrt(r * r + r - y * y));
    box(sx - w, sy + y, w * 2 + 1, 1, dark ? '#f3efd2' : '#fff6c9');
  }

  // 雲
  const cloud = (x, y, s) => {
    const a = dark ? '#2b5478' : '#fff', b = dark ? '#21466a' : '#dff2fb';
    box(x + 4 * s, y, 6 * s, 2 * s, a); box(x + 2 * s, y + 2 * s, 13 * s, 2 * s, a);
    box(x, y + 4 * s, 18 * s, 2 * s, a); box(x + s, y + 6 * s, 16 * s, s, b);
  };
  for (let i = 0; i < Math.max(4, W / 45); i++) cloud(rnd() * W - 8, H * (.03 + rnd() * .5), rnd() < .4 ? 2 : 1);

  // 遠近兩層小島
  const island = (x, w, h, base, light) => {
    for (let i = 0; i < w; i++) {
      const t = i / (w - 1) * 2 - 1, y = Math.round(h * Math.pow(1 - t * t, .7) * (.86 + .14 * Math.sin(i * .35)));
      box(x + i, sea - y, 1, y, base);
      if (i < w * .45 && y > 2) box(x + i, sea - y, 1, Math.max(1, y * .3), light);
    }
  };
  const far = dark ? ['#1d4c6b', '#245878'] : ['#7fb6cf', '#92c5da'], near = dark ? ['#123b3f', '#1a4c4c'] : ['#3f8f6b', '#5cab7c'];
  for (let x = -20; x < W; x += 34 + rnd() * 30) island(x, 40 + rnd() * 34, 6 + rnd() * 9, ...far);
  for (let x = W * .02; x < W; x += 70 + rnd() * 60) island(x, 30 + rnd() * 26, 9 + rnd() * 9, ...near);

  // 海與波光
  bands(sea, H, dark ? ['#0f3d5c', '#0c3350', '#092a44', '#072239'] : ['#3a9fcb', '#2b8dbd', '#1f7cae', '#176b9c']);
  box(0, sea, W, 1, dark ? '#3b7797' : '#d6f1fa');
  for (let y = sea + 3; y < H; y += 3) {
    const k = (y - sea) / (H - sea);
    for (let x = rnd() * 20; x < W; x += 12 + rnd() * 26) box(x, y, 2 + rnd() * (2 + k * 6), 1, rnd() < .5 ? (dark ? '#1b5678' : '#6cc0e0') : (dark ? '#154a6b' : '#49a9d2'));
  }

  // 帆船
  const bx = Math.round(W * .1), by = Math.round(sea + (H - sea) * .32);
  for (let i = 0; i < 10; i++) { box(bx + 7 - i * .6, by - 12 + i, i * .6 + 1, 1, '#fff'); box(bx + 9, by - 11 + i, i * .5 + 1, 1, dark ? '#c9d8e4' : '#e4eef4'); }
  box(bx + 8, by - 13, 1, 13, '#5b3a22');
  box(bx, by, 17, 2, '#8a5a34'); box(bx + 2, by + 2, 13, 1, '#5b3a22'); box(bx - 1, by + 3, 20, 1, dark ? '#3b7797' : '#c9ecf7');
}

let size = '';
new ResizeObserver(() => { const now = c.clientWidth + 'x' + c.clientHeight; if (now !== size) { size = now; draw(); } }).observe(c);
night.addEventListener('change', draw);
draw();
