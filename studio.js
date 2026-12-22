// The skyline is drawn once per theme. Only the light, wings, water and particles animate.
(()=>{
'use strict';
const canvas=$('#sky'),ctx=canvas.getContext('2d'),stage=$('#play'),bg=document.createElement('canvas');
const themes=[
 {sky:['#150e2e','#511731','#ba3935','#ff995e'],hill:'#38152c',water:'#301128',hot:'#ff4732',light:'#ffc354',white:'#fff4bc',trim:'#ff8263',name:'新春红金'},
 {sky:['#06142e','#113967','#15799b','#ffb587'],hill:'#083450',water:'#051e3b',hot:'#078cea',light:'#55f7e3',white:'#eafffa',trim:'#7bcaff',name:'碧海'},
 {sky:['#100d2a','#2e216a','#86459f','#f89fb4'],hill:'#261447',water:'#150f32',hot:'#9e60ff',light:'#ff9fe1',white:'#fff5e4',trim:'#88dcff',name:'星紫'}
];
const tau=2*Math.PI, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
let c=ctx,w,h,dpr,small,tx,ty,unit,theme=0,p=themes[0],seed=7;
let paused=reduced,visible=true,frame=0,prev=0,time=0,finish=null,lastBurst=-1;
let stars=[],sparks=[],glyph=[],ribbon=[],bird,aim,held=false,score=0,active=false;
const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function line(x,y,X,Y,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=width;c.strokeStyle=color;c.stroke()}
function fill(x,y,W,H,color){c.fillStyle=color;c.fillRect(x,y,W,H)}
function glow(x,y,r,color,alpha=1){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');c.save();c.globalAlpha*=alpha;dot(x,y,r,g);c.restore()}
function gradient(y,Y,colors){const g=c.createLinearGradient(0,y,0,Y);colors.forEach((color,k)=>g.addColorStop(k/(colors.length-1),color));return g}
function oval(x,y,X,Y,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,X,Y,0,0,tau);c.fill()}
function diamond(x,y,r,color){c.beginPath();for(let i=0;i<8;i++){let a=Math.PI*i/4,R=i%2?r*.32:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R)}c.closePath();c.fillStyle=color;c.fill()}
function city(){
 seed=574;c=bg.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
 fill(0,0,w,h,gradient(0,h*.86,p.sky));const moonX=w*.79,moonY=h*.315,r=h*.078;
 glow(moonX,moonY,4*r,p.light,.3);dot(moonX,moonY,r,p.white);glow(moonX,moonY,1.65*r,p.white,.44);
 for(let i=0;i<135;i++){const a=rnd()*w,b=rnd()*h*.68;dot(a,b,.3+rnd()*.7,'#ffeab999')}
 for(let i=0;i<13;i++){const X=rnd()*w,Y=h*(.28+rnd()*.36);oval(X,Y,15+rnd()*w*.12,1+rnd()*2,p.white+'18')}
 for(let l=0;l<3;l++){
  c.globalAlpha=.23+l*.19;c.beginPath();c.moveTo(0,h*.85);
  for(let x=0;x<=w+4;x+=3){let y=h*(.67+l*.043+.045*Math.sin(x*.017+l*1.2)+.023*Math.sin(.041*x+l*2)+rnd()*.009);c.lineTo(x,y)}c.lineTo(w,h*.85);c.closePath();c.fillStyle=p.hill;c.fill();
 }c.globalAlpha=1;
 const horizon=h*.837;
 for(let layer=0;layer<2;layer++)for(let x=0;x<w;){
  const width=6+rnd()*h*.046,height=h*(.026+rnd()*(layer?.105:.18)),Y=horizon-height;
  fill(x,Y,width,height,layer?p.water:p.hill);if(rnd()>.55)fill(x+width*.2,Y-4,width*.55,5,p.hill);
  for(let X=x+2;X<x+width-2;X+=4)for(let y=Y+3;y<horizon-2;y+=5)if(rnd()>.56)fill(X,y,2,2,rnd()>.5?p.light+'b0':p.trim+'74');x+=width+rnd()*2;
 }
 fill(0,horizon,w,h,gradient(horizon,h,[p.hill,p.water,'#081429']));line(0,horizon,w,horizon,p.light,.7);
 for(let i=0;i<540;i++){const x=rnd()*w,y=horizon+rnd()*h*.17;line(x,y,x+3+rnd()*24,y,rnd()>.6?p.light+'37':p.trim+'28',rnd()*1.4)}
 c.beginPath();c.moveTo(tx-h*.57,horizon);c.quadraticCurveTo(tx-h*.25,h*.795,tx-h*.14,h*.747);c.quadraticCurveTo(tx,h*.69,tx+h*.19,h*.768);c.lineTo(tx+h*.44,horizon);c.closePath();c.fillStyle=p.water;c.fill();
 for(let i=0;i<98;i++){const x=(rnd()-.5)*h*.72;dot(tx+x,h*(.75+.052*rnd())+Math.abs(x)*.16,.5+rnd(),p.light+'a0')}
 c=ctx;
}
function lantern(x,y,scale){
 c.save();c.translate(x,y);c.rotate(Math.sin(time*1.15+x)*.08);c.scale(scale,scale);line(0,-140,0,0,'#e4a54d');glow(0,0,48,'#ff571f',.42);
 oval(0,0,15,18,'#ed311c');oval(0,0,11,18,'#ff6228');oval(0,0,6,17,'#ff9a32');
 for(const side of [-1,1])fill(-7,side*16-1,14,3,'#ffdb77');line(0,17,0,35,'#ffad29',2);dot(0,22,3,'#ffe494');c.restore();
}
function tower(lit){
 c.save();c.translate(tx,ty);c.scale(unit,unit);const edge=p.light,beams=p.trim;
 glow(0,116,110,p.hot,.17+lit*.48);c.lineCap='round';
 // Twin splayed supports, glass observation decks, aerial and beacon.
 for(let side of [-1,1]){
  c.beginPath();c.moveTo(side*32,288);c.quadraticCurveTo(side*11,242,side*7,141);c.lineTo(0,141);c.lineTo(side*18,288);c.closePath();c.fillStyle=p.water;c.fill();
  line(side*6,145,side*27,286,beams,3);line(side*3,144,side*14,280,p.light,1.5);
  for(let j=0;j<11;j++){const y=151+j*11;line(side*(7+j*1.55),y,side*(4+j*.85),y+10,p.white+'aa',.9)}
 }
 fill(-6,124,12,164,p.hill);line(-5,146,-5,284,edge,1);line(5,146,5,284,edge,1);
 for(let j=0;j<12;j++)line(-3,150+11*j,3,150+11*j,p.white+'ba',1.3);
 for(let j=0;j<15;j++){const sz=1+j*.33;fill(-sz,j*6,sz*2,6,j%2?p.white:p.hot)}
 for(const [y,r] of [[81,10],[92,15],[103,21],[119,33],[135,28],[148,19],[278,43]]){
  oval(0,y+5,r,6,p.water);fill(-r,y,r*2,5,p.hill);for(let i=-r+2;i<r;i+=4)fill(i,y,1.8,4,p.white);
  oval(0,y,r+2,2.6,edge);line(-r,y,r,y,p.white,1.3);if(lit>0)glow(0,y,r*1.8,p.light,lit*.38);
  if(theme===0&&r>16){
   for(const side of [-1,1]){const X=side*(r+5);line(side*r*.65,y,X,y-4,p.light,2);line(X,y-4,X,y+5,p.trim);dot(X,y+5,1.8,p.white)}
  }
 }
 if(theme===1){
  for(let n=0;n<3;n++){
   c.beginPath();c.ellipse(0,104+n*20,32+n*9,9,-.23,0,tau);c.strokeStyle=p.light;c.lineWidth=1.5;c.stroke();
   const a=time*1.6+n*2;dot(Math.cos(a)*(32+n*9),104+n*20+9*Math.sin(a)-Math.cos(a)*(7+n*2),3,p.white)
  }
  for(let j=0;j<48;j++){const x=Math.sin(j*.2+time*2)*(15+j*.36);dot(x,152+j*2.8,1.4,p.light)}
 }else if(theme===2){
  for(const side of [-1,1]){
   line(0,43,side*47,126,p.trim);line(side*47,126,0,168,p.trim);line(0,71,side*47,126,p.light);
   diamond(side*47,126,8+Math.sin(time*3),p.white);diamond(side*24,86,4,p.light);
  }
  diamond(0,-8,12,p.white);
 }
 line(0,0,0,-10,p.white,1.3);glow(0,-9,17+5*Math.sin(time*4),p.hot,.95);dot(0,-9,2.6,p.white);
 c.textAlign='center';c.textBaseline='middle';c.font='900 21px Arial';
 for(let i=0;i<3;i++){const y=177+i*29;fill(-13,y-13,26,26,p.water);if(i<score){glow(0,y,29,p.light,.7);c.shadowBlur=8;c.shadowColor=p.light}c.fillStyle=i<score?p.white:'#b9cddd98';c.fillText('QMG'[i],0,y);c.shadowBlur=0}
 if(lit>0){c.save();c.globalAlpha=lit;for(let i=0;i<3;i++){const y=(time*115+i*98)%300;glow(0,286-y,22,p.light,.7)}c.restore()}
 c.restore();
}
function burst(x,y,count,speed){
 for(let i=0;i<count;i++){const a=tau*i/count+.15*Math.random(),s=speed*(.42+.6*Math.random());sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,born:time,life:.55+Math.random()*.86,color:[p.white,p.light,p.trim,p.hot][i%4]})}
 if(sparks.length>520)sparks.splice(0,sparks.length-520);
}
function fireworks(dt){
 sparks=sparks.filter(s=>time-s.born<s.life);
 for(const s of sparks){const f=1-(time-s.born)/s.life;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=65*dt;s.vx*=Math.exp(-1.1*dt);s.vy*=Math.exp(-.7*dt);c.globalAlpha=f;line(s.x,s.y,s.x-s.vx*.057,s.y-s.vy*.057,s.color,1.6);dot(s.x,s.y,1.4,p.white)}c.globalAlpha=1;
}
function plume(x,y,X,Y,bend,width,a,b){
 const dx=X-x,dy=Y-y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
 const midX=x+dx*.54+nx*bend,midY=y+dy*.54+ny*bend;
 const g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,a);g.addColorStop(.74,b);g.addColorStop(1,p.white);
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(midX+nx*width,midY+ny*width,X,Y);c.quadraticCurveTo(midX-nx*width,midY-ny*width,x,y);c.fillStyle=g;c.fill();
 c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(midX,midY,X,Y);c.strokeStyle=p.white+'9c';c.lineWidth=.85;c.stroke();
}
function phoenix(lit){
 const scale=clamp(h/432,.72,1.3)*(small?.82:1)*(1+.23*lit),beat=Math.sin(time*4.8),x=bird.x,y=bird.y+Math.sin(time*2.7)*4;
 // Long trailing feathers follow the previous positions of the bird.
 const back=Math.cos(bird.dir)<0?-1:1;
 for(let j=-3;j<=3;j++){
  const pts=[];const offset=j*7.2;
  for(let k=0;k<=26;k++){
   const f=k/26,pt=ribbon[Math.min(ribbon.length-1,Math.floor(k*(ribbon.length-1)/26))]||bird;
   const X=(pt.x*.66+x*.34)-back*scale*(120-Math.abs(j)*13)*f;
   const Y=pt.y*.66+y*.34+scale*(offset*1.9*f+Math.sin(f*6-time*2+j*.35)*f*18+30*f);
   pts.push([X,Y]);
  }
  const tint=[p.trim,p.hot,p.light,p.white,p.hot,p.light,p.trim][j+3];
  for(let k=1;k<pts.length;k++){const f=k/26;c.globalAlpha=1-f*.42;line(...pts[k-1],...pts[k],tint,(1-f*.91)*scale*5.2);if(k%4===0)dot(...pts[k],1,p.white)}
  c.globalAlpha=1;const [X,Y]=pts[26];plume(X+back*15*scale,Y-4,X-back*10*scale,Y+4,j*1.2,5*scale,tint,p.light);
 }
 c.save();c.translate(x,y);c.scale(back*scale,scale);c.rotate(clamp((aim.y-bird.y)*.003,-.44,.44));glow(0,0,61,p.light,.46);
 for(let j=0;j<10;j++)plume(-4,0,-67+j*8,-30-j*3+beat*14,11,9,p.hot,j%2?p.trim:p.light);
 plume(-38,6,28,-7,10,19,p.hot,p.light);plume(-28,7,23,-2,10,8,p.light,p.white);
 for(let i=0;i<12;i++){
  const a=i/11,X=-86+68*a,Y=-(16+60*a+beat*(11+22*a));
  plume(1,3,X,Y,14+15*a,12-3*a,p.hot,i%3===1?p.trim:p.light);
 }
 for(let i=0;i<7;i++)plume(2,4,-46+i*6,-4-i*5+beat*7,10,11,p.hot,i%2?p.light:p.trim);
 c.beginPath();c.moveTo(0,1);c.bezierCurveTo(22,3,12,-19,28,-18);c.lineWidth=10;c.strokeStyle=p.light;c.stroke();
 for(let i=0;i<3;i++)plume(25,-18,4+i*4,-29-i*6,-5,3,p.hot,p.light);
 dot(28,-18,7.3,p.light);plume(32,-19,43,-15,-3,4,p.white,p.light);dot(30,-19,2.3,'#35162a');dot(30.5,-19.6,.8,'#fff');
 c.restore();
}
function makeGlyph(){
 const stamp=document.createElement('canvas');stamp.width=270;stamp.height=82;const g=stamp.getContext('2d');g.font='900 84px Arial';g.fillStyle='white';g.textAlign='center';g.fillText('QMG',135,67);const pixels=g.getImageData(0,0,270,82).data;
 for(let i=0;i<270;i+=4)for(let j=0;j<82;j+=4)if(pixels[(270*j+i)*4+3]>120)glyph.push([i-135,j-41,Math.random()]);
}
function finale(elapsed,lit){
 const x=w*(small?.346:.34),y=h*.39,S=Math.min(w*(small?.57:.67)/270,h*.0041);
 if(elapsed<9&&Math.floor(elapsed*2.2)>lastBurst){lastBurst=Math.floor(elapsed*2.2);burst(w*(.12+.76*Math.random()),h*(.22+.38*Math.random()),62,h*.36)}
 if(elapsed<10){c.save();c.globalAlpha=lit*clamp(10-elapsed,0,1);glow(x,y,115*S,p.hill,.85);
  for(const [a,b,v] of glyph){const k=(1-lit)*(1-lit);dot(x+a*S+k*Math.cos(v*tau)*w*.4,y+b*S+k*Math.sin(v*tau)*h*.4,Math.max(1,S*1.75),Math.sin(v*20+time*6)>.2?p.white:p.light)}c.restore()}
}
function render(dt){
 c.drawImage(bg,0,0,w,h);const elapsed=finish===null?0:time-finish,t=clamp(elapsed/2,0,1),lit=t*t*(3-2*t);
 if(!theme){for(let j=0;j<4;j++)if(!(small&&lit>0&&j<2))lantern(w*[.06,.14,.88,.95][j],h*[.36,.30,.26,.39][j],(small?.49:.8)*(j%2?1.13:.84))}
 for(let j=0;j<45;j++){const x=w*((j*.37631)%1),y=h*((j*.28751)% .68);diamond(x,y,1.7+Math.sin(time*1.9+j),p.white+'97')}
 for(let j=0;j<49;j++){const x=w*.79+Math.sin(j*76+time*1.4)*w*.034,y=h*(.841+.0031*j);line(x,y,x+5+Math.sin(j*34+time)*6,y,p.light+'92',1.1)}
 if(lit){c.save();c.globalAlpha=lit*.27;for(let i=-2;i<=2;i++){const end=tx+h*(i*.45+Math.sin(time+i)*.24);c.beginPath();c.moveTo(tx,ty+unit*120);c.lineTo(end-40,0);c.lineTo(end+40,0);c.fillStyle=gradient(0,ty+unit*120,[p.light+'00',p.light]);c.fill()}c.restore()}
 tower(lit);
 if(!active){aim.x=w*(.39+.145*Math.sin(time*.64));aim.y=h*(.51+.09*Math.cos(time*.93))}
 if(finish!==null){aim.x=w*(.51+.27*Math.sin(elapsed*.98));aim.y=h*(.61+.09*Math.sin(elapsed*1.8))}
 const dx=aim.x-bird.x,dy=aim.y-bird.y;
 if(Math.abs(dx)>6)bird.dir=dx<0?Math.PI:0;
 const f=1-Math.exp(-dt*7);bird.x+=dx*f;bird.y+=dy*f;
 if(dt){ribbon.unshift({...bird});if(ribbon.length>19)ribbon.pop()}
 for(const [j,s] of stars.entries()){
  if(s.taken)continue;
  const x=s.x*w,y=s.y*h;
  if(active&&Math.hypot(bird.x-x,bird.y-y)<(small?24:30)){
   s.taken=true;score++;burst(x,y,28,100);$('#score').textContent=`✦ ${score} / 5`;
   $('#guide').textContent=['','Q 已点亮 · 继续追星','QM 已点亮 · 再点一颗','QMG 已点亮 · 还差两颗','最后一颗，点亮整座塔！','烟花绽放！点击「重玩」再来一次'][score];
   if(score===5){finish=time;lastBurst=-1}continue;
  }
  const a=Math.sin(time*3+j);glow(x,y,32+a*4,'#ffb531',.86);c.beginPath();c.arc(x,y,16+a*2,0,tau);c.strokeStyle='#ffeda989';c.lineWidth=1;c.stroke();diamond(x,y,13+a*2,'#ffda5d');diamond(x,y,8+a,'#fffde3');
 }
 phoenix(lit);if(finish!==null)finale(elapsed,lit);fireworks(dt);
}
function tick(now){
 frame=0;if(paused||document.hidden||!visible)return;
 if(now-prev>=1000/45){const dt=prev?Math.min((now-prev)/1000,.06):0;prev=now;time+=dt;render(dt)}
 frame=requestAnimationFrame(tick);
}
function schedule(){cancelAnimationFrame(frame);prev=0;$('#motion').textContent=paused?'▶':'Ⅱ';$('#motion').setAttribute('aria-label',paused?'继续游戏':'暂停游戏');if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
function reset(){
 stars=[[.22,.42],[.43,.25],[.51,.65],[.82,.55],[.28,.72]].map(([x,y])=>({x,y,taken:false}));
 bird={x:w*.38,y:h*.54,dir:0};aim={...bird};active=false;score=0;finish=null;ribbon=[];sparks=[];
 $('#score').textContent='✦ 0 / 5';$('#guide').textContent='点击星星，引凤凰点亮 QMG 电视塔';render(0);
}
function resize(){
 const oldW=w,oldH=h;w=canvas.clientWidth;h=canvas.clientHeight;small=w<620;if(!w||!h)return;
 dpr=Math.min(devicePixelRatio||1,2);bg.width=canvas.width=Math.round(w*dpr);bg.height=canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 tx=w*.655;ty=h*.117;unit=h*.00231;city();
 if(!bird)reset();else{for(const q of [bird,aim,...ribbon]){q.x*=w/oldW;q.y*=h/oldH}render(0)}
}
function steer(x,y){
 if(paused){paused=false;schedule()}
 if(finish!==null)return;active=true;
 const hit=stars.find(s=>!s.taken&&Math.hypot(x-w*s.x,y-h*s.y)<32);
 aim={x:hit?hit.x*w:clamp(x,10,w-10),y:hit?hit.y*h:clamp(y,16,h-10)};
}
function move(e){const r=canvas.getBoundingClientRect();steer(e.clientX-r.left,e.clientY-r.top)}
canvas.onpointerdown=e=>{held=true;canvas.setPointerCapture(e.pointerId);move(e)};
canvas.onpointermove=e=>{if(held||(e.pointerType==='mouse'&&!paused&&finish===null))move(e)};
canvas.onpointercancel=canvas.onpointerup=()=>{held=false};
canvas.onkeydown=e=>{const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(step){e.preventDefault();steer(aim.x+24*step[0],aim.y+24*step[1])}};
const looks=document.querySelectorAll('.looks button');looks.forEach((b,i)=>b.onclick=()=>{theme=i;p=themes[i];looks.forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)));city();render(0)});
$('#motion').onclick=()=>{paused=!paused;schedule()};$('#again').onclick=()=>{reset();paused=false;schedule()};
$('#save').onclick=()=>{
 const out=document.createElement('canvas');out.width=canvas.width;const bar=Math.round(Math.min(70,w*.105)*dpr);out.height=canvas.height+bar;const g=out.getContext('2d');g.drawImage(canvas,0,0);g.fillStyle=p.water;g.fillRect(0,canvas.height,out.width,bar);g.font=`600 ${Math.round(bar*.35)}px sans-serif`;g.textBaseline='middle';g.fillStyle=p.white;g.fillText('QMG  ·  凤凰追光  /  '+p.name,bar*.45,canvas.height+bar/2);g.textAlign='right';g.fillText('青岛市广播电视台',out.width-bar*.45,canvas.height+bar/2);
 $('#download').href=$('#poster').src=out.toDataURL('image/png');$('dialog').showModal();
};
$('#close').onclick=()=>$('dialog').close();
makeGlyph();resize();schedule();window.addEventListener('resize',resize);document.addEventListener('visibilitychange',schedule);
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(canvas);
})();
