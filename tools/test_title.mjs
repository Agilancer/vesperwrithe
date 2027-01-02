// Run beside tools/serve.py, with Playwright installed. Override CHROME or PORT as needed.
// Uses new browser contexts so no personal journeys or device settings are read or changed.
import { createRequire } from 'node:module';
import { strict as assert } from 'node:assert';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url);
const { chromium } = req(['/opt/node-tools/node_modules/playwright','/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright');
const launch = () => chromium.launch({executablePath:process.env.CHROME || ['/usr/bin/google-chrome','/opt/pw-browsers/chromium'].find(existsSync), args:['--no-sandbox','--disable-gpu']});
const errors=[];
async function exercise(browser,touch) {
  const viewport = touch ? {width:844,height:390} : {width:1920,height:1080};
  const p=await browser.newPage({viewport,hasTouch:touch,deviceScaleFactor:touch?3:1,reducedMotion:touch?'reduce':'no-preference'});
  p.setDefaultTimeout(90000);
  p.on('pageerror',e=>errors.push(e.message));
  const files=[];
  p.on('response',r=>{
    const path=new URL(r.url()).pathname;
    if(path.includes('/assets/title/') && r.ok()) files.push(path);
    if(r.status()>=400 && !path.endsWith('favicon.ico')) errors.push(r.url());
  });
  await p.goto('http://127.0.0.1:'+(process.env.PORT||8410)+'/index.html'+(touch?'?touch=1':''));
  const until=fn=>p.waitForFunction(fn);
  const state=mode=>p.waitForFunction(m=>__game.title.mode===m&&!__game.title.turn,mode);
  const tap=async i=>{
    const pos=await p.evaluate(i=>{
      const {title:T,G}=__game, h=T.hot.at(i), a=G.view;
      return [a.left+(h.x+h.w/2)*a.css,a.top+(h.y+h.h/2)*a.css];
    },i);
    await p.touchscreen.tap(...pos);
  };
  const key=async code=>{
    // Start the hold on delivery. A busy renderer can advance several ticks
    // between a time read in Playwright and dispatch of the keyboard event.
    await p.keyboard.down(code);
    await p.waitForFunction(t=>__game.title.t>=t+2,await p.evaluate(()=>__game.title.t));
    await p.keyboard.up(code);
    await p.waitForFunction(t=>__game.title.t>=t+2,await p.evaluate(()=>__game.title.t));
  };
  await until(()=>window.__game?.title?.ready && __game.title.t-__game.title.at>30);
  await state('press');
  console.log(touch?'Touch title ready':'Desktop title ready',files.length,'title pictures');
  assert(files.some(s=>s.endsWith('/weeping_sun.png')));
  assert(!files.some(s=>s.endsWith('/ventricles.png')));
  assert(!files.some(s=>/\/(lord|eyes|head|straker|flag|phobos)[_.]/.test(s)));
  if(touch) {
    const still=await p.evaluate(()=>{const c=document.querySelector('#view'),a=c.toDataURL(); __game.title.t+=110; __game.title.draw(c.getContext('2d'));return a===c.toDataURL();});
    assert(still,'the reduced motion title must stand still');
    await p.touchscreen.tap(300,132);
  } else await key('Space');
  await state('slots');
  console.log('Journey list open');
  await p.waitForFunction(n=>__game.title.hot.length===n,touch?5:4);
  assert(await p.evaluate(()=>__game.title.hot.every(b=>b.x>=0 && b.y>=0 && b.x+b.w<=__game.G.vw && b.y+b.h<=__game.G.vh)));
  if(touch) {
    await tap(4); await state('press'); await until(()=>__game.title.t-__game.title.at>14);
    await p.touchscreen.tap(300,132); await state('slots');
    // Test a kept journey and a torn page in memory. Back out of both intact.
    await p.evaluate(async()=>{
      const {newSave}=await import('/src/state.js');
      __game.title.setReady([null,null,{...newSave(),name:'ASH',saved:10}],[true,false,false]);
    });
    await until(()=>__game.title.sel===2 && __game.title.hot.length===5);
    await tap(2); await state('slot'); await tap(-1); await state('slots');
    await tap(0); await state('erase');
    assert.equal(await p.evaluate(()=>__game.title.sel),1);
    await tap(1); await state('slots');
    assert(await p.evaluate(()=>__game.title.torn[0] && __game.title.saves[2].name==='ASH'));
    await tap(3); await state('settings');
    await until(()=>__game.title.hot.length>5);
    await tap(-1); await state('slots');
    await tap(1); await state('name');
    await until(()=>__game.title.hot.length>30);
    await tap(0); await until(()=>__game.title.name==='A');
  } else {
    await key('ArrowUp'); await until(()=>__game.title.sel===3);
    await key('Space'); await state('settings');
    assert.equal(await p.evaluate(async()=> (await import('/src/settings.js')).SET.warnings),0);
    await key('ArrowUp'); await key('Space'); await state('slots');
    await key('Space'); await state('settings'); await key('ShiftLeft'); await state('slots');
    await key('ShiftLeft'); await state('press'); await until(()=>__game.title.t-__game.title.at>14); await key('Space'); await state('slots');
    await key('ArrowDown'); await until(()=>__game.title.sel===0);
    await key('Space'); await state('name');
    await p.keyboard.type('DUSK'); await until(()=>__game.title.name==='DUSK');
    await p.keyboard.press('Enter'); await until(()=>__game.title.gone && __game.G.player && document.body.classList.contains('playing'));
    assert.equal(await p.evaluate(()=>__game.G.save.name),'DUSK');
  }
  console.log(touch?'Touch, settings, name entry and reduced motion passed':'Keyboard, settings, replay and new journey passed');
  await p.close();
}
for (const touch of [true,false]) {
  const browser = await launch();
  try { await exercise(browser,touch); }
  finally { await browser.close(); }
}
assert.deepEqual(errors,[]); console.log('No missing resources or page errors');
