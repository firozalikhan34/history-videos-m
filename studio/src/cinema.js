
// Story-specific cinematic foreground effects. Deterministic: a frame at t can be rendered during seeking and recording.
const W=1920,H=1080,P=Math.PI*2;
const clamp=x=>Math.max(0,Math.min(1,x));
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function stroke(c,pts,col,w=4){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke()}
function poly(c,pts,col){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()}
function oval(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,P);c.fillStyle=col;c.fill()}
function lamp(c,x,y,r=300,color='rgba(243,191,108,.3)'){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');rect(c,x-r,y-r,r*2,r*2,g)}
function label(c,t,x,y,size=42,col='#ded6cb',align='center'){c.save();c.font='600 '+size+'px "Noto Sans Devanagari",Arial,sans-serif';c.fillStyle=col;c.textAlign=align;c.shadowColor='#0b0f14';c.shadowBlur=8;c.fillText(t,x,y);c.restore()}
function finger(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);poly(c,[[-120,95],[-97,-28],[-65,-90],[-49,-68],[-49,-10],[-33,-129],[-7,-128],[-12,-5],[8,-140],[31,-137],[26,-8],[49,-121],[74,-114],[53,20],[80,-70],[102,-57],[95,60],[43,136]],'#b99681');stroke(c,[[-92,-8],[-54,25],[12,29]],'#6f564e',6);c.restore()}
function portrait(c,x,y,s=1,who='rahul',ghost=false){c.save();c.translate(x,y);c.scale(s,s);let hair=who==='girl'?'#15191e':'#252021',skin=ghost?'#b1b8b7':'#b2927e',shirt=who==='girl'?'#9e3046':who==='driver'?'#3d4a4b':'#405465';poly(c,[[-190,360],[-148,70],[-98,14],[98,14],[148,70],[190,360]],shirt);oval(c,0,-104,131,174,hair);oval(c,0,-88,108,150,skin);poly(c,[[-118,-195],[-85,-264],[48,-273],[119,-180],[65,-195],[-8,-221],[-86,-190]],hair);if(who==='girl'){stroke(c,[[-111,-210],[-127,127]],hair,32);stroke(c,[[110,-215],[127,127]],hair,32)}oval(c,-46,-104,12,ghost?8:7,ghost?'#d0e2de':'#272322');oval(c,45,-104,12,ghost?8:7,ghost?'#d0e2de':'#272322');stroke(c,[[-68,-147],[-23,-153]],hair,9);stroke(c,[[24,-153],[68,-149]],hair,9);stroke(c,[[0,-105],[-11,-57],[9,-57]],'#826d66',5);stroke(c,[[-29,1],[27,0]],ghost?'#5d6264':'#604f4a',5);if(who==='driver'&&ghost){stroke(c,[[-67,-184],[34,22]],'#713c43',12);stroke(c,[[71,-138],[20,-15]],'#6f343b',8)}if(who==='girl'){rect(c,-165,140,330,25,'#ba5c67')}c.restore()}
function handAndTicket(c,t,old=false){c.save();c.translate(980,540);c.rotate(Math.sin(t*2)*.025);rect(c,-320,-235,640,470,'#4a4039');rect(c,-304,-218,608,435,'#d1c29d');rect(c,-281,-194,563,388,'#efe0b6');label(c,old?'17 दिसंबर 1998':'पिपरिया',0,-95,52,'#342b29');label(c,old?'एकतरफा यात्रा':'अंतिम बस सेवा',0,-12,37,'#493e36');stroke(c,[[-218,30],[215,30]],'#8e7865',5);label(c,'10:17',0,100,51,'#4f3a39');c.restore();finger(c,490,855,1.3)}
function fogGlass(c,t){for(let i=0;i<8;i++){let x=70+i*260+Math.sin(t*.4+i)*65;lamp(c,x,420+(i%3)*170,450,'rgba(175,202,212,.035)')}}
function busDoor(c,t,open=false){rect(c,1160,190,520,860,'#0e141b');rect(c,1190,220,455,790,'#2c4038');rect(c,1230,255,376,694,'#08131c');stroke(c,[[1392,218],[1392,980]],'#4b5659',18);const a=open?clamp(t/2):0;poly(c,[[1200-a*320,245],[1376-a*140,225],[1376-a*140,970],[1200-a*320,980]],'#314e42');stroke(c,[[1270-a*270,275],[1270-a*270,944]],'#819391',12);lamp(c,1440,490,390,'rgba(206,228,223,.08)')}
function headlight(c,t){for(let side of [-1,1]){let x=970+side*290;lamp(c,x,680,390,'rgba(255,208,124,.34)');oval(c,x,680,49,43,'#ffe3a4');poly(c,[[x-30,670],[x+30,670],[x+side*350,970],[x-side*350,970]],'rgba(255,223,132,.05)')}}
function engine(c,t){for(let i=0;i<7;i++){let y=180+i*155;stroke(c,[[0,y+Math.sin(t*3+i)*15],[650,y+Math.sin(t*3+i)*15]],'#c8d1d011',4)}}
function phone(c,t){rect(c,700,130,520,830,'#080b12');rect(c,722,155,476,775,'#12202b');lamp(c,965,540,430,'rgba(65,130,165,.15)');label(c,'10:17',960,550,142,'#dfe8e5');label(c,'NO SIGNAL',960,635,36,'#f58b90')}
function roadCrash(c,t){let q=clamp((t-1)/4);c.save();c.translate(q*400,q*520);c.rotate(q*.29);rect(c,510,420,900,380,'#385344');for(let i=0;i<7;i++)rect(c,580+i*107,445,90,150,'#15242c');lamp(c,1300,650,370,'rgba(255,202,110,.2)');c.restore();if(q>.75)rect(c,0,0,W,H,'rgba(0,0,0,'+((q-.75)*2.1)+')')}
function memorial(c,rahul=false){rect(c,560,205,820,620,'#5a544c');rect(c,590,235,760,560,'#c4b9a6');for(let i=0;i<6;i++){let x=650+(i%3)*235,y=340+Math.floor(i/3)*210;rect(c,x-8,y-8,172,188,'#3a3735');rect(c,x,y,156,170,'#a09b8f');portrait(c,x+78,y+136,.2,i===3?'girl':i===4?'rahul':'passenger',true);if(rahul&&i===4){stroke(c,[[x-15,y-15],[x+168,y-15],[x+168,y+177],[x-15,y+177],[x-15,y-15]],'#a53545',12)}}}
function shadowPassengers(c,t){for(let i=0;i<4;i++){let x=380+i*320+Math.sin(t*.4+i)*25;oval(c,x,470,61,83,'#cad8d0a8');poly(c,[[x-70,535],[x+70,535],[x+140,1020],[x-140,1020]],'#596168ad');oval(c,x-20,463,7,5,'#111d20');oval(c,x+20,463,7,5,'#111d20')}}
function rain(c,time){for(let i=0;i<130;i++){let x=(i*173.3+time*440)%2200-120,y=(i*131.7+time*870)%1250-60;stroke(c,[[x,y],[x-13,y+44]],'#c6d7df30',2)}}
export function cinematicOverlay(c,scene,absoluteTime){let n=Number((scene.id||'').match(/\d+$/)?.[0]||0);if(!n)return;let t=Math.max(0,absoluteTime-scene.start);c.save();
switch(n){
case 1:case 6:case 9:fogGlass(c,t);break;
case 7:lamp(c,1340,615,290,'rgba(244,173,80,.24)');break;
case 10:headlight(c,t);break;
case 11:case 12:case 13:headlight(c,t);break;
case 15:finger(c,540,830,1.2);break;
case 17:case 18:case 19:engine(c,t);break;
case 20:handAndTicket(c,t);break;
case 23:case 35:phone(c,t);break;
case 24:case 25:case 26:portrait(c,1430,690,.9,'girl',true);break;
case 28:portrait(c,1250,640,1.1,'girl',true);break;
case 30:rect(c,0,0,W,H,'rgba(0,0,0,'+(.45+.45*Math.max(0,Math.sin(t*8)))+')');break;
case 31:case 32:shadowPassengers(c,t);break;
case 34:portrait(c,1360,680,1.05,'conductor',true);break;
case 37:case 38:handAndTicket(c,t,true);break;
case 40:case 41:finger(c,930,940,.8);break;
case 44:case 45:roadCrash(c,t);break;
case 48:engine(c,t);break;
case 50:case 51:portrait(c,1050,720,1.55,'driver',true);break;
case 52:busDoor(c,t,false);break;
case 53:shadowPassengers(c,t);break;
case 54:case 55:busDoor(c,t,true);break;
case 56:case 57:rain(c,t);break;
case 58:rain(c,t);break;
case 59:rect(c,0,0,W,H,'#05080d99');break;
case 60:rect(c,0,0,W,H,'rgba(0,0,0,'+(.2+.6*clamp(t/6))+')');break;
case 64:memorial(c,false);break;
case 65:memorial(c,false);portrait(c,950,780,.55,'girl',true);break;
case 66:case 67:memorial(c,true);break;
case 68:case 69:handAndTicket(c,t,true);break;
case 70:headlight(c,t);fogGlass(c,t);break;
default:break}
const fade=Math.min(clamp(t/.32),clamp((scene.end-absoluteTime)/.26));rect(c,0,0,W,H,'rgba(0,0,0,'+(1-fade)*.7+')');
let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(7,11,17,.2)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(4,5,9,.35)');rect(c,0,0,W,H,g);
c.restore()}
