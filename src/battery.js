// Dual-battery gauge system for high-speed dashes
export function createDualBattery() {
  return {
    primary: 100,   // 0..100
    secondary: 100, // 0..100
    drainRate: 55,  // units per second while dashing
    rechargeRate: 16, // units per second when not dashing
    depletedCooldown: 0,
  };
}

export function updateDualBattery(battery, isDashing, dt) {
  if (battery.depletedCooldown > 0) {
    battery.depletedCooldown = Math.max(0, battery.depletedCooldown - dt);
  }

  if (isDashing && hasBatteryPower(battery)) {
    let remainingDrain = battery.drainRate * dt;
    if (battery.primary > 0) {
      const used = Math.min(battery.primary, remainingDrain);
      battery.primary -= used;
      remainingDrain -= used;
    }
    if (remainingDrain > 0 && battery.secondary > 0) {
      const used = Math.min(battery.secondary, remainingDrain);
      battery.secondary -= used;
    }
    if (battery.primary <= 0 && battery.secondary <= 0) {
      battery.depletedCooldown = 1.2;
    }
  } else {
    // Recharge secondary first, then primary
    let recharge = battery.rechargeRate * dt;
    if (battery.secondary < 100) {
      const add = Math.min(100 - battery.secondary, recharge);
      battery.secondary += add;
      recharge -= add;
    }
    if (recharge > 0 && battery.primary < 100) {
      battery.primary = Math.min(100, battery.primary + recharge);
    }
  }
}

export function hasBatteryPower(battery) {
  return battery.depletedCooldown <= 0 && (battery.primary > 0 || battery.secondary > 0);
}

export function drawDualBatteryHUD(ctx, battery, x = 40, y = 24) {
  ctx.save();
  ctx.fillStyle = "#2b2118";
  ctx.font = "bold 12px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("DUAL BATTERY", x, y - 4);

  const cellW = 86;
  const cellH = 14;
  const gap = 8;

  // Primary Cell
  drawCell(ctx, x, y, cellW, cellH, battery.primary, "#2e7d32");
  // Secondary Cell
  drawCell(ctx, x + cellW + gap, y, cellW, cellH, battery.secondary, "#d4a359");

  ctx.restore();
}

function drawCell(ctx, x, y, w, h, value, color) {
  ctx.fillStyle = "#dfd0b8";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = value < 25 ? "#b71c1c" : color;
  ctx.fillRect(x + 2, y + 2, ((w - 4) * Math.max(0, Math.min(100, value))) / 100, h - 4);
  ctx.strokeStyle = "#2b2118";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}
