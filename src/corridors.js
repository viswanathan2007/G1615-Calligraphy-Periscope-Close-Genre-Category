// Safe corridor nodes & waypoint scanning progression
import { isPointInPeriscopeCone } from "./periscope.js";

export function createCorridorNodes(positions) {
  return positions.map((pos, idx) => ({
    id: idx + 1,
    x: pos.x,
    y: pos.y,
    radius: 18,
    scanProgress: 0, // 0..1
    spotted: false,
  }));
}

export function updateCorridorNodes(nodes, player, dt) {
  for (const node of nodes) {
    if (node.spotted) continue;
    if (isPointInPeriscopeCone(player, node.x, node.y)) {
      node.scanProgress = Math.min(1, node.scanProgress + dt * 1.1);
      if (node.scanProgress >= 1) {
        node.spotted = true;
      }
    } else {
      node.scanProgress = Math.max(0, node.scanProgress - dt * 0.35);
    }
  }
}

export function allCorridorsSpotted(nodes) {
  return nodes.length > 0 && nodes.every((n) => n.spotted);
}

export function drawCorridorNodes(ctx, nodes) {
  for (const node of nodes) {
    ctx.save();
    ctx.translate(node.x, node.y);

    // Outer ring
    ctx.beginPath();
    ctx.arc(0, 0, node.radius, 0, Math.PI * 2);
    ctx.fillStyle = node.spotted ? "rgba(46, 125, 50, 0.25)" : "rgba(212, 163, 89, 0.22)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = node.spotted ? "#2e7d32" : "#5c4938";
    ctx.stroke();

    // Scan progress arc
    if (!node.spotted && node.scanProgress > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, node.radius + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * node.scanProgress);
      ctx.strokeStyle = "#4ecdc4";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    // Center seal
    ctx.fillStyle = node.spotted ? "#2e7d32" : "#2b2118";
    ctx.font = "bold 12px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(node.spotted ? "✓" : String(node.id), 0, 1);

    ctx.restore();
  }
}
