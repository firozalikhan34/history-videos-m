
export class SoundEngine{
 constructor(){this.ctx=null;this.dest=null;this.voiceGain=null;this.musicGain=null;this.fxGain=null;this.voiceBuffers=[];this.nodes=[];this.sceneKey='';this.musicEnabled=true;this.noiseBuffer=null}
 async init(){if(this.ctx){await this.ctx.resume();return}this.ctx=new AudioContext();this.dest=this.ctx.createMediaStreamDestination();this.voiceGain=this.gain(1);this.musicGain=this.gain(.12);this.fxGain=this.gain(.3);for(const node of [this.voiceGain,this.musicGain,this.fxGain]){node.connect(this.ctx.destination);node.connect(this.dest)}this.noiseBuffer=this.makeNoise()}
 gain(v){let n=this.ctx.createGain();n.gain.value=v;return n}
 makeNoise(){const rate=this.ctx.sampleRate,b=this.ctx.createBuffer(1,rate*4,rate),d=b.getChannelData(0);let prev=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;prev=(prev+0.015*w)/1.015;d[i]=prev*5}return b}
 setVolumes(v,m,f){if(!this.ctx)return;this.voiceGain.gain.value=v;this.musicGain.gain.value=m;this.fxGain.gain.value=f}
 async importFiles(files){await this.init();this.stop();this.voiceBuffers=[];for(let f of files){let b=await f.arrayBuffer();this.voiceBuffers.push(await this.ctx.decodeAudioData(b))}return this.totalDuration()}
 totalDuration(){return this.voiceBuffers.reduce((a,b)=>a+b.duration,0)}
 track(node){this.nodes.push(node);return node}
 stop(){for(const node of this.nodes){try{node.stop()}catch{}}this.nodes=[];this.sceneKey=''}
 start(time,scenes,music=true){if(!this.ctx)return;this.stop();const now=this.ctx.currentTime;let offset=0;for(const buffer of this.voiceBuffers){const start=Math.max(time,offset);if(start<offset+buffer.duration){const src=this.track(this.ctx.createBufferSource());src.buffer=buffer;src.connect(this.voiceGain);src.start(now+start-time,start-offset)}offset+=buffer.duration}if(music){this.drone(51,.16);this.drone(50.2,.075);this.noiseLoop(.055);this.drone(76,.035)}this.sceneKey=''}
 drone(freq,volume){const o=this.track(this.ctx.createOscillator()),g=this.ctx.createGain(),filter=this.ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=250;o.type='sine';o.frequency.value=freq;g.gain.value=volume;o.connect(filter).connect(g).connect(this.musicGain);o.start();return o}
 noiseLoop(volume){const src=this.track(this.ctx.createBufferSource()),filter=this.ctx.createBiquadFilter(),g=this.ctx.createGain();src.buffer=this.noiseBuffer;src.loop=true;filter.type='lowpass';filter.frequency.value=420;g.gain.value=volume;src.connect(filter).connect(g).connect(this.musicGain);src.start()}
 tone(freq,dur,volume=0.28,kind='triangle',slide=1){const now=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=kind;o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(Math.max(20,freq*slide),now+dur);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(volume,now+.023);g.gain.exponentialRampToValueAtTime(.0001,now+dur);o.connect(g).connect(this.fxGain);o.start(now);o.stop(now+dur+.03)}
 noisy(dur=.7,vol=.3,frequency=1000){const now=this.ctx.currentTime,src=this.ctx.createBufferSource(),filter=this.ctx.createBiquadFilter(),g=this.ctx.createGain();src.buffer=this.noiseBuffer;filter.type='bandpass';filter.frequency.value=frequency;g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(vol,now+.03);g.gain.exponentialRampToValueAtTime(.0001,now+dur);src.connect(filter).connect(g).connect(this.fxGain);src.start();src.stop(now+dur+.03)}
 effect(type){if(!this.ctx||type==='none')return;switch(type){
 case 'heartbeat':this.tone(63,.2,.36,'sine',.6);setTimeout(()=>{if(this.ctx?.state==='running')this.tone(58,.22,.28,'sine',.6)},180);break;
 case 'footsteps':this.noisy(.16,.20,170);break;
 case 'creak':this.tone(180,1.3,.25,'sawtooth',.35);break;
 case 'thunder':this.noisy(2,.48,90);this.tone(64,1.2,.24,'sawtooth',.3);break;
 case 'wind':this.noisy(2,.2,310);break;
 case 'train':this.tone(92,1.6,.32,'sawtooth',.7);this.noisy(.65,.18,260);break;
 case 'sting':this.tone(920,.8,.36,'sawtooth',.24);this.tone(102,.95,.22,'triangle',.5);break;
 case 'horn':this.tone(218,2.25,.27,'sawtooth',.98);this.tone(281,2.15,.21,'triangle',1.01);break;
 case 'cry':this.tone(380,1.15,.12,'sine',.7);this.tone(520,.7,.09,'triangle',.57);break;
 case 'whisper':this.noisy(1.2,.18,1950);break;
 case 'busdoor':this.tone(145,.85,.19,'sawtooth',.42);this.noisy(.32,.15,850);break;
 default:this.noisy(.5,.16,500)
 }}
 tick(scenes,time){const scene=scenes.find(s=>time>=s.start&&time<s.end);if(!scene)return;if(scene.id!==this.sceneKey){this.sceneKey=scene.id;const n=Number((scene.id||'').match(/\d+$/)?.[0]||0);const special={24:'cry',28:'whisper',41:'whisper',52:'busdoor',55:'busdoor',57:'cry',70:'horn'};this.effect(special[n]||scene.effect)}}
}
