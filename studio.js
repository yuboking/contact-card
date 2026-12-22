'use strict';
const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d');
c.scale(2,2);
const names=['建筑原貌','彩绒毛衣','海浪蓝','樱花季','星空夜','红格大衣'];
const parts=['整栋','楼顶','上层','下层'];
const colors=[['#d6e8ee','#4788aa','#d32e32','#f9fbff'],['#1747a2','#ef3924','#ffbf13','#fff2cd'],['#065d98','#09a2c3','#71e4dd','#e6ffff'],['#bd4776','#ff9bac','#88476e','#fff0da'],['#252454','#6348aa','#ffad58','#fff1be'],['#a91b2d','#163a44','#f7bc66','#ffedc5']];
const samples=['repeating-linear-gradient(90deg,#e9f0f5 0 4px,transparent 4px 17px),repeating-linear-gradient(#4a859f 0 10px,#f8fbff 10px 13px)','repeating-linear-gradient(115deg,#1747a2 0 14px,#fff2cd 14px 18px,#ef3924 18px 32px,#ffbf13 32px 46px)','radial-gradient(ellipse at 50% 110%,#065d98 32%,#e6ffff 33% 39%,#09a2c3 40% 55%,#71e4dd 56% 65%,#065d98 66%)','radial-gradient(circle,#fff0da 24%,transparent 26%) 0 0/17px 17px,#e67d99','radial-gradient(circle,#fff1be 9%,transparent 11%) 0 0/19px 14px,linear-gradient(135deg,#252454,#8050bc)','repeating-linear-gradient(90deg,transparent 0 8px,#153b4c99 8px 16px,#f7bc66 16px 18px,transparent 18px 23px),repeating-linear-gradient(#ab1f36 0 10px,#143c46 10px 18px,#edba74 18px 20px)'];
let outfit=[0,0,0],area=0,mission=null,deadline=0,clock;
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function line(x,y,X,Y,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function disc(x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
function shape(points,color){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill()}
function gradient(y,h,a,b){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function star(x,y,r,color){const points=[];for(let i=0;i<8;i++){const a=i*Math.PI/4,d=i%2?r*.29:r;points.push([x+Math.cos(a)*d,y+Math.sin(a)*d])}shape(points,color)}
function pattern(id,x,y,w,h){
 const [base,accent,edge,cream]=colors[id];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();rect(x,y,w,h,base);
 if(id===1){
  rect(x,y,w,h,y<300?edge:accent);rect(250,y,100,h,base);
  for(let i=x;i<x+w;i+=35)for(let j=y+12;j<y+h;j+=38){if(i>245&&i<350)continue;shape([[i,j-6],[i+5,j],[i,j+6],[i-5,j]],'#fff4c958')}
 }else if(id===2){
  for(let j=y;j<y+h+36;j+=18)for(let i=x-25+(j-y)%36;i<x+w+30;i+=52){disc(i,j,29,cream);disc(i,j,26,accent);disc(i,j,20,edge);disc(i,j,17,base);disc(i,j,10,accent)}
 }else if(id===3){
  rect(x,y,w,h,gradient(y,h,accent,base));for(let j=y+10;j<y+h;j+=50)for(let i=x+((j-y)%100);i<x+w+12;i+=94){for(let k=0;k<5;k++){const a=k*1.257;disc(i+10*Math.cos(a),j+10*Math.sin(a),8,'#fff0e7cf')}disc(i,j,4,'#e69832')}
 }else if(id===4){
  rect(x,y,w,h,gradient(y,h,base,accent));for(let k=0;k<55;k++){const i=x+(k*117.63)%w,j=y+(k*71.21)%h;star(i,j,k%7===0?9:3,k%3?cream:edge)}
 }else if(id===5){
  for(let i=x;i<x+w;i+=50){rect(i,y,18,h,'#092b3aaa');rect(i+28,y,2,h,edge)}for(let j=y;j<y+h;j+=50){rect(x,j,w,18,'#092b3aaa');rect(x,j+28,w,2,edge)}
 }
 c.restore();
}
function knit(x,y,w,h){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.lineCap='round';for(let i=x;i<x+w;i+=8)for(let j=y;j<y+h;j+=8){line(i,j,i+3,j+6,'#07122644',3);line(i+6,j,i+3,j+6,'#ffffff56',2.5)}c.restore()}
function braid(x,y,X,Y,color,size=10){c.save();c.lineCap='round';line(x,y+3,X,Y+3,'#09193570',size+2);line(x,y,X,Y,color,size);c.setLineDash([1.8,5]);c.lineCap='butt';line(x,y,X,Y,'#421f283d',size);c.restore()}
function letter(char,y,size,cream){
 c.save();c.font='900 '+size+'px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle='#09223f';c.lineWidth=12;c.strokeText(char,300,y+5);c.fillStyle=cream;c.fillText(char,300,y);c.strokeStyle=cream;c.lineWidth=4;c.strokeText(char,300,y);c.strokeStyle='#794b334d';c.lineWidth=1.7;c.setLineDash([3,4]);c.strokeText(char,300,y);c.restore();
}
function wall(x,y,w,rows,id,lettering){
 const h=rows*22;
 if(!id){
  rect(x,y,w,h,gradient(y,h,'#fffdf1','#c7dce3'));
  const cols=(w-70)/2/24;
  for(let r=0;r<rows;r++){
   const Y=y+r*22;
   for(let i=0;i<cols;i++)for(const X of [x+5+i*24,x+w-21-i*24]){
    rect(X-1,Y+3,18,17,'#ffffff');rect(X,Y+3,16,16,'#1b4056');rect(X+2,Y+6,14,13,gradient(Y,20,'#296684',r%5===1?'#9fd8e5':'#6b9ab1'));rect(X+8,Y+4,1,15,'#c5d9da');
   }
   rect(265,Y,70,22,gradient(Y,22,'#14527a','#4989a8'));for(let i=265;i<=335;i+=14)rect(i,Y,1.5,22,'#8eb9cb');
   if(r%3===2)rect(262,Y+17,76,5,'#edf5f4');
  }
  rect(x,y,4,h,'#fbfbf2');rect(x+w-5,y,5,h,'#9ebccf');
 }else{
  const [base,accent,edge,cream]=colors[id];pattern(id,x,y,w,h);
  for(const X of [x+9,x+w-28]){rect(X,y,19,h,'#06234266');for(let j=y+9;j<y+h-9;j+=22){rect(X+3,j,13,12,'#112c4b');rect(X+4,j+1,11,3,'#fff7ce99')}}
  knit(x,y,w,h);braid(x+5,y,x+5,y+h,edge,10);braid(x+w-5,y,x+w-5,y+h,edge,10);
  braid(x+30,y,x+30,y+h,cream,5);braid(x+w-30,y,x+w-30,y+h,cream,5);
  for(const [char,dy] of lettering)letter(char,y+dy,137,cream);
  braid(x+1,y+2,x+w-1,y+2,cream,9);
 }
}
function roof(id){
 const [base,accent,edge,cream]=colors[id];line(300,43,300,105,'#435369',4);rect(294,62,12,31,'#c48c36');rect(297,62,3,31,'#fff5ba');disc(300,42,4,'#d94038');
 c.save();shape([[188,164],[210,132],[248,99],[352,99],[390,132],[412,164]],id?base:'#d32e32');c.clip();
 if(id){pattern(id,186,99,228,66);knit(186,99,228,66)}else{
  shape([[213,160],[249,109],[351,109],[387,160]],'#105779');rect(219,143,162,18,'#214363');for(let i=228;i<380;i+=13)line(i,110,i,165,'#6899ae',1.6);
  line(221,136,379,136,'#8cbdc9',2);line(248,100,352,100,'#ff7259',5)
 }
 c.restore();if(id){braid(192,160,248,101,edge);braid(408,160,352,101,edge);braid(248,101,352,101,cream);disc(300,84,17,cream);disc(296,79,9,'#ffffff80')}
}
function draw(){
 c.clearRect(0,0,600,780);c.save();c.translate(300,729);c.scale(1,.066);disc(0,0,234,'#3d748326');c.restore();
 roof(outfit[0]);wall(193,160,214,4,outfit[1],[]);wall(169,248,262,6,outfit[1],[]);wall(145,380,310,14,outfit[2],[['M',85],['G',233]]);
 if(outfit[1]){rect(232,235,136,27,colors[outfit[1]][0]);knit(232,235,136,27);letter('Q',268,137,colors[outfit[1]][3])}
 rect(141,688,318,44,'#865249');rect(141,688,318,5,'#503a38');for(let i=149;i<=438;i+=26)rect(i,702,15,28,'#24415a');rect(242,699,116,33,'#173c59');for(let i=250;i<357;i+=16)rect(i,700,2,32,'#b6dbe5');rect(230,696,140,6,'#ead2aa');rect(137,730,326,5,'#658396');rect(221,731,158,6,'#fff');
 if(outfit[2])braid(144,688,456,688,colors[outfit[2]][3],13);
 const label=outfit.every(i=>i===outfit[0])?names[outfit[0]]:'自由混搭';$('#look').textContent=label;canvas.setAttribute('aria-label',outfit.map((v,i)=>parts[i+1]+names[v]).join('，'));
 document.querySelectorAll('.tabs button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===area)));
 document.querySelectorAll('.swatch').forEach((el,i)=>el.setAttribute('aria-pressed',String(area?outfit[area-1]===i:outfit.every(v=>v===i))));
}
function update(){if(mission){const next=outfit.findIndex((v,i)=>v!==mission[i]);if(next>=0)area=next+1;draw();if(next<0)end(performance.now()<=deadline);else tick()}else draw()}
parts.forEach((part,i)=>{const b=document.createElement('button');b.textContent=part;b.onclick=()=>{area=i;draw()};$('.tabs').append(b)});
names.forEach((name,i)=>{const b=document.createElement('button');b.className='swatch';const s=document.createElement('span');s.className='sample';s.style.background=samples[i];b.append(s,name);b.onclick=()=>{if(area)outfit[area-1]=i;else outfit.fill(i);update()};$('.wardrobe').append(b)});
function shuffle(){const pool=[1,2,3,4,5];return [0,1,2].map(()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0])}
$('#random').onclick=()=>{outfit=shuffle();area=0;update()};
function end(won){clearInterval(clock);mission=null;$('#timer').textContent=won?'挑战成功 · '+(30-(deadline-performance.now())/1000).toFixed(1)+' 秒':'时间到';$('#goal').textContent=won?'三处搭配全部正确！可以保存这套作品。':'这套搭配已保留，再试试？';$('#play').textContent='再来一次 →';$('#random').disabled=false;$('#look').textContent=won?'挑战成功':'挑战结束'}
function tick(){const seconds=Math.ceil((deadline-performance.now())/1000);if(seconds<=0){end(false);return}$('#timer').textContent='剩余 '+seconds+' 秒';const i=outfit.findIndex((v,k)=>v!==mission[k]);$('#look').textContent=seconds+' 秒 · '+parts[i+1]+'换'+names[mission[i]]}
$('#play').onclick=()=>{clearInterval(clock);mission=shuffle();outfit=[0,0,0];area=1;draw();$('#random').disabled=true;$('#play').textContent='重新开始';$('#goal').textContent=mission.map((v,i)=>parts[i+1]+'：'+names[v]).join(' · ');deadline=performance.now()+30000;tick();clock=setInterval(tick,250)};
$('#save').onclick=()=>{const p=document.createElement('canvas');p.width=1200;p.height=1740;const g=p.getContext('2d');g.fillStyle='#d9f2fa';g.fillRect(0,0,p.width,p.height);g.drawImage(canvas,0,0);g.fillStyle='#09293c';g.textAlign='center';g.font='bold 55px sans-serif';g.fillText('青岛广电大厦 · 我的换装作品',600,1600);g.font='32px sans-serif';g.fillText('青岛市广播电视台   /   全媒体技术中心   ·   互动实验室',600,1675);$('#download').href=$('#poster').src=p.toDataURL('image/png');$('dialog').showModal()};
$('#back').onclick=()=>$('dialog').close();draw();
