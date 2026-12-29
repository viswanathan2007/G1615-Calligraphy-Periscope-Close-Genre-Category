// Game state machine constants and state container
export const STATES = {
  MENU: "MENU",
  PLAYING: "PLAYING",
  LEVEL_COMPLETE: "LEVEL_COMPLETE",
  GAME_OVER: "GAME_OVER",
  VICTORY: "VICTORY",
};

export function createGameState() {
  return {
    current: STATES.MENU,
    level: 1,
    elapsedTime: 0,
    loseReason: "",
  };
}
