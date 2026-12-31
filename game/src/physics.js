const rink = {
  start: 144, tee: 943, mid: 378, house: 182, radius: 24, hog: 528,
  top: 124, bottom: 632, left: 30, right: 1250
};
const dt = 1 / 120;
const drag = 185;
const speed = stone => Math.hypot(stone.vx, stone.vy);
const distance = s => Math.hypot(s.x - rink.tee, s.y - rink.mid);
const clamp = (x, low, high) => Math.min(high, Math.max(low, x));

function launch(team, angle, power, spin) {
  const velocity = Math.sqrt(2 * drag * (120 + power * 9.55));
  return {
    team, spin, angle: 0, x: rink.start, y: rink.mid,
    vx: velocity * Math.cos(angle), vy: velocity * Math.sin(angle),
    hit: false, out: false
  };
}

function move(s, sweep) {
  const v = speed(s);
  if (!v) return;
  const next = Math.max(0, v - dt * drag * (sweep ? .74 : 1));
  // Running-band friction turns the velocity more strongly as the rock slows.
  const turn = s.hit ? 0 : s.spin * dt * 55 / (v + 160) * (sweep ? .32 : 1);
  const heading = Math.atan2(s.vy, s.vx) + turn;
  s.x += Math.cos(heading) * (v + next) * dt / 2;
  s.y += Math.sin(heading) * (v + next) * dt / 2;
  s.vx = next * Math.cos(heading);
  s.vy = next * Math.sin(heading);
  s.angle += s.spin * v * dt * .009;
}

function collide(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const gap = Math.hypot(dx, dy);
  if (gap >= 2 * rink.radius || !gap) return false;
  const nx = dx / gap, ny = dy / gap;
  const overlap = (2 * rink.radius - gap) / 2;
  a.x -= nx * overlap;
  a.y -= ny * overlap;
  b.x += nx * overlap;
  b.y += ny * overlap;
  const approach = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
  if (approach <= 0) return false;
  const impulse = approach * .96;
  a.vx -= impulse * nx;
  a.vy -= impulse * ny;
  b.vx += impulse * nx;
  b.vy += impulse * ny;
  a.hit = b.hit = true;
  return true;
}

function step(stones, active, sweep) {
  let impact = false;
  for (const s of stones) move(s, sweep && s === active && !s.hit);
  for (let i = 0; i < stones.length; i++) {
    const a = stones[i];
    for (let j = i + 1; j < stones.length; j++) {
      if (collide(a, stones[j])) impact = true;
    }
  }
  for (const s of stones) {
    s.out = s.x < rink.left + rink.radius || s.x > rink.right - rink.radius ||
      s.y < rink.top + rink.radius || s.y > rink.bottom - rink.radius;
  }
  return impact;
}

function trace(shot, stones, sweepUntil = 0) {
  const s = launch(0, shot.angle, shot.power, shot.spin);
  const path = [{x:s.x, y:s.y}];
  while (speed(s)) {
    move(s, s.x < sweepUntil);
    path.push({x:s.x, y:s.y});
    if (stones.some(other => Math.hypot(other.x-s.x, other.y-s.y) <= 2*rink.radius)) break;
    if (s.x >= rink.right - rink.radius || Math.abs(s.y-rink.mid) >= 230) break;
  }
  return path;
}
