// Player ink-stroke periscope rig entity
import { STUDIO_BOUNDS } from "./studio.js";

export function createPlayer(x = 110, y = 318) {
  return {
    x,
    y,
    radius: 15,
    angle: 0, // periscope prism stalk angle in radians
    baseSpeed: 165,
    dashSpeed: 340,
    isDashing: false,
    vx: 0,
    vy: 0,
  };
}

export function clampPlayerToStudio(player) {
  const minX = STUDIO_BOUNDS.x + player.radius + 2;
  const maxX = STUDIO_BOUNDS.x + STUDIO_BOUNDS.width - player.radius - 2;
  const minY = STUDIO_BOUNDS.y + player.radius + 2;
  const maxY = STUDIO_BOUNDS.y + STUDIO_BOUNDS.height - player.radius - 2;

  player.x = Math.max(minX, Math.min(maxX, player.x));
  player.y = Math.max(minY, Math.min(maxY, player.y));
}

export function resolveWallCollisions(player, walls) {
  for (const w of walls) {
    const closestX = Math.max(w.x, Math.min(player.x, w.x + w.w));
    const closestY = Math.max(w.y, Math.min(player.y, w.y + w.h));
    const dx = player.x - closestX;
    const dy = player.y - closestY;
    const dist = Math.hypot(dx, dy);
    if (dist < player.radius && dist > 0) {
      const overlap = player.radius - dist;
      player.x += (dx / dist) * overlap;
      player.y += (dy / dist) * overlap;
    }
  }
}

export function drawPlayer(ctx, player) {
  ctx.save();
  ctx.translate(player.x, player.y);

  // Outer ink-stroke rig base
  ctx.beginPath();
  ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = player.isDashing ? "#c94a29" : "#2b2118";
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "#f4ebd9";
  ctx.stroke();

  // Rotating prism stalk
  ctx.rotate(player.angle);
  ctx.fillStyle = "#d4a359";
  ctx.strokeStyle = "#2b2118";
  ctx.lineWidth = 2;
  ctx.fillRect(4, -5, 18, 10);
  ctx.strokeRect(4, -5, 18, 10);

  // Prism lens tip
  ctx.beginPath();
  ctx.arc(22, 0, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#4ecdc4";
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}
