// Scroll parchment studio rendering: background, borders, grid, and ink-stroke walls
export const STUDIO_BOUNDS = {
  x: 36,
  y: 72,
  width: 888,
  height: 492,
};

export function drawParchmentStudio(ctx, walls = []) {
  const { width, height } = ctx.canvas;

  // Base parchment gradient
  const grad = ctx.createRadialGradient(
    width / 2,
    height / 2,
    80,
    width / 2,
    height / 2,
    width * 0.65
  );
  grad.addColorStop(0, "#f7efe0");
  grad.addColorStop(1, "#e6d5b8");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle calligraphy grid lines inside studio
  ctx.save();
  ctx.strokeStyle = "rgba(92, 73, 56, 0.12)";
  ctx.lineWidth = 1;
  const step = 48;
  for (let gx = STUDIO_BOUNDS.x; gx <= STUDIO_BOUNDS.x + STUDIO_BOUNDS.width; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, STUDIO_BOUNDS.y);
    ctx.lineTo(gx, STUDIO_BOUNDS.y + STUDIO_BOUNDS.height);
    ctx.stroke();
  }
  for (let gy = STUDIO_BOUNDS.y; gy <= STUDIO_BOUNDS.y + STUDIO_BOUNDS.height; gy += step) {
    ctx.beginPath();
    ctx.moveTo(STUDIO_BOUNDS.x, gy);
    ctx.lineTo(STUDIO_BOUNDS.x + STUDIO_BOUNDS.width, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Outer scroll wooden rollers (left & right decorative bars)
  ctx.fillStyle = "#4a3728";
  ctx.fillRect(10, 56, 14, height - 80);
  ctx.fillRect(width - 24, 56, 14, height - 80);
  ctx.fillStyle = "#2b2118";
  ctx.fillRect(8, 48, 18, 12);
  ctx.fillRect(8, height - 28, 18, 12);
  ctx.fillRect(width - 26, 48, 18, 12);
  ctx.fillRect(width - 26, height - 28, 18, 12);

  // Studio ink border
  ctx.strokeStyle = "#2b2118";
  ctx.lineWidth = 3;
  ctx.strokeRect(STUDIO_BOUNDS.x, STUDIO_BOUNDS.y, STUDIO_BOUNDS.width, STUDIO_BOUNDS.height);

  // Render studio partition walls (ink-stroke blocks)
  for (const w of walls) {
    ctx.fillStyle = "#2b2118";
    ctx.fillRect(w.x, w.y, w.w, w.h);
    ctx.strokeStyle = "#5c4938";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(w.x + 2, w.y + 2, w.w - 4, w.h - 4);
  }
}
