const {createCanvas, GlobalFonts,Path2D,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
for(const [p,n] of [['dm-mono/DMMono_400Regular','Mono'],['space-grotesk/SpaceGrotesk_700Bold','Space'],['inter/Inter_700Bold','Bold'],['inter/Inter_400Regular','Body']])GlobalFonts.registerFromPath('fonts/'+p.split('/')[1]+'.ttf',n)
const W=1040,H=330,canvas=createCanvas(W,H),c=canvas.getContext('2d')
const {cityLevel,badge}=require('./data.cjs')
const name=process.argv[2],stats=JSON.parse(process.argv[3])
const {easy,medium,hard,solved,active,streak,js,py,other,contrib,days,repos}=stats
const stage=name==='github'?cityLevel(contrib):badge(solved)

const tau=Math.PI*2,{sin,cos,max,min,round}=Math, white='#f6f6ff',soft='#b9bad9',peach='#ffb673',pink='#ff729b',mint='#48e9d8',lilac='#b398ff',blue='#71ccff'
const accent=[soft,mint,lilac,pink,peach][stage]
function rect(x,y,w,h,f,r=0){c.fillStyle=f;if(r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)}
function ln(x,y,x2,y2,s,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=s;c.lineWidth=w;c.stroke()}
function poly(pts,f,s,w=1){c.beginPath();for(let p of pts)c.lineTo(...p);c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke()}}
function dot(x,y,r,f){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=f;c.fill()}
function arc(x,y,r,a,b,s,w=1){c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=s;c.stroke()}
function label(str,x,y,size,col=white,font='Body',align='left'){c.fillStyle=col;c.font=size+'px '+font;c.textAlign=align;c.fillText(String(str),x,y)}
function grad(x,y,u,v,...cols){let g=c.createLinearGradient(x,y,u,v);cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));return g}
function glow(x,y,r,col,alpha='77'){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+alpha);g.addColorStop(1,col+'00');rect(x-r,y-r,r*2,r*2,g)}
let seed=0
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function background(t,x){
 rect(0,0,W,H,'#0d1117');c.save();c.beginPath();c.roundRect(.5,.5,W-1,H-1,22);c.clip()
 rect(0,0,W,H,grad(0,0,1040,H,'#0b0c1e','#15122c','#0c1025'))
 glow(x,132,326,'#602dc4','60');glow(x+88,273,249,'#ce336f','30')
 seed=61
 for(let i=0;i<140;i++){let xx=x+(rng()-.5)*521,y=rng()*H;let a=.38+.29*cos(t*tau*(i%3+1)+i)
 c.globalAlpha=a;dot(xx,y,i%13?0.85:1.5,i%2?white:lilac)
 if(i%23===0){ln(xx-4,y,xx+4,y,lilac);ln(xx,y-4,xx,y+4,lilac)}
 }
 c.globalAlpha=1
}
function end(){c.restore();c.beginPath();c.roundRect(1,1,W-2,H-2,22);c.strokeStyle='#494069';c.lineWidth=2;c.stroke()}
function LC(x,y){c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round'
 c.lineWidth=6
 for(const [path,s] of [['M14 13L25 2','#ffffff'],['M34 15Q25 6 17 12L6 23Q1 29 7 34L14 41Q23 49 34 39','#ffb13c'],['M7 22L15 14','#ffffff'],['M18 27L39 27','#bebcd1']]){c.strokeStyle=s;c.stroke(new Path2D(path))}c.restore()}
