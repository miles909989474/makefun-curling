const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');
const white = '#f3faff', gold = '#ffce38', red = '#ff4848', navy = '#09182d';
const colors = [red,gold];
const tau = Math.PI * 2;
function box(x,y,w,h,fill,r=0) {
  c.beginPath();
  c.roundRect(x,y,w,h,r);
  c.fillStyle = fill;
  c.fill();
}
function line(points,color,width=1) {
  c.beginPath();
  for (const p of points) c.lineTo(...p);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function poly(points,color) {
  c.beginPath();
  for (const p of points) c.lineTo(...p);
  c.closePath();
  c.fillStyle = color;
  c.fill();
}
function circle(x,y,r,color,width=0) {
  c.beginPath();
  c.arc(x,y,r,0,tau);
  if (width) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  } else {
    c.fillStyle = color;
    c.fill();
  }
}
function gradient(x,y,u,v,...stops) {
  const g = c.createLinearGradient(x,y,u,v);
  stops.forEach((color,i) => g.addColorStop(i/(stops.length-1),color));
  return g;
}
function label(str,x,y,size,color=white,align='left',italic=false,spacing=0) {
  c.save();
  c.translate(x,y);
  if (italic) c.transform(1,0,-.2,1,0,0);
  c.font = '900 '+size+'px Arial, sans-serif';
  c.letterSpacing = spacing+'px';
  c.textAlign = align;
  c.fillStyle = color;
  c.fillText(str,0,0);
  c.restore();
}
function peaks(x,y,scale,color) {
  c.save();
  c.translate(x,y);
  c.scale(scale,scale);
  poly([[0,37],[23,5],[30,14],[41,0],[69,37],[52,37],[41,18],[32,30],[23,20],[12,37]],color);
  poly([[20,37],[24,30],[29,37]],color);
  poly([[36,37],[41,29],[46,37]],color);
  c.restore();
}
function house(x,y,r) {
  circle(x,y,r,'#1467ce');
  circle(x,y,r*2/3,'#f5fcff');
  circle(x,y,r/3,'#ed3442');
  circle(x,y,r/10,'#ffffff');
  circle(x,y,2.6,'#24436a');
}

// Cache the pebbled ice and long skate scratches at display-independent resolution.
function surface(w,h,paint) {
  const layer = document.createElement('canvas');
  layer.width = w;
  layer.height = h;
  const ctx = layer.getContext('2d');
  paint(ctx);
  return layer;
}
let seed = 754;
function noise() {
  seed = seed * 16807 % 2147483647;
  return seed/2147483647;
}
const frost = surface(1280,800,ctx => {
  for (let i=0;i<125000;i++) {
    ctx.fillStyle = i%2 ? '#ffffff57' : '#16466621';
    ctx.fillRect(noise()*1280,noise()*800,noise()*2,noise()*2);
  }
  for (let i=0;i<2600;i++) {
    ctx.beginPath();
    const x = noise()*1450-170, y = noise()*800;
    ctx.moveTo(x,y);
    ctx.lineTo(x+noise()*190,y+(noise()-.5)*110);
    ctx.strokeStyle = i%4 ? '#ffffff44' : '#4875a32b';
    ctx.lineWidth = noise()*.95;
    ctx.stroke();
  }
  ctx.transform(1,0,-.42,1,0,0);
  for(let i=0;i<24;i++) {
    ctx.fillStyle = '#ffffff18';
    ctx.fillRect(noise()*1600,0,noise()*94,800);
  }
});
const specks = surface(256,256,ctx => {
  for (let i=0;i<9500;i++) {
    ctx.fillStyle = i%3 ? '#09132685' : '#ffffff99';
    ctx.fillRect(noise()*256,noise()*256,noise()*4,noise()*4);
  }
});

function stone(x,y,team,rotation,r=24) {
  c.save();
  c.translate(x,y);
  c.scale(r/100,r/100);
  c.shadowColor = '#05214288';
  c.shadowBlur = r*.36;
  c.shadowOffsetX = r*.22;
  c.shadowOffsetY = r*.35;
  circle(0,4,99,'#142439');
  c.shadowColor = 'transparent';
  const granite = c.createRadialGradient(-38,-50,10,0,0,100);
  ['#fbfeff','#95a7b7','#526176','#272f3e','#73879c','#14203a'].forEach((col,i) => granite.addColorStop([0,.52,.77,.88,.95,1][i],col));
  circle(0,0,100,granite);
  c.save();
  circle(0,0,96,'#ffffff0a');
  c.clip();
  c.drawImage(specks,-100,-100,200,200);
  c.restore();
  circle(0,-5,78,'#eefaffb0',3);
  circle(0,-6,73,'#192536');
  const palette = team ? ['#fff889','#ffcf15','#eb9700','#a55400'] : ['#ff8371','#ff312e','#ca0719','#77081a'];
  circle(0,-10,71,gradient(-25,-80,30,59,...palette));
  circle(0,-10,66,'#ffffff5c',2);
  c.rotate(rotation);
  box(-56,-24,116,47,'#330c1880',23);
  box(-58,-34,116,46,palette[3],22);
  box(-58,-40,116,45,gradient(0,-40,0,5,'#fffcdd',...palette),22);
  box(-43,-35,76,5,'#ffffffa0',3);
  circle(36,-17,10,palette[3]);
  circle(36,-19,7,'#fcf9dc');
  c.restore();
}

function sheet() {
  box(0,104,1280,552,'#061024');
  box(30,124,1220,508,gradient(0,124,0,632,'#b6d3e5','#effaff','#cee6f4'));
  house(rink.tee,rink.mid,rink.house);
  line([[30,378],[1250,378]],'#2646717d',2);
  line([[943,124],[943,632]],'#24497788',2);
  line([[1149,124],[1149,632]],'#28436488',2);
  box(523,124,10,508,'#d9384a');
  for (const y of [158,615]) {
    label('HOG LINE',507,y,13,'#b43245','right',false,2);
    label('TEE LINE',960,y,13,'#405e7e','left',false,2);
    label('BACK',1165,y,13,'#405e7e','left',false,2);
  }
  c.save();
  c.globalAlpha=.14;
  peaks(243,196,2.1,'#2c6793');
  label('ALPINE',315,303,26,'#255484','center',true,4);
  c.restore();
  for (let i=0;i<4;i++) {
    poly([[202+i*26,544],[216+i*26,544],[227+i*26,558],[213+i*26,558]],'#749bb451');
  }
  box(30,124,1220,508,gradient(0,124,0,632,'#214b7270','#ffffff00','#ffffff00','#ffffff00','#194f702e'));
  c.drawImage(frost,0,0);
  for(const y of [105,633]) {
    box(0,y,1280,18,gradient(0,y,0,y+18,'#5e7793','#2c425f','#101e35'));
    for(let x=8;x<1280;x+=158) {
      box(x,y,3,18,'#0c1c34');
      circle(x+11,y+8,2,'#9aadc0');
    }
  }
  for(const x of [0,1250]) {
    box(x,104,30,548,gradient(x,0,x+30,0,'#152c46','#3b5470','#12243b'));
    for(let y=125;y<632;y+=127) {
      box(x,y,30,3,'#0c192e');
      box(x+9,y+39,12,52,'#0d2139',6);
    }
  }
  for(const y of [109,637]) {
    for(const x of [528,943]) box(x-22,y,44,9,x===528?red:gold,2);
  }
}
