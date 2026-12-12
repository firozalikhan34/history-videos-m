
export function paint(c,i,z,s){
const W=1920,H=1080,k=s.kind, p=z/7;
const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}, oval=(x,y,a,b,f)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=f;c.fill()}, poly=(a,f)=>{c.beginPath();a.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()}, line=(a,f,w=3)=>{c.beginPath();a.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}, grad=(x,y,X,Y,a,b)=>{let g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,a);g.addColorStop(1,b);return g}, txt=(v,x,y,size=44,color='#263c42')=>{c.fillStyle=color;c.font='600 '+size+'px sans-serif';c.textAlign='center';c.fillText(v,x,y);c.textAlign='left'}, r=n=>{let v=Math.sin(n*127.1+i*19.3)*43758.5453;return v-Math.floor(v)};
const profiles={nizam:['#176e65','#e7d6a3','#b77c50',1],shah:['#a52e48','#f0c76d','#c58d65',2],mubariz:['#344b82','#d5a85c','#a86c46',3],bajirao:['#b95b25','#f4d68c','#bd8559',4],guard:['#727f46','#d5bb86','#a56b45',5],scribe:['#8d5e83','#e8d6ba','#ce986d',6],civil:['#377f99','#e9b25f','#b77c50',7],woman:['#a34f74','#f3bf60','#c38a60',8],aurangzeb:['#e2d7b7','#f5e7ca','#bb855e',9]};
function person(x,y,scale,role='guard',walk=false,gesture=false,flip=1){
let [cloth,turban,skin,id]=profiles[role]||profiles.guard, a=walk?Math.sin(z*5+x*.01)*17:0,b=Math.sin(z*2+x*.01)*3;
c.save();c.translate(x,y+b);c.scale(scale*flip,scale);
oval(0,0,46,10,'#51452b30');line([[-14,-72],[-17+a,-9]],'#58463c',19);line([[14,-72],[18-a,-9]],'#58463c',19);oval(-17+a,-4,18,7,'#48382c');oval(18-a,-4,18,7,'#48382c');
poly([[-28,-145],[-43,-125],[-32,-67],[-49,-30],[48,-30],[31,-70],[42,-125],[25,-145]],grad(-45,-130,45,-50,cloth,'#e0b881'));poly([[-27,-143],[28,-143],[19,-40],[-20,-40]],cloth);line([[-26,-135],[25,-58]],turban,9);line([[-33,-83],[33,-83]],'#e5b95f',7);for(let j=0;j<5;j++)oval(4,-135+j*10,2,2,'#f5dc91');
line([[-34,-126],[-48,-99],[-35+a*.5,-75]],cloth,19);oval(-35+a*.5,-75,8,10,skin);line([[34,-126],[49,-100],[gesture?78:35-a*.5,gesture?-132:-75]],cloth,19);oval(gesture?78:35-a*.5,gesture?-132:-75,9,10,skin);
rect(-9,-158,18,18,skin);oval(0,-180,25+id%3,32,skin);oval(-24,-179,5,9,skin);oval(24,-179,5,9,skin);
if(id!==8){poly([[-23,-174],[-17,-151],[0,-145-id%3*4],[19,-153],[23,-174],[13,-163],[-13,-163]],id===1||id===9?'#e1ddd0':'#44342d');line([[-13,-168],[0,-171],[13,-168]],'#49362b',4)}else{oval(0,-181,30,35,'#46312b');oval(0,-178,23,28,skin);oval(0,-191,3,3,'#b22f36');}
line([[-16,-187],[-6,-189]],'#513a2c',2);line([[6,-189],[16,-187]],'#513a2c',2);if(Math.sin(z*1.7+x)>.98){line([[-14,-182],[-7,-182]],'#49362b',2);line([[7,-182],[14,-182]],'#49362b',2)}else{oval(-10,-182,3,2,'#342c28');oval(10,-182,3,2,'#342c28')}line([[0,-182],[-3,-174],[3,-174]],'#9c6346',2);
oval(0,-207,34,18,turban);for(let j=0;j<4;j++)line([[-28+j*5,-207+j*3],[19+j*2,-217+j*4]],'#8b674b70',2);if(id<5){oval(0,-210,6,8,'#c48b2e');poly([[0,-217],[8,-242],[14,-217]],'#f4e9bd')}if(id===8)oval(22,-164,4,7,'#f3c963');
c.restore();}
function horse(x,y,sc,role,dir=1){c.save();c.translate(x,y);c.scale(sc*dir,sc);let a=Math.sin(z*7+x)*20,col=['#a46a42','#d8c4a0','#735341'][Math.floor(r(x)*3)];oval(0,0,110,15,'#51452b30');for(let j=0;j<4;j++){let X=-65+j*42;line([[X,-78],[X+(j%2?a:-a),-38],[X-(j%2?a:-a),0]],col,14);line([[X-(j%2?a:-a),0],[X-(j%2?a:-a)+12,0]],'#493b32',9)}oval(0,-92,95,48,col);poly([[52,-95],[69,-180],[104,-195],[124,-163],[91,-143],[83,-77]],col);oval(112,-171,28,15,col);poly([[78,-189],[76,-219],[91,-195]],col);oval(102,-182,3,3,'#292723');line([[-85,-95],[-122,-130],[-137,-70+Math.sin(z*4)*14]],'#493b32',12);rect(-35,-135,75,50,'#a63e35');line([[-30,-95],[30,-95]],'#e9bd61',5);person(-5,-105,0.78,role,false,true);c.restore()}
function elephant(x,y,sc){c.save();c.translate(x,y);c.scale(sc,sc);let a=Math.sin(z*4)*9;oval(0,0,145,16,'#51452b30');for(let j=0;j<4;j++)line([[-85+j*55,-95],[-85+j*55+(j%2?a:-a),0]],'#87918b',31);oval(0,-130,130,78,'#929b95');oval(105,-145,60,65,'#a5aaa0');oval(73,-145,34,49,'#7f8985');line([[148,-135],[164,-70],[145+Math.sin(z*3)*16,-35]],'#929b95',24);line([[146,-115],[182,-94]],'#f6e7bd',8);oval(133,-162,4,4,'#313c3b');rect(-80,-208,130,84,'#b34840');for(let j=0;j<6;j++)oval(-68+j*20,-145,5,5,'#e9c268');rect(-58,-250,90,43,'#d4a052');person(-12,-207,.65,'guard');c.restore()}
function tree(x,y,sc){c.save();c.translate(x,y);c.scale(sc,sc);line([[0,0],[8,-125],[0,-200]],'#876344',19);for(let j=0;j<7;j++)oval(Math.cos(j*2)*65,-175+Math.sin(j*2)*40,66,49,['#638e51','#86a95b','#a2b96b'][j%3]);c.restore()}
function arch(x,y,w,h,color){rect(x,y+h*.35,w,h*.65,color);c.beginPath();c.moveTo(x,y+h*.35);c.quadraticCurveTo(x,y+h*.1,x+w/2,y);c.quadraticCurveTo(x+w,y+h*.1,x+w,y+h*.35);c.fillStyle=color;c.fill()}
function building(x,y,w,h,type=0){let col=['#dba477','#edc99b','#c68c69','#e4d5b6'][type%4];rect(x,y-h,w,h,grad(x,y-h,x+w,y,col,'#b98761'));rect(x,y-h-10,w,12,'#f2d4a5');if(type%3===0){poly([[x-15,y-h],[x+w/2,y-h-65],[x+w+15,y-h]],'#a95e40')}else if(type%3===1){oval(x+w/2,y-h, w*.32,h*.27,'#77a29a');rect(x+w/2-3,y-h-h*.3,6,30,'#b18b4b')}else{for(let j=0;j<5;j++)rect(x+j*w/5,y-h-20,w/10,20,col)}arch(x+w*.42,y-h*.48,w*.18,h*.48,'#755c47');for(let j=0;j<3;j++)arch(x+w*.09+j*w*.28,y-h*.8,w*.12,h*.19,'#8a6b52');}
function landscape(){rect(0,0,W,H,grad(0,0,0,800,'#78b7d9','#f8e3b5'));oval(1510,180,85,85,'#fff1bc');for(let j=0;j<12;j++){let x=(r(j)*2100+z*13)%2100-100;oval(x,110+r(j+10)*260,95+r(j+20)*100,25,'#fff9e4a0')}for(let j=0;j<3;j++){let a=[[0,H]];for(let x=0;x<=W;x+=40)a.push([x,480+j*100+Math.sin(x*.004+j*2)*65]);a.push([W,H]);poly(a,['#9eac91','#92a66c','#b8b67a'][j])}rect(0,790,W,290,grad(0,790,0,H,'#c8b879','#e5c68c'));for(let j=0;j<120;j++){let x=r(j+40)*W,y=800+r(j+160)*280;line([[x,y],[x+10,y-9]],'#8d985a70',2)}for(let j=0;j<5;j++){let x=(r(j+300)*W+z*28)%W,y=120+r(j+310)*180;line([[x-12,y+Math.sin(z*5+j)*5],[x,y],[x+12,y+Math.sin(z*5+j)*5]],'#536f78',3)}}
function city(fort=false){for(let j=0;j<12;j++){let w=140+r(j)*130;building(j*170-40,720+j%3*30,w,140+r(j+9)*160,j%4)}if(fort){rect(180,500,1560,260,'#c89570');for(let j=0;j<22;j++)rect(180+j*70,470,40,35,'#d9ad80');arch(850,570,220,190,'#715b4a');for(let x of [220,1600]){rect(x,410,100,350,'#d5aa80');oval(x+50,410,70,40,'#9c765c')}}else{for(let x of [770,1050]){rect(x,360,40,390,'#e7cda7');oval(x+20,355,33,40,'#d3ad7b');rect(x-8,480,56,15,'#b89166')}rect(810,530,240,220,'#e9cda5');arch(880,565,100,185,'#856b55')}for(let j=0;j<5;j++)tree(100+j*430,800,.7);}
function hall(){rect(0,0,W,H,grad(0,0,W,H,'#f3d6a5','#d3a27c'));for(let j=0;j<5;j++){let x=60+j*390;arch(x,100,320,570,'#b98261');arch(x+22,125,276,520,'#f8e5bd');arch(x+48,170,224,450,'#a6c6c6');for(let a=0;a<5;a++)line([[x+55+a*42,270],[x+55+a*42,620]],'#e7d1a0',4);for(let a=0;a<6;a++)line([[x+48,280+a*60],[x+270,280+a*60]],'#e7d1a0',4);rect(x-18,70,32,690,'#f6ddb1')}rect(0,730,W,350,'#e1c6a2');for(let j=0;j<12;j++)line([[960,730],[j*220-250,1080]],'#b9987b',3);poly([[620,755],[1300,755],[1600,1080],[320,1080]],'#a75047');for(let j=0;j<5;j++)line([[620-j*60,780+j*60],[1300+j*60,780+j*60]],'#e9b77c',5);}
function banner(x,y,color){line([[x,y],[x,y-240]],'#725039',7);poly([[x,y-240],[x+130,y-225+Math.sin(z*5+x)*12],[x+108,y-165],[x,y-180]],color)}
function tent(x,y,sc){c.save();c.translate(x,y);c.scale(sc,sc);poly([[-125,0],[0,-140],[125,0]],'#e9d5ad');poly([[0,-140],[125,0],[0,0]],'#c8a979');poly([[-25,0],[0,-70],[25,0]],'#77674e');line([[0,-140],[0,-175]],'#795b3f',4);c.restore()}
function paper(x,y,w,h){rect(x+10,y+12,w,h,'#74583940');rect(x,y,w,h,'#f4e2b5');for(let j=0;j<8;j++)line([[x+35,y+35+j*h/11],[x+w-35-r(j)*w*.3,y+35+j*h/11]],'#977950',3);oval(x+w-65,y+h-45,26,26,'#a54b3c');}
function map(){
rect(0,0,W,H,grad(0,0,W,H,'#c4dfe1','#e7efdb'));
let land=[[650,100],[900,75],[1100,180],[1350,230],[1430,400],[1290,480],[1170,690],[1010,980],[850,760],[740,550],[550,440],[420,270]];
let ease=1-Math.pow(1-Math.min(1,p*1.5),3);
c.save();c.translate(960,540);c.scale(1+ease*.09,1+ease*.09);c.translate(-960,-540);
poly(land,'#e6d5a2');c.save();c.beginPath();land.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();
for(let j=0;j<15;j++)line([[400,100+j*65],[1500,100+j*65]],'#a99c7530',2);
let deccan=[[740,500],[1170,480],[1230,590],[1010,980],[850,760]];
c.globalAlpha=.25+.75*ease;poly(deccan,i===58?'#67a58b':'#d6a65d');c.globalAlpha=1;
if(i===2||i===11){c.globalAlpha=i===11?1-ease*.8:.8;poly([[500,160],[1200,160],[1320,420],[900,590],[650,440]],'#b98666');c.globalAlpha=1;}
c.restore();line([...land,land[0]],'#817b60',4);
let route=i===1?[[1000,710],[920,560]]:i===17||i===44||i===58?[[920,560],[1000,710]]:i===57?[[850,260],[1000,710]]:[[850,260],[920,560]];
let [a,b]=route, q=Math.min(1,p*1.35), x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q;
c.save();c.setLineDash([13,10]);line([a,b],'#866f5360',5);c.restore();line([a,[x,y]],'#a54838',9);let angle=Math.atan2(b[1]-a[1],b[0]-a[0]);poly([[x,y],[x-24*Math.cos(angle-.55),y-24*Math.sin(angle-.55)],[x-24*Math.cos(angle+.55),y-24*Math.sin(angle+.55)]],'#a54838');
for(let [j,[px,py,label]] of [[850,260,'दिल्ली'],[920,560,'शकरखेड़ा'],[1000,710,'हैदराबाद']].entries()){let alpha=Math.min(1,Math.max(0,(p-j*.09)*5));c.globalAlpha=alpha;let ring=18+((p*2+j*.3)%1)*30;oval(px,py,ring,ring,'#a5483828');oval(px,py,10,10,'#a54838');rect(px+18,py-24,180,43,'#fff2d5');txt(label,px+108,py+7,30);c.globalAlpha=1;}
txt('दक्कन',1080,840,48);c.restore();
txt('अरब सागर',360,720,35,'#477e8a');txt('सांकेतिक मानचित्र',240,990,28);
line([[1690,250],[1690,150]],'#53665e',5);poly([[1690,130],[1676,165],[1704,165]],'#53665e');txt('N',1690,115,30);
}
function portrait(role,x=960,scale=3.5){person(x,1040,scale,role,false,true);}
landscape();

