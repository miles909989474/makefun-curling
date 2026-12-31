const steel = '#9ab2cb';
const button = [76,570,323,74];
const soundButton = [1188,28,56,52];
const throwButton = [994,682,246,76];
const slider = [533,722,390,40];
const names = ['Red','Gold'];
function arrow(x,y,color) {
  line([[x-11,y],[x+11,y],[x+2,y-9]],color,4);
  line([[x+11,y],[x+2,y+9]],color,4);
}
function action(rect,text,hover) {
  const [x,y,w,h] = rect;
  box(x,y+5,w,h,'#aa6a0c',13);
  box(x,y,w,h,hover?'#ffe17a':gold,13);
  label(text,x+w/2-17,y+h/2+9,25,navy,'center',true);
  arrow(x+w-39,y+h/2,navy);
}
function soundIcon(audio,hover) {
  box(...soundButton,hover?'#38516d':'#1c3049',12);
  poly([[1201,50],[1207,50],[1215,43],[1215,65],[1207,58],[1201,58]],white);
  if (audio) {
    for (const r of [8,14]) {
      c.beginPath();
      c.arc(1214,54,r,-.86,.86);
      c.strokeStyle=white;
      c.lineWidth=2;
      c.stroke();
    }
  } else {
    line([[1220,49],[1230,59]],white,2);
    line([[1220,59],[1230,49]],white,2);
  }
}

const poster = surface(1280,800,ctx => {
  c.save();
  c.translate(921,368);
  c.rotate(-.36);
  box(-1150,-850,2100,1700,gradient(0,-500,0,500,'#98c4da','#fff','#a3cadd'));
  house(0,0,337);
  line([[-950,0],[720,0]],'#0b346d70',3);
  line([[0,-700],[0,700]],'#0b346d70',3);
  box(-535,-680,16,1400,'#e0434b');
  c.restore();
  c.drawImage(frost,0,0);
  box(0,0,1280,800,gradient(320,100,766,180,'#0a203b','#0a203bfa','#0a203be8','#0b2847a8','#0e315600'));
  box(0,0,1280,800,gradient(0,340,0,800,'#04122800','#03102896'));
  for (const [x,y,w] of [[-60,184,342],[118,90,392],[278,168,273],[-124,285,369]]) {
    poly([[x-w*.7,y+w],[x,y],[x+w,y+w]],gradient(0,y,0,y+275,'#173759','#17375900'));
    poly([[x,y],[x+w,y+w],[x+w*.08,y+w*.4],[x+w*.2,y+w*.5]],gradient(0,y,0,y+275,'#102a49','#102a4900'));
    poly([[x-w*.33,y+w*.47],[x,y],[x+w*.15,y+w*.24],[x+w*.01,y+w*.1],[x-w*.07,y+w*.26],[x-w*.08,y+w*.19]],gradient(0,y,0,y+275,'#345a7b','#345a7b00'));
  }
  for(let i=0;i<370;i++) circle(noise()*1280,noise()*800,noise()*1.65,'#ffffff78');
  c.save();
  c.setLineDash([20,16]);
  c.beginPath();
  c.moveTo(420,824);
  c.quadraticCurveTo(650,369,990,299);
  c.strokeStyle = '#fffcfaed';
  c.lineWidth=6;
  c.stroke();
  c.restore();
  stone(1073,257,1,-.55,89);
  stone(841,237,0,.46,74);
  stone(1148,550,1,.58,107);
  for(let i=0;i<700;i++) {
    const t=noise();
    const x=776-215*t, y=515+154*t+(noise()-.5)*(102+230*t);
    box(x,y,noise()*40,noise()*5,'#efffff26');
  }
  stone(795,510,0,-.36,151);
  for(let i=0;i<210;i++) {
    const a=noise()*2.8+.05, d=154+noise()**3*137;
    circle(795+d*Math.cos(a),510+d*Math.sin(a),noise()*3.4,'#f2ffffcc');
  }
  box(0,660,800,140,gradient(360,0,800,0,'#091e3900','#091e3966','#091e3900'));
  ctx.drawImage(canvas,0,0);
});
function title(hover) {
  c.drawImage(poster,0,0);
  peaks(82,62,.95,gold);
  label('SUMMIT ICE CLUB',162,90,18,white,'left',false,4);
  label('ALPINE',68,273,141,white,'left',true,-6);
  label('CURLING',62,392,128,gold,'left',true,-6);
  label('4 ENDS    /    8 STONES EACH    /    VS CPU',82,447,16,'#a6caec','left',false,1.7);
  label('Play red. Finish closer to the center than Gold.',80,505,21);
  action(button,'PLAY MATCH',hover==='start');
  const tips=['Move to aim','Set power & curl','Hold to sweep'];
  const xs=[82,268,500];
  xs.forEach((x,i) => {
    const y=727;
    if (!i) {
      circle(x+12,y,10,gold,2);
      circle(x+12,y,3,gold);
      line([[x+12,y-16],[x+12,y-7]],gold,2);
      line([[x+12,y+7],[x+12,y+16]],gold,2);
    } else if(i===1) {
      for(let j=0;j<3;j++) box(x+j*9,y+9-j*7,6,7+j*7,gold);
    } else {
      box(x-6,y-14,74,28,gold,6);
      label('SPACE',x+31,y+5,14,navy,'center');
    }
    label(tips[i],x+(i===2?79:37),y+6,17,white);
  });
}

