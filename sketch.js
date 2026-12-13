const r = require("raylib");
const w = require("./wave");
const o = require("./orbiters");
const p = require("./projector");

const running = () => {
  return !r.WindowShouldClose();
};

const createWorld = () => {
  const world = {};
  world.screenDimensions = { width: 1500, height: 1000, FPS: 60 };
  world.center = { x: 200, y: 500 };
  world.waveX = 400;
  world.wavePoints = [];

  world.orbitConfig = {
    count: 1000,
    initialRadius: (8 * 130) / (Math.PI * Math.PI),
    initialSpeed: 1,
  };
  world.horizontalProjector = {
    start: { x: 0, y: 0 },
    end: { x: 0, y: 0 },
  };

  world.orbiters = o.createOrbiters(world);

  initializeWindow(world.screenDimensions);
  return world;
};

const setup = () => {
  return createWorld();
};

const initializeWindow = (dimensions) => {
  const { width, height, FPS } = dimensions;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "fourier epicycles");
  r.SetTargetFPS(FPS);
};

const update = (world) => {
  if (!r.IsKeyDown(r.KEY_SPACE)) {
    const dt = r.GetFrameTime();

    o.updateOrbiters(world, dt);
    p.updateProjectors(world);
    w.updateWave(world);
  }
};

const drawText = () => {
  r.DrawText("Triangle wave", 50, 800, 30, r.WHITE);
  r.DrawText("projection", 800, 800, 30, r.WHITE);
};
const draw = (world) => {
  const { orbiters, wavePoints } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  o.drawOrbiters(orbiters);
  p.drawProjector(world);
  // w.drawWavePoints(wavePoints);
  w.drawPath(wavePoints);
  drawText();
  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