function desk(x=960,y=850){rect(x-360,y-80,720,80,'#b18455');rect(x-310,y,45,160,'#805a40');rect(x+265,y,45,160,'#805a40')}
function seal(x,y){oval(x,y,42,42,'#a74738');oval(x,y,32,32,'#c36c4d');line([[x-15,y],[x+15,y]],'#e6ae76',4)}
function crowd(n,role='civil'){for(let j=0;j<n;j++)person(100+j*172,1000+j%2*45,.75+j%3*.15,j%3===0?'woman':role,true,j%4===0)}
function flagClose(x,y,col){line([[x,y],[x,y-720]],'#805a38',16);poly([[x,y-720],[x+470,y-690+Math.sin(z*5)*35],[x+410,y-470],[x,y-510]],col)}
function fieldRows(n,role,dir=1){for(let j=0;j<n;j++){let x=120+(j%9)*205,y=650+Math.floor(j/9)*145;person(x+dir*z*8,y,.48+Math.floor(j/9)*.3,role,true,true,dir)}}
function inset(label,x,y){rect(x-170,y-42,340,65,'#f6e4bd');txt(label,x,y,32)}
function garden(){hall();rect(0,730,W,350,'#9bb47b');poly([[850,730],[1070,730],[1350,1080],[570,1080]],'#b4d8d5');for(let j=0;j<6;j++){tree(150+j*320,870,.75);oval(150+j*320,950,85,24,'#648d56')}}
function scrollClose(label){rect(0,0,W,H,grad(0,0,W,H,'#a57c55','#e0bc87'));paper(370,130,1180,800);txt(label,960,245,58);seal(1300,800)}
function mapFocus(label,x,y){map();oval(x,y,40+Math.sin(z*3)*12,40+Math.sin(z*3)*12,'#bd573b55');inset(label,350,180)}
function cannon(x,y,sc){c.save();c.translate(x,y);c.scale(sc,sc);oval(-60,0,55,55,'#805a3c');oval(-60,0,37,37,'#c49a65');for(let j=0;j<8;j++)line([[-60,0],[-60+Math.cos(j*.785)*38,Math.sin(j*.785)*38]],'#805a3c',5);poly([[-110,-70],[140,-120],[150,-75],[-100,-30]],'#586763');oval(145,-98,14,24,'#344744');c.restore()}
switch(i){
case 0:city();for(let j=0;j<7;j++)building(j*290,1040,240,220+j%3*45,j%4);break;
case 1:mapFocus('बरार का छोटा गांव',920,560);break;
case 2:mapFocus('1724 • मुगल साम्राज्य',850,260);break;
case 3:hall();person(960,880,2.8,'shah',false,true);for(let j=0;j<4;j++)person(250+j*470,1040,1.6,'guard');break;
case 4:hall();portrait('shah',1100,4.4);paper(160,620,450,260);break;
case 5:fieldRows(27,'guard');fieldRows(18,'mubariz',-1);elephant(960,1020,1.1);break;
case 6:garden();portrait('nizam',1320,4.1);flagClose(320,1000,'#397e69');break;
case 7:rect(0,0,W,H,'#f2dfb4');oval(960,540,370,370,'#d6b37c');for(let j=0;j<12;j++){let a=j*Math.PI/6;line([[960+Math.cos(a)*300,540+Math.sin(a)*300],[960+Math.cos(a)*340,540+Math.sin(a)*340]],'#89603e',7)}line([[960,540],[960+Math.cos(-z)*270,540+Math.sin(-z)*270]],'#a24a39',15);txt('1724 → 1707',960,1000,65);break;
case 8:hall();rect(400,640,1050,180,'#a77d53');rect(420,600,1000,100,'#f6e6c9');c.save();c.translate(850,680);c.rotate(-Math.PI/2);person(0,0,2.6,'aurangzeb');c.restore();person(1550,990,2,'scribe');break;
case 9:hall();for(let j=0;j<4;j++)person(400+j*370,1050,2.6,['scribe','guard','mubariz','civil'][j],false,true,j%2?1:-1);break;
case 10:rect(0,0,W,H,'#ead6af');for(let j=0;j<4;j++){rect(80+j*465,130,410,770,'#b78a59');rect(100+j*465,150,370,730,'#f5e3bd');person(285+j*465,870,2.9,['aurangzeb','guard','mubariz','shah'][j]);}break;
case 11:mapFocus('कमजोर होती दिल्ली की पकड़',850,260);for(let j=0;j<5;j++)oval(700+j*110,420+j*65,28+p*20,28+p*20,'#f3e2bbaa');break;
case 12:for(let j=0;j<6;j++)horse(150+j*320+z*35,850+j%2*130,1.25,'bajirao');banner(300,750,'#d18a39');break;
case 13:tree(200,1000,1.7);horse(1100+z*30,1040,2.1,'nizam');break;
case 14:hall();portrait('nizam',960,4.1);inset('निजाम-उल-मुल्क',960,140);break;
case 15:for(let j=0;j<5;j++)tent(220+j*370,780,.9);cannon(450,1010,1.4);person(1150,1040,2.3,'nizam',false,true);break;
case 16:scrollClose('1714 • दक्कन का सूबेदार');break;
case 17:mapFocus('दक्कन का विशाल क्षेत्र',1000,710);break;
case 18:garden();desk();person(960,780,2,'nizam');for(let j=0;j<4;j++)person(250+j*460,1040,1.6,'scribe',false,true);paper(780,710,360,110);break;
case 19:hall();person(960,850,2.5,'shah');person(680,1040,2.4,'nizam',false,true);person(1320,1040,2.4,'guard');inset('1722 • वजीर',960,140);break;
case 20:hall();person(660,1050,3.6,'scribe',false,true);person(1150,1050,3.6,'guard',false,true,-1);rect(0,0,170,H,'#c69c72');break;
case 21:hall();desk();person(440,1050,2.9,'nizam',false,true);person(1480,1050,2.9,'shah',false,true,-1);paper(780,690,360,130);break;
case 22:city(true);for(let j=0;j<4;j++)horse(250+j*430+z*40,1000,1.15,j===1?'nizam':'guard');break;
case 23:hall();portrait('shah',480,3.1);for(let j=0;j<4;j++)person(1000+j*220,1000,1.6,'scribe',false,true);break;
case 24:mapFocus('दिल्ली और दक्कन',1000,710);line([[850,260],[1000,710]],'#b74d39',12);break;
case 25:scrollClose('शाही आदेश');person(350,1050,2.8,'scribe',false,true);line([[580,720],[850,550+Math.sin(z*4)*25]],'#775237',9);break;
case 26:city(true);portrait('mubariz',960,3.8);inset('मुबारिज खान',960,140);break;
case 27:hall();portrait('mubariz',550,3.1);paper(1000,310,650,480);break;
case 28:rect(0,0,960,H,'#d8e2c3');rect(960,0,960,H,'#d9c6b0');portrait('nizam',480,3.8);portrait('mubariz',1440,3.8);break;
case 29:hall();portrait('shah',500,3);portrait('nizam',1420,3);inset('गलती किसकी?',960,140);break;
case 30:rect(0,0,W,H,'#e6d0a5');txt('आपकी राय क्या है?',960,360,90);rect(520,490,880,150,'#fff2d6');txt('कमेंट में बताइए',960,590,65);break;
case 31:city(true);person(960,1000,2.7,'mubariz',false,true);for(let j=0;j<6;j++)person(150+j*320,1040,1.3,'guard');break;
case 32:garden();person(960,980,2.5,'nizam',false,true);for(let j=0;j<6;j++)person(160+j*320,1050,1.4,'civil',false,true);break;
case 33:horse(1150,1040,2.2,'bajirao');banner(400,1000,'#d78a3b');inset('पेशवा बाजीराव',960,130);break;
case 34:hall();desk();paper(640,600,650,210);person(540,1050,2.6,'scribe',false,true);person(1480,1040,2.5,'nizam');break;
case 35:portrait('mubariz',1320,3.5);paper(250,330,650,490);seal(760,730);break;
case 36:for(let j=0;j<12;j++)tent(100+j%6*330,650+Math.floor(j/6)*220,.85);elephant(1450,1040,1.1);break;
case 37:cannon(400,980,1.6);horse(1400,1040,1.6,'guard');for(let j=0;j<3;j++)person(700+j*170,1020,1.7,'guard',false,true);break;
case 38:for(let j=0;j<6;j++)building(100+j*300,800,230,160+j%3*40,j%3);tree(260,1030,1.6);crowd(9);break;
case 39:fieldRows(27,'guard');for(let j=0;j<7;j++)horse(160+j*260,980,1,'mubariz',-1);break;
case 40:flagClose(350,1040,'#397e69');flagClose(1130,1040,'#a64c43');inset('निजाम',500,180);inset('दिल्ली',1400,180);break;
case 41:for(let j=0;j<5;j++)horse(150+j*360+z*45,900+j%2*120,1.5,'guard');for(let j=0;j<12;j++)oval((r(j)*W+z*30)%W,900+r(j+20)*140,100,30,'#d6bb8455');break;
case 42:for(let j=0;j<4;j++)person(300+j*440,1060,3.2,j%2?'guard':'mubariz',false,true);break;
case 43:portrait('guard',540,4.1);portrait('mubariz',1400,4.1);break;
case 44:mapFocus('दक्कन की सत्ता',1000,710);break;
case 45:c.save();c.translate(950,950);c.rotate(.3+p*1.1);flagClose(0,0,'#a64c43');c.restore();for(let j=0;j<4;j++)person(200+j*480,1020,1.2,'guard');break;
case 46:for(let j=0;j<6;j++)horse(170+j*300-z*35,850+j%2*120,.95,'mubariz',-1);cannon(1500,1050,1.2);break;
case 47:horse(960,1040,2.4,'nizam');for(let j=0;j<3;j++)tent(180+j*750,760,.65);break;
case 48:city();crowd(10);elephant(960,1040,1.25);break;
case 49:city(true);for(let j=0;j<4;j++)person(650+j*200,990,1.4,'guard');break;
case 50:hall();person(540,1050,3,'nizam',false,true);person(1380,1050,3,'guard',false,true,-1);oval(960,630,55,55,'#b68b40');oval(960,630,30,30,'#f0d4a4');line([[1000,660],[1130,760]],'#b68b40',20);break;
case 51:city();building(520,920,880,510,1);for(let j=0;j<4;j++)tree(120+j*550,1030,1.1);break;
case 52:hall();desk();person(960,800,2.4,'shah');paper(690,690,540,140);person(330,1040,2,'guard');person(1590,1040,2,'scribe');break;
case 53:scrollClose('शाही स्वीकृति');break;
case 54:rect(0,0,W,H,'#e4cda4');oval(960,540,370,470,'#c29b65');portrait('nizam',960,3.7);inset('आसफ जाह',960,130);break;
case 55:rect(0,0,960,H,'#e5c3a6');rect(960,0,960,H,'#c6d7b3');portrait('shah',480,3.3);portrait('nizam',1440,3.3);inset('मजबूरी या समझदारी?',960,150);break;
case 56:hall();portrait('nizam',1200,3);paper(180,360,650,470);seal(650,700);break;
case 57:mapFocus('सत्ता का बदलता केंद्र',1000,710);oval(850+(1000-850)*p,260+450*p,28,28,'#b14a36');break;
case 58:mapFocus('आसफ जाही राज्य',1000,710);txt('1724',350,850,100);break;
case 59:city();for(let j=0;j<5;j++){let x=90+j*390;rect(x,780,250,130,'#a87b4d');poly([[x-20,780],[x+270,780],[x+240,670],[x+10,670]],['#b95d47','#e1b951','#548c87'][j%3]);for(let a=0;a<8;a++)oval(x+20+a*28,805,12,12,'#e5aa43')}crowd(10);break;
case 60:for(let j=0;j<4;j++)building(120+j*450,850,320,240,j);rect(600,260,720,160,'#e8d3a6');txt(p<.45?'शकरखेड़ा':'फतेहखेड़ा',960,365,76);break;
case 61:rect(0,0,W,H,'#f2dfb4');line([[220,550],[1700,550]],'#89603e',8);for(let j=0;j<4;j++){let x=220+j*490;oval(x,550,20,20,'#a24a39');txt(['1724','1800','1900','1948'][j],x,470,60)}oval(220+p*1480,550,30,30,'#d5a34d');break;
case 62:tree(100,1040,2);for(let j=0;j<4;j++)building(700+j*280,730,220,150,j);poly([[850,740],[1040,740],[1450,1080],[400,1080]],'#e9cda0');person(1050,1020,1.1,'civil',true);break;
case 63:rect(0,0,W,H,'#b38b61');paper(300,180,650,730);paper(970,180,650,730);txt('शकरखेड़ा • 1724',960,1000,65);break;
case 64:city();rect(320,220,1280,560,'#f7e5c5');txt('इतिहास की अनसुनी कहानियां',960,400,72);rect(680,510,560,130,'#a7463b');txt('SUBSCRIBE',960,595,60,'#fff5df');break;
default:throw Error('Missing scene '+i);
}
const labels={"2":["1724","मुगल साम्राज्य"],"8":["1707","औरंगजेब"],"14":["मीर कमरुद्दीन खान","निजाम-उल-मुल्क"],"16":["1714","दक्कन का सूबेदार"],"19":["1722","वजीर"],"25":["मुहम्मद शाह","मुगल बादशाह"],"26":["मुबारिज खान","हैदराबाद का प्रशासक"],"27":["मुबारिज खान","शाही फरमान"],"28":["निजाम-उल-मुल्क  •  मुबारिज खान","दक्कन की सत्ता"],"29":["मुहम्मद शाह  •  निजाम","आपकी राय?"],"33":["पेशवा बाजीराव","मराठा शक्ति"],"34":["निजाम-उल-मुल्क","समझौते की कोशिश"],"35":["मुबारिज खान","समझौता विफल"],"39":["अक्टूबर 1724","शकरखेड़ा का युद्ध"],"45":["मुबारिज खान","निर्णायक संघर्ष"],"47":["निजाम-उल-मुल्क","विजय"],"48":["निजाम-उल-मुल्क","दक्कन का शासक"],"49":["मुबारिज खान का परिवार","हैदराबाद"],"54":["आसफ जाह","निजाम-उल-मुल्क"],"55":["मुहम्मद शाह  •  निजाम","मजबूरी या समझदारी?"],"58":["आसफ जाही राजवंश","हैदराबाद राज्य"],"60":["शकरखेड़ा → फतेहखेड़ा","विजय की स्मृति"],"61":["1724 – 1948","निजामों का शासन"]};
if(labels[i]){let [heading,sub]=labels[i],a=Math.min(1,p*7,(1-p)*10);c.save();c.globalAlpha=Math.max(0,a);c.translate(0,24*(1-a));let width=Math.min(1740,Math.max(480,heading.length*32+100));let left=(W-width)/2;rect(left,850,width,150,'#233d43ed');rect(left,850,9,150,'#e6b75e');txt(heading,960,915,54,'#fff2ce');txt(sub,960,968,32,'#e8d6ae');c.restore();}
return;

}
