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

  // Level 2 placeholder (expanded in Phase 13)
  return getLevelConfig(1);
}
