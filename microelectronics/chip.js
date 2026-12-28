'use strict';
function renderChip(canvas){
  const g=canvas.getContext('2d');
  if (!g) return;
  // Keep the backing store close to the displayed pixel count on small screens.
  const target=canvas.clientWidth*(window.devicePixelRatio||1);
  const scale=Math.min(2,Math.max(1,Math.ceil(target/310)/4));
  canvas.width=1240*scale;canvas.height=720*scale;
  g.scale(scale,scale);g.translate(695,365);
  const C=Math.cos(.60),S=Math.sin(.60);
  let seed=26531;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  function point([x,y,z=0]){
    const depth=x*S+y*C,k=1/(1-.00059*depth);
    return [(x*C-y*S)*k,(depth*.628-z)*k];
  }
  function paint(coords,fill,stroke,w=1,close=true){
    g.beginPath();
    for(const [x,y] of coords)g.lineTo(x,y);
    if(close)g.closePath();
    if(fill){g.fillStyle=fill;g.fill()}
    if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
  }
  function poly(a,f,b,w){paint(a.map(point),f,b,w)}
  function line(a,c,w){paint(a.map(point),null,c,w,false)}
  function grad(x,y,X,Y,...colors){
    const gr=g.createLinearGradient(x,y,X,Y);
    colors.forEach((c,i)=>gr.addColorStop(i/(colors.length-1),c));
    return gr
  }
  function flare(x,y,w,h,c){
    g.save();g.translate(x,y);g.scale(w,h);
    const r=g.createRadialGradient(0,0,0,0,0,1);
    r.addColorStop(0,c);r.addColorStop(1,c.slice(0,7)+'00');
    g.fillStyle=r;g.fillRect(-1,-1,2,2);g.restore();
  }
  function disk([x,y],r,c,edge,thick=1){
    g.beginPath();g.ellipse(x,y,r,r*.65,0,0,7);
    g.fillStyle=c;g.fill();
    if(edge){g.strokeStyle=edge;g.lineWidth=thick;g.stroke()}
  }
  function side(i,x,y,z=0){
    return [[x,y,z],[-y,x,z],[-x,-y,z],[y,-x,z]][i]
  }
  function tile(x,y,w,h,z,c,b,p){
    poly([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],c,b,p)
  }
  function square(r,z,clip=5){
    return [0,1,2,3].flatMap(i=>[side(i,r,-r+clip,z),side(i,r,r-clip,z)])
  }
  function plate(r,z,c,b,w,clip=5){poly(square(r,z,clip),c,b,w)}
  function bevel(r,z,R,Z,c){
    const v=square(r,z),u=square(R,Z);
    for(const i of [7,0,3,2,1]){
      const j=(i+1)%8;
      poly([v[i],v[j],u[j],u[i]],c.length?c[i===0?0:i===2?1:2]:c);
    }
  }
  flare(80,-40,575,440,'#075cac75');
  flare(-65,20,455,308,'#078fff5b');
  // Buried tracks and solder vias.
  for(let i=0;i<580;i++){
    const x=Math.round((rand()-.5)*100)*14,y=Math.round((rand()-.5)*100)*14;
    if(Math.abs(x)<208&&Math.abs(y)<208)continue;
    const a=rand()>.5?1:-1,b=rand()>.5?1:-1;
    const l=14*Math.ceil(rand()*6),end=[x+l*a,y+28*b];
    line([[x,y],[x+(l-28)*a,y],end],rand()>.35?'#126aca38':'#378bcf3d',rand()*1.6+.3);
    if(i%3===0)disk(point([x,y]),2.35,'#061d40','#3e89be77',.85)
  }
  for(let i=0;i<4;i++){
    const ps=(x,y,z)=>side(i,x,y,z);
    for(let j=-12;j<=12;j++){
      const y=j*13,sign=Math.sign(j)||1,dy=sign*(Math.abs(j)*6+6),
        bend=233+Math.floor(rand()*4)*6+3*(12-Math.abs(j));
      const hue=rand();
      const path=[ps(198,y),ps(bend,y),ps(bend+Math.abs(dy),y+dy)];
      const term=rand();
      if(term>.26)path.push(ps(bend+Math.abs(dy)+40+rand()*120,y+dy));
      if(term>.53){
        const x=bend+Math.abs(dy)+190;
        path.push(ps(x,y+dy),ps(x+50,y+dy+sign*50),ps(x+600,y+dy+sign*50))
      }
      const luminous=hue>.75;
      line(path,'#05142d',6);line(path,'#105491',3.9);
      line(path,luminous?'#29bdff':'#3089db85',1.6);
      if(luminous){
        line(path,'#007cff36',8);line(path,'#40cdff',1.15);
        const p=point(path[2]);
        flare(...p,30,24,'#0faaff66');disk(p,2.25,'#b5faff')
      }
      if(term<=.53){
        const [x,Y]=point(path.at(-1));
        if(luminous)flare(x,Y,22,16,'#089effa1');
        disk([x,Y],4.3,'#052351',luminous?'#5adbff':'#2366ac',1.85);
        if(luminous)disk([x,Y],1.55,'#57dfff');
      }
    }
    for(let j=0;j<10;j++){
      const x=215+j*11,y=210+j*4;
      line([ps(x,164),ps(x,y),ps(x+330,y+330)],j===5?'#39abf4af':'#2679d795',j%3?1.3:2.2)
    }
  }
  for(let i=0;i<72;i++){
    const pos=[Math.floor(rand()*28-14)*36, Math.floor(rand()*32-16)*34];
    if(Math.max(...pos.map(Math.abs))<247)continue;
    const [x,y]=point(pos);
    disk([x,y],4.4,'#020d27','#3d77aa',1);
    if(i%6===0){flare(x,y,28,21,'#0086ffaf');disk([x,y],3,'#4bdeff');flare(x,y,19,2,'#79dfffbb')}
  }
  g.save();g.shadowColor='#000d22';g.shadowBlur=34*scale;g.shadowOffsetY=17*scale;
  plate(187,0,'#010918');g.restore();
  // Gull-wing leads with reflective bends and plated contact pads.
  function pins(i){
    for(let j=-12;j<=12;j++){
      const y=j*13,k=3.95;
      const q=(x,d,z)=>side(i,x,y+d,z);
      const band=(x,z,t,h,w,color,edge)=>poly([q(x,-w,z),q(x,w,z),q(t,w,h),q(t,-w,h)],color,edge,.45);
      band(188,0,221,0,5.5,'#00091f','#4272a4');
      band(193,1,220,1,5.1,'#396ca7');
      const bends=[[176,28],[188,28],[192,26.9],[195,24],[199,6],[202,4],[215,4],[215,1]];
      const colors=['#51749e','#bbdeef','#effbff','#6b9bc4','#e0fbff','#7eabd8','#113c66'];
      for(let t=0;t<7;t++){
        const [x,z]=bends[t],[u,v]=bends[t+1],d=i===0||i===3?-k:k;
        poly([q(x,d,z),q(u,d,v),q(u,d,v-3),q(x,d,z-3)],'#0d254a');
        let co=colors[t];
        if(t===3||t===5)co=grad(...point(q(x,0,z)),...point(q(u,0,v)),...(t===3?['#abcde4','#44729c','#112747','#4585c6']:['#d9faff','#4773a2','#bddcf5']));
        band(x,z,u,v,k,co);
        line([q(x,d,z),q(u,d,v)],'#c7eff5',.92)
      }
    }
  }
  pins(2);pins(3);
  plate(177,5,'#041228');
  bevel(177,5,182,12,['#031634','#102340','#62b9e5']);
  bevel(182,12,182,27,['#071124','#0a172a','#25639a']);
  plate(182,26,'#030d20','#1d8fd7',1.4);
  pins(0);pins(1);
  bevel(182,28,182,42,['#101d33','#132946','#6189b3']);
  bevel(182,42,177,49,['#243c5d','#375071','#87cde7']);
  plate(177,49,grad(-150,-200,128,137,'#36729e','#142b4a','#07162f','#122946','#0b203d'),'#70b5e4',1.2);
  plate(173,49,null,'#6589af77',.7);
  plate(168,49,null,'#111e36',1.4);
  // Package traces converge on the central die.
  for(let i=0;i<4;i++){
    for(let j=-15;j<=15;j++){
      const p=(x,y)=>side(i,x,y,49.1);
      const y=j*9.7,Y=j*7.6,l=130+(15-Math.abs(j))*1.9;
      line([p(165,y),p(l+Math.abs(y-Y),y),p(l,Y),p(114,Y)],j%3?'#4876a497':'#589ed9',.85);
      disk(point(p(164,y)),1.23,'#93b8db');
      if(j%4===1)disk(point(p(l,Y)),1.36,'#4ec4ff')
    }
  }
  for(const a of [0,1,3])disk(point(side(a,157,157,49.2)),3,'#101d30','#76b8da',.9);
  disk(point([-155,155,49]),6.5,'#000d24','#5a9cc1',1.5);
  const metal=grad(-201,9,190,45,'#235caf','#a8eaff','#568bc2','#c9f4ff','#3373ad','#153d76','#89cdfb');
  plate(135,50,metal,'#bcfaff',1);
  plate(132,50,'#031735','#000e1c',1.4);
  plate(126,51,null,'#398adc',1.1);
  plate(119,51,'#0e73d6','#77dafa',1.2);
  plate(116,51,'#050f2c','#002650',2.1);
  // Bond pads.
  for(let i=0;i<4;i++)for(let j=-15;j<=15;j++){
    const p=(x,y)=>side(i,x,y+j*7.6,51.3);
    poly([p(121,-2),p(129,-2),p(129,2),p(121,2)],j%3?'#a2cff3':'#3e8edc','#3966b4',.5);
  }
  flare(0,-47,233,145,'#068bffe8');
  bevel(111,51,111,61,['#1270d8','#61dcfe','#a0ffff']);
  plate(111,61,metal,'#b1eeff',1);
  plate(109,61,'#042461','#1665ae',.9);
  tile(-105,-105,210,210,62,grad(-134,-100,137,-6,'#116de5','#044284','#0754c8','#033da0','#0b62cb'),'#4df1ff',.9);
  // Blocks, routing channels and memory arrays on the silicon.
  function cells(x,y,w,h,split){
    if(split>0&&Math.min(w,h)>9){
      const r=rand()*.52+.24,b=1.2;
      if(w>h){cells(x,y,w*r-b,h,split-1);cells(x+w*r,y,w*(1-r),h,split-1)}
      else{cells(x,y,w,h*r-b,split-1);cells(x,y+h*r,w,h*(1-r),split-1)}
      return
    }
    const tone=rand();
    tile(x,y,w,h,62.1,['#02286a','#0765dd','#212d86','#1173bd','#082d7f','#0d57cf'][Math.floor(tone*6)],'#48c2fd',.42);
    const vert=rand()>.5,n=vert?w:h,step=rand()*1.35+.85;
    for(let a=1.4;a<n-1;a+=step){
      const seg=vert?[[x+a,y+1,62.2],[x+a,y+h-1,62.2]]:[[x+1,y+a,62.2],[x+w-1,y+a,62.2]];
      line(seg,rand()>.8?'#b0efff':tone>.5?'#61cffd':'#248cee',.52)
    }
  }
  for(let i=0;i<4;i++){
    g.save();
    const x=i%2?-100:2,y=i<2?-100:2;
    cells(x,y,98,98,5);
    for(let j=0;j<6;j++){
      const q=(x,y)=>side(i,x,y,62.4);
      line([q(-99,-4-j*1.7),q(-49-j*1.7,-4-j*1.7),q(-38,-15-3.4*j),q(-22,-15-3.4*j)],'#82d6ffbc',.55)
    }
    g.restore();
  }
  tile(-104,-104,208,208,62.6,grad(-90,-135,120,8,'#70fbff48','#009fff16','#35cefa3d','#1b6fff00','#dddfff28'),'#62edff',.63);
  g.globalCompositeOperation='lighter';
  for(let j=0;j<4;j++){
    const q=(x,y)=>side(j,x,y,52);
    line([q(118,-115),q(118,115)],'#159cff',1.9);
    const [x,y]=point(q(118,15+rand()*90));flare(x,y,80,35,'#0087ff82');flare(x,y,40,1.5,'#44bdfa96')
  }
  for(const q of [[-126,122,50],[119,118,50],[105,-107,62],[-110,-105,61],[170,155,32]]){
    const [x,y]=point(q);
    flare(x,y,56,36,'#0179ff8a');flare(x,y,18,18,'#2aaff088');flare(x,y,70,1.6,'#76d7ffbb')
  }
  g.globalCompositeOperation='source-over';
}
