// Level definitions: Level 1 (Controlled Tutorial Room) & Level 2 (High-Pressure Finale)
export function getLevelConfig(levelNumber) {
  if (levelNumber === 1) {
    return {
      name: "Level 1: Controlled Tutorial Room",
      subtitle: "Master periscope alignment before blotting ink spills begin cycling.",
      playerStart: { x: 96, y: 318 },
      walls: [
        { x: 240, y: 120, w: 22, h: 170 },
        { x: 240, y: 360, w: 22, h: 160 },
        { x: 520, y: 190, w: 22, h: 240 },
      ],
      corridors: [
        { x: 340, y: 150 },
        { x: 460, y: 470 },
        { x: 790, y: 318 },
      ],
      sentries: [
        { waypoints: [{ x: 380, y: 130 }, { x: 380, y: 490 }], speed: 85, visionRange: 135 },
        { waypoints: [{ x: 650, y: 490 }, { x: 650, y: 130 }], speed: 95, visionRange: 140 },
      ],
      inkSpills: [
        { x: 440, y: 290, minRadius: 14, maxRadius: 40, activeDelay: 6 },
        { x: 720, y: 200, minRadius: 14, maxRadius: 36, activeDelay: 8 },
      ],
    };
  }

  // Level 2: High-Pressure Finale
  return {
    name: "Level 2: High-Pressure Finale",
    subtitle: "Spot all corridors past fast sentries and moving blotting ink spills.",
    playerStart: { x: 88, y: 500 },
    walls: [
      { x: 200, y: 72, w: 22, h: 280 },
      { x: 360, y: 240, w: 22, h: 324 },
      { x: 540, y: 72, w: 22, h: 290 },
      { x: 710, y: 220, w: 22, h: 344 },
    ],
    corridors: [
      { x: 280, y: 140 },
      { x: 450, y: 490 },
      { x: 630, y: 150 },
      { x: 830, y: 480 },
    ],
    sentries: [
      { waypoints: [{ x: 290, y: 120 }, { x: 290, y: 510 }], speed: 125, visionRange: 150 },
      { waypoints: [{ x: 460, y: 510 }, { x: 460, y: 120 }], speed: 135, visionRange: 155 },
      { waypoints: [{ x: 790, y: 130 }, { x: 790, y: 500 }], speed: 145, visionRange: 160 },
    ],
    inkSpills: [
      { x: 310, y: 310, vx: 55, vy: 40, minRadius: 18, maxRadius: 46, activeDelay: 1 },
      { x: 590, y: 380, vx: -60, vy: 50, minRadius: 20, maxRadius: 48, activeDelay: 2 },
      { x: 780, y: 260, vx: 45, vy: -55, minRadius: 16, maxRadius: 42, activeDelay: 3 },
    ],
  };
}
