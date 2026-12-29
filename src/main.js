// Calligraphy Periscope - Complete 2D Ink-Stroke Simulation
import { STATES, createGameState } from "./gameState.js";
import { drawParchmentStudio } from "./studio.js";
import { createPlayer, clampPlayerToStudio, resolveWallCollisions, drawPlayer } from "./player.js";
import { createInputController } from "./input.js";
import { createDualBattery, updateDualBattery, hasBatteryPower } from "./battery.js";
import { drawPeriscopeCone } from "./periscope.js";
import { createCorridorNodes, updateCorridorNodes, allCorridorsSpotted, drawCorridorNodes } from "./corridors.js";
import { createSentries, updateSentries, checkSentryDetection, drawSentries } from "./sentries.js";
import { createInkSpills, updateInkSpills, checkInkSpillCollision, drawInkSpills } from "./inkSpills.js";
import { getLevelConfig } from "./levels.js";
import { drawHUD } from "./hud.js";
import { playSpottedSound, playAlarmSound, playVictorySound } from "./audio.js";
import { createParticleSystem, spawnDashParticle, updateParticles, drawParticles } from "./particles.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gameState = createGameState();
const input = createInputController(canvas);
let levelCfg = getLevelConfig(1);
let player = createPlayer(levelCfg.playerStart.x, levelCfg.playerStart.y);
let battery = createDualBattery();
let corridors = createCorridorNodes(levelCfg.corridors);
let sentries = createSentries(levelCfg.sentries);
let inkSpills = createInkSpills(levelCfg.inkSpills);
let particles = createParticleSystem();
let lastSpottedCount = 0;
let lastTime = 0;

function startGame(level = 1) {
  gameState.current = STATES.PLAYING;
  gameState.level = level;
  gameState.elapsedTime = 0;
  gameState.loseReason = "";
  levelCfg = getLevelConfig(level);
  player = createPlayer(levelCfg.playerStart.x, levelCfg.playerStart.y);
  battery = createDualBattery();
  corridors = createCorridorNodes(levelCfg.corridors);
  sentries = createSentries(levelCfg.sentries);
  inkSpills = createInkSpills(levelCfg.inkSpills);
  particles = createParticleSystem();
  lastSpottedCount = 0;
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
    if (player.isDashing) {
      spawnDashParticle(particles, player.x, player.y);
    }
    updateDualBattery(battery, player.isDashing, dt);
    updateParticles(particles, dt);
    const speed = player.isDashing ? player.dashSpeed : player.baseSpeed;
    player.x += dx * speed * dt;
    player.y += dy * speed * dt;
    resolveWallCollisions(player, levelCfg.walls);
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
      playAlarmSound();
      return;
    }
    if (checkInkSpillCollision(inkSpills, player, gameState.elapsedTime)) {
      gameState.current = STATES.GAME_OVER;
      gameState.loseReason = "Trapped in blotting ink spill!";
      playAlarmSound();
      return;
    }
    updateCorridorNodes(corridors, player, dt);
    const spottedNow = corridors.filter((c) => c.spotted).length;
    if (spottedNow > lastSpottedCount) {
      lastSpottedCount = spottedNow;
      playSpottedSound();
    }
    if (allCorridorsSpotted(corridors)) {
      playVictorySound();
      if (gameState.level === 1) {
        gameState.current = STATES.LEVEL_COMPLETE;
      } else {
        gameState.current = STATES.VICTORY;
      }
    }
  }
}

function render() {
  drawParchmentStudio(ctx, gameState.current === STATES.PLAYING ? levelCfg.walls : []);

  ctx.fillStyle = "#2b2118";
  ctx.textAlign = "center";

  if (gameState.current === STATES.MENU) {
    ctx.font = "bold 36px Georgia, serif";
    ctx.fillText("Calligraphy Periscope", canvas.width / 2, canvas.height / 2 - 55);
    ctx.font = "17px Georgia, serif";
    ctx.fillStyle = "#5c4938";
    ctx.fillText("Rotate your prism stalk to spot safe corridors past patrolling sentries.", canvas.width / 2, canvas.height / 2 - 15);
    ctx.fillText("Manage your dual-battery gauge during high-speed dashes before ink spills block the route.", canvas.width / 2, canvas.height / 2 + 12);
    ctx.font = "bold 18px Georgia, serif";
    ctx.fillStyle = "#2b2118";
    ctx.fillText("Press ENTER or SPACE to Begin", canvas.width / 2, canvas.height / 2 + 60);
  } else if (gameState.current === STATES.PLAYING) {
    drawInkSpills(ctx, inkSpills, gameState.elapsedTime);
    drawCorridorNodes(ctx, corridors);
    drawSentries(ctx, sentries);
    drawParticles(ctx, particles);
    drawPeriscopeCone(ctx, player);
    drawPlayer(ctx, player);
    drawHUD(ctx, gameState, levelCfg, battery, corridors, player);
  } else if (gameState.current === STATES.LEVEL_COMPLETE) {
    ctx.font = "bold 32px Georgia, serif";
    ctx.fillStyle = "#1e5b34";
    ctx.fillText("Level 1 Complete!", canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = "18px Georgia, serif";
    ctx.fillStyle = "#2b2118";
    ctx.fillText("Press ENTER or SPACE for Level 2: High-Pressure Finale", canvas.width / 2, canvas.height / 2 + 20);
  } else if (gameState.current === STATES.GAME_OVER) {
    ctx.font = "bold 32px Georgia, serif";
    ctx.fillStyle = "#8b1e1e";
    ctx.fillText(gameState.loseReason || "Ink Spill / Detected!", canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = "18px Georgia, serif";
    ctx.fillStyle = "#2b2118";
    ctx.fillText("Press R or ENTER to Instant Restart", canvas.width / 2, canvas.height / 2 + 20);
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
