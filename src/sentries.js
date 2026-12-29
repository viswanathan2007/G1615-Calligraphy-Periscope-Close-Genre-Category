// Patrolling ink-brush sentries with patrol paths and vision cones
export function createSentries(configs) {
  return configs.map((cfg) => ({
    waypoints: cfg.waypoints,
    currentWp: 0,
    x: cfg.waypoints[0].x,
    y: cfg.waypoints[0].y,
    speed: cfg.speed || 95,
    radius: 14,
    angle: 0,
    visionRange: cfg.visionRange || 145,
    visionHalfAngle: cfg.visionHalfAngle || Math.PI / 6,
    alert: false,
  }));
}

export function updateSentries(sentries, dt) {
  for (const s of sentries) {
    if (s.waypoints.length < 2) continue;
    const target = s.waypoints[s.currentWp];
    const dx = target.x - s.x;
    const dy = target.y - s.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 4) {
      s.currentWp = (s.currentWp + 1) % s.waypoints.length;
    } else {
      s.angle = Math.atan2(dy, dx);
      s.x += (dx / dist) * s.speed * dt;
      s.y += (dy / dist) * s.speed * dt;
    }
  }
}

export function checkSentryDetection(sentries, player) {
  for (const s of sentries) {
    const dx = player.x - s.x;
    const dy = player.y - s.y;
    const dist = Math.hypot(dx, dy);

    // Direct body collision
    if (dist <= s.radius + player.radius - 2) {
      s.alert = true;
      return true;
    }

    // Vision cone detection
    if (dist <= s.visionRange) {
      const angleToPlayer = Math.atan2(dy, dx);
      let diff = angleToPlayer - s.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) <= s.visionHalfAngle) {
        s.alert = true;
        return true;
      }
    }
  }
  return false;
}

export function drawSentries(ctx, sentries) {
  for (const s of sentries) {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.angle);

    // Sentry vision cone
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, s.visionRange, -s.visionHalfAngle, s.visionHalfAngle);
    ctx.closePath();
    ctx.fillStyle = s.alert ? "rgba(183, 28, 28, 0.32)" : "rgba(139, 30, 30, 0.16)";
    ctx.fill();

    // Sentry body (ink-brush automaton)
    ctx.beginPath();
    ctx.arc(0, 0, s.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#5c1616";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#f4ebd9";
    ctx.stroke();

    // Brush nib pointer
    ctx.beginPath();
    ctx.moveTo(s.radius, 0);
    ctx.lineTo(s.radius + 9, -4);
    ctx.lineTo(s.radius + 9, 4);
    ctx.closePath();
    ctx.fillStyle = "#2b2118";
    ctx.fill();

    ctx.restore();
  }
}
