// Ink-stroke periscope vision cone & prism stalk alignment
export const PERISCOPE_RANGE = 230;
export const PERISCOPE_HALF_ANGLE = Math.PI / 7; // ~25.7 degrees half-cone

export function isPointInPeriscopeCone(player, tx, ty) {
  const dx = tx - player.x;
  const dy = ty - player.y;
  const dist = Math.hypot(dx, dy);
  if (dist > PERISCOPE_RANGE) return false;

  const angleToTarget = Math.atan2(dy, dx);
  let diff = angleToTarget - player.angle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;

  return Math.abs(diff) <= PERISCOPE_HALF_ANGLE;
}

export function drawPeriscopeCone(ctx, player) {
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(player.angle);

  const grad = ctx.createRadialGradient(0, 0, 12, 0, 0, PERISCOPE_RANGE);
  grad.addColorStop(0, "rgba(78, 205, 196, 0.36)");
  grad.addColorStop(1, "rgba(78, 205, 196, 0.04)");

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, PERISCOPE_RANGE, -PERISCOPE_HALF_ANGLE, PERISCOPE_HALF_ANGLE);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = "rgba(43, 33, 24, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 4]);
  ctx.stroke();

  ctx.restore();
}
