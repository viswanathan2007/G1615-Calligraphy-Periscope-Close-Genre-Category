// HUD & Telemetry rendering
import { drawDualBatteryHUD } from "./battery.js";

export function drawHUD(ctx, gameState, levelCfg, battery, corridors, player) {
  drawDualBatteryHUD(ctx, battery, 36, 28);

  const spottedCount = corridors.filter((c) => c.spotted).length;
  const deg = Math.round(((player.angle * 180) / Math.PI + 360) % 360);

  ctx.save();
  ctx.fillStyle = "#2b2118";
  ctx.textAlign = "center";
  ctx.font = "bold 17px Georgia, serif";
  ctx.fillText(levelCfg.name, ctx.canvas.width / 2, 30);

  ctx.font = "13px Georgia, serif";
  ctx.fillStyle = "#5c4938";
  ctx.fillText(levelCfg.subtitle, ctx.canvas.width / 2, 48);

  ctx.textAlign = "right";
  ctx.fillStyle = "#2b2118";
  ctx.font = "bold 14px Georgia, serif";
  ctx.fillText(
    `Corridors: ${spottedCount}/${corridors.length}  |  Prism: ${deg}°  |  ${gameState.elapsedTime.toFixed(1)}s`,
    ctx.canvas.width - 36,
    34
  );

  ctx.textAlign = "center";
  ctx.font = "13px Georgia, serif";
  ctx.fillStyle = "#5c4938";
  ctx.fillText(
    "WASD/Arrows: Move  •  Mouse or Q/E: Rotate Periscope  •  Shift/Space: Dash  •  R: Instant Restart",
    ctx.canvas.width / 2,
    ctx.canvas.height - 16
  );
  ctx.restore();
}
