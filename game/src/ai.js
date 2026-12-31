function planShot(stones, remaining, random) {
  const result = score(stones);
  const best = result.counting[0];
  const guard = result.team === 1 && remaining > 0 && best.x > 783 &&
    !stones.some(s => s.x < 780 && Math.abs(s.y - best.y) < 70);
  const attack = result.team === 0 && (distance(best) < 114 || remaining === 0);
  const candidates = [];

  function consider(x, y, kind, bias) {
    const length = Math.hypot(x - rink.start, y - rink.mid);
    const power = kind === 'Takeout' ? 96 : (length - 120) / 9.55;
    for (const spin of [-1, 1]) {
      const sweepUntil = 265 + random() * 110;
      const shot = {angle:0, power, spin};
      const path = trace(shot, [], sweepUntil);
      const sample = path.find(p => Math.hypot(p.x-rink.start,p.y-rink.mid) >= length) || path.at(-1);
      shot.angle = Math.atan2(y-rink.mid,x-rink.start) - Math.atan2(sample.y-rink.mid,sample.x-rink.start);
      const end = trace(shot, stones, sweepUntil).at(-1);
      const miss = Math.hypot(end.x-x,end.y-y);
      candidates.push({...shot, sweepUntil, kind, cost:miss + bias});
    }
  }
  if (attack) consider(best.x, best.y, 'Takeout', -100);
  if (guard) consider(695, best.y, 'Guard', -48);
  for (const offset of [0, -60, 60, -105, 105]) {
    consider(rink.tee - Math.abs(offset)*.15, rink.mid + offset, 'Draw', Math.abs(offset)*.38);
  }
  const shot = candidates.sort((a,b) => a.cost-b.cost)[0];
  shot.angle += (random() - .5) * .064;
  shot.power += (random() - .5) * 5;
  return shot;
}
