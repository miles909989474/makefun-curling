function score(stones) {
  const ranked = stones.filter(s => !s.out && distance(s) <= rink.house + rink.radius)
    .sort((a,b) => distance(a) - distance(b));
  if (!ranked.length) return {team:null, points:0, counting:[]};
  const team = ranked[0].team;
  const opponent = ranked.find(s => s.team !== team);
  const limit = opponent ? distance(opponent) : Infinity;
  const counting = ranked.filter(s => s.team === team && distance(s) < limit - 1e-6);
  return {team:counting.length ? team : null, points:counting.length, counting};
}

function nextHammer(hammer, result) {
  return result.points ? 1 - result.team : hammer;
}
