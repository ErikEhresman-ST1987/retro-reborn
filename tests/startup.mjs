import { chromium, webkit } from 'playwright';
let failed=false;
for(const engine of [chromium,webkit]){
 const browser=await engine.launch();
 try{
 const page=await browser.newPage({viewport:{width:1366,height:900},hasTouch:true});
 page.on('pageerror',e=>console.log('PAGE ERROR',e.stack));
 page.on('console',m=>console.log('CONSOLE',m.type(),m.text()));
 page.on('requestfailed',r=>console.log('REQUEST FAILED',r.url(),r.failure()));
 page.on('response',r=>{if(r.status()>=400)console.log('HTTP ERROR',r.status(),r.url())});
 await page.goto(process.env.TEST_URL||'http://127.0.0.1:4173/retro-reborn/play.html');
 console.log(engine.name(),'scripts',await page.locator('script[src]').evaluateAll(s=>s.map(x=>x.src)));
 await page.waitForTimeout(1500);
 console.log('BEFORE',await page.locator('#boot-status').textContent());
 await page.locator('#start').tap();
 await page.waitForTimeout(3000);
 console.log('AFTER',await page.locator('#boot-status').textContent());
 await page.locator('#game canvas').waitFor({state:'visible',timeout:10000});
 console.log(engine.name(),'CANVAS VISIBLE');
 }catch(e){failed=true;console.log(engine.name(),e.stack)}finally{await browser.close()}
}
if(failed)process.exitCode=1;
