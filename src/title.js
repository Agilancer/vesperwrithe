// The drowned chapel. The owner’s lettering is set at two native sizes. The
// journey ledger shares its left margin with the name. The keyboard, settings,
// trials and confirmation pages have the full width when they need it.
import { nightName } from './night.js';
import { veil, askPic } from './assets.js';
import { G, wipeSave } from './state.js';
import { text, textW, title, titleW, hasGlyph } from './font.js';
import { pressed, taps, lastDevice, label, touchActive } from './input.js';
import { ROOMS } from './rooms.js';
import { sfx } from './audio.js';
import { card, needViews } from './ringviews.js';
import { drawSettingsPage, setSettings } from './ui.js';
import { loadScene, dropScene, drawScene, drawMoths } from './titlescene.js';

const INK = '#140d1f', NIGHT = '#04030c', MOON = '#fffbe6', PALE = '#c9d0e4', DIM = '#8f98b5', RED = '#d2433a', PURPLE = '#9a57d8';
const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'];
const DOT = hasGlyph('·') ? ' · ' : '  -  ';
const clock = (t) => { const m = Math.floor(t / 3600); return m >= 60 ? Math.floor(m / 60) + 'H ' + String(m % 60).padStart(2, '0') + 'M' : m + 'M'; };

// The pictures: drawn once each has come (the first frames may be bare night). The fogs and the glow are not the title's any
// more: they are the night the ending is read in (src/ending.js), and are only asked for once the game is up (`endNight`).
export const PIC = {};
const ask = (names) => { for (const n of names) askPic('assets/title/' + n + '.png', (im) => { PIC[n] = im; }, () => {}); };
export const endNight = () => { if (!PIC.glow) ask(['glow', 'fog_far', 'fog_mid', 'fog_near']); };
ask(['name', 'name_lit', 'logo_s', 'logo_s_lit', 'glint0', 'glint1', 'glint2']); loadScene();
// where the gold catches the light (fractions of the logo's box): the bell's shoulder, letter heads, the middle stone
const GLINTS = [[0.497, 0.2], [0.075, 0.42], [0.335, 0.5], [0.655, 0.47], [0.93, 0.36], [0.5, 0.905], [0.2, 0.62], [0.8, 0.6]];
const DIAMOND = ['..5..', '.545.', '54p45', '.424.', '..2..'], DP = { 5: GOLD[5], 4: GOLD[4], 2: GOLD[2], p: PURPLE };
// the mark of a journey brought to its end (src/ending.js): a small gold crown after its name
const CROWN = ['5...5...5', '4..454..4', '44.444.44', '444444444', '3p33p33p3', '222222222'], CP = { 5: GOLD[5], 4: GOLD[4], 3: GOLD[3], 2: GOLD[2], p: PURPLE };
const crown = (ctx, x, y) => { for (const [ox, oy, ink] of [[1, 1, true], [0, 0, false]]) CROWN.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (CP[r[i]]) { ctx.fillStyle = ink ? INK : CP[r[i]]; ctx.fillRect(x + i + ox, y + j + oy, 1, 1); } }); };
const gem = (ctx, x, y) => DIAMOND.forEach((r, j) => { for (let i = 0; i < 5; i++) if (DP[r[i]]) { ctx.fillStyle = DP[r[i]]; ctx.fillRect(x + i, y + j, 1, 1); } });