function hammerIcon(x,y) {
  c.save();
  c.translate(x,y);
  c.rotate(.6);
  box(-2,-7,5,21,white,1);
  box(-10,-10,20,8,white,1);
  c.restore();
}
function hud(g) {
  box(0,0,1280,105,'#0e1e34');
  peaks(34,34,.98,gold);
  label('ALPINE',114,50,26,white,'left',true);
  label('CURLING',112,75,21,gold,'left',true,1);
  box(325,12,635,82,'#061324',16);
  for(const team of [0,1]) {
    const x = team ? 771 : 350;
    const active = g.turn===team && !finished(g);
    if (active) box(x-9,16,185,74,colors[team]+'20',9);
    stone(x+20,52,team,-.35,20);
    label(team?'GOLD':'RED',x+53,46,21,colors[team],'left',true);
    if (g.hammer===team) hammerIcon(x+148,39);
    for(let i=0;i<8;i++) circle(x+57+i*14,68,5,i<g.left[team]?colors[team]:'#41516a');
    label(g.totals[team],team?714:570,71,50,white,'center',true);
  }
  label('VS',642,62,19,steel,'center',true);
  label('END',1031,44,16,steel,'center',false,2);
  label('0'+g.end,1031,79,34,white,'center',true);
  label('/ 04',1061,78,21,steel);
}
function rotationIcon(x,y,spin,color) {
  c.save();
  c.translate(x,y);
  c.scale(1,spin);
  c.beginPath();
  c.arc(0,0,13,.9,5.87);
  c.strokeStyle=color;
  c.lineWidth=3;
  c.stroke();
  poly([[3,-6],[18,1],[19,-14]],color);
  c.restore();
}

function deck(g,hover) {
  const {power,spin} = g.shot;
  const aim = g.phase==='aim';
  const sliding = g.phase==='slide';
  box(0,652,1280,148,gradient(0,652,0,800,'#122740','#09162a'));
  if (finished(g)) {
    label('SCORING',45,710,19,gold,'left',true,1);
    label('Each stone in the house closer than the nearest opponent earns one point.',45,750,21);
    label('Hammer goes to the team that didn’t score. A blank end keeps the hammer.',45,776,17,steel);
    return;
  }
  for(const x of [266,495,960]) box(x,685,2,84,'#324660');
  const team = g.turn;
  const title = team ? 'CPU TURN' : 'YOUR TURN';
  circle(46,693,7,colors[team]);
  label(title,64,700,20,white,'left',true,1);
  label(g.left[team]+(g.left[team]===1?' stone left':' stones left'),38,738,21,colors[team]);
  label(g.hammer===team?'Last stone  •  Hammer':'First to throw',38,767,15,steel);
  label('CURL',300,699,15,steel,'left',false,2);
  for(const dir of [-1,1]) {
    const x = dir<0?300:388;
    const chosen = dir===spin;
    box(x,714,78,52,chosen?gold:hover===String(dir)?'#395574':'#203851',10);
    rotationIcon(x+39,740,dir,chosen?navy:white);
  }
  label(sliding?'SPEED':'POWER',533,699,15,steel,'left',false,2);
  const amount = sliding? speed(g.active)/Math.sqrt(2*drag*1075)*100 : power;
  label(sliding? Math.round(amount)+'%' : power+'%',925,702,26,gold,'right',true);
  for(let i=0;i<40;i++) {
    box(533+i*9.75,722,7.6,24,i<amount*.4?gold:'#324862',2);
  }
  for(let n=0;n<=100;n+=25) label(n,534+n*3.86,768,13,steel,'center');
  if(aim) action(throwButton,'DELIVER',hover==='throw');
  else {
    box(...throwButton,g.sweeping?'#62e9de':'#243f5d',12);
    const state = team ? g.shot.kind.toUpperCase() : g.active.hit || g.active.out ? 'IN PLAY' : 'HOLD SPACE';
    label(g.sweeping?'SWEEPING':state,1117,729,23,g.sweeping?navy:white,'center',true);
  }
}
function aimLine(g) {
  const path = trace(g.shot,g.stones,g.shot.sweepUntil);
  const last = path.at(-1);
  const points = path.map(p=>[p.x,p.y]);
  line(points,'#ffffffb0',8);
  c.setLineDash([15,9]);
  line(points,g.turn?'#975d00':'#d62640',4);
  c.setLineDash([]);
  circle(last.x,last.y,23,'#ffffff55');
  circle(last.x,last.y,24,'#243957',2);
  circle(last.x,last.y,5,'#162d48');
  c.save();
  c.translate(230,378+86*Math.tan(g.shot.angle));
  c.rotate(g.shot.angle);
  poly([[-8,-11],[14,0],[-8,11]],'#d72c41');
  c.restore();
}

