const game = newMatch();
let pointer = {x:-1,y:-1};
let slidingPower = false;
let brushing = false;
let space = false;
let audio = true;
let context;
function clack(volume) {
  if (!audio || !context) return;
  const buffer = context.createBuffer(1,3000,context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i=0;i<data.length;i++) data[i] = (Math.random()-.5)*volume*Math.exp(-i/480);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  source.start();
}
function inside([x,y,w,h]) {
  return pointer.x>=x && pointer.x<=x+w && pointer.y>=y && pointer.y<=y+h;
}
function target() {
  if(inside(soundButton)) return 'sound';
  if(game.phase==='title') return inside(button)?'start':'';
  if(finished(game)) return inside([91,492,282,65])?'start':'';
  if(game.turn) return '';
  if(inside([30,124,1220,508])) return 'ice';
  if(game.phase==='aim') {
    if (inside(throwButton)) return 'throw';
    if (inside([300,714,78,52])) return '-1';
    if (inside([388,714,78,52])) return '1';
    if (inside(slider)) return 'slider';
  }
  if(game.phase==='slide' && inside(throwButton)) return 'sweep';
  return '';
}
function setPoint(e) {
  const bounds = canvas.getBoundingClientRect();
  pointer.x = (e.clientX-bounds.left)*1280/bounds.width;
  pointer.y = (e.clientY-bounds.top)*800/bounds.height;
  if(game.phase!=='aim') return;
  if(slidingPower) game.shot.power = clamp(Math.round((pointer.x-slider[0])/3.9),0,100);
  else if(!game.locked && target()==='ice' && pointer.x>190) {
    game.shot.angle = clamp(Math.atan2(pointer.y-rink.mid,pointer.x-rink.start),-.54,.54);
  }
}
function activate(key) {
  if(audio && !context && window.AudioContext) context = new AudioContext();
  if(key==='sound') audio = !audio;
  else if(key==='start') advance(game);
  else if(key==='throw') deliver(game);
  else if(key==='slider') slidingPower = true;
  else if(key==='ice' && game.phase==='aim') game.locked = !game.locked;
  else if(key==='ice' || key==='sweep') brushing = true;
  else if(key==='-1' || key==='1') game.shot.spin=Number(key);
  if(key) clack(.23);
}
canvas.addEventListener('pointermove',setPoint);
canvas.addEventListener('pointerdown',e => {
  if(e.button!==0) return;
  canvas.setPointerCapture(e.pointerId);
  setPoint(e);
  activate(target());
  if(slidingPower) setPoint(e);
});
function release() {
  slidingPower = brushing = false;
}
canvas.addEventListener('pointerup',release);
canvas.addEventListener('lostpointercapture',release);
window.addEventListener('blur',()=>{
  release();
  space = false;
});
window.addEventListener('keyup',e=>{
  if(e.code==='Space') space=false;
});
window.addEventListener('keydown',e=>{
  if(e.code==='Space') {
    e.preventDefault();
    if(game.phase==='slide' && !game.turn) space=true;
    return;
  }
  if(e.code==='Enter' && !e.repeat) {
    if(finished(game)||game.phase==='title') activate('start');
    else if(game.phase==='aim') activate('throw');
  }
  if(game.phase!=='aim') return;
  if(e.code==='KeyQ') game.shot.spin=-1;
  if(e.code==='KeyE') game.shot.spin=1;
  if(e.code==='ArrowLeft') game.shot.power=Math.max(0,game.shot.power-1);
  if(e.code==='ArrowRight') game.shot.power=Math.min(100,game.shot.power+1);
  if(e.code==='ArrowUp' || e.code==='ArrowDown') {
    game.locked=true;
    game.shot.angle=clamp(game.shot.angle+(e.code==='ArrowUp'?-.005:.005),-.54,.54);
  }
});

// Local, deterministic replays use the same delivery, AI, collision and scoring loop.
function replay(scene) {
  if(!['aim','sweep','score'].includes(scene)) return;
  let state = 13;
  game.random = () => (state = state * 16807 % 2147483647)/2147483647;
  advance(game);
  const throws = [[-.018,69],[-.23,76],[.051,72],[-.18,67],[.21,73],[-.025,79],[.06,68],[-.118,65]];
  for(let i=0;i<16;i++) {
    if(game.phase==='aim') {
      const [angle,power] = throws[8-game.left[0]];
      game.shot = {angle,power,spin:angle<0?1:-1};
      if(scene==='aim' && game.left[0]===2) break;
      deliver(game);
    }
    while(game.phase==='think' || game.phase==='slide') {
      if(scene==='sweep' && game.turn===0 && game.left[0]===1 && game.active.x>=585) return;
      update(game,scene==='sweep' && game.left[0]===1);
    }
  }
}
const scene = new URLSearchParams(location.search).get('shot');
replay(scene);
let frozen = ['aim','sweep','score'].includes(scene);
window.addEventListener('pointerdown',()=>frozen=false);
window.addEventListener('keydown',()=>frozen=false);
let last = performance.now();
let elapsed = 0;
let previousHover;
let previousAudio;
let previousPhase;
let previousAim;
function frame(now) {
  elapsed += Math.min(.1,(now-last)/1000);
  last=now;
  const hover = target();
  const moving = !frozen && (game.phase==='slide'||game.phase==='think');
  while(elapsed>=dt) {
    if(moving && update(game,space||brushing)) clack(.95);
    elapsed-=dt;
  }
  const aim = game.phase==='aim' ? [game.shot.angle,game.shot.spin,game.shot.power,game.locked].join(',') : '';
  if(moving || game.phase!==previousPhase || aim!==previousAim || hover!==previousHover || audio!==previousAudio) {
    previousPhase=game.phase;
    previousAim=aim;
    render(game,hover,audio);
    canvas.style.cursor = hover==='ice'?'crosshair':hover?'pointer':'default';
    previousHover=hover;
    previousAudio=audio;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