// Three journeys, each in its own slot. An empty slot asks for a name: typed on a keyboard, or picked letter by letter
// from a grid with a controller or a finger. A kept slot can be taken up again, or erased (it asks once).
const NAMEMAX = 10, TURN = 45, GO = 48, OUT = 18;
const ease = n => { const v=Math.max(0,Math.min(1,n)); return v*v*(3-2*v); };
function truncate(str,w) {
  if (textW(str)<=w) return str;
  while(str.length && textW(str+'...')>w) str=str.slice(0,-1);
  return str+'...';
}
const PLATE = '#3a2c55', FILL = ['#110e20', '#1f1a3a'];
const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const KEYROWS = ['ABCDEFGHIJ', 'KLMNOPQRST', 'UVWXYZ0123', "456789 -'."].map((r) => [...r].filter((c) => c === ' ' || hasGlyph(c))).concat([['DEL', 'DONE']]);
const TYPED = new Set(KEYROWS.slice(0, -1).flat());
// a sight of the place a journey was left in, for its page: a strip 95 x 20 of the picture of its district's way ring
// (src/ringviews.js), cut where that room has most to tell it by. District: room, x, y of the strip in the picture
const SIGHT = { inverted: ['5', 60, 30], carnival: ['3', 40, 66], mines: ['5', 58, 31], sunken: ['f', 63, 8], approach: ['h', 63, 18], aqueduct: ['be', 45, 18], armoury: ['4b', 63, 24], barbican: ['g', 4, 26], barracks: ['i', 15, 18], bellmourn: ['market', 45, 48], boneyards: ['h', 63, 2], chainmarket: ['g', 18, 6], chapel: ['aw', 57, 42], cinder: ['j', 6, 58], clock: ['cn', 0, 20], cloister: ['ai', 39, 4], conservatory: ['bx', 0, 18], dukesrow: ['l', 60, 6], foundry: ['ci', 0, 16], gardens: ['c', 57, 20], keep: ['dh', 30, 42], lab: ['b8', 63, 58], magesrise: ['i', 63, 28], menagerie: ['c3', 0, 10], mirrors: ['cc', 3, 14], observatory: ['cu', 63, 38], ossuary: ['bm', 36, 4], oubliette: ['d9', 0, 40], ramparts: ['d2', 0, 58], rookeries: ['e', 57, 20], spire: ['do', 30, 42], stacks: ['b4', 63, 12], tanners: ['f', 63, 28], undercroft: ['ar', 0, 24], wharf: ['f', 63, 58], woods: ['warp', 27, 2] };
const sight = (room) => { const a = room === 'road' ? 'approach' : String(room).split('_')[0], q = SIGHT[a], im = q && card(a + '_' + q[0]); return im ? [im, q[1], q[2]] : null; };
const where = (sv) => (ROOMS[sv.room] ? ROOMS[sv.room].name : '').toUpperCase();
export function makeTitle(onStart, trialsOf = () => []) {   // trialsOf: what a journey may take from its page (src/trials.js)
  const tried = () => trialsOf(T.saves[T.slot], T.slot);
  const T = { t: 0, load: 0, ready: false, saves: [null, null, null], torn: [], mode: 'press', turn: 0, opened: null, firstLight: null, at: 0, any: false, padWas: true, sel: 0, slot: 0, leave: 0, go: null, hot: [], error: '', name: '', kx: 0, ky: 0, gone: false };
  const SP = { home: 1, cf: 0, hot: [] };   // the Settings page, the book's own (src/ui.js), opened from the journeys
  const menu = () => (T.mode === 'slot' ? ['Return to the Castle', ...(T.saves[T.slot].cleared ? [nightName(T.saves[T.slot])] : []), ...(tried().length ? ['The Trials'] : []), 'Erase this Journey', 'Back'] : T.mode === 'trials' ? T.L : T.mode === 'erase' ? ['Erase it', 'Keep it'] : null);
  const leave = (fresh, trial = null) => { T.go = [T.slot, fresh, T.name.trim() || 'STRAKER', trial]; T.leave = 1; sfx('ok'); };
  const replay = () => {
    T.mode='press'; T.at=T.t; T.firstLight=T.t-60; T.opened=null; T.padWas=true;
    T.returned=T.t; sfx('tick');
  };
  const back = () => { if (T.mode === 'settings') { T.mode = 'slots'; T.sel = 3; } else if (T.mode === 'trials') { T.mode = 'slot'; T.sel = 1; } else if (T.mode === 'erase' && T.saves[T.slot]) { T.mode = 'slot'; T.sel = tried().length ? 2 : 1; } else { T.mode = 'slots'; T.sel = T.slot; } sfx('tick'); };
  const choose = (i) => {
    if (T.leave) return;
    if (T.mode === 'slots' && i === 3) { T.mode = 'settings'; SP.cf = 0; sfx('tick'); return; }
    if (T.mode === 'slots') { T.slot = i; if (T.saves[i]) { T.mode = 'slot'; T.sel = 0; } else if (T.torn[i]) { T.mode = 'erase'; T.sel = 1; } else { T.mode = 'name'; T.name = ''; T.kx = 0; T.ky = 0; } sfx('tick'); return; }
    if (T.mode === 'slot') { const m = menu()[i]; if (i === 0) leave(false); else if (T.saves[T.slot].cleared && m === nightName(T.saves[T.slot])) { const k = T.saves.findIndex((q, j) => !q && !T.torn[j]); if (k < 0) { T.full = T.t; sfx('deny'); } else leave(false, 'night:' + k); } else if (m === 'The Trials') { T.mode = 'trials'; T.sel = 0; T.top = 0; T.L = tried(); sfx('tick'); } else if (m !== 'Back') { T.mode = 'erase'; T.sel = 1; sfx('deny'); } else back(); return; }
    if (T.mode === 'trials') { leave(false, T.L[i][0]); return; }
    if (T.mode === 'erase') { if (i === 0) { wipeSave(T.slot); T.saves[T.slot] = null; T.torn[T.slot] = false; T.mode = 'slots'; T.sel = T.slot; sfx('door'); } else back(); }
  };
  // one key of the name: a letter, DEL (or back out when there is nothing to delete), DONE
  const key = (c) => {
    if (T.leave) return;
    if (c === 'DEL') { if (T.name) { T.name = T.name.slice(0, -1); sfx('tick'); } else back(); return; }
    if (c === 'DONE') { T.name = T.name.trim() || 'STRAKER'; leave(true); return; }
    if (T.name.length < NAMEMAX && !(c === ' ' && (!T.name || T.name.endsWith(' ')))) { T.name += c; sfx('tick'); } else sfx('deny');
  };
  // any key at all answers "press any button" (the game's own keys, a pad and a finger are read in update)
  addEventListener('keydown', (e) => { if (!T.gone && T.mode === 'press' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) T.any = true; });
  const padDown = () => { try { for (const p of navigator.getGamepads ? navigator.getGamepads() : []) if (p && p.buttons.some((b) => b.pressed || b.value > 0.5)) return true; } catch (e) { /* blocked */ } return false; };
  // a keyboard types the name straight in (and its letters then do not also jump or strike)
  addEventListener('keydown', (e) => {
    if (T.gone || T.mode !== 'name' || T.leave || !T.ready) return;
    const u = e.key.length === 1 ? e.key.toUpperCase() : '', c = e.key === 'Backspace' ? 'DEL' : e.key === 'Enter' ? 'DONE' : TYPED.has(u) ? u : null;
    if (c === null && e.key !== 'Escape') return;
    e.preventDefault(); e.stopImmediatePropagation(); if (c) key(c); else back();
  }, true);
  T.setLoad = (k) => { T.load = k; }; T.fail = (m) => { T.error = m; };
  T.setReady = (saves, torn = []) => { needViews(); T.ready = true; T.saves = saves; T.torn = torn; T.at = T.t; let best = -1; saves.forEach((sv, i) => { if (sv && (best < 0 || (sv.saved || 0) > (saves[best].saved || 0))) best = i; }); T.sel = T.slot = Math.max(0, best); };
  T.update = () => {
    T.t++;
    if (T.firstLight===null && (PIC.logo_s || PIC.name)) T.firstLight=T.t;
    if (T.leave) {
      if (++T.leave > GO) { T.gone = true; T.leave = 0; dropScene(); onStart(...T.go); }
      return;
    }
    if (T.ready && T.mode==='press' && !still?.matches && T.t%83===9) sfx('heartFar');
    if (T.turn && --T.turn === TURN-5) sfx('toll');
    if (!T.ready) { T.any = false; return; }
    if (T.mode === 'press') {   // the name alone, until any button, key or finger
      const pad = padDown(), go = T.any || taps.length || Object.values(pressed).some(Boolean) || (pad && !T.padWas); T.any = false; T.padWas = pad;
      if (go && T.t - T.at > 12) { T.mode = 'slots'; T.opened=T.t; T.turn = still?.matches ? 0 : TURN; if (!T.turn) sfx('toll'); }
      return;
    }
    if (T.turn) {
      if (T.turn < TURN-5 && (taps.length || pressed.jump || pressed.attack || pressed.menu || pressed.dash)) { T.turn=0; T.opened=T.t-TURN; }
      return;
    }
    for (const tp of taps) for (const h of T.hot) if (tp.x >= h.x && tp.x < h.x + h.w && tp.y >= h.y && tp.y < h.y + h.h) return h.fn();
    if (T.mode === 'name') {
      const R = KEYROWS, ny = R.length;
      const was = T.ky; if (pressed.up) { T.ky = (T.ky + ny - 1) % ny; sfx('tick'); } if (pressed.down) { T.ky = (T.ky + 1) % ny; sfx('tick'); }
      if (T.ky !== was) T.kx = T.ky === ny - 1 ? (T.kx < R[0].length / 2 ? 0 : 1) : Math.min(was === ny - 1 ? T.kx * 5 + 2 : T.kx, R[T.ky].length - 1);   // DEL sits under the left half, DONE under the right
      const nx = R[T.ky].length; if (pressed.left) { T.kx = (T.kx + nx - 1) % nx; sfx('tick'); } if (pressed.right) { T.kx = (T.kx + 1) % nx; sfx('tick'); }
      if (pressed.jump || pressed.attack) key(R[T.ky][T.kx]); else if (pressed.dash) key('DEL'); else if (pressed.menu) key('DONE');
      return;
    }
    if (T.mode === 'settings') { if (pressed.dash || pressed.menu || (SP.cf === 5 && (pressed.jump || pressed.attack))) back(); else setSettings(SP); return; }
    const n = T.mode === 'slots' ? 4 : menu().length;
    if (pressed.down || pressed.right) { T.sel = (T.sel + 1) % n; sfx('tick'); } if (pressed.up || pressed.left) { T.sel = (T.sel + n - 1) % n; sfx('tick'); }
    if (pressed.dash && T.mode === 'slots') replay();
    else if (pressed.dash) back();
    else if (pressed.jump || pressed.attack || pressed.menu) choose(T.sel);
  };
  T.draw = ctx => {
    const { vw, vh, safe = {l:0,r:0,t:0,b:0} } = G;
    const calm = !!still?.matches, t = calm ? 115 : T.t;
    const turn = T.mode === 'press' ? -1 : calm ? 165 : T.t-T.opened;
    const closing = !calm && turn<0 && T.returned ? 1-ease((t-T.returned)/24) : 0;
    const slide = Math.max(closing,ease((turn-5)/29)), leave = T.leave;
    const h = vh-safe.t-safe.b, w = vw-safe.l-safe.r;
    const X = safe.l+Math.round(w*0.764), middle = safe.l+Math.round(w*0.306);
    const slot = T.mode === 'press' ? -1 : T.mode === 'slots' ? (T.sel === 3 ? -1 : T.sel) : T.mode === 'settings' ? -1 : T.slot;
    drawScene(ctx,{ vw,vh,x:X,t,turn,slot,leave,still:calm,closing });
    T.hot = [];
    const dialog = T.mode !== 'press' && T.mode !== 'slots';
    const R = (c,x,y,w,h=1) => { ctx.fillStyle=c;ctx.fillRect(x,y,w,h); };
    const short = h<221;
    const lg = w>=467 && h>=258 ? PIC.name || PIC.logo_s : PIC.logo_s || PIC.name;
    const lit = lg === PIC.name ? PIC.name_lit : PIC.logo_s_lit;
    const row = Math.max(19,Math.min(30,Math.floor((h-(short?106:126))/4)));
    const base = safe.t+Math.min(h-row*4-(short?3:20),Math.max(Math.round(h*0.465),short?103:108));
    const cy = safe.t+Math.round(h*0.415);
    const lh = lg?.height || 96, ly = Math.round((cy-(lh>>1))*(1-slide)+(base-lh-(short?5:8))*slide);
    if (lg && !dialog) {
      const x=middle-(lg.width>>1), age=calm||turn>=0 ? 120 : t-T.firstLight;
      const extent=Math.round(ease(age/52)*(lg.width/2+14));
      // Fade just the panes close to the last letter on a narrow display.
      const edge=x+lg.width;
      if (edge>X-94) {
        for (let i=0;i<5;i++) veil(ctx,edge-27+i*7,ly+Math.round(lh*0.29),7,Math.round(lh*0.57),NIGHT,10-2*i);
      }
      if(extent>0) {
        ctx.save(); ctx.beginPath(); ctx.rect(middle-extent,ly,2*extent,lh); ctx.clip();
        ctx.drawImage(lg,x,ly);
        if (lit && !calm) {
          const q = t%315-80, pos = Math.round(q*(lg.width+100)/76);
          if(q>=0 && q<76) for(let j=0;j<lh;j+=2) {
            const a=pos-(j>>1), l=Math.max(0,a), r=Math.min(lg.width,a+16);
            if(r>l) ctx.drawImage(lit,l,j,r-l,2,x+l,ly+j,r-l,2);
          }
          const wave=turn>=0 ? (turn-3)*8 : extent-8;
          if(wave>0 && wave<lg.width/2+16) for(const s of [-1,1]) {
            const left=Math.max(0,(lg.width>>1)+s*wave-9), right=Math.min(lg.width,(lg.width>>1)+s*wave+9);
            if(right>left) ctx.drawImage(lit,left,0,right-left,lh,x+left,ly,right-left,lh);
          }
          const a=t%63, g=a<22 && PIC['glint'+(a<4 || a>=18?0:a<8 || a>=14?1:2)];
          const [u,v]=GLINTS[Math.floor(t/63)%GLINTS.length];
          if(g) ctx.drawImage(g,x+Math.round(u*lg.width)-(g.width>>1),ly+Math.round(v*lh)-(g.height>>1));
        }
        ctx.restore();
        drawMoths(ctx,t,turn,X,Math.round(vh*0.39),x,ly+Math.round(0.34*lh),calm);
      }
    }
    if (T.mode==='press') {
      const y = Math.min(vh-safe.b-25,cy+(lh>>1)+Math.max(10,Math.round(h*0.094)));
      if(T.error) {
        text(ctx,'THE CASTLE WOULD NOT COME',middle,y,RED,{align:0.5});
        text(ctx,T.error.toUpperCase().slice(0,36),middle,y+11,PALE,{align:0.5});
      } else if(!T.ready) {
        R(INK,middle-56,y+4,112,3); R(GOLD[3],middle-56,y+4,Math.round(T.load*112),1);
      } else if(calm || (t-T.firstLight>=33 && !closing)) {
        const s=touchActive()?'TAP TO BEGIN':'PRESS ANY BUTTON', space=2;
        const width=[...s].reduce((a,c)=>a+textW(c)+space,0)-space;
        let x=middle-(width>>1);
        for(const ch of s) { text(ctx,ch,x,y,MOON); x+=textW(ch)+space; }
        const reach=calm?0:Math.round(1.5*Math.sin(t/22));
        for(const sign of [-1,1]) {
          const end=middle+sign*((width>>1)+12+reach);
          gem(ctx,end-2,y+1);
          for(let j=0;j<18;j++) R(GOLD[j<4?4:j<11?2:1],end+sign*(j+5),y+3,1);
        }
      }
      return;
    }
    if (T.mode==='slots') {
      const width=Math.min(224,Math.floor(w*0.53)), left=middle-(width>>1);
      const settled = turn>=42;
      for(let i=0;i<4;i++) {
        const show = ease((turn-18-i*3)/14);
        if(!show) continue;
        const y=base+i*row, active=i===T.sel;
        const x=left-Math.round(26*(1-show)), mid=y+(row>>1);
        const sv=T.saves[i], torn=T.torn[i], settings=i===3;
        for(let j=1;j<row-1;j++){
          const edge=Math.max(0,Math.abs(j-(row>>1))-3);
          R(active?(Math.abs(j-(row>>1))<=row/3?'#4d0a1c':'#2a0613'):NIGHT,x+edge,y+j,width-2*edge);
        }
        if(active) {
          R(GOLD[3],x+10,y+1,width-20); R(GOLD[1],x+10,y+row-2,width-20);
          gem(ctx,x-1,mid-2);gem(ctx,x+width-4,mid-2);
        }
        if(settings) {
          title(ctx,'Settings',middle+x-left,mid-5,active?GOLD[5]:PALE,{align:0.5});
        } else {
          const label=sv?sv.name||'STRAKER':torn?'A Torn Page':'New Journey';
          const tx=x+41;
          title(ctx,['I','II','III'][i],x+22,mid-5,active?GOLD[4]:DIM,{align:0.5});
          R(active?GOLD[2]:PLATE,x+33,mid-6,1,13);
          const sub=sv && row>=24;
          title(ctx,label,tx,mid-(sub?10:5),active?GOLD[5]:PALE);
          if(sv) {
            const crownX=tx+titleW(label)+6;
            if(sv.crown||sv.cleared) crown(ctx,crownX,mid-(sub?8:3));
            const info='LV '+sv.lvl+DOT+clock(sv.time);
            if(crownX+(sv.cleared||sv.crown?12:0)+textW(info)<x+width-14) text(ctx,info,x+width-14,mid-(sub?8:3),active?GOLD[4]:DIM,{align:1});
            if(sub) text(ctx,truncate(where(sv),width-53),tx,mid+3,active?MOON:DIM);
          }
        }
        T.hot.push({x,y,w:width,h:row,fn:()=>{ T.sel=i; choose(i); }});
      }
      if (lg && settled && touchActive()) {
        const x=middle-(lg.width>>1), y=Math.max(ly,safe.t);
        T.hot.push({x,y,w:lg.width,h:Math.min(base,ly+lh)-y,fn:replay});
      }
      if(!short && !leave && settled && lastDevice!=='touch') {
        const hint=lastDevice==='pad'?'D-PAD MOVE'+DOT+label('jump')+' CHOOSE'+DOT+label('dash')+' BACK':'ARROWS MOVE'+DOT+'SPACE CHOOSE'+DOT+'SHIFT BACK';
        R(NIGHT,middle-(textW(hint)>>1)-3,vh-safe.b-15,textW(hint)+6,11);
        text(ctx,hint,middle,vh-safe.b-13,PALE,{align:0.5});
      }
      return;
    }
    const cx=safe.l+(w>>1), tight=h<211, touchy=touchActive();
    const pw=Math.min(330,w-12);
    const ph=T.mode==='name'?(touchy?158:118):T.mode==='settings'?(touchy?128:146):T.mode==='trials'?Math.min(153,h-12):T.mode==='slot'&&menu().length>4?132:112;
    const py0=safe.t+((h-ph)>>1),shown=leave?Math.max(0,1-(leave-2)/12):1;
    veil(ctx,0,0,vw,vh,NIGHT,Math.round(10*shown));
    const box = (x, y, w, h, on) => { R(FILL[on ? 1 : 0], x, y, w, h); R(on ? GOLD[3] : PLATE, x, y, w); R(on ? GOLD[2] : PLATE, x, y + h - 1, w); R(on ? GOLD[3] : PLATE, x, y, 1, h); R(on ? GOLD[2] : PLATE, x + w - 1, y, 1, h); };
    // the panel, in the manner of the game's own name plates (src/ui.js bannerArt): cut corners, a gold rule over and under, a stone at each end of both.
    // It opens from its middle as the name gathers, and shuts to leave the morning the page
    const frame = (x, y, w, h) => { for (let j = 0; j < h; j++) { const e = Math.min(j, h - 1 - j), c = Math.max(0, 5 - e); R(INK, x + c, y + j, w - c * 2); if (e > 0) R(FILL[0], x + c + 1, y + j, w - c * 2 - 2); } R(GOLD[3], x + 9, y + 2, w - 18); R(GOLD[0], x + 9, y + 3, w - 18); R(GOLD[1], x + 9, y + h - 3, w - 18); for (const [a, b] of [[x + 4, y], [x + w - 9, y], [x + 4, y + h - 5], [x + w - 9, y + h - 5]]) { R(INK, a - 1, b + 1, 7, 3); R(INK, a + 1, b - 1, 3, 7); gem(ctx, a, b); } };
    const wide = touchy ? 26 : 16, ask = 'JOURNEY ' + (T.slot + 1) + DOT + 'WHAT IS THIS JOURNEY CALLED?', fw = T.mode === 'name' ? Math.max(KEYROWS[0].length * wide + 24, textW(ask) + 28) : pw, px = cx - (fw >> 1), y0 = py0 + 6;
    const tall = ph + 12, vis = Math.round(tall * Math.max(0, shown) / 2) * 2;
    if (vis > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(0, py0 - 6 + ((tall - vis) >> 1), vw, vis); ctx.clip(); frame(px, py0, fw, ph);
      const bob = calm ? 0 : (t >> 4) & 1;
      // one journey's page: its name, its level, where he stands and how long he has walked, and a sight of the place; or an empty page
      const slotRow = (i, y, on, hot) => {
        const sv = T.saves[i], x = px + 7, w = fw - 14; if (on) box(x, y, w, 26, true); else if (hot && i !== T.sel && i + 1 !== T.sel && i < 2) R('#1f1a3a', x + 4, y + 26, w - 8);
        title(ctx, String(i + 1), x + 7, y + 8, on ? GOLD[4] : DIM);
        if (sv) { const nm = sv.name || 'STRAKER', im = sight(sv.room); title(ctx, nm, x + 22, y + 2, on ? GOLD[4] : PALE); if (sv.cleared || sv.crown) crown(ctx, x + 22 + titleW(nm) + 6, y + 3); if (sv.night) text(ctx, 'NIGHT ' + (['', '', 'II', 'III', 'IV', 'V'][sv.night.n + 1] || 'V+'), x + 22 + titleW(nm) + (sv.cleared || sv.crown ? 24 : 8), y + 4, GOLD[3]); const line = (q, s) => ['LV ' + q.lvl, where(q), clock(q.time)].join(s), sep = T.saves.every((q) => !q || textW(line(q, DOT)) < w - 24 - (sight(q.room) ? 104 : 8)) ? DOT : '  '; text(ctx, line(sv, sep), x + 22, y + 16, on ? PALE : DIM);
          if (im) { R(on ? GOLD[2] : PLATE, x + w - 100, y + 2, 97, 22); ctx.drawImage(im[0], im[1], im[2], 95, 20, x + w - 99, y + 3, 95, 20); } }
        else if (T.torn[i]) { title(ctx, 'A Torn Page', x + 22, y + 2, on ? GOLD[4] : PALE); text(ctx, 'A JOURNEY IS HERE, AND CANNOT BE READ', x + 22, y + 16, on ? PALE : DIM); }   // (never offered as an empty one: he is asked before it is written over)
        else { title(ctx, 'New Journey', x + 22, y + 2, on ? GOLD[4] : PALE); text(ctx, 'AN EMPTY PAGE', x + 22, y + 16, on ? PALE : DIM); }
        if (hot) T.hot.push({ x: px, y, w: fw, h: 26, fn: () => { T.sel = i; choose(i); } });
      };
      if (T.mode === 'settings') { SP.hot = []; drawSettingsPage(ctx, SP, px, py0, fw, ph); for (const h of SP.hot) T.hot.push({ ...h, fn: () => (h.home ? back() : setSettings(SP, h)) }); }
      else if (T.mode === 'name') {
        const cw = wide, ch = touchy ? 21 : 13, gw = KEYROWS[0].length * cw;   // under a finger every letter is a key a thumb can hit
        text(ctx, ask, cx, y0 + 1, PALE, { align: 0.5 });
        const nm = T.name + (T.name.length < NAMEMAX && (calm || ((t >> 4) & 1)) ? '_' : ''), lw2 = 120; title(ctx, nm || ' ', cx, y0 + 13, GOLD[4], { align: 0.5 });
        R(GOLD[2], cx - (lw2 >> 1), y0 + 27, lw2);
        const gx = cx - (gw >> 1), gy = y0 + 33;
        KEYROWS.forEach((row, r) => row.forEach((c, i) => {
          const last = r === KEYROWS.length - 1, w = last ? gw / 2 - 4 : cw, x = last ? gx + i * (w + 8) : gx + i * cw, y = gy + r * ch + (last ? 3 : 0), on = r === T.ky && i === T.kx, ty = y + ((ch - 9) >> 1);
          if (last) box(x, y - 1, w, ch, on);   // DEL and DONE are keys with an edge
          else if (on) { R(GOLD[1], x, y - 1, w - 1, ch - 1); R(GOLD[4], x, y + ch - 3, w - 1); }
          text(ctx, c === ' ' ? 'SP' : c, x + (w >> 1), ty, on ? GOLD[5] : last ? MOON : PALE, { align: 0.5 });
          T.hot.push({ x, y: y - 1, w, h: ch, fn: () => { T.ky = r; T.kx = i; key(c); } });
        }));
      } else if (T.mode === 'trials') {   // what it may be tried at: the lords one after another, and a race through each place he has come to the end of
        const L = T.L, rows = Math.floor((ph - 22) / 13), W0 = fw - 28, x0 = px + 10; T.top = Math.max(0, Math.min(T.sel, Math.max(T.top || 0, T.sel - rows + 1), L.length - rows)); text(ctx, 'THE TRIALS' + DOT + 'NOTHING IN THEM TOUCHES THE JOURNEY', cx, y0, PALE, { align: 0.5 });
        for (let r = 0; r < rows && T.top + r < L.length; r++) { const i = T.top + r, [, nm, of, best, good] = L[i], y = y0 + 13 + r * 13, on = i === T.sel, race = L[i][0][1] === 'a'; if (on) box(x0, y - 2, W0, 13, true); text(ctx, race ? 'RACE' : 'FIGHT', x0 + 5, y, on ? GOLD[3] : DIM); text(ctx, nm.toUpperCase(), x0 + 38, y, on ? GOLD[4] : PALE); if (W0 > 270) text(ctx, of, x0 + W0 - 52, y, DIM, { align: 1 }); text(ctx, best, x0 + W0 - 6, y, best === '-' ? DIM : race && !good ? PALE : GOLD[4], { align: 1 }); T.hot.push({ x: px, y: y - 2, w: fw, h: 13, fn: () => { T.sel = i; choose(i); } }); }
        if (T.top > 0) { text(ctx, '↑', px + fw - 9, y0 + 13, GOLD[4], { align: 0.5 }); T.hot.push({ x: px + fw - 18, y: y0 - 6, w: 36, h: 20, fn: () => { T.sel = Math.max(0, T.top - 1); } }); } if (T.top + rows < L.length) { text(ctx, '↓', px + fw - 9, y0 + rows * 13, GOLD[4], { align: 0.5 }); T.hot.push({ x: px + fw - 18, y: y0 + rows * 13 - 6, w: 36, h: 24, fn: () => { T.sel = Math.min(L.length - 1, T.top + rows); } }); }
      } else {
        slotRow(T.slot, y0, false, false); R(GOLD[1], px + 16, y0 + 27, fw - 32); const warns = T.mode === 'erase', L = menu(), low = L.length > 3 && vh < 250, y1 = y0 + (warns ? 47 : low ? 30 : 31), dy = warns ? 17 : low ? 13 : 16;
        if (warns) text(ctx, 'WHAT IS ERASED CANNOT BE BROUGHT BACK', cx, y0 + 33, PALE, { align: 0.5 });
        L.forEach((s, i) => { const y = y1 + i * dy, w = titleW(s), on = i === T.sel, red = warns && i === 0;
          title(ctx, s, cx, y, on ? (red ? RED : GOLD[4]) : DIM, { align: 0.5 });
          if (on) { gem(ctx, cx - (w >> 1) - 13 - bob, y + 4); gem(ctx, cx + (w >> 1) + 8 + bob, y + 4); }
          T.hot.push({ x: cx - 110, y: y - 3, w: 220, h: dy, fn: () => { T.sel = i; choose(i); } }); });
      }
      ctx.restore();
      const name = T.mode === 'name', sub = T.mode !== 'slots';
      const hint = T.mode === 'settings' && lastDevice !== 'touch' ? (lastDevice === 'pad' ? 'D-PAD SET' + DOT + label('dash') + ' BACK' : 'ARROWS SET' + DOT + 'SHIFT BACK') : T.mode === 'settings' ? 'KEPT ON THIS DEVICE' : T.full && T.t - T.full < 240 ? 'IT NEEDS AN EMPTY JOURNEY' + DOT + 'ERASE ONE FIRST' : T.mode === 'slot' && T.saves[T.slot] && T.saves[T.slot].cleared && menu()[T.sel] === nightName(T.saves[T.slot]) ? ((T.t >> 8) & 1 ? 'EVERY LORD HOLDS SOMETHING NEW' : 'HARDER, AND FROM THE START' + DOT + 'YOU KEEP YOUR ARMS, NOT THE RELICS') : lastDevice === 'touch' ? (name ? 'TAP THE LETTERS' + DOT + 'DONE WHEN IT IS RIGHT' : 'TAP TO CHOOSE' + DOT + (innerHeight > innerWidth ? 'PLAY SIDEWAYS' + DOT : '') + 'OR PRESS A BUTTON')
        : lastDevice === 'pad' ? (name ? label('jump') + ' WRITE' + DOT + label('dash') + ' DELETE' + DOT + label('menu') + ' DONE' : label('jump') + ' CHOOSE' + DOT + (sub ? label('dash') + ' BACK' : 'D-PAD MOVE'))
        : name ? 'TYPE A NAME' + DOT + 'ENTER DONE' + DOT + 'BACKSPACE DELETE' : 'ARROWS MOVE' + DOT + 'SPACE CHOOSE' + (sub ? DOT + 'SHIFT BACK' : '');
      if (!tight && !leave && shown >= 1) text(ctx, textW(hint) < vw - 12 ? hint : hint.split(DOT).slice(0, 2).join(DOT), cx, vh - 16 - safe.b, DIM, { align: 0.5 });
    }

    if (leave > GO - OUT) veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, leave - GO + OUT));
  };
  return T;
}
