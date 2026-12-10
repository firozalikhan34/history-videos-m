
const W=1920,H=1080,TAU=2*Math.PI;
const clamp=x=>Math.max(0,Math.min(1,x));
const g=(c,x,y,r,col)=>{const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(x-r,y-r,r*2,r*2)};
function label(c,t,x,y,size=48,color='#e8e4d9'){c.save();c.font='bold '+size+'px "Noto Sans Devanagari",Arial,sans-serif';c.fillStyle=color;c.textAlign='center';c.shadowColor='#020610';c.shadowBlur=14;c.fillText(t,x,y);c.restore()}
function line(c,pts,col,w=7){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
function busInteriorDoor(c,t,open){const f=open?clamp(t/2.4):0;c.fillStyle='#0c1b25';c.fillRect(1380,235,440,670);c.fillStyle='#536e6c';c.fillRect(1410,260,380,620);c.fillStyle='#09202c';c.fillRect(1435,280,334,580);c.save();c.translate(1435,280);c.transform(1,0,-f*.36,1,0,0);c.fillStyle='#395c57';c.fillRect(0,0,153,585);line(c,[[147,15],[147,570]],'#acc0b6',8);c.restore();g(c,1600,490,330,'rgba(192,224,223,.19)')}
function mobile(c,t){c.save();c.translate(965,520);c.rotate(Math.sin(t*2)*.014);c.fillStyle='#0c1119';c.fillRect(-235,-360,470,740);c.fillStyle='#142b3a';c.fillRect(-211,-330,422,678);g(c,0,-40,370,'rgba(92,150,188,.11)');label(c,'10:17',0,5,116,'#e2edf1');label(c,'NO SIGNAL',0,82,30,'#e7959c');c.restore()}
function ticket(c,t,back=false){c.save();c.translate(960,555);c.rotate(Math.sin(t*2.1)*.018);c.fillStyle='#eadcb7';c.fillRect(-340,-225,680,460);c.strokeStyle='#786858';c.lineWidth=10;c.strokeRect(-322,-210,645,430);label(c,back?'यात्रा अभी अधूरी है':'17 दिसंबर 1998',0,-80,52,'#423a35');label(c,back?'अगली बस आज रात आएगी':'पिपरिया · आखिरी सवारी',0,28,40,'#534b41');line(c,[[-260,80],[260,80]],'#857765',4);label(c,'10:17',0,157,35,'#53483c');c.restore()}
function poster(c,rahul=false){c.save();c.fillStyle='#b9b0a2';c.fillRect(465,220,990,660);c.fillStyle='#4a4441';c.fillRect(500,245,920,600);c.fillStyle='#d9cdb8';c.fillRect(522,265,875,565);label(c,'17 दिसंबर 1998',960,325,48,'#453c36');for(let i=0;i<6;i++){let x=584+(i%3)*275,y=360+Math.floor(i/3)*210;c.fillStyle=i===4&&rahul?'#944856':'#666464';c.fillRect(x-7,y-7,222,174);c.fillStyle='#a7aaa8';c.fillRect(x+7,y+8,188,146);c.fillStyle='#777d7b';c.beginPath();c.ellipse(x+100,y+64,36,46,0,0,TAU);c.fill();c.beginPath();c.moveTo(x+37,y+146);c.lineTo(x+63,y+102);c.lineTo(x+137,y+102);c.lineTo(x+166,y+146);c.fill()}c.restore()}
function people(c,t){for(let i=0;i<5;i++){const x=385+i*281,y=800+Math.sin(t*.6+i)*9;c.fillStyle='#0b1925';c.beginPath();c.ellipse(x,y-260,48,68,0,0,TAU);c.fill();c.beginPath();c.moveTo(x-72,y-180);c.lineTo(x+70,y-180);c.lineTo(x+100,y+190);c.lineTo(x-100,y+190);c.fill();g(c,x,y-265,80,'rgba(194,221,226,.12)')}}
function shadow(c,t){c.save();c.translate(1460+Math.sin(t*.45)*30,380);c.globalAlpha=.33;c.fillStyle='#000d14';c.beginPath();c.ellipse(0,0,70,90,0,0,TAU);c.fill();c.beginPath();c.moveTo(-72,85);c.lineTo(72,85);c.lineTo(135,700);c.lineTo(-130,700);c.fill();c.restore()}
function busSpeed(c,t){for(let i=0;i<22;i++){let y=i*52+(t*120%60);line(c,[[0,y],[300+100*Math.sin(i),y-20]],'rgba(203,225,223,.12)',3);line(c,[[1650,y+35],[W,y]],'rgba(203,225,223,.12)',3)}}
function lightFail(c,t){const flicker=Math.sin(t*13)*Math.sin(t*7);c.fillStyle='rgba(1,3,8,'+(.62+(flicker>.35?.34:0))+')';c.fillRect(0,0,W,H)}
function fall(c,t){const p=clamp(t/6);c.save();c.translate(900+p*480,670+p*360);c.rotate(.58*p);c.fillStyle='#416858';c.beginPath();c.roundRect(-400,-185,800,370,50);c.fill();for(let i=0;i<6;i++){c.fillStyle='#152d36';c.fillRect(-310+i*108,-135,90,175)}c.restore();if(p>.68){c.fillStyle='rgba(0,0,0,'+((p-.68)*2.2)+')';c.fillRect(0,0,W,H)}}
function glare(c,t){let x=690+Math.sin(t*.6)*60;g(c,x,580,440,'rgba(250,206,117,.4)');g(c,x+490,590,440,'rgba(250,206,117,.4)')}
function visualText(c,n,t){if(n===38||n===69||n===67)return;const headings={10:'',15:'',30:'',34:'',45:'',60:''};if(!(n in headings))return}
export function sceneAction(c,s,clock){if(!s)return;const n=Number((s.id||'').match(/\d+$/)?.[0]||0),t=Math.max(0,clock-s.start);
c.save();
switch(n){
case 6:case 7:case 9:g(c,1370,555,460,'rgba(246,197,116,.13)');break;
case 10:case 11:glare(c,t);break;
case 12:for(let i=0;i<7;i++)line(c,[[400+i*120,425],[410+i*120,475]],'#b8d2d122',4);break;
case 15:g(c,600,820,370,'rgba(209,165,134,.11)');break;
case 18:people(c,t);break;
case 20:ticket(c,t);break;
case 23:case 35:mobile(c,t);break;
case 24:shadow(c,t);break;
case 30:lightFail(c,t);break;
case 31:case 32:people(c,t);break;
case 37:case 38:ticket(c,t);break;
case 44:case 45:fall(c,t);break;
case 48:case 49:busSpeed(c,t);break;
case 52:case 55:busInteriorDoor(c,t,n===55);break;
case 53:people(c,t);break;
case 56:busSpeed(c,t);break;
case 58:busSpeed(c,t);break;
case 59:c.fillStyle='rgba(0,0,0,.62)';c.fillRect(0,0,W,H);break;
case 60:c.fillStyle='rgba(0,0,0,'+clamp(t/6)*.88+')';c.fillRect(0,0,W,H);break;
case 64:case 65:case 66:case 67:poster(c,n===67);break;
case 68:ticket(c,t);break;
case 69:ticket(c,t,true);break;
case 70:glare(c,t);break;
default:break}
c.restore()}
