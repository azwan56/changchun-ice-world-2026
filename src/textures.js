import * as THREE from 'three';

/**
 * Generates a tileable procedural ice-brick albedo & bump texture pair
 * resembling carved Songhua / Lianhua river ice blocks with frost seams and internal fractures.
 */
export function createIceBlockTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  // Base icy translucent blue-white tint
  const grad = cCtx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#dff5ff');
  grad.addColorStop(0.5, '#c4ebff');
  grad.addColorStop(1, '#e6f8ff');
  cCtx.fillStyle = grad;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle internal frozen air bubbles & crystalline streaks
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 1 + Math.random() * 6;
    const alpha = 0.04 + Math.random() * 0.1;
    cCtx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    const bv = Math.floor(110 + Math.random() * 45);
    bCtx.fillStyle = `rgba(${bv}, ${bv}, ${bv}, 0.25)`;
    bCtx.beginPath();
    bCtx.arc(x, y, r * 1.1, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Subtle crystalline micro-fractures inside blocks
  cCtx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  bCtx.strokeStyle = 'rgba(215, 215, 215, 0.35)';
  cCtx.lineWidth = 1;
  bCtx.lineWidth = 1.2;
  for (let i = 0; i < 65; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const len = 12 + Math.random() * 42;
    const ang = Math.random() * Math.PI * 2;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    cCtx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    bCtx.stroke();
  }

  // Ice brick mortar seams (running bond masonry)
  const rows = 8;
  const cols = 4;
  const rowH = size / rows;
  const colW = size / cols;

  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    // Horizontal frost seam
    cCtx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    cCtx.fillRect(0, y, size, 2.5);
    cCtx.fillStyle = 'rgba(130, 195, 235, 0.25)';
    cCtx.fillRect(0, y + 2.5, size, 2);

    bCtx.fillStyle = '#282828';
    bCtx.fillRect(0, y, size, 3);
    bCtx.fillStyle = '#d0d0d0';
    bCtx.fillRect(0, y + 3, size, 2);

    const offset = (r % 2) * (colW * 0.5);
    for (let c = 0; c <= cols; c++) {
      const x = (c * colW + offset) % size;
      cCtx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      cCtx.fillRect(x, y, 2.5, rowH);

      bCtx.fillStyle = '#2a2a2a';
      bCtx.fillRect(x, y, 3, rowH);
    }
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { colorMap, bumpMap };
}

/**
 * Generates a subtle sparkling snow surface bump texture.
 */
export function createSnowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  // Soft snow drifts
  for (let i = 0; i < 160; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 10 + Math.random() * 26;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    const bright = Math.random() > 0.5 ? 160 : 95;
    g.addColorStop(0, `rgba(${bright}, ${bright}, ${bright}, 0.25)`);
    g.addColorStop(1, 'rgba(128, 128, 128, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine ice crystal glints
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = 165 + Math.floor(Math.random() * 90);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(26, 26);
  return tex;
}

/**
 * Generates a soft circular glow sprite texture for snow particles, fireworks, and light halos.
 */
export function createGlowSpriteTexture(innerColor = '#ffffff', midColor = 'rgba(200,235,255,0.45)') {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;

  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.28, midColor);
  grad.addColorStop(0.65, 'rgba(140, 210, 255, 0.12)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a crisp 6-point snowflake particle sprite texture.
 */
export function createSnowflakeTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  const g = ctx.createRadialGradient(c, c, 0, c, c, c * 0.85);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.45, 'rgba(220,244,255,0.6)');
  g.addColorStop(1, 'rgba(220,244,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(c, c);
    ctx.lineTo(c + Math.cos(a) * 18, c + Math.sin(a) * 18);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
