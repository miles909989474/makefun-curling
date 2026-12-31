function newMatch(random = Math.random) {
  return {phase:'title', end:1, totals:[0,0], hammer:0, random, history:[], stones:[], left:[8,8]};
}

function prepare(g) {
  g.clock = 0;
  g.active = null;
  g.sweeping = false;
  g.trail = [];
  g.locked = false;
  if (g.turn === 0) {
    g.phase = 'aim';
    g.shot = {angle:-.099, power:71, spin:1};
  } else {
    g.phase = 'think';
    g.shot = planShot(g.stones, g.left[1]-1, g.random);
  }
}

function advance(g) {
  if (g.phase === 'final') Object.assign(g, newMatch(g.random));
  if (g.phase === 'end') {
    g.hammer = nextHammer(g.hammer, g.result);
    g.end++;
  }
  g.stones = [];
  g.left = [8,8];
  g.turn = 1 - g.hammer;
  prepare(g);
}

function deliver(g) {
  const {angle,power,spin} = g.shot;
  g.active = launch(g.turn, angle, power, spin);
  g.stones.push(g.active);
  g.left[g.turn]--;
  g.phase = 'slide';
  g.clock = 0;
}

function update(g, held) {
  g.clock += dt;
  if (g.phase === 'think' && g.clock > 1.15) deliver(g);
  if (g.phase !== 'slide') return;
  const a = g.active;
  g.sweeping = !a.out && !a.hit && speed(a) > 0 && (g.turn ? a.x < g.shot.sweepUntil : held);
  if (!a.out && speed(a)) g.trail.push({x:a.x,y:a.y,brushed:g.sweeping});
  const impact = step(g.stones, a, g.sweeping);
  g.stones = g.stones.filter(s => !s.out);
  if (!g.stones.some(s => speed(s))) {
    g.stones = g.stones.filter(s => s.x - rink.radius >= rink.hog);
    g.sweeping = false;
    if (g.left[0] + g.left[1]) {
      g.turn = 1 - g.turn;
      prepare(g);
    } else {
      g.result = score(g.stones);
      if (g.result.points) g.totals[g.result.team] += g.result.points;
      g.history.push([0,1].map(team => g.result.team === team ? g.result.points : 0));
      g.phase = g.end === 4 ? 'final' : 'end';
      g.clock = 0;
    }
  }
  return impact;
}
