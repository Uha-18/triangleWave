const r = require("raylib");

const createOrbiters = (world) => {
  const { orbitConfig } = world;
  const orbiters = [];

  for (let i = 0; i < orbitConfig.count; i++) {
    const harmonic = 2 * i + 1;

    orbiters.push({
      r: orbitConfig.initialRadius / (harmonic * harmonic),
      speed: orbitConfig.initialSpeed * harmonic,
      angle: i % 2 === 0 ? 0 : Math.PI,
      centerX: 0,
      centerY: 0,
      x: 0,
      y: 0,
    });
  }

  return orbiters;
};

const updateNextOrbit = (orbiter, parentX, parentY, dt) => {
  orbiter.angle += orbiter.speed * dt;

  orbiter.centerX = parentX;
  orbiter.centerY = parentY;

  orbiter.x = parentX + Math.cos(orbiter.angle) * orbiter.r;
  orbiter.y = parentY + Math.sin(orbiter.angle) * orbiter.r;
};

const updateOrbiters = (world, dt) => {
  let parentX = world.center.x;
  let parentY = world.center.y;

  world.orbiters.map((orbit) => {
    updateNextOrbit(orbit, parentX, parentY, dt);
    parentX = orbit.x;
    parentY = orbit.y;
  });
};

const drawOrbiters = (orbiters) => {
  orbiters.map((orbit) => {
    r.DrawCircleLines(orbit.centerX, orbit.centerY, orbit.r, r.WHITE);
    r.DrawLine(orbit.centerX, orbit.centerY, orbit.x, orbit.y, r.WHITE);
    r.DrawCircleV({ x: orbit.x, y: orbit.y }, 3, r.RED);
  });
};

module.exports = {
  createOrbiters,
  updateNextOrbit,
  updateOrbiters,
  drawOrbiters,
};
