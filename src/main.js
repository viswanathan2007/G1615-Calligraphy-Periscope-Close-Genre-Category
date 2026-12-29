// Calligraphy Periscope - Phase 6: Dual-Battery Gauge System
import { STATES, createGameState } from "./gameState.js";
import { drawParchmentStudio } from "./studio.js";
import { createPlayer, clampPlayerToStudio, drawPlayer } from "./player.js";
import { createInputController } from "./input.js";
import { createDualBattery, updateDualBattery, hasBatteryPower, drawDualBatteryHUD } from "./battery.js";
import { drawPeriscopeCone } from "./periscope.js";
import { createCorridorNodes, updateCorridorNodes, allCorridorsSpotted, drawCorridorNodes } from "./corridors.js";
import { createSentries, updateSentries, checkSentryDetection, drawSentries } from "./sentries.js";
import { createInkSpills, updateInkSpills, checkInkSpillCollision, drawInkSpills } from "./inkSpills.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gameState = createGameState();
const input = createInputController(canvas);
let player = createPlayer();
let battery = createDualBattery();
let corridors = createCorridorNodes([
  { x: 300, y: 180 },
  { x: 540, y: 420 },
  { x: 780, y: 260 },
]);
let sentries = createSentries([
  { waypoints: [{ x: 380, y: 140 }, { x: 380, y: 480 }], speed: 95 },
  { waypoints: [{ x: 660, y: 480 }, { x: 660, y: 140 }], speed: 110 },
]);
let inkSpills = createInkSpills([
  { x: 480, y: 260, minRadius: 16, maxRadius: 44, activeDelay: 4 },
]);
let lastTime = 0;

function startGame(level = 1) {
  gameState.current = STATES.PLAYING;
  gameState.level = level;
  gameState.elapsedTime = 0;
  gameState.loseReason = "";
  player = createPlayer();
  battery = createDualBattery();
  corridors = createCorridorNodes([
    { x: 300, y: 180 },
    { x: 540, y: 420 },
    { x: 780, y: 260 },
  ]);
  sentries = createSentries([
    { waypoints: [{ x: 380, y: 140 }, { x: 380, y: 480 }], speed: 95 },
    { waypoints: [{ x: 660, y: 480 }, { x: 660, y: 140 }], speed: 110 },
  ]);
  inkSpills = createInkSpills([
    { x: 480, y: 260, minRadius: 16, maxRadius: 44, activeDelay: 4 },
  ]);
}

function restartLevel() {
  startGame(gameState.level);
}

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key === "r") {
    restartLevel();
  } else if (key === "enter" || key === " ") {
    if (gameState.current === STATES.MENU) {
      startGame(1);
    } else if (gameState.current === STATES.LEVEL_COMPLETE) {
      startGame(2);
    } else if (gameState.current === STATES.GAME_OVER || gameState.current === STATES.VICTORY) {
      startGame(1);
    }
  }
});

function update(dt) {
  if (gameState.current === STATES.PLAYING) {
    gameState.elapsedTime += dt;

    const { dx, dy } = input.getMoveVector();
    const wantsDash = input.isDashPressed() && (dx !== 0 || dy !== 0);
    player.isDashing = wantsDash && hasBatteryPower(battery);
    updateDualBattery(battery, player.isDashing, dt);
    const speed = player.isDashing ? player.dashSpeed : player.baseSpeed;
    player.x += dx * speed * dt;
    player.y += dy * speed * dt;
    clampPlayerToStudio(player);

    const rotDelta = input.getRotateDelta();
    if (rotDelta !== 0) {
      player.angle += rotDelta * 3.2 * dt;
      input.getMouse().active = false;
    } else if (input.getMouse().active) {
      const m = input.getMouse();
      player.angle = Math.atan2(m.y - player.y, m.x - player.x);
    }

    updateSentries(sentries, dt);
    updateInkSpills(inkSpills, gameState.elapsedTime, dt);
    if (checkSentryDetection(sentries, player)) {
      gameState.current = STATES.GAME_OVER;
      gameState.loseReason = "Detected by patrolling sentry!";
      return;
    }
    if (checkInkSpillCollision(inkSpills, player, gameState.elapsedTime)) {
      gameState.current = STATES.GAME_OVER;
      gameState.loseReason = "Trapped in blotting ink spill!";
      return;
    }
    updateCorridorNodes(corridors, player, dt);
    if (allCorridorsSpotted(corridors)) {
      gameState.current = STATES.VICTORY;
    }
  }
}

function render() {
  drawParchmentStudio(ctx, []);

  ctx.fillStyle = "#2b2118";
  ctx.textAlign = "center";

  if (gameState.current === STATES.MENU) {
    ctx.font = "bold 32px Georgia, serif";
    ctx.fillText("Calligraphy Periscope", canvas.width / 2, canvas.height / 2 - 30);
    ctx.font = "18px Georgia, serif";
    ctx.fillStyle = "#5c4938";
    ctx.fillText("Press ENTER or SPACE to Begin", canvas.width / 2, canvas.height / 2 + 15);
  } else if (gameState.current === STATES.PLAYING) {
    drawInkSpills(ctx, inkSpills, gameState.elapsedTime);
    drawCorridorNodes(ctx, corridors);
    drawSentries(ctx, sentries);
    drawPeriscopeCone(ctx, player);
    drawPlayer(ctx, player);
    drawDualBatteryHUD(ctx, battery, 36, 28);
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText(`Level ${gameState.level} — Time: ${gameState.elapsedTime.toFixed(1)}s`, canvas.width / 2, 56);
    ctx.font = "15px Georgia, serif";
    ctx.fillStyle = "#5c4938";
    ctx.fillText("Press R for Instant Restart", canvas.width / 2, canvas.height - 32);
  } else if (gameState.current === STATES.GAME_OVER) {
    ctx.font = "bold 32px Georgia, serif";
    ctx.fillStyle = "#8b1e1e";
    ctx.fillText("Ink Spill / Detected!", canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = "18px Georgia, serif";
    ctx.fillStyle = "#2b2118";
    ctx.fillText("Press R or ENTER to Restart", canvas.width / 2, canvas.height / 2 + 20);
  } else if (gameState.current === STATES.VICTORY) {
    ctx.font = "bold 32px Georgia, serif";
    ctx.fillStyle = "#1e5b34";
    ctx.fillText("All Corridors Spotted!", canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = "18px Georgia, serif";
    ctx.fillStyle = "#2b2118";
    ctx.fillText("Press ENTER to Play Again", canvas.width / 2, canvas.height / 2 + 20);
  }
}

function gameLoop(timestamp) {
  const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
  lastTime = timestamp;

  update(dt);
  render();
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame((ts) => {
  lastTime = ts;
  requestAnimationFrame(gameLoop);
});