function sweeping(g) {
  const a = g.active;
  for(let i=0;i<g.trail.length;i+=2) {
    const p = g.trail[i];
    if (p.brushed) {
      line([[p.x-7,p.y-27],[p.x+7,p.y+27]],'#faffffab',4);
      line([[p.x-7,p.y-25],[p.x+6,p.y+24]],'#379bc64d',1);
    } else circle(p.x,p.y,5,'#ffffff99');
  }
  if(!g.sweeping) return;
  c.save();
  c.translate(a.x,a.y);
  c.rotate(Math.atan2(a.vy,a.vx));
  const shift = 19*Math.sin(g.clock*32);
  for(const dir of [-1,1]) {
    const x=57+dir*14, y=dir*19+shift;
    line([[x,y],[x+66,y+dir*108]],'#13304e',9);
    line([[x,y],[x+66,y+dir*108]],'#6cb9d7',3);
    box(x-10,y-24,20,48,navy,5);
    box(x-6,y-20,12,40,'#17c9c4',3);
    for(let j=0;j<16;j++) circle(x-15-j%7*4,y+Math.sin(j*4+g.clock*28)*36,2,white);
  }
  c.restore();
}
function finished(g) {
  return g.phase==='end' || g.phase==='final';
}
function results(g,hover) {
  const final = g.phase==='final';
  const diff = g.totals[0]-g.totals[1];
  const summary = final ? (diff===0?'MATCH DRAW':diff>0?'YOU WIN!':'GOLD WINS') :
    g.result.points ? names[g.result.team].toUpperCase()+' +'+g.result.points : 'BLANK END';
  const tint = final ? (diff>0?red:gold) : colors[g.result.team] || white;
  box(0,104,745,548,gradient(495,0,745,0,'#04132880','#04132800'));
  box(57,158,553,441,'#091a31fa',22);
  peaks(98,194,.68,gold);
  label(final?'FINAL SCORE':'END 0'+g.end+' COMPLETE',162,216,17,white,'left',false,2);
  label(summary,90,290,60,tint,'left',true,-2);
  label('END',99,340,15,steel);
  for(let i=1;i<=4;i++) label(i,232+i*55,340,16,steel,'center');
  label('TOTAL',529,340,15,steel,'center');
  for(let team=0;team<2;team++) {
    const y = 377+team*56;
    box(88,y-26,490,50,'#1b324d',7);
    stone(117,y-1,team,-.3,16);
    label(names[team].toUpperCase(),148,y+6,18,colors[team]);
    for(let i=0;i<4;i++) label(g.history[i]?.[team] ?? '–',287+i*55,y+7,20,white,'center');
    label(g.totals[team],529,y+9,28,colors[team],'center',true);
  }
  action([91,492,282,65],final?'PLAY AGAIN':'NEXT END',hover==='start');
  if(!final) {
    hammerIcon(414,524);
    label(names[nextHammer(g.hammer,g.result)]+' hammer',436,532,17);
  }
}
const ice = surface(1280,800,ctx => {
  sheet();
  ctx.drawImage(canvas,0,0);
});
function render(g,hover,audio) {
  if(g.phase==='title') title(hover);
  else {
    c.drawImage(ice,0,0);
    hud(g);
    deck(g,hover);
    if (g.phase==='aim'||g.phase==='think') {
      aimLine(g);
      stone(144,378,g.turn,g.shot.angle);
    }
    if(g.phase==='slide') sweeping(g);
    for (const s of g.stones) stone(s.x,s.y,s.team,s.angle);
    const result = score(g.stones);
    if (finished(g)) {
      for(const s of result.counting) circle(s.x,s.y,30,'#132a49',3);
      results(g,hover);
    } else {
      if(result.points && g.phase!=='slide') {
        const s=result.counting[0];
        circle(s.x,s.y,29,'#132a49',2);
      }
      const hint = g.phase==='aim' ? (g.locked?'Aim locked  •  Click ice to unlock':'Move to aim  •  Click ice to lock') :
        g.phase==='think' ? 'Gold aiming  /  '+g.shot.kind :
        g.turn ? 'Gold  /  '+g.shot.kind : g.sweeping?'Sweeping  •  Less curl, more distance':
        g.active.hit?'Contact!':g.active.out?'Out of play':'Hold SPACE or press ice to sweep';
      box(68,565,363,46,'#102b46ed',23);
      label(hint,249,594,17,white,'center');
    }
  }
  soundIcon(audio,hover==='sound');
}
