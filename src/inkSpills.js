// Blotting ink spills: cycling and moving ink hazards
export function createInkSpills(configs) {
  return configs.map((cfg) => ({
    x: cfg.x,
    y: cfg.y,
    vx: cfg.vx || 0,
    vy: cfg.vy || 0,
    minRadius: cfg.minRadius || 18,
    maxRadius: cfg.maxRadius || 48,
    radius: cfg.minRadius || 18,
    phase: cfg.phase || 0,
    cycleSpeed: cfg.cycleSpeed || 1.4,
    activeDelay: cfg.activeDelay || 0,
  }));
}

export function updateInkSpills(spills, elapsedTime, dt) {
  for (const spill of spills) {
    if (elapsedTime < spill.activeDelay) continue;
    spill.phase += spill.cycleSpeed * dt;
    const t = (Math.sin(spill.phase) + 1) / 2;
    spill.radius = spill.minRadius + (spill.maxRadius - spill.minRadius) * t;

    spill.x += spill.vx * dt;
    spill.y += spill.vy * dt;
    if (spill.x < 70 || spill.x > 890) spill.vx *= -1;
    if (spill.y < 100 || spill.y > 530) spill.vy *= -1;
  }
}

export function checkInkSpillCollision(spills, player, elapsedTime) {
  for (const spill of spills) {
    if (elapsedTime < spill.activeDelay) continue;
    const dist = Math.hypot(player.x - spill.x, player.y - spill.y);
    if (dist <= spill.radius + player.radius - 4) {
      return true;
    }
  }
  return false;
}

export function drawInkSpills(ctx, spills, elapsedTime) {
  for (const spill of spills) {
    const active = elapsedTime >= spill.activeDelay;
    ctx.save();
    ctx.translate(spill.x, spill.y);

    ctx.beginPath();
    ctx.arc(0, 0, active ? spill.radius : spill.minRadius, 0, Math.PI * 2);
    ctx.fillStyle = active ? "rgba(20, 16, 14, 0.85)" : "rgba(20, 16, 14, 0.18)";
    ctx.fill();

    if (active) {
      ctx.strokeStyle = "#4a3728";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }
}