function GH(x,y){c.save();c.translate(x,y);c.scale(2.8,2.8);c.fillStyle=white;c.fill(new Path2D('M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z'));c.restore()}
function leet(t){
 const x=212,y=165,phase=t*tau
 background(t,x)
 for(let i=-8;i<9;i++){for(let j=-5;j<=5;j++)dot(x+24*i,y+24*j,1,'#8471c53d')}
 if(stage){
for(let j=0;j<stage;j++){
 let a=phase+j*tau/stage;let u=x+150*cos(a),v=y+150*sin(a)
 glow(u,v,14,accent);poly([[u,v-7],[u+5,v],[u,v+7],[u-5,v]],accent,white,1)
}
arc(x,y,150,0,tau,accent+'55',1)
}
glow(x,y,140,'#733cae','44')
 for(let i=0;i<120;i++){
 const a=i*tau/120,rr=i%10?139:144
 ln(x+cos(a)*134,y+sin(a)*134,x+cos(a)*rr,y+sin(a)*rr,i%10?'#8f90cb7d':'#c3c5ef',i%10?1:2)
 }
 for(let i=0;i<6;i++){
 let a=i*tau/6+phase/2;arc(x,y,124,a,a+.75,i%2?'#655097':'#545c96',1.5)
 }
 for(let i=0;i<2;i++){
 let a=phase+Math.PI*i
 let col=i?mint:peach
 for(let j=0;j<36;j++){c.globalAlpha=(36-j)/36;arc(x,y,125,a-j*.027-.028,a-j*.027,col,2)}
 c.globalAlpha=1;let dx=x+125*cos(a),dy=y+125*sin(a);glow(dx,dy,19,col,'aa');dot(dx,dy,4.3,white)
 }
 let a=-tau/4
 for(let [v,col] of [[easy,mint],[medium,peach],[hard,pink]]){
 if(!v)continue;let b=a+v/solved*tau
 c.save();c.shadowColor=col+'88';c.shadowBlur=15
 const gap=min(.022,(b-a)/5);arc(x,y,107,a+gap,b-gap,col,13)
 c.restore();arc(x,y,97,a+gap,b-gap,col+'99',1.3)
 a=b
 }
 dot(x,y,90,grad(0,78,0,255,'#1d1838','#0e1128'))
 for(let i=0;i<4;i++)arc(x,y,86,i*tau/4-phase+.25,i*tau/4-phase+.68,'#a694f47f',2)
 label(solved,x,y+11,solved>=1000?55:68,white,'Space','center');label('SOLVED',x,y+43,19,'#c8bfee','Mono','center')
 LC(434,33);label('LeetCode',494,69,38,white,'Space');label(['@Akshat6111','250 CLUB','500 CLUB','750 CLUB','1K CLUB'][stage],988,65,20,accent,'Mono','right')
 for(let [i,l,n,col] of [[0,'Easy',easy,mint],[1,'Medium',medium,peach],[2,'Hard',hard,pink]]){
 let yy=120+i*50;label(l,436,yy+7,23,white)
 let w=356*n/solved
 rect(558,yy-6,356,12,'#2d294b',5)
 c.save();c.beginPath();c.roundRect(558,yy-6,w,12,5);c.clip();rect(558,yy-6,w,12,grad(558,0,558+w,0,col+'af',col))
 let h=558+((t*2+i*.18)%1)*(w+126)-63
 rect(h-54,yy-6,108,12,grad(h-54,0,h+54,0,'#ffffff00','#ffffffe0','#ffffff00'))
 c.restore()
 for(let k=1;k<20;k++)rect(558+k*17.8,yy-6,2,12,'#17152f')
 label(n,988,yy+8,27,col,'Bold','right')
 }
 ln(436,253,988,253,'#464164')
 label(active,436,297,27,white,'Space');label('active days',494,296,20,soft)
 label(streak,713,297,27,white,'Space');label('days · longest streak',776,296,20,soft)
 end()
}
const cx=785, cy=196
const iso=(x,y,z=0)=>[cx+(x-y)*39,cy+(x+y)*18-z]
function tile(x,y,z,r,f,s,w){poly([[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]].map(([a,b])=>iso(a,b,z)),f,s,w)}
function github(t){
 const ph=t*tau
 background(t,795);GH(46,35);label('GitHub',106,71,38,white,'Space')
 const colors=[lilac,mint,peach]
 let j=0
 for(let [n,title,x] of [[repos,'Public repos',46],[contrib,'Contributions',218],[days,'Active days',408]]){
 label(n,x,159,n>999?50:57,white,'Space');label(title,x,190,21,soft)
 if(j++<2)ln(x+(j===1?144:160),114,x+(j===1?144:160),188,'#474266')
 }
 ln(46,218,541,218,'#423957');label('Repos by primary language',46,252,19,soft)
 for(let [i,x,labelname] of [[0,46,js+' JavaScript'],[1,244,py+' Python'],[2,401,other+' Other']]){
 rect(x,279,13,13,colors[i],3);label(labelname,x+24,294,21,white,'Space')
 }
 // Isometric city. Up to twenty building footprints, each tinted by primary language.
 for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
 let lim=max(Math.abs(j),Math.abs(k))
 if(lim<3)tile(j,k,-11,.47,'#211a44','#47367e',1)
 if(lim<3 || Math.abs(j)+Math.abs(k)<5)tile(j,k,-2,.47,lim===3?'#231c42':'#282053',lim===3?'#443a70':'#665496',1)
 }
 for(let i=0;i<4;i++){
 let a=i+0.5-2,b=((t+i*.23)%1)*6-3
 let from=iso(a,-2.7),to=iso(a,2.7)
 ln(...from,...to,'#745980',.8)
 let u=iso(a,b),v=iso(a,b-.4)
 ln(...u,...v,colors[i%3],2);glow(...u,8,colors[i%3]);dot(...u,2,white)
 }
 const lots=[[-2,-1,68,0],[-2,2,58,1],[1,-2,60,2],[0,-1,122,0],[-1,1,89,2],[1,0,98,1],[2,-1,57,0],[0,2,44,0],[1,1,77,0],[2,1,39,2]]
 lots.push(...[[-2,1,54,0],[2,-2,61,1],[-1,-1,81,0],[1,2,42,2],[2,2,31,0],[0,-2,75,1],[-1,2,41,0],[2,0,48,2],[-2,0,66,0],[1,-1,63,1]].slice(0,max(0,repos-10)))
 lots.length=min(20,repos)
 // Allocate up to 20 towers in proportion to the three language groups.
 const groups=[js,py,other].map(n=>n*lots.length/repos)
 const used=[0,0,0]
 for(const lot of lots){
   const deficits=groups.map((n,k)=>n-used[k])
   let k=deficits.indexOf(max(...deficits))
   lot[3]=k;used[k]++
 }
 for(let [i,[x,y,h,k]] of [...lots.entries()].sort((a,b)=>a[1][0]+a[1][1]-b[1][0]-b[1][1])){
 let col=colors[k],r=.405
 h=h*(.62+.105*stage)+2*sin(ph+i*1.3)
 if(stage>=4&&i%2===0)h+=9
 const [u,v]=iso(x,y),w=39*2*r,d=18*2*r
 const base=['#34205f','#103848','#51213d'][k]
 const level=v-h
 tile(x,y,1,.46,col+'6e',col+'bb',1)
 for(let side of [-1,1]){
 let x1=u+side*w
 poly([[u,v+d],[x1,v],[x1,level],[u,level+d]],grad(0,level,0,v,side<0?col+'b0':col+'60',base,'#15112f'),col+'a8',1)
 for(let row=0;row<Math.floor((h-6)/8);row++)for(let a=0;a<4;a++){
 let f=.095+a*.228,y1=v+d*(1-f)-7-row*8,xx=u+side*f*w
 let m=cos(row*1.7+a*4+i*12+ph*2)
 ln(xx,y1,xx+side*.14*w,y1-.14*d,m>.60?white+'df':m>-.1?col+'b0':'#14102e98',2.8)
 }
 let s=(t*2+i*.21)%1
 c.globalAlpha=sin(s*Math.PI);ln(u,v+d-h*s,x1,v-h*s,col,2.5);c.globalAlpha=1
 }
 tile(x,y,h,r,col,white+'a8',1)
 tile(x,y,h+1,.29,base,col,1)
 tile(x,y,h+2,.21,col+'c9')
 if(stage>=1&&(i===3||i===4||i===6)){
 ln(u,level,u,level-21,'#d4c5ff',1.5);dot(u,level-21,2.4,white)
 glow(u,level-21,14+6*cos(ph*3+i),col,'de')
 }
 }

 if(stage>=2){
 for(let j=0;j<3;j++){
 let v=((t+j/3)%1),x=590+390*v,y=295-90*Math.abs(v-.5)*2
 let col=[pink,mint,peach][j]
 ln(x-18,y+(v<.5?-8:8),x,y,col+'88',2);glow(x,y,14,col);rect(x-7,y-3,14,6,col,3);rect(x-4,y-2,7,3,white,1)
 }}
 if(stage>=3){
 for(let j=0;j<(stage===3?1:3);j++){
 let a=ph+j*tau/3,u=788+187*cos(a),v=100+57*sin(a)+7*cos(ph*5)
 glow(u,v,19,mint);ln(u-13,v-2,u+13,v-2,white,2)
 for(let q of [-1,1]){ln(u+q*12,v,u+q*12,v-6,lilac,3);ln(u+q*12-7,v-7,u+q*12+7,v-7,mint,2)}
 rect(u-7,v-5,14,9,'#a19bef',4);dot(u,v,3,white)
 }}
 if(stage>=4){
 for(let j=0;j<2;j++){
 let u=620+j*326,v=180+10*sin(ph+j)
 poly([[u-40,v-98],[u+40,v-98],[u,v]],grad(0,v-98,0,v,mint+'05',mint+'66'))
 c.beginPath();c.ellipse(u,v-84,32,10,0,0,tau);c.strokeStyle=mint;c.stroke()
 label(j?'{}':'</>',u,v-93,24,mint,'Mono','center')
 }}
 if(stage===5){
 let u=645+59*sin(ph),v=40+13*cos(ph);c.save();c.translate(u,v);c.rotate(-.34)
 glow(0,0,28,peach);ln(-25,0,25,0,white,2)
 for(let k of [-1,1])for(let j=0;j<3;j++)rect(k*(13+j*6)-2.5,-7,5,14,'#8faaff')
 rect(-7,-8,14,16,peach,3);arc(0,-10,7,0,Math.PI,white,3)
 c.restore()
 }
 end()
}


for(let i=0;i<120;i++){
 (name==='github'?github:leet)(i/120)
 if(!i)fs.writeFileSync('assets/'+name+'.png',canvas.toBuffer('image/png'))
 let b=canvas.data(),n=0
 while(n<b.length)n+=fs.writeSync(1,b,n,b.length-n)
}
