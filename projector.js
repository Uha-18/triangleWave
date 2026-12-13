const r = require("raylib");

const updateProjectors = (world) => {
  const last = world.orbiters.at(-1);

  world.horizontalProjector.start.x = last.x;
  world.horizontalProjector.start.y = last.y;

  world.horizontalProjector.end.x = world.waveX;
  world.horizontalProjector.end.y = last.y;
};

const drawProjector = (world) => {
  r.DrawLineV(
    world.horizontalProjector.start,
    world.horizontalProjector.end,
    r.RED,
  );
};

module.exports = { updateProjectors, drawProjector };
