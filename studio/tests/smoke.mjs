import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
const server = spawn('python3',['-m','http.server','8123','--bind','127.0.0.1'],{stdio:'ignore'});
let browser;
try {
  await sleep(1200);
  browser = await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});
  const page = await browser.newPage({viewport:{width:1366,height:900}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8123/studio/',{waitUntil:'networkidle'});
  await page.waitForFunction(()=>document.querySelector('#sceneCount')?.textContent.includes('70'),{timeout:15000});
  const scenes=await page.locator('#sceneStrip button').count();
  if(scenes!==70)throw Error('Expected 70 scene buttons, got '+scenes);
  const shots=[];
  for(const sceneIndex of [0,24,44,66,69]){
    await page.locator('#sceneStrip button').nth(sceneIndex).click();
    await sleep(350);
    shots.push(await page.locator('#preview').evaluate(c=>c.getContext('2d').getImageData(960,540,1,1).data.join(',')));
  }
  if(new Set(shots).size<3)throw Error('Preview does not vary enough across scenes: '+shots.join('|'));
  await page.locator('#play').click();
  await sleep(450);
  await page.locator('#pause').click();
  if(errors.length)throw Error('Browser JS errors: '+errors.join('; '));
  console.log(JSON.stringify({ok:true,scenes,frameSamples:shots,errors}));
}finally {
  if(browser)await browser.close();
  server.kill();
}
