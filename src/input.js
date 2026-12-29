// Keyboard and mouse input controller
export function createInputController(canvas) {
  const keys = new Set();
  const mouse = { x: canvas.width / 2, y: canvas.height / 2, active: false };

  window.addEventListener("keydown", (e) => {
    keys.add(e.key.toLowerCase());
  });

  window.addEventListener("keyup", (e) => {
    keys.delete(e.key.toLowerCase());
  });

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
    mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
    mouse.active = true;
  });

  return {
    getMoveVector() {
      let dx = 0;
      let dy = 0;
      if (keys.has("w") || keys.has("arrowup")) dy -= 1;
      if (keys.has("s") || keys.has("arrowdown")) dy += 1;
      if (keys.has("a") || keys.has("arrowleft")) dx -= 1;
      if (keys.has("d") || keys.has("arrowright")) dx += 1;

      const len = Math.hypot(dx, dy);
      if (len > 0) {
        dx /= len;
        dy /= len;
      }
      return { dx, dy };
    },
    getRotateDelta() {
      let rot = 0;
      if (keys.has("q")) rot -= 1;
      if (keys.has("e")) rot += 1;
      return rot;
    },
    isDashPressed() {
      return keys.has("shift") || keys.has(" ");
    },
    getMouse() {
      return mouse;
    },
  };
}
