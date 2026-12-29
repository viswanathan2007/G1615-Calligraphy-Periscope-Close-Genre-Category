// Calligraphy Periscope - Phase 1: Canvas & Scaffolding
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function drawPlaceholder() {
  ctx.fillStyle = "#f4ebd9";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#2b2118";
  ctx.lineWidth = 4;
  ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

  ctx.fillStyle = "#2b2118";
  ctx.font = "bold 28px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Calligraphy Periscope", canvas.width / 2, canvas.height / 2 - 12);

  ctx.font = "16px Georgia, serif";
  ctx.fillStyle = "#5c4938";
  ctx.fillText("Ink-Stroke Simulation — Initializing...", canvas.width / 2, canvas.height / 2 + 20);
}

drawPlaceholder();
