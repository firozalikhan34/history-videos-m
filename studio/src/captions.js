
export function drawCaptions(c,scene){
 if(!scene?.text)return;
 const text=String(scene.text).replace(/\s+/g,' ').trim();
 c.save();
 c.font='500 45px "Noto Sans Devanagari","Mangal",Arial,sans-serif';
 const max=1540,words=text.split(' '),lines=[];let row='';
 for(const w of words){const trial=row?row+' '+w:w;if(c.measureText(trial).width>max&&row){lines.push(row);row=w}else row=trial}
 if(row)lines.push(row);
 const shown=lines.slice(0,3),lineH=62,boxH=shown.length*lineH+45,top=1080-boxH-84;
 const boxWidth=Math.min(1710,Math.max(800,Math.max(...shown.map(l=>c.measureText(l).width))+120));
 const x=(1920-boxWidth)/2;
 c.fillStyle='rgba(3,8,17,.78)';c.beginPath();c.roundRect(x,top,boxWidth,boxH,15);c.fill();
 c.strokeStyle='rgba(210,228,236,.13)';c.lineWidth=2;c.stroke();
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f6f3ef';
 c.shadowColor='rgba(0,0,0,.72)';c.shadowBlur=9;
 shown.forEach((l,i)=>c.fillText(l,960,top+40+i*lineH));
 c.restore();
}
