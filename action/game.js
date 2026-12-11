'use strict';
/* Mémoire interdite — hack'n'slash en vue de dessus, premier jet (la Geôle de l'Oubli).
   Lit la progression de l'app de quiz (localStorage cg-state-v1) sans jamais l'écrire.
   Sa propre sauvegarde est dans cg-action-v1. Tout est dessiné en code (canvas), aucune image. */

const QUIZ_KEY = 'cg-state-v1';
const SAVE_KEY = 'cg-action-v1';
const T = 48; // taille d'une case
const TAU = Math.PI * 2;

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = x => String(Math.round(x * 100) / 100).replace('.', ',');

/* ---------- progression des quiz (lecture seule) ---------- */
let CONTENT = null;
let Q = { lessons: {}, stars: {}, crowns: {} };
function readQuiz() {
  try { Q = Object.assign({ lessons: {}, stars: {}, crowns: {} }, JSON.parse(localStorage.getItem(QUIZ_KEY))); }
  catch { Q = { lessons: {}, stars: {}, crowns: {} }; }
}
const themeDone = th => th.lessons.every(l => Q.lessons[l.id]?.passed);
function secInfo(secId) {
  const ch = CONTENT.chapters.find(c => c.id === secId);
  if (!ch) return { title: secId, done: 0, crowns: 0, total: 0 };
  return { title: ch.title, done: ch.themes.filter(themeDone).length, crowns: ch.themes.filter(t => Q.crowns[t.id]).length, total: ch.themes.length };
}
// Puissance d'une arme ou d'un pouvoir : +8 % par thème terminé après le premier, +5 % par couronne, plafond ×1,8.
function potency(sec) {
  if (!sec) return 1;
  const s = secInfo(sec);
  if (!s.done) return 0;
  return Math.min(1.8, 1 + 0.08 * (s.done - 1) + 0.05 * s.crowns);
}
const unlocked = def => potency(def.sec) > 0;
const lessonsPassed = () => Object.values(Q.lessons).filter(l => l && l.passed).length;
const maxHpBonus = () => Math.min(60, Math.floor(lessonsPassed() / 2));

/* ---------- sauvegarde du jeu ---------- */
function loadSave() {
  const base = { reached: 0, deaths: 0, wins: 0, load: { w: 'chaines', p: [] }, seenIntro: false };
  try { return Object.assign(base, JSON.parse(localStorage.getItem(SAVE_KEY))); } catch { return base; }
}
let S = loadSave();
const save = () => localStorage.setItem(SAVE_KEY, JSON.stringify(S));
function sanitizeLoadout() {
  if (!WEAPONS[S.load.w] || !unlocked(WEAPONS[S.load.w])) S.load.w = 'chaines';
  S.load.p = (S.load.p || []).filter(id => POWERS[id] && unlocked(POWERS[id])).slice(0, 2);
}

/* ---------- canvas ---------- */
const cv = $('cv'), ctx = cv.getContext('2d');
const lc = document.createElement('canvas'), lctx = lc.getContext('2d');
let W = 0, H = 0, DPR = 1, ZOOM = 1;
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  for (const c of [cv, lc]) { c.width = W * DPR; c.height = H * DPR; }
  ZOOM = clamp(Math.min(W / 1150, H / 720), 0.7, 1.5);
}
addEventListener('resize', resize); resize();

/* ---------- entrées ---------- */
const keys = {};
const mouse = { x: 0, y: 0 };
addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.repeat) return;
  keys[e.code] = true;
  if (UI.onKey && UI.onKey(e)) return;
  if (!G || G.paused) return;
  if (e.code === 'Space') buffer('roll');
  else if (e.code === 'KeyF') interact();
  else if (e.code === 'KeyR') buffer('drink');
  else if (e.code === 'KeyE') usePower(1);
  else if (e.code === 'Escape') openPause();
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
cv.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
cv.addEventListener('mousedown', e => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  if (!G || G.paused) return;
  if (e.button === 0) buffer('attack');
  else if (e.button === 2) usePower(0);
});
cv.addEventListener('contextmenu', e => e.preventDefault());
function buffer(type) { if (G && G.p.alive) G.p.buf = { type, t: 0.3 }; }
const axis = () => {
  let x = 0, y = 0;
  if (keys.KeyA || keys.ArrowLeft) x -= 1; if (keys.KeyD || keys.ArrowRight) x += 1; // KeyA/KeyW = Q/Z sur AZERTY
  if (keys.KeyW || keys.ArrowUp) y -= 1; if (keys.KeyS || keys.ArrowDown) y += 1;
  const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l, on: x || y };
};

/* ---------- ennemis ---------- */
const EDEF = {
  r: { name: 'Rongeur d\'archives', hp: 14, r: 9, speed: 160, aggro: 260, armor: false, mass: .5 },
  g: { name: 'Geôlier', hp: 90, r: 19, speed: 76, aggro: 300, armor: true, mass: 3 },
  G: { name: 'Geôlier-gardien', hp: 150, r: 21, speed: 80, aggro: 320, armor: true, mass: 3.5, guard: true, ai: 'g', dmg: 1.15 },
  c: { name: 'Censeur', hp: 42, r: 14, speed: 92, aggro: 400, armor: false, mass: 1 },
  e: { name: 'Effaceur', hp: 36, r: 13, speed: 118, aggro: 340, armor: false, mass: .8 },
  i: { name: 'Inquisiteur', hp: 320, r: 22, speed: 92, aggro: 330, armor: true, mass: 4, elite: true },
  B: { name: 'Le Grand Effaceur', title: 'Juge suprême du Présent Éternel', hp: 980, r: 34, speed: 72, aggro: 99999, armor: true, mass: 99, boss: true },
  // région nature
  h: { name: 'Limier', hp: 26, r: 11, speed: 178, aggro: 330, armor: false, mass: .7 },
  a: { name: 'Arpenteur', hp: 44, r: 13, speed: 95, aggro: 460, armor: false, mass: 1 },
  b: { name: 'Brûleur', hp: 50, r: 14, speed: 85, aggro: 430, armor: false, mass: 1.2 },
  p: { name: 'Épouvantail', hp: 70, r: 15, speed: 0, aggro: 380, armor: true, mass: 99 },
  K: { name: 'Garde-chasse', hp: 170, r: 20, speed: 84, aggro: 340, armor: true, mass: 3.5, guard: true, ai: 'g', dmg: 1.2 },
  V: { name: 'Le Grand Veneur', title: 'Il traque tous les évadés de la Geôle', hp: 1150, r: 30, speed: 96, aggro: 99999, armor: true, mass: 99, boss: true },
};

/* ---------- état d'une partie ---------- */
let G = null;

function solidChar(c) { return c === undefined || c === ' ' || c === '#' || c === 'k' || c === 'T' || c === 't' || c === 'w' || c === 'm'; }
function solid(tx, ty, forLos) {
  const c = G.map[ty]?.[tx];
  if (c === 'D') return G.gateClosed;
  if (c === 'o') return !!forLos;
  if (c === 'w') return !forLos; // l'eau bloque la marche, pas la vue ni les projectiles
  return solidChar(c);
}
const solidAt = (x, y, forLos) => solid(Math.floor(x / T), Math.floor(y / T), forLos);

function startLevel(li) {
  readQuiz(); sanitizeLoadout();
  const L = LEVELS[li];
  const w = Math.max(...L.map.map(r => r.length));
  const map = L.map.map(r => [...r.padEnd(w, L.region === 'nature' ? 't' : ' ')]);
  G = {
    li, L, map, w, h: map.length, t: 0, paused: false,
    enemies: [], spawns: [], projs: [], parts: [], texts: [], rings: [], zones: [],
    lanterns: [], steles: [], notes: [], torches: [], exit: null, gates: [], gateRow: 0, gateClosed: false, fires: [], bombs: [], nature: L.region === 'nature',
    cam: { x: 0, y: 0 }, shake: 0, hitstop: 0, slow: 0, flow: null, flowT: 0,
    deaths: 0, startTime: performance.now(), introT: 4.5, banner: null, bonusFlasks: 0, asked: new Set(),
    boss: null, bossOn: false, sealed: new Set(), noteShown: null, won: false,
  };
  let noteIdx = 0, start = null;
  map.forEach((row, y) => row.forEach((c, x) => {
    const cx = x * T + T / 2, cy = y * T + T / 2;
    if (c === 'P') start = { x: cx, y: cy };
    else if (c === 'L') G.lanterns.push({ x: cx, y: cy });
    else if (c === 'S') G.steles.push({ x: cx, y: cy, used: false });
    else if (c === '?') G.notes.push({ x: cx, y: cy, text: L.notes[noteIdx++] || '', read: false });
    else if (c === 'T') G.torches.push({ x: cx, y: y * T + T - 6, ph: Math.random() * 10 });
    else if (c === 'X') G.exit = { x: cx, y: cy };
    else if (c === 'D') { G.gates.push({ x: cx, y: cy }); G.gateRow = y; }
    else if (EDEF[c]) G.spawns.push({ k: c, x: cx, y: cy });
  }));
  const maxHp = 100 + maxHpBonus();
  G.p = {
    x: start.x, y: start.y, r: 13, hp: maxHp, maxHp, st: 100, maxSt: 100, stDelay: 0, mem: 30,
    flasks: 3, maxFlasks: 3, aim: -Math.PI / 2, alive: true, roll: 0, rollDir: 0, iframe: 0, atk: null, combo: 0, comboT: 0,
    drink: 0, buf: null, hurtT: 0, vx: 0, vy: 0, vxs: 0, vys: 0, fresque: 0, interets: 0, regen: 0, regenRate: 0, deadT: 0, trail: [],
  };
  G.check = { x: start.x, y: start.y };
  G.seen = new Uint8Array(w * map.length);
  buildBg(); buildMini();
  spawnEnemies();
  G.cam.x = G.p.x; G.cam.y = G.p.y;
  UI.close();
}

function spawnEnemies() {
  G.enemies = []; G.projs = []; G.zones = []; G.fires = []; G.bombs = []; G.boss = null;
  for (const s of G.spawns) {
    const d = EDEF[s.k];
    const e = { k: s.k, d, x: s.x, y: s.y, r: d.r, hp: d.hp, max: d.hp, st: 'move', t: 0, cd: rand(.3, 1), aim: 0,
      vx: 0, vy: 0, flash: 0, stun: 0, aggro: false, tele: null, combo: 0, hitDone: false, ph: Math.random() * 10 };
    if (d.boss) { e.phase = 1; e.sumCd = 8; e.vuln = 0; G.boss = e; }
    G.enemies.push(e);
  }
  G.bossOn = false; G.gateClosed = false; G.sealed = new Set();
}

/* ---------- décor statique (dessiné une seule fois par niveau) ---------- */
function hash(x, y) { const s = Math.sin(x * 127.1 + y * 311.7 + G.li * 74.7) * 43758.5453; return s - Math.floor(s); }
function buildBg() {
  if (G.nature) return buildBgNature();
  const bg = document.createElement('canvas');
  bg.width = G.w * T; bg.height = G.h * T;
  const b = bg.getContext('2d');
  const isFloor = (x, y) => { const c = G.map[y]?.[x]; return c !== undefined && !solidChar(c); };
  for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) {
    const c = G.map[y][x], px = x * T, py = y * T;
    if (c === ' ') continue;
    if (!solidChar(c)) {
      const v = hash(x, y);
      b.fillStyle = `hsl(222, 12%, ${13 + v * 3}%)`; b.fillRect(px, py, T, T);
      b.strokeStyle = 'rgba(0,0,0,.45)'; b.lineWidth = 1; b.strokeRect(px + .5, py + .5, T - 1, T - 1);
      // fissures
      if (v > .72) { b.strokeStyle = 'rgba(0,0,0,.5)'; b.beginPath(); b.moveTo(px + v * 30, py + 6); b.lineTo(px + 20, py + 22); b.lineTo(px + 30 + v * 10, py + 40); b.stroke(); }
      // feuillets d'archives éparpillés (et brûlés au niveau 2)
      if (hash(y, x) > (G.li === 1 ? .82 : .93)) {
        b.save(); b.translate(px + 10 + hash(x + 3, y) * 28, py + 10 + hash(x, y + 3) * 28); b.rotate(hash(x + 7, y) * 6);
        b.fillStyle = G.li === 1 ? 'rgba(120,96,70,.35)' : 'rgba(200,184,150,.22)'; b.fillRect(-6, -4, 12, 8);
        b.fillStyle = 'rgba(30,20,10,.35)'; for (let i = -2; i < 3; i += 2) b.fillRect(-4, i, 8, .8);
        b.restore();
      }
      if (c === 'o') { // pilier rond
        b.fillStyle = '#1e2333'; b.beginPath(); b.arc(px + T / 2, py + T / 2 + 3, 18, 0, TAU); b.fill();
        b.fillStyle = '#262c3f'; b.beginPath(); b.arc(px + T / 2, py + T / 2, 17, 0, TAU); b.fill();
        b.strokeStyle = '#3b4e66'; b.lineWidth = 2; b.stroke();
        b.strokeStyle = 'rgba(111,214,255,.15)'; b.beginPath(); b.arc(px + T / 2, py + T / 2, 11, 0, TAU); b.stroke();
      }
      if (c === 'X') { // escalier qui descend
        for (let i = 0; i < 5; i++) { b.fillStyle = `hsl(225,16%,${12 - i * 2.2}%)`; b.fillRect(px + 4, py + 4 + i * 8, T - 8, 8); }
        b.strokeStyle = 'rgba(232,184,90,.5)'; b.strokeRect(px + 4, py + 4, T - 8, T - 8);
      }
      continue;
    }
    // murs
    b.fillStyle = '#0d1018'; b.fillRect(px, py, T, T);
    b.fillStyle = 'rgba(255,255,255,.02)';
    for (let i = 0; i < 3; i++) b.fillRect(px + 2 + ((i + y) % 2) * 22, py + 4 + i * 15, 20, 11);
    if (isFloor(x, y + 1)) { // face avant visible
      b.fillStyle = '#161b28'; b.fillRect(px, py + T - 18, T, 18);
      b.strokeStyle = 'rgba(0,0,0,.6)'; b.lineWidth = 1;
      for (let i = 0; i < 3; i++) b.strokeRect(px + (i * 16 + (x % 2) * 8) % T + .5, py + T - 17.5, 16, 8);
      b.strokeRect(px + .5, py + T - 9.5, 24, 9); b.strokeRect(px + 24.5, py + T - 9.5, 23, 9);
    }
    if (c === 'k') { // étagère d'archives
      b.fillStyle = '#2a1d14'; b.fillRect(px + 3, py + 3, T - 6, T - 8);
      for (let s = 0; s < 3; s++) {
        let bx = px + 6;
        while (bx < px + T - 8) {
          const bw = 3 + Math.floor(hash(bx, y * 3 + s) * 4);
          const burnt = G.li === 1 && hash(bx + 1, y + s) > .45;
          b.fillStyle = burnt ? '#141010' : `hsl(${[8, 28, 200, 140, 40][Math.floor(hash(bx, s) * 5)]}, 35%, ${22 + hash(s, bx) * 12}%)`;
          b.fillRect(bx, py + 6 + s * 13, bw, 11); bx += bw + 1;
        }
        b.fillStyle = '#3a2a1c'; b.fillRect(px + 3, py + 17 + s * 13, T - 6, 2);
      }
    }
    // liseré néon froid le long des murs qui bordent le sol
    b.strokeStyle = 'rgba(80,140,190,.35)'; b.lineWidth = 2; b.beginPath();
    if (isFloor(x, y - 1)) { b.moveTo(px, py + 1); b.lineTo(px + T, py + 1); }
    if (isFloor(x, y + 1)) { b.moveTo(px, py + T - 1); b.lineTo(px + T, py + T - 1); }
    if (isFloor(x - 1, y)) { b.moveTo(px + 1, py); b.lineTo(px + 1, py + T); }
    if (isFloor(x + 1, y)) { b.moveTo(px + T - 1, py); b.lineTo(px + T - 1, py + T); }
    b.stroke();
  }
  G.bg = bg;
}

/* Décor de la région nature : herbe, chemins, champs, rivières, arbres, maisons. Lumineux et vert. */
function buildBgNature() {
  const bg = document.createElement('canvas');
  bg.width = G.w * T; bg.height = G.h * T;
  const b = bg.getContext('2d');
  const at = (x, y) => G.map[y]?.[x];
  const grass = (x, y, px, py) => {
    const v = hash(x, y);
    b.fillStyle = `hsl(${92 + v * 14}, 42%, ${33 + v * 6}%)`; b.fillRect(px, py, T, T);
    b.strokeStyle = 'rgba(30,70,20,.35)'; b.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) { const gx = px + hash(x + i, y) * T, gy = py + hash(x, y + i) * T; b.beginPath(); b.moveTo(gx, gy); b.lineTo(gx + 1.5, gy - 5); b.stroke(); }
    b.strokeStyle = 'rgba(200,240,140,.18)';
    for (let i = 0; i < 4; i++) { const gx = px + hash(x + i + 9, y) * T, gy = py + hash(x, y + i + 9) * T; b.beginPath(); b.moveTo(gx, gy); b.lineTo(gx - 1, gy - 4); b.stroke(); }
  };
  // 1) sols
  for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) {
    const c = at(x, y), px = x * T, py = y * T;
    if (c === ' ') continue;
    if (c === 'w') {
      b.fillStyle = '#2f7fa3'; b.fillRect(px, py, T, T);
      b.strokeStyle = 'rgba(200,240,255,.35)'; b.lineWidth = 1.5;
      for (let i = 0; i < 3; i++) { const wy = py + 10 + i * 14 + hash(x, y + i) * 4; b.beginPath(); b.moveTo(px + 6 + hash(x + i, y) * 10, wy); b.quadraticCurveTo(px + 20, wy - 4, px + 34, wy); b.stroke(); }
      continue;
    }
    if (c === ',' || c === 'X') {
      const v = hash(x, y); b.fillStyle = `hsl(34, 32%, ${40 + v * 5}%)`; b.fillRect(px, py, T, T);
      b.fillStyle = 'rgba(90,60,30,.25)'; for (let i = 0; i < 5; i++) b.fillRect(px + hash(x + i, y) * T, py + hash(x, y + i) * T, 3, 2);
      if (c === 'X') { b.fillStyle = '#6b4a2a'; b.fillRect(px + 10, py + 6, 28, 36); b.fillStyle = '#f0d58a'; b.fillRect(px + 14, py + 10, 20, 12); b.fillStyle = '#6b4a2a'; b.fillRect(px + 22, py + 22, 4, 22); }
      continue;
    }
    if (c === 'y') {
      b.fillStyle = `hsl(45, 62%, ${52 + hash(x, y) * 6}%)`; b.fillRect(px, py, T, T);
      b.strokeStyle = 'rgba(140,100,30,.45)'; b.lineWidth = 1;
      for (let i = 0; i < 9; i++) { const gx = px + 3 + (i % 3) * 16 + hash(x + i, y) * 6, gy = py + 6 + Math.floor(i / 3) * 15; b.beginPath(); b.moveTo(gx, gy + 9); b.lineTo(gx + 2, gy); b.stroke(); b.fillStyle = '#e8c868'; b.fillRect(gx + 1, gy - 2, 3, 4); }
      continue;
    }
    grass(x, y, px, py);
    if (c === 'f') for (let i = 0; i < 7; i++) { b.fillStyle = ['#ffd6f0', '#fff3a6', '#ffffff', '#c9b6ff'][i % 4]; const fx = px + hash(x + i, y + 3) * T, fy = py + hash(x + 5, y + i) * T; b.beginPath(); b.arc(fx, fy, 2.4, 0, TAU); b.fill(); b.fillStyle = '#f6b73c'; b.fillRect(fx - .8, fy - .8, 1.6, 1.6); }
    if (c === 'o') { // puits
      b.fillStyle = '#7d7a72'; b.beginPath(); b.arc(px + T / 2, py + T / 2, 19, 0, TAU); b.fill();
      b.fillStyle = '#1f4f66'; b.beginPath(); b.arc(px + T / 2, py + T / 2, 12, 0, TAU); b.fill();
      b.strokeStyle = '#5a5750'; b.lineWidth = 2; b.beginPath(); b.arc(px + T / 2, py + T / 2, 19, 0, TAU); b.stroke();
    }
  }
  // 2) murs de pierre, maisons, puis arbres (qui débordent de leur case)
  for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) {
    const c = at(x, y), px = x * T, py = y * T;
    if (c === '#') {
      b.fillStyle = '#8a8579'; b.fillRect(px, py, T, T);
      b.strokeStyle = 'rgba(40,36,30,.5)'; b.lineWidth = 1.5;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) b.strokeRect(px + j * 24 + (i % 2) * 12 - 6 + .5, py + i * 16 + .5, 24, 16);
      b.fillStyle = 'rgba(120,160,80,.4)'; b.fillRect(px + hash(x, y) * 30, py + 2, 10, 5);
    } else if (c === 'm') {
      b.fillStyle = '#9b4a32'; b.fillRect(px, py, T, T);
      b.strokeStyle = 'rgba(60,20,10,.45)'; b.lineWidth = 1;
      for (let i = 0; i < 6; i++) { b.beginPath(); b.moveTo(px, py + i * 8 + 4); b.lineTo(px + T, py + i * 8 + 4); b.stroke(); }
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { b.beginPath(); b.moveTo(px + j * 12 + (i % 2) * 6, py + i * 8 - 4); b.lineTo(px + j * 12 + (i % 2) * 6, py + i * 8 + 4); b.stroke(); }
      if (at(x, y - 1) !== 'm') { b.fillStyle = 'rgba(255,220,180,.25)'; b.fillRect(px, py, T, 3); }
      if (at(x, y + 1) !== 'm') { b.fillStyle = '#5a3a24'; b.fillRect(px, py + T - 10, T, 10); b.fillStyle = '#f3d27a'; if (hash(x, y) > .5) b.fillRect(px + 18, py + T - 9, 10, 7); }
    }
  }
  for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) {
    if (at(x, y) !== 't') continue;
    const cx = x * T + T / 2 + (hash(x, y) - .5) * 10, cy = y * T + T / 2 + (hash(y, x) - .5) * 10, r = 26 + hash(x + 1, y) * 8;
    b.fillStyle = 'rgba(10,40,10,.35)'; b.beginPath(); b.ellipse(cx + 6, cy + 10, r, r * .8, 0, 0, TAU); b.fill();
    b.fillStyle = `hsl(${118 + hash(x, y + 2) * 20}, 45%, ${20 + hash(x, y) * 6}%)`; b.beginPath(); b.arc(cx, cy, r, 0, TAU); b.fill();
    b.fillStyle = `hsl(${105 + hash(x, y + 2) * 20}, 45%, ${29 + hash(x, y) * 6}%)`; b.beginPath(); b.arc(cx - r * .25, cy - r * .3, r * .62, 0, TAU); b.fill();
    b.fillStyle = 'rgba(220,255,160,.16)'; b.beginPath(); b.arc(cx - r * .38, cy - r * .42, r * .3, 0, TAU); b.fill();
  }
  G.bg = bg;
}

/* ---------- minimap avec brouillard ---------- */
const MM = 5; // pixels par case sur la minimap
function buildMini() { const m = document.createElement('canvas'); m.width = G.w * MM; m.height = G.h * MM; G.mini = m; G.mctx = m.getContext('2d'); }
const MINI_COL = {
  nature: { '.': '#7fb069', f: '#8fbf73', ',': '#c8a46a', X: '#f0d58a', y: '#e0c060', w: '#3b8fc0', t: '#2d5a2d', m: '#9b4a32', '#': '#8a8579', o: '#8a8579', D: '#5b3a1e' },
  geole: { '.': '#3a4258', '#': '#141824', T: '#141824', k: '#4a3424', o: '#1e2333', X: '#e8b85a', D: '#8fa3c0' },
};
function reveal() {
  const p = G.p, cx = Math.floor(p.x / T), cy = Math.floor(p.y / T), R = G.nature ? 7 : 5, cols = MINI_COL[G.nature ? 'nature' : 'geole'];
  for (let y = cy - R; y <= cy + R; y++) for (let x = cx - R; x <= cx + R; x++) {
    if (x < 0 || y < 0 || x >= G.w || y >= G.h || (x - cx) ** 2 + (y - cy) ** 2 > R * R) continue;
    const i = x + y * G.w; if (G.seen[i]) continue;
    G.seen[i] = 1;
    const c = G.map[y][x]; if (c === ' ') continue;
    G.mctx.fillStyle = cols[c] || cols['.']; G.mctx.fillRect(x * MM, y * MM, MM, MM);
  }
}
const seenAt = (x, y) => G.seen[Math.floor(x / T) + Math.floor(y / T) * G.w];
function drawMinimap() {
  const mw = G.w * MM, mh = G.h * MM, x0 = W - mw - 20, y0 = H - mh - 20;
  ctx.fillStyle = 'rgba(5,6,10,.6)'; ctx.fillRect(x0 - 6, y0 - 6, mw + 12, mh + 12);
  ctx.strokeStyle = G.nature ? 'rgba(240,213,138,.6)' : 'rgba(111,214,255,.4)'; ctx.lineWidth = 1; ctx.strokeRect(x0 - 5.5, y0 - 5.5, mw + 11, mh + 11);
  ctx.globalAlpha = .9; ctx.drawImage(G.mini, x0, y0); ctx.globalAlpha = 1;
  const dot = (x, y, c, r = 2.5) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x0 + x / T * MM, y0 + y / T * MM, r, 0, TAU); ctx.fill(); };
  for (const l of G.lanterns) if (seenAt(l.x, l.y)) dot(l.x, l.y, '#ffb347', 3);
  for (const st of G.steles) if (!st.used && seenAt(st.x, st.y)) dot(st.x, st.y, '#6fd6ff', 2.5);
  if (G.exit && seenAt(G.exit.x, G.exit.y)) { ctx.fillStyle = exitSealed() ? '#ff6b81' : '#ffe08a'; ctx.fillRect(x0 + G.exit.x / T * MM - 3, y0 + G.exit.y / T * MM - 3, 6, 6); }
  for (const e of G.enemies) if (!e.dead && e.aggro && seenAt(e.x, e.y)) dot(e.x, e.y, e.d.boss ? '#ffffff' : '#ff4d5e', e.d.boss ? 4 : 2);
  const p = G.p;
  ctx.shadowColor = '#ffe08a'; ctx.shadowBlur = 6; dot(p.x, p.y, '#ffe08a', 3.5); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ffe08a'; ctx.beginPath(); ctx.moveTo(x0 + p.x / T * MM, y0 + p.y / T * MM); ctx.lineTo(x0 + p.x / T * MM + Math.cos(p.aim) * 8, y0 + p.y / T * MM + Math.sin(p.aim) * 8); ctx.stroke();
}

/* ---------- collisions, ligne de vue, champ de déplacement ---------- */
function collide(e) {
  for (let it = 0; it < 2; it++) {
    const x0 = Math.floor((e.x - e.r) / T), x1 = Math.floor((e.x + e.r) / T);
    const y0 = Math.floor((e.y - e.r) / T), y1 = Math.floor((e.y + e.r) / T);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
      const c = G.map[ty]?.[tx];
      if (c === 'o') { // pilier : cercle
        const cx = tx * T + T / 2, cy = ty * T + T / 2, dx = e.x - cx, dy = e.y - cy, d = Math.hypot(dx, dy), m = e.r + 17;
        if (d < m && d > 0) { e.x = cx + dx / d * m; e.y = cy + dy / d * m; e.bumped = true; }
        continue;
      }
      if (!solid(tx, ty)) continue;
      const nx = clamp(e.x, tx * T, tx * T + T), ny = clamp(e.y, ty * T, ty * T + T);
      let dx = e.x - nx, dy = e.y - ny, d = Math.hypot(dx, dy);
      if (d < e.r) {
        if (d === 0) { dy = -1; dx = 0; d = 1; }
        e.x += dx / d * (e.r - d); e.y += dy / d * (e.r - d); e.bumped = true;
      }
    }
  }
}
function move(e, dx, dy) {
  const steps = Math.ceil(Math.hypot(dx, dy) / 10) || 1;
  for (let i = 0; i < steps; i++) { e.x += dx / steps; e.y += dy / steps; collide(e); }
}
function los(ax, ay, bx, by) {
  const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 12);
  for (let i = 1; i < n; i++) if (solidAt(ax + (bx - ax) * i / n, ay + (by - ay) * i / n, true)) return false;
  return true;
}
function updFlow() {
  const w = G.w, h = G.h, dist = new Int16Array(w * h).fill(-1);
  const sx = Math.floor(G.p.x / T), sy = Math.floor(G.p.y / T);
  if (sx < 0 || sy < 0 || sx >= w || sy >= h) return;
  const q = [sx + sy * w]; dist[q[0]] = 0;
  for (let qi = 0; qi < q.length; qi++) {
    const i = q[qi], x = i % w, y = (i - x) / w, dd = dist[i];
    if (dd > 40) continue;
    for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + ax, ny = y + ay;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const j = nx + ny * w;
      if (dist[j] >= 0 || solid(nx, ny) || G.map[ny][nx] === 'o') continue;
      dist[j] = dd + 1; q.push(j);
    }
  }
  G.flow = dist;
}
function flowDir(e) {
  if (!G.flow) return null;
  const x = Math.floor(e.x / T), y = Math.floor(e.y / T), w = G.w;
  const here = G.flow[x + y * w];
  let best = null, bd = here < 0 ? 9999 : here;
  for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + ax, ny = y + ay; if (nx < 0 || ny < 0 || nx >= w || ny >= G.h) continue;
    const v = G.flow[nx + ny * w];
    if (v >= 0 && v < bd) { bd = v; best = [nx, ny]; }
  }
  if (!best) return null;
  return Math.atan2(best[1] * T + T / 2 - e.y, best[0] * T + T / 2 - e.x);
}

/* ---------- effets ---------- */
function burst(x, y, color, n = 10, sp = 160, life = .5, size = 3) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU, s = rand(.3, 1) * sp;
    G.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(.5, 1) * life, max: life, c: color, s: rand(.6, 1.2) * size });
  }
}
function floatText(x, y, txt, c = '#fff', size = 14) { G.texts.push({ x, y, txt, c, t: 0, size }); }
function shake(v) { G.shake = Math.max(G.shake, v); }
function banner(text, sub, dur = 3) { G.banner = { text, sub, t: 0, dur }; }

/* ---------- joueur ---------- */
const weapon = () => WEAPONS[S.load.w] || WEAPONS.chaines;
function startAttack(p) {
  const wp = weapon(), sw = wp.combo[p.combo % wp.combo.length];
  if (p.st <= 0) return false;
  p.st -= sw.st; p.stDelay = .55;
  p.atk = { sw, ph: 'wind', t: sw.wind, hit: new Set(), dir: p.aim, pot: potency(wp.sec) };
  return true;
}
function updPlayer(dt) {
  const p = G.p;
  p.iframe -= dt; p.stDelay -= dt; p.hurtT -= dt; p.comboT -= dt; p.fresque -= dt; p.interets -= dt;
  if (p.buf) { p.buf.t -= dt; if (p.buf.t <= 0) p.buf = null; }
  if (p.regen > 0) { p.regen -= dt; p.hp = Math.min(p.maxHp, p.hp + p.regenRate * dt); }
  if (!p.alive) { p.deadT += dt; return; }
  const mw = screenToWorld(mouse.x, mouse.y);
  const aimNow = Math.atan2(mw.y - p.y, mw.x - p.x);
  const ax = axis();
  p.trail.push({ x: p.x, y: p.y }); if (p.trail.length > 8) p.trail.shift();

  if (p.roll > 0) {
    p.roll -= dt;
    move(p, Math.cos(p.rollDir) * 400 * dt, Math.sin(p.rollDir) * 400 * dt);
    if (p.roll <= 0) p.rollRec = .08;
    return;
  }
  if (p.rollRec > 0) { p.rollRec -= dt; }
  if (p.atk) {
    const a = p.atk;
    a.t -= dt;
    if (a.ph === 'wind') {
      a.dir = aimNow; p.aim = aimNow; // on peut encore viser pendant l'élan
      if (a.t <= 0) {
        a.ph = 'act'; a.t = a.sw.act;
        if (a.sw.proj) {
          G.projs.push({ x: p.x + Math.cos(a.dir) * 18, y: p.y + Math.sin(a.dir) * 18, vx: Math.cos(a.dir) * a.sw.proj, vy: Math.sin(a.dir) * a.sw.proj,
            r: 6, dmg: a.sw.dmg * a.pot, from: 'p', life: .9, c: '#9fe8ff', kb: a.sw.kb });
          burst(p.x + Math.cos(a.dir) * 18, p.y + Math.sin(a.dir) * 18, '#9fe8ff', 5, 120, .25, 2);
        }
      }
    } else if (a.ph === 'act') {
      if (a.sw.lunge) move(p, Math.cos(a.dir) * a.sw.lunge * dt / a.sw.act * .25, Math.sin(a.dir) * a.sw.lunge * dt / a.sw.act * .25);
      if (!a.sw.proj) for (const e of G.enemies) {
        if (e.dead || a.hit.has(e)) continue;
        const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy);
        if (d - e.r > a.sw.range) continue;
        if (a.sw.arc < 6 && Math.abs(angDiff(Math.atan2(dy, dx), a.dir)) > a.sw.arc / 2 + Math.atan2(e.r, Math.max(d, 1))) continue;
        if (!los(p.x, p.y, e.x, e.y)) continue;
        a.hit.add(e);
        hitEnemy(e, a.sw.dmg * a.pot, Math.atan2(dy, dx), a.sw.kb);
      }
      if (a.t <= 0) { a.ph = 'rec'; a.t = a.sw.rec; }
    } else if (a.ph === 'rec') {
      // pendant la récupération, on peut enchaîner le coup suivant ou rouler
      if (p.buf && p.buf.type === 'roll') { p.atk = null; }
      else if (p.buf && p.buf.type === 'attack' && a.t < a.sw.rec * .6) {
        p.buf = null; p.combo++; p.atk = null; if (!startAttack(p)) p.combo = 0; return;
      }
      if (a.t <= 0) { p.atk = null; p.comboT = .35; }
    }
    if (p.atk) return;
  }
  if (p.drink > 0) {
    p.drink -= dt;
    if (ax.on) move(p, ax.x * 55 * dt, ax.y * 55 * dt);
    if (p.drink <= 0) { const h = Math.round(p.maxHp * .45); p.hp = Math.min(p.maxHp, p.hp + h); floatText(p.x, p.y - 20, '+' + h, '#7dffa8', 16); burst(p.x, p.y, '#7dffa8', 14, 90, .7); }
    return;
  }
  p.aim = aimNow;
  if (ax.on) move(p, ax.x * 175 * dt, ax.y * 175 * dt);
  if (p.stDelay <= 0) p.st = Math.min(p.maxSt, p.st + 55 * dt);
  if (p.comboT <= 0) p.combo = 0;
  if (p.buf) {
    const b = p.buf.type;
    if (b === 'attack') { if (startAttack(p)) p.buf = null; else { p.buf = null; floatText(p.x, p.y - 24, 'Épuisé', '#ffd36a', 12); } }
    else if (b === 'roll' && p.st > 0) {
      p.buf = null; p.st -= 22; p.stDelay = .6; p.roll = .3; p.iframe = .3; p.combo = 0;
      p.rollDir = ax.on ? Math.atan2(ax.y, ax.x) : p.aim;
    } else if (b === 'drink') {
      p.buf = null;
      if (p.flasks > 0 && p.hp < p.maxHp) { p.flasks--; p.drink = .85; }
      else floatText(p.x, p.y - 24, p.flasks ? 'PV au maximum' : 'Plus de fiole', '#ffd36a', 12);
    }
  }
}
function hurtPlayer(dmg, sx, sy, kb = 220) {
  const p = G.p;
  if (!p.alive || p.iframe > 0 || G.won) return false;
  if (p.fresque > 0) { dmg *= .4; burst(p.x, p.y, '#e8b85a', 8, 120, .4); }
  dmg = Math.round(dmg);
  p.hp -= dmg; p.iframe = .5; p.hurtT = .25; p.atk = null; p.drink = 0; p.combo = 0;
  const a = Math.atan2(p.y - sy, p.x - sx);
  move(p, Math.cos(a) * kb * .12, Math.sin(a) * kb * .12);
  floatText(p.x, p.y - 22, '-' + dmg, '#ff4d5e', 16);
  burst(p.x, p.y, '#ff4d5e', 12, 180, .45);
  shake(9); G.hitstop = .06;
  if (p.hp <= 0) { p.hp = 0; p.alive = false; p.deadT = 0; S.deaths++; G.deaths++; save(); burst(p.x, p.y, '#e9e4d6', 40, 260, 1.2, 3); }
  return true;
}
function hitEnemy(e, dmg, a, kb) {
  if (e.dead || e.invul) return;
  const p = G.p;
  if (e.vuln > 0) dmg *= 1.5;
  dmg = Math.max(1, Math.round(dmg));
  e.hp -= dmg; e.flash = .1; e.aggro = true;
  const k = kb / e.d.mass;
  e.vx += Math.cos(a) * k; e.vy += Math.sin(a) * k;
  if (!e.d.armor && e.st === 'wind') { e.st = 'move'; e.tele = null; e.stun = .35; e.cd = .6; floatText(e.x, e.y - e.r - 14, 'Interrompu', '#ffd36a', 11); }
  floatText(e.x + rand(-8, 8), e.y - e.r - 6, dmg, e.vuln > 0 ? '#ffd36a' : '#fff', 13);
  burst(e.x, e.y, e.k === 'B' ? '#f4f1ff' : '#b78cff', 6, 150, .35);
  p.mem = Math.min(100, p.mem + 6);
  if (p.interets > 0) { const h = 2.5 * potency(POWERS.interets.sec); p.hp = Math.min(p.maxHp, p.hp + h); }
  G.hitstop = Math.max(G.hitstop, .035); shake(3);
  if (e.hp <= 0) killEnemy(e);
  else if (e.k === 'B') bossPhaseCheck(e);
}
function killEnemy(e) {
  e.dead = true; e.tele = null;
  burst(e.x, e.y, '#b78cff', e.d.boss ? 80 : 22, e.d.boss ? 380 : 220, e.d.boss ? 1.6 : .7, 3);
  burst(e.x, e.y, '#e9e4d6', 10, 120, .8, 2);
  if (e.d.elite) banner('Inquisiteur vaincu', 'Le passage vers le Tribunal est libre.', 2.5);
  if (e.d.guard) banner('Gardien vaincu', 'La sortie n\'est plus scellée.', 2.5);
  if (e.d.boss) {
    G.won = true; G.enemies.forEach(o => { if (!o.dead) killEnemy(o); }); G.projs = []; G.zones = [];
    shake(20);
    if (e.k === 'B') banner('Le Grand Effaceur est tombé', 'Ses archives volées s\'éparpillent comme des feuilles mortes.', 5);
    else banner('Le Grand Veneur est tombé', 'Ses limiers s\'enfuient dans les bois.', 5);
    setTimeout(victory, 3500);
  }
}

/* ---------- pouvoirs ---------- */
function usePower(slot) {
  const p = G.p, id = S.load.p[slot];
  if (!p.alive || p.roll > 0 || p.drink > 0) return;
  if (!id) { floatText(p.x, p.y - 26, 'Aucun pouvoir équipé', '#9a9486', 12); return; }
  if (G.sealed.has(id)) { floatText(p.x, p.y - 26, 'Pouvoir effacé', '#ff4d5e', 12); return; }
  const pw = POWERS[id], pot = potency(pw.sec);
  if (p.mem < pw.cost) { floatText(p.x, p.y - 26, 'Pas assez de Mémoire', '#6fd6ff', 12); return; }
  p.mem -= pw.cost; p.atk = null;
  if (id === 'diapason') {
    G.rings.push({ x: p.x, y: p.y, r: 10, max: 170, c: '#6fd6ff', t: 0 });
    for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - p.x, e.y - p.y) < 170 + e.r) hitEnemy(e, 26 * pot, Math.atan2(e.y - p.y, e.x - p.x), 520);
    G.projs = G.projs.filter(q => q.from === 'p' || Math.hypot(q.x - p.x, q.y - p.y) > 170);
    shake(8);
  } else if (id === 'fresque') { p.fresque = 4 * pot; burst(p.x, p.y, '#e8b85a', 20, 140, .6); }
  else if (id === 'arret') { G.slow = 3 * pot; banner('Arrêt sur image', '', 1.2); }
  else if (id === 'interets') { p.interets = 6 * pot; burst(p.x, p.y, '#7dffa8', 16, 120, .6); }
  else if (id === 'tribun') {
    G.rings.push({ x: p.x, y: p.y, r: 10, max: 240, c: '#ffd36a', t: 0 });
    for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - p.x, e.y - p.y) < 240) {
      e.stun = Math.max(e.stun, (e.d.boss ? .8 : 2.2) * pot); e.st = 'move'; e.tele = null; floatText(e.x, e.y - e.r - 12, 'Étourdi', '#ffd36a', 11);
    }
  } else if (id === 'introspection') { p.regen = 3; p.regenRate = p.maxHp * .3 * Math.min(1.5, pot) / 3; burst(p.x, p.y, '#7dffa8', 16, 80, .8); }
  else if (id === 'theatre') {
    const mw = screenToWorld(mouse.x, mouse.y), a = Math.atan2(mw.y - p.y, mw.x - p.x);
    const dist = Math.min(180, Math.hypot(mw.x - p.x, mw.y - p.y));
    const ox = p.x, oy = p.y;
    let d = 0; while (d < dist && !solidAt(p.x + Math.cos(a) * (d + 14), p.y + Math.sin(a) * (d + 14), true)) d += 6;
    p.x += Math.cos(a) * d; p.y += Math.sin(a) * d; collide(p); p.iframe = .25;
    G.rings.push({ x: ox, y: oy, r: 10, max: 95, c: '#ff8a5c', t: 0 });
    for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - ox, e.y - oy) < 95 + e.r) hitEnemy(e, 24 * pot, Math.atan2(e.y - oy, e.x - ox), 300);
    burst(ox, oy, '#ff8a5c', 24, 240, .5); burst(p.x, p.y, '#e9e4d6', 10, 100, .4);
  }
}

/* ---------- IA des ennemis ---------- */
function chase(e, dt, mul = 1) {
  const p = G.p;
  let a;
  if (los(e.x, e.y, p.x, p.y)) a = Math.atan2(p.y - e.y, p.x - e.x);
  else a = flowDir(e);
  if (a === null || a === undefined) return;
  move(e, Math.cos(a) * e.d.speed * mul * dt, Math.sin(a) * e.d.speed * mul * dt);
}
function meleeHit(e, range, arc, dmg) {
  if (e.hitDone) return;
  const p = G.p, dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy);
  if (d - p.r > range) return;
  if (arc < 6 && Math.abs(angDiff(Math.atan2(dy, dx), e.aim)) > arc / 2 + .15) return;
  if (hurtPlayer(dmg, e.x, e.y)) e.hitDone = true;
}
function fireOrb(e, a, sp = 230, dmg = 12, c = '#c77dff', r = 7) {
  G.projs.push({ x: e.x + Math.cos(a) * (e.r + 4), y: e.y + Math.sin(a) * (e.r + 4), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r, dmg, from: 'e', life: 4, c });
}
// Attaque de mêlée générique : élan (télégraphié) → coup → récupération.
function melee(e, dt, o) {
  if (e.st === 'wind') {
    e.t -= dt;
    if (e.tele) e.tele.k = 1 - e.t / e.tele.T;
    if (e.t <= 0) { e.st = 'act'; e.t = o.act || .12; e.hitDone = false; e.tele = null; if (o.lunge) { e.vx += Math.cos(e.aim) * o.lunge; e.vy += Math.sin(e.aim) * o.lunge; } }
    return true;
  }
  if (e.st === 'act') { e.t -= dt; meleeHit(e, o.range, o.arc, o.dmg); if (e.t <= 0) { e.st = 'rec'; e.t = o.rec; } return true; }
  if (e.st === 'rec') { e.t -= dt; if (e.t <= 0) { e.st = 'move'; e.cd = o.cd || .5; } return true; }
  return false;
}
function windup(e, T0, tele) { e.charge = false; e.st = 'wind'; e.t = T0; e.aim = Math.atan2(G.p.y - e.y, G.p.x - e.x); e.tele = tele ? Object.assign({ T: T0, k: 0 }, tele) : null; }

const AI = {
  r(e, dt, d) {
    if (melee(e, dt, { range: 22, arc: 1.8, dmg: 7, rec: .45, lunge: 160, cd: .4 })) return;
    chase(e, dt);
    if (d < e.r + 13 + 22 && e.cd <= 0) windup(e, .3, { type: 'arc', range: 26, arc: 1.8 });
  },
  g(e, dt, d) {
    // un coup lourd, parfois suivi d'un second plus rapide
    if (e.st === 'rec' && e.double && e.combo === 0) { e.t -= dt; if (e.t <= 0) { e.combo = 1; windup(e, .38, { type: 'arc', range: 74, arc: 2.1 }); } return; }
    if (melee(e, dt, { range: 74, arc: 2.1, dmg: (e.combo ? 22 : 24) * (e.d.dmg || 1), act: .14, rec: e.double && e.combo === 0 ? .15 : .9, lunge: 60, cd: .7 })) return;
    chase(e, dt);
    if (d < e.r + 13 + 58 && e.cd <= 0) { e.combo = 0; e.double = Math.random() < .4; windup(e, .7, { type: 'arc', range: 74, arc: 2.1 }); }
  },
  c(e, dt, d) {
    const p = G.p;
    if (e.st === 'wind') { e.t -= dt; if (e.t <= 0) { const a = Math.atan2(p.y - e.y, p.x - e.x); for (const s of [-.22, 0, .22]) fireOrb(e, a + s); e.st = 'rec'; e.t = .5; } return; }
    if (e.st === 'rec') { e.t -= dt; if (e.t <= 0) { e.st = 'move'; e.cd = rand(1.4, 2.1); } return; }
    const see = los(e.x, e.y, p.x, p.y), a = Math.atan2(p.y - e.y, p.x - e.x);
    if (see && d < 150) move(e, -Math.cos(a) * e.d.speed * dt, -Math.sin(a) * e.d.speed * dt);
    else if (!see || d > 300) chase(e, dt);
    else { e.strafe = e.strafe || (Math.random() < .5 ? 1 : -1); move(e, Math.cos(a + e.strafe * Math.PI / 2) * 40 * dt, Math.sin(a + e.strafe * Math.PI / 2) * 40 * dt); if (e.bumped) e.strafe *= -1; }
    if (see && d < 430 && e.cd <= 0) { e.st = 'wind'; e.t = .6; e.charge = true; }
  },
  e(e, dt, d) {
    const p = G.p;
    if (e.st === 'wind') { e.t -= dt; e.tele.k = 1 - e.t / e.tele.T; if (e.t > .2) { e.aim = Math.atan2(p.y - e.y, p.x - e.x); e.tele.a = e.aim; } if (e.t <= 0) { e.st = 'dash'; e.t = .32; e.hitDone = false; e.tele = null; } return; }
    if (e.st === 'dash') {
      e.t -= dt; e.bumped = false;
      move(e, Math.cos(e.aim) * 560 * dt, Math.sin(e.aim) * 560 * dt);
      if (!e.hitDone && Math.hypot(p.x - e.x, p.y - e.y) < e.r + p.r + 4) { if (hurtPlayer(18, e.x, e.y)) e.hitDone = true; }
      if (e.t <= 0 || e.bumped) { e.st = 'rec'; e.t = .7; }
      return;
    }
    if (e.st === 'rec') { e.t -= dt; if (e.t <= 0) { e.st = 'move'; e.cd = rand(1, 1.6); } return; }
    const see = los(e.x, e.y, p.x, p.y), a = Math.atan2(p.y - e.y, p.x - e.x);
    if (see && d < 150) { e.strafe = e.strafe || 1; move(e, Math.cos(a + e.strafe * 1.9) * e.d.speed * dt, Math.sin(a + e.strafe * 1.9) * e.d.speed * dt); if (e.bumped) e.strafe *= -1; }
    else chase(e, dt);
    if (see && d < 270 && e.cd <= 0) windup(e, .55, { type: 'line', a, len: 190, w: 26 });
  },
  i(e, dt, d) {
    const p = G.p;
    if (e.mode === 'ring') {
      if (e.st === 'wind') { e.t -= dt; if (e.t <= 0) { const a0 = Math.random() * TAU; for (let k = 0; k < 10; k++) fireOrb(e, a0 + k * TAU / 10, 200, 12, '#ff6b81'); e.st = 'rec'; e.t = .6; } return; }
    }
    if (e.mode === 'lunge') {
      if (e.st === 'wind') { e.t -= dt; e.tele.k = 1 - e.t / e.tele.T; if (e.t <= 0) { e.st = 'dash'; e.t = .34; e.hitDone = false; e.tele = null; } return; }
      if (e.st === 'dash') { e.t -= dt; e.bumped = false; move(e, Math.cos(e.aim) * 500 * dt, Math.sin(e.aim) * 500 * dt);
        if (!e.hitDone && Math.hypot(p.x - e.x, p.y - e.y) < e.r + p.r + 6) { if (hurtPlayer(24, e.x, e.y)) e.hitDone = true; }
        if (e.t <= 0 || e.bumped) { e.st = 'rec'; e.t = .8; } return; }
    }
    if (e.mode === 'swing') {
      if (e.st === 'rec' && e.combo < 2) { e.t -= dt; if (e.t <= 0) { e.combo++; windup(e, e.combo === 2 ? .55 : .32, { type: 'arc', range: 80, arc: e.combo === 2 ? 3.4 : 2.2 }); } return; }
      if (melee(e, dt, { range: 80, arc: e.combo === 2 ? 3.4 : 2.2, dmg: e.combo === 2 ? 26 : 20, rec: e.combo < 2 ? .12 : .9, lunge: 90, cd: .5 })) return;
    } else if (e.st === 'rec') { e.t -= dt; if (e.t <= 0) { e.st = 'move'; e.cd = rand(.5, .9); } return; }
    if (e.st !== 'move') { e.st = 'move'; }
    chase(e, dt);
    if (e.cd <= 0) {
      const see = los(e.x, e.y, p.x, p.y);
      if (d < 110) { e.mode = 'swing'; e.combo = 0; windup(e, .5, { type: 'arc', range: 80, arc: 2.2 }); }
      else if (see && d < 330) {
        if (Math.random() < .5) { e.mode = 'ring'; e.st = 'wind'; e.t = .75; e.charge = true; }
        else { e.mode = 'lunge'; windup(e, .6, { type: 'line', a: Math.atan2(p.y - e.y, p.x - e.x), len: 200, w: 40 }); }
      }
    }
  },
  B(e, dt, d) { bossAI(e, dt, d); },

  // ---- région nature ----
  h(e, dt, d) { // limier : bondit et mord
    if (melee(e, dt, { range: 24, arc: 1.6, dmg: 10, act: .18, rec: .55, lunge: 340, cd: .5 })) return;
    chase(e, dt);
    if (d < e.r + 13 + 60 && e.cd <= 0) windup(e, .4, { type: 'line', a: Math.atan2(G.p.y - e.y, G.p.x - e.x), len: 70, w: 22 });
  },
  a(e, dt, d) { // arpenteur : lance des jalons en ligne droite
    const p = G.p;
    if (e.st === 'wind') {
      e.t -= dt; e.tele.k = 1 - e.t / e.tele.T;
      if (e.t > .25) { e.aim = Math.atan2(p.y - e.y, p.x - e.x); e.tele.a = e.aim; }
      if (e.t <= 0) { G.projs.push({ x: e.x, y: e.y, vx: Math.cos(e.aim) * 480, vy: Math.sin(e.aim) * 480, r: 5, dmg: 16, from: 'e', life: 1.4, c: '#f0d58a', spear: true }); e.st = 'rec'; e.t = .6; e.tele = null; }
      return;
    }
    if (e.st === 'rec') { e.t -= dt; if (e.t <= 0) { e.st = 'move'; e.cd = rand(1.5, 2.3); } return; }
    keepDistance(e, dt, d, 190, 320);
    if (los(e.x, e.y, p.x, p.y) && d < 470 && e.cd <= 0) windup(e, .75, { type: 'line', a: Math.atan2(p.y - e.y, p.x - e.x), len: Math.min(d + 80, 480), w: 10 });
  },
  b(e, dt, d) { // brûleur : lance une fiole de feu là où tu te tiens
    const p = G.p;
    if (e.st === 'wind') { e.t -= dt; if (e.t <= 0) { throwFire(e, p.x + p.vxs * .5, p.y + p.vys * .5); e.st = 'rec'; e.t = .5; } return; }
    if (e.st === 'rec') { e.t -= dt; if (e.t <= 0) { e.st = 'move'; e.cd = rand(1.8, 2.6); } return; }
    keepDistance(e, dt, d, 170, 300);
    if (los(e.x, e.y, p.x, p.y) && d < 400 && e.cd <= 0) { e.st = 'wind'; e.t = .45; e.charge = true; }
  },
  p(e, dt, d) { // épouvantail : immobile, tire en croix en tournant
    if (e.st === 'wind') { e.t -= dt; if (e.t <= 0) { e.rot = (e.rot || 0) + Math.PI / 4; for (let k = 0; k < 4; k++) fireOrb(e, e.rot + k * Math.PI / 2, 175, 11, '#ffb347'); e.st = 'move'; e.cd = 1.5; } return; }
    if (e.cd <= 0 && d < 420) { e.st = 'wind'; e.t = .5; e.charge = true; }
  },
  V(e, dt, d) { veneurAI(e, dt, d); },
};

function updEnemy(e, dt) {
  const p = G.p;
  e.flash -= dt; e.cd -= dt; e.ph += dt; if (e.vuln > 0) e.vuln -= dt;
  if (e.vx || e.vy) {
    move(e, e.vx * dt, e.vy * dt);
    const f = Math.pow(.0008, dt); e.vx *= f; e.vy *= f;
    if (Math.abs(e.vx) + Math.abs(e.vy) < 5) e.vx = e.vy = 0;
  }
  if (e.stun > 0) { e.stun -= dt; return; }
  const dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy);
  if (!e.aggro) {
    if (e.d.boss) return;
    if (d < e.d.aggro && los(e.x, e.y, p.x, p.y) && p.alive) { e.aggro = true; e.cd = Math.max(e.cd, .4); floatText(e.x, e.y - e.r - 12, '!', '#ff4d5e', 18); }
    else return;
  }
  if (!p.alive) return;
  e.bumped = false;
  AI[e.d.ai || e.k](e, dt, d);
}

function keepDistance(e, dt, d, near, far) {
  const p = G.p, see = los(e.x, e.y, p.x, p.y), a = Math.atan2(p.y - e.y, p.x - e.x);
  if (see && d < near) move(e, -Math.cos(a) * e.d.speed * dt, -Math.sin(a) * e.d.speed * dt);
  else if (!see || d > far) chase(e, dt);
  else { e.strafe = e.strafe || (Math.random() < .5 ? 1 : -1); move(e, Math.cos(a + e.strafe * Math.PI / 2) * 40 * dt, Math.sin(a + e.strafe * Math.PI / 2) * 40 * dt); if (e.bumped) e.strafe *= -1; }
}
function summonAt(k, x, y) {
  const dd = EDEF[k];
  const n = { k, d: dd, x, y, r: dd.r, hp: dd.hp, max: dd.hp, st: 'move', t: 0, cd: 1, aim: 0, vx: 0, vy: 0, flash: 0, stun: .3, aggro: true, tele: null, combo: 0, ph: 0, summoned: true };
  collide(n); G.enemies.push(n); return n;
}
// Fioles de feu : un cercle rouge annonce l'impact, puis le feu brûle 2,6 s.
function throwFire(e, x, y) { G.bombs.push({ sx: e.x, sy: e.y, x, y, r: 52, t: 1, T: 1 }); }
function updFire(dt) {
  const p = G.p;
  for (const b of G.bombs) {
    b.t -= dt;
    if (b.t <= 0) {
      burst(b.x, b.y, '#ff8a3c', 22, 200, .6); shake(5);
      if (Math.hypot(p.x - b.x, p.y - b.y) < b.r + p.r * .5) hurtPlayer(14, b.x, b.y, 160);
      G.fires.push({ x: b.x, y: b.y, r: b.r - 6, t: 2.6 });
    }
  }
  G.bombs = G.bombs.filter(b => b.t > 0);
  for (const f of G.fires) {
    f.t -= dt;
    if (Math.random() < dt * 30) G.parts.push({ x: f.x + rand(-f.r, f.r) * .7, y: f.y + rand(-f.r, f.r) * .7, vx: rand(-10, 10), vy: -rand(30, 70), life: .5, max: .5, c: Math.random() < .5 ? '#ffb347' : '#ff5a2c', s: 3 });
    if (p.alive && p.roll <= 0 && Math.hypot(p.x - f.x, p.y - f.y) < f.r + p.r * .3) hurtPlayer(7, f.x, f.y, 40);
  }
  G.fires = G.fires.filter(f => f.t > 0);
}

/* ---------- le boss de la nature : le Grand Veneur ---------- */
function veneurAI(e, dt, d) {
  const p = G.p, ph = e.phase;
  if (!G.bossOn) return;
  const sp = ph === 3 ? 1.25 : ph === 2 ? 1.1 : 1;
  if (e.st === 'move') {
    e.sumCd -= dt;
    chase(e, dt, sp);
    if (e.cd <= 0) {
      const opts = d < 150 ? ['sweep', 'sweep', 'sweep', 'leap'] : ['volley', 'volley', 'leap', 'leap'];
      if (ph >= 2) opts.push('arrows', 'arrows');
      if (ph >= 2 && e.sumCd <= 0 && G.enemies.filter(o => !o.dead && o.summoned).length < 2) opts.push('hounds', 'hounds');
      e.mode = opts[Math.floor(Math.random() * opts.length)]; e.combo = 0;
      if (e.mode === 'sweep') windup(e, ph === 3 ? .55 : .7, { type: 'arc', range: 120, arc: 2.4 });
      else if (e.mode === 'volley') { e.st = 'wind'; e.t = .65; e.charge = true; e.vol = ph === 3 ? 2 : 1; }
      else if (e.mode === 'hounds') { e.st = 'wind'; e.t = .7; e.charge = true; }
      else if (e.mode === 'leap') { e.st = 'wind'; e.t = .85; e.charge = false; e.target = { x: p.x, y: p.y }; G.zones = [{ x: p.x, y: p.y, r: 88, t: .85, T: .85 }]; }
      else if (e.mode === 'arrows') {
        e.st = 'wind'; e.t = 1.1; e.charge = false;
        G.zones = [{ x: p.x, y: p.y }];
        for (let k = 0; k < (ph === 3 ? 7 : 5); k++) { const aa = Math.random() * TAU, rr = rand(60, 200); G.zones.push({ x: p.x + Math.cos(aa) * rr, y: p.y + Math.sin(aa) * rr }); }
        G.zones.forEach(z => { z.r = 52; z.t = 1.1; z.T = 1.1; });
      }
    }
    return;
  }
  if (e.mode === 'sweep') {
    if (e.st === 'rec' && ph >= 2 && e.combo === 0) { e.t -= dt; if (e.t <= 0) { e.combo = 1; windup(e, .4, { type: 'arc', range: 120, arc: 2.4 }); } return; }
    melee(e, dt, { range: 120, arc: 2.4, dmg: 28, act: .15, rec: ph >= 2 && e.combo === 0 ? .1 : .7, lunge: 140, cd: ph === 3 ? .35 : ph === 2 ? .55 : .8 });
    return;
  }
  if (e.mode === 'volley' && e.st === 'wind') {
    e.t -= dt;
    if (e.t <= 0) {
      const a = Math.atan2(p.y - e.y, p.x - e.x);
      for (let k = -2; k <= 2; k++) G.projs.push({ x: e.x, y: e.y, vx: Math.cos(a + k * .17) * 470, vy: Math.sin(a + k * .17) * 470, r: 5, dmg: 15, from: 'e', life: 1.5, c: '#f0d58a', spear: true });
      if (--e.vol > 0) e.t = .4; else { e.st = 'rec'; e.t = .6; }
    }
    return;
  }
  if (e.mode === 'hounds' && e.st === 'wind') {
    e.t -= dt;
    if (e.t <= 0) { for (const s2 of [-1, 1]) { summonAt('h', e.x + s2 * 60, e.y + 30); burst(e.x + s2 * 60, e.y + 30, '#c8a46a', 14, 150, .5); } e.sumCd = 13; e.st = 'rec'; e.t = .5; floatText(e.x, e.y - 50, 'Le cor sonne : à moi, mes limiers !', '#f0d58a', 14); }
    return;
  }
  if (e.mode === 'leap') {
    if (e.st === 'wind') { e.t -= dt; for (const z of G.zones) z.t = e.t; if (e.t <= 0) { e.st = 'jump'; e.t = .3; e.from = { x: e.x, y: e.y }; } return; }
    if (e.st === 'jump') {
      e.t -= dt; const k = 1 - Math.max(0, e.t) / .3;
      e.x = e.from.x + (e.target.x - e.from.x) * k; e.y = e.from.y + (e.target.y - e.from.y) * k; e.jumpH = Math.sin(k * Math.PI) * 30;
      if (e.t <= 0) {
        e.jumpH = 0; collide(e); G.zones = []; shake(14); burst(e.x, e.y, '#c8a46a', 30, 240, .7);
        G.rings.push({ x: e.x, y: e.y, r: 10, max: 88, c: '#f0d58a', t: 0 });
        if (Math.hypot(p.x - e.x, p.y - e.y) < 88 + p.r * .5) hurtPlayer(30, e.x, e.y, 380);
        if (ph >= 2) { const a0 = Math.random() * TAU; for (let k2 = 0; k2 < 10; k2++) fireOrb(e, a0 + k2 * TAU / 10, 190, 12, '#f0d58a'); }
        e.st = 'rec'; e.t = .75;
      }
      return;
    }
  }
  if (e.mode === 'arrows' && e.st === 'wind') {
    e.t -= dt;
    for (const z of G.zones) z.t = e.t;
    if (e.t <= 0) {
      for (const z of G.zones) { burst(z.x, z.y, '#f0d58a', 12, 180, .5); if (Math.hypot(p.x - z.x, p.y - z.y) < z.r + p.r * .5) hurtPlayer(22, z.x, z.y); }
      G.zones = []; shake(6); e.st = 'rec'; e.t = .5;
    }
    return;
  }
  if (e.st === 'rec') { e.t -= dt; if (e.t <= 0) { e.st = 'move'; e.cd = ph === 3 ? rand(.25, .5) : ph === 2 ? rand(.45, .8) : rand(.75, 1.1); } return; }
  e.st = 'move';
}

/* ---------- le boss : le Grand Effaceur ---------- */
function bossAI(e, dt, d) {
  const p = G.p, ph = e.phase;
  if (!G.bossOn) return;
  const sp = ph === 3 ? 1.3 : ph === 2 ? 1.12 : 1;
  if (e.st === 'move') {
    e.sumCd -= dt;
    chase(e, dt, sp);
    if (e.cd <= 0) {
      const opts = [];
      if (d < 170) opts.push('sweep', 'sweep', 'sweep', 'ring');
      else opts.push('charge', 'charge', 'ring', 'ring');
      if (ph >= 2) opts.push('erase', 'erase');
      if (ph >= 2 && e.sumCd <= 0 && G.enemies.filter(o => !o.dead && o.k === 'e').length < 2) opts.push('summon', 'summon');
      e.mode = opts[Math.floor(Math.random() * opts.length)]; e.combo = 0;
      const a = Math.atan2(p.y - e.y, p.x - e.x);
      if (e.mode === 'sweep') windup(e, ph === 3 ? .62 : .8, { type: 'arc', range: 140, arc: 2.6 });
      else if (e.mode === 'ring') { e.st = 'wind'; e.t = .75; e.charge = true; }
      else if (e.mode === 'charge') windup(e, .85, { type: 'line', a, len: 520, w: 70 });
      else if (e.mode === 'summon') { e.st = 'wind'; e.t = .8; e.charge = true; }
      else if (e.mode === 'erase') {
        e.st = 'wind'; e.t = 1.05; e.charge = false;
        G.zones = [{ x: p.x, y: p.y }];
        for (let k = 0; k < (ph === 3 ? 6 : 4); k++) { const aa = Math.random() * TAU, rr = rand(70, 190); G.zones.push({ x: p.x + Math.cos(aa) * rr, y: p.y + Math.sin(aa) * rr }); }
        G.zones.forEach(z => { z.r = 62; z.t = 1.05; z.T = 1.05; });
      }
    }
    return;
  }
  if (e.mode === 'sweep') {
    if (e.st === 'rec' && ph >= 2 && e.combo === 0) { e.t -= dt; if (e.t <= 0) { e.combo = 1; windup(e, .42, { type: 'arc', range: 140, arc: 2.6 }); } return; }
    melee(e, dt, { range: 140, arc: 2.6, dmg: 30, act: .15, rec: ph >= 2 && e.combo === 0 ? .1 : .75, lunge: 120, cd: ph === 3 ? .35 : ph === 2 ? .55 : .85 });
    if (e.st === 'act' && e.t > .13) shake(5);
    return;
  }
  if (e.mode === 'ring') {
    if (e.st === 'wind') {
      e.t -= dt;
      if (e.t <= 0) {
        if (ph === 3) { e.st = 'spiral'; e.t = 1.6; e.spA = Math.random() * TAU; e.spT = 0; }
        else { const n = ph === 2 ? 18 : 14, a0 = Math.random() * TAU; for (let k = 0; k < n; k++) fireOrb(e, a0 + k * TAU / n, 210, 13, '#e9e4ff', 8); if (ph === 2) setTimeout(() => { if (G && !G.won && !e.dead) for (let k = 0; k < n; k++) fireOrb(e, a0 + (k + .5) * TAU / n, 170, 13, '#e9e4ff', 8); }, 380); e.st = 'rec'; e.t = .7; }
      }
      return;
    }
    if (e.st === 'spiral') {
      e.t -= dt; e.spT -= dt;
      if (e.spT <= 0) { e.spT = .09; e.spA += .42; for (let k = 0; k < 3; k++) fireOrb(e, e.spA + k * TAU / 3, 190, 12, '#e9e4ff', 7); }
      if (e.t <= 0) { e.st = 'rec'; e.t = .6; }
      return;
    }
  }
  if (e.mode === 'charge') {
    if (e.st === 'wind') { e.t -= dt; e.tele.k = 1 - e.t / e.tele.T; if (e.t > .25) { e.aim = Math.atan2(p.y - e.y, p.x - e.x); e.tele.a = e.aim; } if (e.t <= 0) { e.st = 'dash'; e.t = .85; e.hitDone = false; e.tele = null; } return; }
    if (e.st === 'dash') {
      e.t -= dt; e.bumped = false;
      move(e, Math.cos(e.aim) * 640 * dt, Math.sin(e.aim) * 640 * dt);
      G.parts.push({ x: e.x + rand(-20, 20), y: e.y + rand(-20, 20), vx: 0, vy: 0, life: .4, max: .4, c: '#e9e4ff', s: 4 });
      if (!e.hitDone && Math.hypot(p.x - e.x, p.y - e.y) < e.r + p.r + 4) { if (hurtPlayer(28, e.x, e.y, 400)) e.hitDone = true; }
      if (e.bumped) { e.st = 'move'; e.stun = 1.4; e.cd = .8; shake(16); burst(e.x + Math.cos(e.aim) * e.r, e.y + Math.sin(e.aim) * e.r, '#e9e4d6', 30, 260, .8); floatText(e.x, e.y - 50, 'Fracassé contre le mur !', '#ffd36a', 14); return; }
      if (e.t <= 0) { e.st = 'rec'; e.t = .55; }
      return;
    }
  }
  if (e.mode === 'erase' && e.st === 'wind') {
    e.t -= dt;
    for (const z of G.zones) z.t = e.t;
    if (e.t <= 0) {
      for (const z of G.zones) { burst(z.x, z.y, '#e9e4ff', 16, 220, .6); G.rings.push({ x: z.x, y: z.y, r: 10, max: z.r, c: '#e9e4ff', t: 0 }); if (Math.hypot(p.x - z.x, p.y - z.y) < z.r + p.r * .5) hurtPlayer(26, z.x, z.y); }
      G.zones = []; shake(10); e.st = 'rec'; e.t = .5;
    }
    return;
  }
  if (e.mode === 'summon' && e.st === 'wind') {
    e.t -= dt;
    if (e.t <= 0) {
      for (const s of [-1, 1]) {
        const ex = e.x + s * 70, ey = e.y + 30, dd = EDEF.e;
        summonAt('e', ex, ey); burst(ex, ey, '#e9e4ff', 16, 160, .6);
      }
      e.sumCd = 14; e.st = 'rec'; e.t = .5;
    }
    return;
  }
  if (e.st === 'rec') { e.t -= dt; if (e.t <= 0) { e.st = 'move'; e.cd = ph === 3 ? rand(.25, .5) : ph === 2 ? rand(.45, .8) : rand(.8, 1.2); } return; }
  e.st = 'move';
}
function bossPhaseCheck(e) {
  const r = e.hp / e.max;
  if (e.phase === 1 && r <= .66) bossQuestion(e, 2);
  else if (e.phase === 2 && r <= .33) bossQuestion(e, 3);
}
function bossQuestion(e, next) {
  e.phase = next; e.st = 'move'; e.tele = null; e.cd = 1.2; G.zones = [];
  G.projs = G.projs.filter(q => q.from === 'p');
  G.enemies.forEach(o => { if (o.summoned && !o.dead) { o.dead = true; burst(o.x, o.y, '#e9e4ff', 12, 160, .5); } });
  const isB = e.k === 'B';
  askQuestion({
    boss: true, time: 15,
    head: isB ? 'Le Grand Effaceur tente d\'effacer ton souvenir' : 'Le Grand Veneur veut t\'arracher un souvenir',
    sub: 'Réponds juste pour lui résister. Une erreur, et il efface l\'un de tes pouvoirs pour le reste du combat.',
    done(ok) {
      if (ok) { e.stun = 3.5; e.vuln = 4.5; banner('Souvenir intact !', `${e.d.name} chancelle : il subit 50 % de dégâts en plus pendant quelques secondes.`, 2.5); }
      else {
        const eq = S.load.p.filter(id => !G.sealed.has(id));
        if (eq.length) { const id = eq[Math.floor(Math.random() * eq.length)]; G.sealed.add(id); banner('Souvenir effacé', `${POWERS[id].name} est inutilisable jusqu'à la fin du combat.`, 3); }
        else { G.p.flasks = Math.max(0, G.p.flasks - 1); banner('Souvenir effacé', 'Tu perds une fiole d\'encre.', 3); }
      }
      if (next === 3) banner(ok ? 'Souvenir intact !' : 'Souvenir effacé', isB ? 'Dernière phase : la lumière s\'éteint autour de toi.' : 'Dernière phase : le Veneur entre en furie.', 3);
    },
  });
}

/* ---------- projectiles ---------- */
function updProjs(dt) {
  const p = G.p;
  for (const q of G.projs) {
    const sdt = q.from === 'e' && G.slow > 0 ? dt * .3 : dt;
    q.x += q.vx * sdt; q.y += q.vy * sdt; q.life -= sdt;
    if (solidAt(q.x, q.y, true)) { q.life = 0; burst(q.x, q.y, q.c, 5, 90, .3, 2); continue; }
    if (q.from === 'p') {
      for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - q.x, e.y - q.y) < e.r + q.r) {
        hitEnemy(e, q.dmg, Math.atan2(q.vy, q.vx), q.kb || 80); G.p.mem = Math.min(100, G.p.mem - 2); q.life = 0; break;
      }
    } else {
      if (p.fresque > 0 && Math.hypot(p.x - q.x, p.y - q.y) < 62) { q.life = 0; burst(q.x, q.y, '#e8b85a', 6, 100, .3, 2); continue; }
      if (Math.hypot(p.x - q.x, p.y - q.y) < p.r + q.r - 2) { if (hurtPlayer(q.dmg, q.x - q.vx, q.y - q.vy, 120)) q.life = 0; }
    }
  }
  G.projs = G.projs.filter(q => q.life > 0);
}

/* ---------- interactions ---------- */
function near(list, r) { const p = G.p; return list.find(o => Math.hypot(o.x - p.x, o.y - p.y) < r); }
function interact() {
  const p = G.p; if (!p.alive || p.atk || p.roll > 0) return;
  const l = near(G.lanterns, 60);
  if (l) return rest(l);
  const s = near(G.steles.filter(s => !s.used), 60);
  if (s) return stele(s);
}
const restBlocked = l => G.enemies.some(e => !e.dead && !(e.d.boss && !G.bossOn) && Math.hypot(e.x - l.x, e.y - l.y) < (e.aggro ? 420 : 260));
function rest(l) {
  const p = G.p;
  if (restBlocked(l)) { floatText(l.x, l.y - 50, 'Des ennemis rôdent trop près pour te reposer', '#ff6b81', 14); return; }
  G.check = { x: l.x, y: l.y + 30 };
  p.hp = p.maxHp; p.flasks = p.maxFlasks; p.mem = Math.max(p.mem, 30); p.st = p.maxSt;
  spawnEnemies();
  burst(l.x, l.y, '#e8b85a', 24, 120, .8);
  openLoadout(true);
}
function stele(s) {
  askQuestion({
    head: 'Stèle du Souvenir', sub: 'Une bonne réponse remplit tes fioles et en ajoute une pour ce niveau. Une erreur, et la stèle se brise.',
    done(ok) {
      s.used = true; const p = G.p;
      if (ok) { G.bonusFlasks++; p.maxFlasks++; p.flasks = p.maxFlasks; burst(s.x, s.y, '#6fd6ff', 30, 160, .9); banner('Souvenir ravivé', `Fioles remplies : ${p.flasks}/${p.maxFlasks}`, 2.2); }
      else { burst(s.x, s.y, '#9a9486', 30, 160, .9); banner('La stèle se brise', 'Le savoir qu\'elle gardait reste dans l\'explication.', 2.2); }
    },
  });
}
function respawn() {
  const p = G.p;
  Object.assign(p, { x: G.check.x, y: G.check.y, hp: p.maxHp, alive: true, flasks: p.maxFlasks, st: p.maxSt, mem: 30, atk: null, roll: 0, drink: 0, iframe: 1, fresque: 0, interets: 0, regen: 0, buf: null });
  collide(p);
  spawnEnemies();
  G.slow = 0; G.rings = [];
  UI.close();
}

/* ---------- boucle ---------- */
function screenToWorld(sx, sy) { return { x: (sx - W / 2) / ZOOM + G.cam.x, y: (sy - H / 2) / ZOOM + G.cam.y }; }
let last = performance.now();
function frame(now) {
  let dt = Math.min(1 / 30, (now - last) / 1000); last = now;
  if (G) {
    if (!G.paused) update(dt);
    render();
  } else { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#07080d'; ctx.fillRect(0, 0, cv.width, cv.height); }
  requestAnimationFrame(frame);
}
function update(dt) {
  G.t += dt; G.introT -= dt;
  if (G.banner) { G.banner.t += dt; if (G.banner.t > G.banner.dur) G.banner = null; }
  if (G.hitstop > 0) { G.hitstop -= dt; return; }
  const p = G.p;
  const px0 = p.x, py0 = p.y;
  updPlayer(dt);
  p.vxs = (p.x - px0) / dt; p.vys = (p.y - py0) / dt;
  G.flowT -= dt; if (G.flowT <= 0) { G.flowT = .2; updFlow(); }
  reveal();
  if (G.slow > 0) G.slow -= dt;
  const edt = G.slow > 0 ? dt * .3 : dt;
  for (const e of G.enemies) if (!e.dead) updEnemy(e, edt);
  // séparation entre ennemis et avec le joueur
  const live = G.enemies.filter(e => !e.dead);
  for (let i = 0; i < live.length; i++) {
    const a = live[i];
    for (let j = i + 1; j < live.length; j++) {
      const b = live[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r;
      if (d < m && d > 0) { const f = (m - d) / 2, wa = b.d.mass / (a.d.mass + b.d.mass); a.x -= dx / d * f * 2 * wa; a.y -= dy / d * f * 2 * wa; b.x += dx / d * f * 2 * (1 - wa); b.y += dy / d * f * 2 * (1 - wa); collide(a); collide(b); }
    }
    if (p.alive && p.roll <= 0) { const dx = p.x - a.x, dy = p.y - a.y, d = Math.hypot(dx, dy), m = a.r + p.r; if (d < m && d > 0) { p.x += dx / d * (m - d); p.y += dy / d * (m - d); collide(p); } }
  }
  G.enemies = G.enemies.filter(e => !e.dead);
  updProjs(dt);
  updFire(dt);
  for (const q of G.parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= .92; q.vy *= .92; q.life -= dt; }
  G.parts = G.parts.filter(q => q.life > 0);
  for (const t of G.texts) { t.t += dt; t.y -= 26 * dt; }
  G.texts = G.texts.filter(t => t.t < 1);
  for (const r of G.rings) { r.t += dt; r.r += (r.max - r.r) * Math.min(1, dt * 12); }
  G.rings = G.rings.filter(r => r.t < .45);
  G.shake = Math.max(0, G.shake - dt * 30);
  // caméra : suit le joueur avec une légère avance vers le curseur
  const mw = screenToWorld(mouse.x, mouse.y);
  const tx = p.x + clamp(mw.x - p.x, -200, 200) * .18, ty = p.y + clamp(mw.y - p.y, -200, 200) * .18;
  G.cam.x += (tx - G.cam.x) * Math.min(1, dt * 7); G.cam.y += (ty - G.cam.y) * Math.min(1, dt * 7);
  // inscriptions
  G.noteShown = p.alive ? near(G.notes, 70) : null; if (G.noteShown) G.noteShown.read = true;
  // boss : la grille se ferme quand on entre dans l'arène
  if (G.L.boss && G.gates.length && !G.bossOn && p.alive && p.y < G.gateRow * T - p.r - 2) {
    G.bossOn = true; G.gateClosed = true; G.boss.aggro = true; G.boss.cd = 1.5;
    shake(12); banner(G.boss.d.name, G.boss.d.title, 3.5);
  }
  // sortie
  G.sealMsg -= dt;
  if (G.exit && p.alive && Math.hypot(p.x - G.exit.x, p.y - G.exit.y) < 22 && !G.paused) {
    if (exitSealed()) { if (!(G.sealMsg > 0)) { G.sealMsg = 2; floatText(G.exit.x, G.exit.y - 30, G.enemies.some(e => e.d.elite && !e.dead) ? 'Scellé tant que l\'Inquisiteur veille' : 'Scellé tant que le gardien veille', '#ff6b81', 14); } }
    else levelDone();
  }
  if (!p.alive && p.deadT > 1.4 && !UI.mode) openDeath();
}

const exitSealed = () => G.enemies.some(e => (e.d.elite || e.d.guard) && !e.dead);

/* ---------- rendu ---------- */
function render() {
  const p = G.p, t = G.t;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, W, H);
  const sx = (Math.random() - .5) * G.shake, sy = (Math.random() - .5) * G.shake;
  const world = c => { c.setTransform(DPR * ZOOM, 0, 0, DPR * ZOOM, DPR * (W / 2 - G.cam.x * ZOOM + sx), DPR * (H / 2 - G.cam.y * ZOOM + sy)); };
  world(ctx);
  ctx.drawImage(G.bg, 0, 0);
  // grille du boss
  for (const g of G.gates) {
    if (G.nature) { // ronces
      ctx.strokeStyle = G.gateClosed ? '#5b3a1e' : 'rgba(91,58,30,.3)'; ctx.lineWidth = G.gateClosed ? 4 : 2;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(g.x - T / 2, g.y - 12 + i * 12); ctx.bezierCurveTo(g.x - 8, g.y - 24 + i * 12, g.x + 8, g.y + i * 12, g.x + T / 2, g.y - 12 + i * 12); ctx.stroke(); }
      if (G.gateClosed) { ctx.fillStyle = '#a3d16b'; for (let i = 0; i < 6; i++) ctx.fillRect(g.x - 20 + i * 8, g.y - 14 + (i % 3) * 12, 3, 3); }
      continue;
    }
    ctx.strokeStyle = G.gateClosed ? '#8fa3c0' : 'rgba(143,163,192,.25)'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) { const x = g.x - T / 2 + 6 + i * 9; ctx.beginPath(); ctx.moveTo(x, g.y - T / 2 + (G.gateClosed ? 0 : 34)); ctx.lineTo(x, g.y + T / 2 - (G.gateClosed ? 0 : 4)); ctx.stroke(); }
  }
  // sortie scellée par l'élite
  if (G.exit && exitSealed()) {
    ctx.strokeStyle = 'rgba(255,107,129,.8)'; ctx.lineWidth = 2; ctx.shadowColor = '#ff6b81'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(G.exit.x, G.exit.y, 16, 0, TAU); ctx.moveTo(G.exit.x - 16, G.exit.y); ctx.lineTo(G.exit.x + 16, G.exit.y); ctx.stroke(); ctx.shadowBlur = 0;
  }
  // inscriptions
  for (const n of G.notes) {
    ctx.save(); ctx.translate(n.x, n.y);
    ctx.fillStyle = n.read ? 'rgba(200,184,150,.25)' : 'rgba(232,184,90,.55)';
    ctx.font = 'bold 18px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeStyle = n.read ? 'rgba(200,184,150,.25)' : 'rgba(232,184,90,.6)'; ctx.lineWidth = 1.5;
    ctx.strokeRect(-11, -13, 22, 26); ctx.fillText('✎', 0, 1);
    ctx.restore();
  }
  // stèles
  for (const s of G.steles) drawStele(s, t);
  for (const l of G.lanterns) drawLantern(l, t);
  // zones d'effacement (boss)
  for (const z of G.zones) {
    const k = 1 - z.t / z.T;
    ctx.fillStyle = G.nature ? `rgba(255,70,50,${.1 + k * .22})` : `rgba(233,228,255,${.08 + k * .2})`; ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, TAU); ctx.fill();
    ctx.strokeStyle = G.nature ? 'rgba(255,90,60,.8)' : 'rgba(233,228,255,.7)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(z.x, z.y, z.r * k, 0, TAU); ctx.stroke();
  }
  // ennemis et joueur (triés par y)
  const ents = G.enemies.filter(e => !e.dead).slice();
  ents.push({ isP: true, y: p.y });
  ents.sort((a, b) => a.y - b.y);
  for (const e of ents) e.isP ? drawPlayer(p, t) : drawEnemy(e, t);
  // particules
  for (const q of G.parts) { ctx.globalAlpha = clamp(q.life / q.max, 0, 1); ctx.fillStyle = q.c; ctx.fillRect(q.x - q.s / 2, q.y - q.s / 2, q.s, q.s); }
  ctx.globalAlpha = 1;

  // lumière
  lctx.setTransform(1, 0, 0, 1, 0, 0);
  lctx.globalCompositeOperation = 'source-over';
  lctx.clearRect(0, 0, lc.width, lc.height);
  lctx.fillStyle = G.nature ? `rgba(8,20,30,${G.L.dark})` : `rgba(3,4,8,${G.L.dark})`; lctx.fillRect(0, 0, lc.width, lc.height);
  world(lctx);
  lctx.globalCompositeOperation = 'destination-out';
  const light = (x, y, r, a = 1) => {
    const g = lctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.55, `rgba(0,0,0,${a * .7})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    lctx.fillStyle = g; lctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const dark3 = G.boss && G.boss.k === 'B' && G.boss.phase === 3 && !G.won;
  light(p.x, p.y, dark3 ? 200 : 330);
  for (const l of G.lanterns) light(l.x, l.y, 230 + Math.sin(t * 3 + l.x) * 6);
  for (const tc of G.torches) light(tc.x, tc.y + 10, 190 + Math.sin(t * 9 + tc.ph) * 8 + Math.sin(t * 23 + tc.ph) * 4, .9);
  for (const s of G.steles) if (!s.used) light(s.x, s.y, 120, .7);
  if (G.exit) light(G.exit.x, G.exit.y, 140, .8);
  for (const q of G.projs) light(q.x, q.y, 60, .6);
  for (const e of G.enemies) if (!e.dead && e.d.boss && G.bossOn) light(e.x, e.y, dark3 ? 150 : 260, .8);
  for (const f of G.fires) light(f.x, f.y, 110, .8);
  for (const r of G.rings) light(r.x, r.y, r.max * 1.2, .6);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(lc, 0, 0);

  // passe « émissive » : lueurs visibles dans le noir
  world(ctx);
  ctx.globalCompositeOperation = 'lighter';
  for (const tc of G.torches) glow(tc.x, tc.y, 26 + Math.sin(t * 11 + tc.ph) * 3, 'rgba(255,150,60,.5)');
  for (const l of G.lanterns) glow(l.x, l.y - 18, 30, 'rgba(255,190,90,.45)');
  ctx.globalCompositeOperation = 'source-over';
  for (const tc of G.torches) drawFlame(tc.x, tc.y, t, tc.ph);
  for (const e of G.enemies) if (!e.dead) { drawTele(e); drawEyes(e, t); }
  for (const f of G.fires) {
    const a = Math.min(1, f.t * 2);
    glow(f.x, f.y, f.r * 1.2, `rgba(255,110,40,${.45 * a})`);
    ctx.strokeStyle = `rgba(255,140,60,${.7 * a})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, TAU); ctx.stroke();
  }
  for (const b of G.bombs) {
    const k = 1 - b.t / b.T;
    ctx.fillStyle = `rgba(255,60,40,${.1 + k * .25})`; ctx.strokeStyle = 'rgba(255,90,60,.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(b.x, b.y, b.r * k, 0, TAU); ctx.fill();
    const fx = b.sx + (b.x - b.sx) * k, fy = b.sy + (b.y - b.sy) * k - Math.sin(k * Math.PI) * 70;
    ctx.fillStyle = '#ffb347'; ctx.shadowColor = '#ff8a3c'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(fx, fy, 5, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
  }
  for (const q of G.projs) {
    if (q.spear) {
      const a = Math.atan2(q.vy, q.vx);
      ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(a);
      ctx.strokeStyle = '#2a1e14'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(6, 0); ctx.stroke();
      for (let i = 0; i < 4; i++) { ctx.strokeStyle = i % 2 ? '#ffffff' : '#d8344a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-20 + i * 6, 0); ctx.lineTo(-14 + i * 6, 0); ctx.stroke(); }
      ctx.fillStyle = '#e9edf5'; ctx.beginPath(); ctx.moveTo(6, -4); ctx.lineTo(14, 0); ctx.lineTo(6, 4); ctx.fill();
      ctx.restore(); continue;
    }
    ctx.fillStyle = q.c; ctx.shadowColor = q.c; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * .45, 0, TAU); ctx.fill();
  }
  ctx.shadowBlur = 0;
  for (const r of G.rings) { ctx.strokeStyle = r.c; ctx.globalAlpha = 1 - r.t / .45; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, TAU); ctx.stroke(); }
  ctx.globalAlpha = 1;
  drawSwing(p);
  if (p.fresque > 0) { ctx.strokeStyle = `rgba(232,184,90,${.4 + .2 * Math.sin(t * 10)})`; ctx.lineWidth = 3; ctx.setLineDash([10, 6]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.arc(p.x, p.y, 62, 0, TAU); ctx.stroke(); ctx.setLineDash([]); }
  if (p.alive) { ctx.fillStyle = '#e9e4d6'; ctx.shadowColor = '#e8b85a'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(p.x + Math.cos(p.aim) * 30, p.y + Math.sin(p.aim) * 30, 2, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; }
  // textes flottants
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const tx of G.texts) { ctx.globalAlpha = 1 - tx.t; ctx.font = `bold ${tx.size}px Georgia`; ctx.fillStyle = '#000'; ctx.fillText(tx.txt, tx.x + 1, tx.y + 1); ctx.fillStyle = tx.c; ctx.fillText(tx.txt, tx.x, tx.y); }
  ctx.globalAlpha = 1;
  // invites d'interaction
  if (p.alive && !G.paused) {
    const l = near(G.lanterns, 60), s = near(G.steles.filter(s => !s.used), 60);
    if (l || s) { const o = l || s; ctx.font = '14px Georgia'; ctx.fillStyle = '#e8b85a'; const blk = l && restBlocked(l); ctx.fillStyle = blk ? '#ff6b81' : '#e8b85a'; ctx.fillText(l ? (blk ? 'Ennemis trop proches pour se reposer' : 'F : se reposer') : 'F : raviver le souvenir', o.x, o.y - 46); }
  }
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (G.slow > 0) { ctx.fillStyle = 'rgba(111,214,255,.06)'; ctx.fillRect(0, 0, W, H); }
  if (p.hurtT > 0) { ctx.fillStyle = `rgba(255,40,60,${p.hurtT * .5})`; ctx.fillRect(0, 0, W, H); }
  drawHUD();
  drawMinimap();
}
function glow(x, y, r, c) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
function drawFlame(x, y, t, ph) {
  const f = Math.sin(t * 13 + ph) * 2;
  ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x - 3, y - 2, 6, 8);
  ctx.fillStyle = '#ff8a3c'; ctx.beginPath(); ctx.moveTo(x - 6, y - 2); ctx.quadraticCurveTo(x - 4, y - 14 - f, x + f * .5, y - 20 - f); ctx.quadraticCurveTo(x + 5, y - 12, x + 6, y - 2); ctx.fill();
  ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.moveTo(x - 3, y - 2); ctx.quadraticCurveTo(x - 1, y - 10, x, y - 13 - f); ctx.quadraticCurveTo(x + 3, y - 8, x + 3, y - 2); ctx.fill();
}
function drawLantern(l, t) {
  ctx.fillStyle = '#2b2f3c'; ctx.fillRect(l.x - 2, l.y - 20, 4, 30);
  ctx.fillStyle = '#1b1e28'; ctx.beginPath(); ctx.ellipse(l.x, l.y + 10, 12, 5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#e8b85a'; ctx.lineWidth = 2; ctx.shadowColor = '#e8b85a'; ctx.shadowBlur = 16;
  ctx.strokeRect(l.x - 8, l.y - 34, 16, 18);
  ctx.fillStyle = `rgba(255,200,110,${.75 + Math.sin(t * 6 + l.x) * .15})`; ctx.fillRect(l.x - 5, l.y - 31, 10, 12);
  ctx.shadowBlur = 0;
}
function drawStele(s, t) {
  ctx.save(); ctx.translate(s.x, s.y);
  if (s.used) {
    ctx.fillStyle = '#20242f'; ctx.beginPath(); ctx.moveTo(-14, 14); ctx.lineTo(-12, -2); ctx.lineTo(-2, 4); ctx.lineTo(6, -6); ctx.lineTo(14, 14); ctx.fill();
  } else {
    ctx.fillStyle = '#262b38'; ctx.beginPath(); ctx.moveTo(-14, 16); ctx.lineTo(-14, -14); ctx.quadraticCurveTo(0, -28, 14, -14); ctx.lineTo(14, 16); ctx.fill();
    ctx.strokeStyle = '#6fd6ff'; ctx.lineWidth = 1.5; ctx.shadowColor = '#6fd6ff'; ctx.shadowBlur = 10 + Math.sin(t * 3) * 4;
    ctx.beginPath(); ctx.arc(0, -4, 6, 0, TAU); ctx.moveTo(-8, 8); ctx.lineTo(8, 8); ctx.moveTo(0, -10); ctx.lineTo(0, 2); ctx.stroke();
    ctx.shadowBlur = 0;
  }
  ctx.restore();
}
/* Le héros : un archiviste encapuchonné, écharpe rouge qui flotte au vent, livre interdit à la ceinture.
   Cercle doré au sol + contour sombre pour qu'on le repère sur tous les décors. */
function drawPlayer(p, t) {
  if (!p.alive) return;
  // écharpe : une chaîne de points qui suit le cou
  const neck = { x: p.x - Math.cos(p.aim) * 5, y: p.y - Math.sin(p.aim) * 5 };
  if (!p.scarf) p.scarf = Array.from({ length: 6 }, () => ({ x: neck.x, y: neck.y }));
  p.scarf[0].x = neck.x; p.scarf[0].y = neck.y;
  for (let i = 1; i < p.scarf.length; i++) {
    const a = p.scarf[i - 1], b = p.scarf[i];
    b.x += Math.sin(t * 6 + i) * .4; b.y += .25; // un peu de vent
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    b.x = a.x + dx / d * 6; b.y = a.y + dy / d * 6;
  }
  const flick = p.iframe > 0 && p.roll <= 0 && Math.floor(t * 20) % 2;
  if (p.roll > 0) for (let i = 0; i < p.trail.length; i++) { const q = p.trail[i]; ctx.fillStyle = `rgba(255,224,138,${i / p.trail.length * .3})`; ctx.beginPath(); ctx.arc(q.x, q.y, p.r + 2, 0, TAU); ctx.fill(); }
  // repère au sol
  ctx.strokeStyle = `rgba(255,224,138,${.55 + Math.sin(t * 3) * .15})`; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(p.x, p.y + 6, 20, 11, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 7, 15, 7, 0, 0, TAU); ctx.fill();
  if (flick) ctx.globalAlpha = .45;
  // écharpe
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [w, c] of [[8, '#1a0d10'], [5, '#d8344a']]) {
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p.scarf[0].x, p.scarf[0].y);
    for (const q of p.scarf) ctx.lineTo(q.x, q.y); ctx.stroke();
  }
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.aim);
  drawHeldWeapon(p);
  // cape : contour sombre puis tissu bleu nuit liseré d'or
  const cape = () => { ctx.beginPath(); ctx.moveTo(10, -9); ctx.quadraticCurveTo(16, 0, 10, 9); ctx.lineTo(-6, 15); ctx.quadraticCurveTo(-16, 8, -18, 0); ctx.quadraticCurveTo(-16, -8, -6, -15); ctx.closePath(); };
  ctx.lineWidth = 6; ctx.strokeStyle = '#0a0a10'; cape(); ctx.stroke();
  ctx.fillStyle = '#2b3a7a'; cape(); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = '#ffd36a'; ctx.shadowColor = '#ffd36a'; ctx.shadowBlur = 10; cape(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-14, -3); ctx.lineTo(4, -5); ctx.moveTo(-14, 3); ctx.lineTo(4, 5); ctx.stroke();
  // livre interdit à la ceinture
  ctx.fillStyle = '#6b3b1f'; ctx.fillRect(-8, 8, 8, 6); ctx.fillStyle = '#6fd6ff'; ctx.shadowColor = '#6fd6ff'; ctx.shadowBlur = 8; ctx.fillRect(-5, 9, 2, 4); ctx.shadowBlur = 0;
  // capuche et visage
  ctx.fillStyle = '#1f2b5c'; ctx.beginPath(); ctx.arc(1, 0, 8, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#ffd36a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(1, 0, 8, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = '#f2e6cf'; ctx.beginPath(); ctx.ellipse(5, 0, 3.5, 4.5, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ffe08a'; ctx.fillRect(7, -2.5, 1.6, 1.6); ctx.fillRect(7, 1, 1.6, 1.6);
  if (p.drink > 0) { ctx.fillStyle = '#7dffa8'; ctx.shadowColor = '#7dffa8'; ctx.shadowBlur = 10; ctx.fillRect(10, -3, 6, 8); ctx.shadowBlur = 0; }
  ctx.restore(); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; ctx.lineJoin = 'miter';
}
// L'arme équipée, tenue dans la main droite (repos) ; pendant un coup, c'est l'arc lumineux qui la montre.
function drawHeldWeapon(p) {
  const id = S.load.w;
  if (p.atk && p.atk.ph !== 'wind') return;
  ctx.save(); ctx.translate(4, 13);
  ctx.lineCap = 'round';
  if (id === 'glaive') { ctx.strokeStyle = '#0a0a10'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22, 4); ctx.stroke(); ctx.strokeStyle = '#e9edf5'; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = '#ffd36a'; ctx.beginPath(); ctx.moveTo(2, -4); ctx.lineTo(1, 4); ctx.stroke(); }
  else if (id === 'hallebarde') { ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-8, -2); ctx.lineTo(30, 2); ctx.stroke(); ctx.fillStyle = '#e9edf5'; ctx.beginPath(); ctx.moveTo(30, -6); ctx.lineTo(40, 2); ctx.lineTo(30, 8); ctx.closePath(); ctx.fill(); }
  else if (id === 'plume') { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -6, 20, 2); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(10, -2, 9, 3, -.2, 0, TAU); ctx.fill(); }
  else if (id === 'gantelet') { ctx.fillStyle = '#4a5a7a'; ctx.beginPath(); ctx.arc(3, 0, 5, 0, TAU); ctx.fill(); ctx.fillStyle = '#9fe8ff'; ctx.shadowColor = '#9fe8ff'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(6, 0, 2.5, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; }
  else if (id === 'fleau') { ctx.strokeStyle = '#8fa3c0'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, 8); ctx.stroke(); ctx.fillStyle = '#5a6478'; ctx.beginPath(); ctx.arc(12, 10, 5, 0, TAU); ctx.fill(); }
  else { ctx.strokeStyle = '#8fa3c0'; ctx.lineWidth = 1.5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(i * 5, 0, 2.5, 0, TAU); ctx.stroke(); } }
  ctx.restore();
}
function drawSwing(p) {
  const a = p.atk; if (!a || a.sw.proj || !p.alive) return;
  if (a.ph === 'wind') { ctx.strokeStyle = 'rgba(232,184,90,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 20, a.dir - .4, a.dir + .4); ctx.stroke(); return; }
  if (a.ph !== 'act' && !(a.ph === 'rec' && a.t > a.sw.rec - .08)) return;
  const k = a.ph === 'act' ? 1 - a.t / a.sw.act : 1;
  ctx.shadowColor = '#ffe9b0'; ctx.shadowBlur = 16; ctx.lineCap = 'round';
  if (a.sw.arc < 1) { // estoc
    const r0 = 14, r1 = a.sw.range * (.4 + .6 * k);
    ctx.strokeStyle = 'rgba(255,240,200,.9)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(p.x + Math.cos(a.dir) * r0, p.y + Math.sin(a.dir) * r0); ctx.lineTo(p.x + Math.cos(a.dir) * r1, p.y + Math.sin(a.dir) * r1); ctx.stroke();
  } else {
    const half = Math.min(Math.PI, a.sw.arc / 2), dir = (p.combo % 2) ? -1 : 1;
    const a0 = a.dir - half * dir, a1 = a0 + 2 * half * dir * k;
    ctx.strokeStyle = 'rgba(255,240,200,.85)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(p.x, p.y, a.sw.range * .85, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
    ctx.strokeStyle = 'rgba(232,184,90,.35)'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(p.x, p.y, a.sw.range * .75, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
  }
  ctx.shadowBlur = 0; ctx.lineCap = 'butt';
}
function drawTele(e) {
  const tl = e.tele; if (!tl) return;
  ctx.fillStyle = `rgba(255,60,80,${.1 + tl.k * .25})`; ctx.strokeStyle = 'rgba(255,77,94,.75)'; ctx.lineWidth = 2;
  if (tl.type === 'arc') {
    const r = tl.range + e.r;
    ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.arc(e.x, e.y, r, e.aim - tl.arc / 2, e.aim + tl.arc / 2); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.arc(e.x, e.y, r * tl.k, e.aim - tl.arc / 2, e.aim + tl.arc / 2); ctx.closePath(); ctx.fill();
  } else if (tl.type === 'line') {
    ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(tl.a);
    ctx.strokeRect(0, -tl.w / 2, tl.len, tl.w); ctx.fillRect(0, -tl.w / 2, tl.len * tl.k, tl.w);
    ctx.restore();
  }
}
function drawEyes(e, t) {
  const a = e.st === 'move' && e.aggro ? Math.atan2(G.p.y - e.y, G.p.x - e.x) : e.aim;
  const charging = e.charge && e.st === 'wind';
  if (charging) { ctx.fillStyle = e.k === 'B' ? 'rgba(233,228,255,.5)' : 'rgba(199,125,255,.5)'; ctx.beginPath(); ctx.arc(e.x, e.y, e.r + 6 + Math.sin(t * 30) * 2, 0, TAU); ctx.fill(); }
  if (e.d.boss || e.k === 'p') return;
  const c = e.aggro ? '#ff4d5e' : '#9a6a70';
  ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 8;
  const fx = e.x + Math.cos(a) * e.r * .55, fy = e.y + Math.sin(a) * e.r * .55, px = -Math.sin(a), py = Math.cos(a), s = e.r * .25;
  ctx.fillRect(fx + px * s - 1.5, fy + py * s - 1.5, 3, 3); ctx.fillRect(fx - px * s - 1.5, fy - py * s - 1.5, 3, 3);
  ctx.shadowBlur = 0;
}
function drawEnemy(e, t) {
  const a = e.st === 'move' && e.aggro ? Math.atan2(G.p.y - e.y, G.p.x - e.x) : e.aim;
  ctx.save(); ctx.translate(e.x, e.y);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, e.r * .7, e.r, e.r * .4, 0, 0, TAU); ctx.fill();
  if (e.jumpH) { ctx.translate(0, -e.jumpH); ctx.scale(1 + e.jumpH / 120, 1 + e.jumpH / 120); }
  const hit = e.flash > 0;
  if (e.stun > 0) { ctx.strokeStyle = '#ffd36a'; ctx.lineWidth = 1.5; for (let k = 0; k < 3; k++) { const aa = t * 5 + k * 2.1; ctx.beginPath(); ctx.arc(Math.cos(aa) * e.r * .8, -e.r - 6 + Math.sin(aa) * 3, 2, 0, TAU); ctx.stroke(); } }
  ctx.rotate(a);
  const fn = { r: drawRat, g: drawJailer, G: drawJailer, c: drawCenseur, e: drawEraser, i: drawInquisitor, B: drawBoss, h: drawHound, a: drawSurveyor, b: drawBurner, p: drawScarecrow, K: drawWarden, V: drawHunter }[e.k];
  if (e.d.guard) ctx.scale(1.15, 1.15);
  fn(e, t, hit);
  ctx.restore();
  // barre de vie (sauf boss : barre en bas de l'écran)
  if (!e.d.boss && e.hp < e.max) {
    const w = Math.max(24, e.r * 2.2);
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(e.x - w / 2, e.y - e.r - 12, w, 4);
    ctx.fillStyle = e.d.elite || e.d.guard ? '#ffd36a' : '#ff4d5e'; ctx.fillRect(e.x - w / 2, e.y - e.r - 12, w * e.hp / e.max, 4);
  }
}
const H_ = (hit, c) => hit ? '#ffffff' : c;
function drawRat(e, t, hit) {
  ctx.strokeStyle = '#6a5a6a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-16, Math.sin(t * 12 + e.ph) * 5, -22, 2); ctx.stroke();
  ctx.fillStyle = H_(hit, '#3d3442'); ctx.strokeStyle = '#8c7a96'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 0, 11, 7, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -4); ctx.lineTo(15, 0); ctx.lineTo(8, 4); ctx.fill();
}
function drawJailer(e, t, hit) {
  const wind = e.st === 'wind' ? -0.9 * (e.tele?.k || 0) : e.st === 'act' ? .9 : 0;
  // masse
  ctx.save(); ctx.rotate(wind);
  ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(4, 14); ctx.lineTo(30, 18); ctx.stroke();
  ctx.fillStyle = '#4b5563'; ctx.strokeStyle = '#ff4d5e'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(32, 18, 7, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = H_(hit, '#2e3340'); ctx.strokeStyle = '#a33b48'; ctx.lineWidth = 2; ctx.shadowColor = '#ff4d5e'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(14, -12); ctx.lineTo(14, 12); ctx.lineTo(-12, 17); ctx.lineTo(-17, 0); ctx.lineTo(-12, -17); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = H_(hit, '#454c5c'); ctx.beginPath(); ctx.arc(2, 0, 9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ff4d5e'; ctx.fillRect(7, -5, 3, 10); // visière
}
function drawCenseur(e, t, hit) {
  ctx.fillStyle = H_(hit, '#2b2140'); ctx.strokeStyle = '#c77dff'; ctx.lineWidth = 2; ctx.shadowColor = '#c77dff'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(0, 11); ctx.lineTo(-16, 8); ctx.lineTo(-16, -8); ctx.lineTo(0, -11); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  // emblème du Régime : un cercle barré
  ctx.strokeStyle = '#e9e4ff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(-4, 0, 5, 0, TAU); ctx.moveTo(-10, 0); ctx.lineTo(2, 0); ctx.stroke();
  // plume d'encre
  ctx.strokeStyle = '#e9e4d6'; ctx.beginPath(); ctx.moveTo(6, 9); ctx.lineTo(18, 14); ctx.stroke();
}
function drawEraser(e, t, hit) {
  const dash = e.st === 'dash';
  ctx.globalAlpha = dash ? .95 : .75 + Math.sin(t * 6 + e.ph) * .15;
  ctx.fillStyle = H_(hit, 'rgba(200,220,255,.18)'); ctx.strokeStyle = '#cfe0ff'; ctx.lineWidth = 2; ctx.shadowColor = '#9fc4ff'; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-12, 11); ctx.quadraticCurveTo(-6, 0, -12, -11); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  if (dash) { ctx.strokeStyle = 'rgba(207,224,255,.4)'; ctx.lineWidth = 2; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-12 - k * 8, -6 + k); ctx.lineTo(-20 - k * 8, -6 + k); ctx.moveTo(-12 - k * 8, 6 - k); ctx.lineTo(-20 - k * 8, 6 - k); ctx.stroke(); } }
}
function drawInquisitor(e, t, hit) {
  ctx.save(); ctx.rotate(-a0(e));
  ctx.strokeStyle = 'rgba(255,107,129,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 30, t, t + 4.5); ctx.stroke();
  ctx.restore();
  const wind = e.mode === 'swing' && e.st === 'wind' ? -1.1 * (e.tele?.k || 0) : e.st === 'act' ? 1 : 0;
  ctx.save(); ctx.rotate(wind);
  ctx.strokeStyle = '#d6d6e0'; ctx.lineWidth = 3; ctx.shadowColor = '#ff6b81'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(6, 16); ctx.lineTo(44, 24); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = H_(hit, '#3a1620'); ctx.strokeStyle = '#ff6b81'; ctx.lineWidth = 2.5; ctx.shadowColor = '#ff6b81'; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(2, 17); ctx.lineTo(-22, 13); ctx.lineTo(-22, -13); ctx.lineTo(2, -17); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = H_(hit, '#e9e4d6'); ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-2, 8); ctx.lineTo(-6, 0); ctx.lineTo(-2, -8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a1620'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(-1, 0, 4, 0, TAU); ctx.moveTo(-7, 0); ctx.lineTo(5, 0); ctx.stroke();
}
/* ---------- ennemis de la région nature ---------- */
function drawHound(e, t, hit) {
  const run = Math.sin(t * 18 + e.ph) * 2;
  ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-18, run * 2, -22, run); ctx.stroke();
  ctx.fillStyle = H_(hit, '#6b5440'); ctx.strokeStyle = '#2a1e14'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(-2, 0, 13, 7, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(11, 0, 6, 5, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3a2a1c'; ctx.beginPath(); ctx.moveTo(8, -4); ctx.lineTo(5, -9); ctx.lineTo(11, -5); ctx.fill(); ctx.beginPath(); ctx.moveTo(8, 4); ctx.lineTo(5, 9); ctx.lineTo(11, 5); ctx.fill();
  ctx.strokeStyle = '#d8344a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(5, -5); ctx.lineTo(5, 5); ctx.stroke(); // collier du Régime
}
function drawSurveyor(e, t, hit) {
  // jalon rayé rouge et blanc
  if (!(e.st === 'rec')) for (let i = 0; i < 5; i++) { ctx.strokeStyle = i % 2 ? '#ffffff' : '#d8344a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-6 + i * 7, 12); ctx.lineTo(1 + i * 7, 12); ctx.stroke(); }
  ctx.fillStyle = H_(hit, '#56606e'); ctx.strokeStyle = '#1c2028'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(2, 11); ctx.lineTo(-14, 9); ctx.lineTo(-14, -9); ctx.lineTo(2, -11); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2b2f38'; ctx.beginPath(); ctx.arc(1, 0, 6, 0, TAU); ctx.fill(); // chapeau
  ctx.strokeStyle = '#e9e4d6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(1, 0, 9, 0, TAU); ctx.stroke();
}
function drawBurner(e, t, hit) {
  ctx.fillStyle = '#c4682c'; ctx.strokeStyle = '#2a1408'; ctx.lineWidth = 2; ctx.fillRect(-18, -8, 9, 16); ctx.strokeRect(-18, -8, 9, 16); // réservoir
  ctx.fillStyle = H_(hit, '#5a3a2a'); ctx.strokeStyle = '#2a1408'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, 13, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2b2f38'; ctx.beginPath(); ctx.arc(4, 0, 6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ffb347'; ctx.shadowColor = '#ff8a3c'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(14, 6, 3 + Math.sin(t * 20) * 1, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
}
function drawScarecrow(e, t, hit) {
  ctx.rotate(-(e.st === 'move' && e.aggro ? Math.atan2(G.p.y - e.y, G.p.x - e.x) : e.aim)); // il ne tourne pas
  ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.moveTo(0, -4); ctx.lineTo(0, 18); ctx.stroke();
  ctx.strokeStyle = '#e0c060'; ctx.lineWidth = 1.5; for (const sx of [-20, 20]) for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + Math.sign(sx) * 5, k * 4); ctx.stroke(); }
  ctx.fillStyle = H_(hit, '#c9a86a'); ctx.strokeStyle = '#4a3420'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -6, 9, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3a2a1c'; ctx.beginPath(); ctx.ellipse(0, -12, 13, 4, 0, 0, TAU); ctx.fill(); // chapeau
  ctx.strokeStyle = '#d8344a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -5, 4, 0, TAU); ctx.moveTo(-6, -5); ctx.lineTo(6, -5); ctx.stroke();
}
function drawWarden(e, t, hit) {
  const wind = e.st === 'wind' ? -0.9 * (e.tele?.k || 0) : e.st === 'act' ? .9 : 0;
  ctx.save(); ctx.rotate(wind);
  ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(4, 14); ctx.lineTo(30, 20); ctx.stroke();
  ctx.fillStyle = '#c9ced8'; ctx.beginPath(); ctx.moveTo(26, 12); ctx.lineTo(38, 16); ctx.lineTo(32, 28); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = H_(hit, '#3d5a32'); ctx.strokeStyle = '#142010'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(15, -12); ctx.lineTo(15, 12); ctx.lineTo(-12, 17); ctx.lineTo(-17, 0); ctx.lineTo(-12, -17); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5a3a24'; ctx.beginPath(); ctx.arc(2, 0, 9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#d8344a'; ctx.fillRect(-3, -14, 4, 28); // baudrier
}
function drawHunter(e, t, hit) {
  const ph = e.phase;
  // épieu
  const wind = e.mode === 'sweep' && e.st === 'wind' ? -1.2 * (e.tele?.k || 0) : e.mode === 'sweep' && (e.st === 'act' || e.st === 'rec') ? 1.1 : 0;
  ctx.save(); ctx.rotate(wind);
  ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-6, 22); ctx.lineTo(56, 26); ctx.stroke();
  ctx.fillStyle = '#e9edf5'; ctx.shadowColor = '#f0d58a'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(56, 19); ctx.lineTo(74, 27); ctx.lineTo(56, 33); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
  ctx.restore();
  // cape vert sombre bordée d'or
  ctx.fillStyle = H_(hit, e.vuln > 0 ? '#6a5a20' : '#24421f'); ctx.strokeStyle = ph === 3 ? '#ff6b3c' : '#f0d58a'; ctx.lineWidth = 3; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(8, 24); ctx.lineTo(-30, 20); ctx.lineTo(-24, 0); ctx.lineTo(-30, -20); ctx.lineTo(8, -24); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  // cor de chasse
  ctx.strokeStyle = '#e0b04a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-10, -14, 7, 0, Math.PI * 1.4); ctx.stroke();
  // tête casquée et bois de cerf
  ctx.fillStyle = '#3a2a1c'; ctx.beginPath(); ctx.arc(6, 0, 11, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#e9dcc0'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const sy of [-1, 1]) { ctx.beginPath(); ctx.moveTo(2, sy * 8); ctx.lineTo(-10, sy * 24); ctx.lineTo(-22, sy * 26); ctx.moveTo(-5, sy * 17); ctx.lineTo(4, sy * 28); ctx.moveTo(-13, sy * 25); ctx.lineTo(-14, sy * 34); ctx.stroke(); }
  ctx.lineCap = 'butt';
  ctx.fillStyle = ph === 3 ? '#ff6b3c' : '#f0d58a'; ctx.fillRect(12, -4, 3, 3); ctx.fillRect(12, 1, 3, 3);
}

const a0 = e => e.st === 'move' && e.aggro ? Math.atan2(G.p.y - e.y, G.p.x - e.x) : e.aim;
function drawBoss(e, t, hit) {
  const ph = e.phase;
  ctx.save(); ctx.rotate(-a0(e));
  // anneaux qui tournent (les « archives » qu'il a confisquées)
  ctx.strokeStyle = ph === 3 ? 'rgba(255,77,94,.6)' : 'rgba(233,228,255,.45)'; ctx.lineWidth = 2;
  ctx.setLineDash([14, 8]); ctx.lineDashOffset = t * 30;
  ctx.beginPath(); ctx.arc(0, 0, 52, 0, TAU); ctx.stroke();
  ctx.lineDashOffset = -t * 50; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  for (let k = 0; k < 6; k++) { const aa = t * .8 + k * TAU / 6; ctx.fillStyle = 'rgba(239,228,200,.8)'; ctx.save(); ctx.translate(Math.cos(aa) * 62, Math.sin(aa) * 62); ctx.rotate(aa); ctx.fillRect(-5, -3.5, 10, 7); ctx.restore(); }
  ctx.restore();
  // faux-effaceuse
  const wind = e.mode === 'sweep' && e.st === 'wind' ? -1.3 * (e.tele?.k || 0) : e.mode === 'sweep' && (e.st === 'act' || e.st === 'rec') ? 1.2 : 0;
  ctx.save(); ctx.rotate(wind);
  ctx.strokeStyle = '#cfd3e6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-10, 26); ctx.lineTo(60, 30); ctx.stroke();
  ctx.fillStyle = '#f4f1ff'; ctx.shadowColor = '#e9e4ff'; ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.moveTo(60, 30); ctx.quadraticCurveTo(80, 0, 52, -16); ctx.quadraticCurveTo(66, 6, 52, 28); ctx.closePath(); ctx.fill();
  ctx.restore();
  // corps : grande robe blanche
  ctx.fillStyle = H_(hit, e.vuln > 0 ? '#5a4a20' : '#d9d6e6'); ctx.strokeStyle = ph === 3 ? '#ff4d5e' : '#ffffff'; ctx.lineWidth = 3; ctx.shadowColor = ph === 3 ? '#ff4d5e' : '#e9e4ff'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.moveTo(32, 0); ctx.lineTo(8, 28); ctx.lineTo(-34, 22); ctx.lineTo(-28, 0); ctx.lineTo(-34, -22); ctx.lineTo(8, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0;
  // masque sans visage + emblème
  ctx.fillStyle = '#0b0d14'; ctx.beginPath(); ctx.arc(6, 0, 13, 0, TAU); ctx.fill();
  ctx.strokeStyle = ph === 3 ? '#ff4d5e' : '#e9e4ff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(6, 0, 8, 0, TAU); ctx.moveTo(-4, 0); ctx.lineTo(16, 0); ctx.stroke();
}

/* ---------- interface en jeu (HUD) ---------- */
function bar(x, y, w, h, v, max, c, back = 'rgba(0,0,0,.6)') {
  ctx.fillStyle = back; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = c; ctx.fillRect(x, y, w * clamp(v / max, 0, 1), h);
  ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.strokeRect(x - .5, y - .5, w + 1, h + 1);
}
function drawHUD() {
  const p = G.p;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '12px Georgia';
  bar(20, 20, p.maxHp * 2.2, 12, p.hp, p.maxHp, '#d9364a');
  bar(20, 38, p.maxSt * 1.8, 7, p.st, p.maxSt, '#7bc96f');
  bar(20, 51, 180, 7, p.mem, 100, '#6fd6ff');
  ctx.fillStyle = '#e9e4d6'; ctx.fillText(`${Math.ceil(p.hp)} / ${p.maxHp}`, 26 + p.maxHp * 2.2, 26);
  ctx.fillStyle = '#6fd6ff'; ctx.fillText('Mémoire', 206, 55);
  // fioles
  for (let i = 0; i < p.maxFlasks; i++) {
    const x = 24 + i * 18, y = 72, full = i < p.flasks;
    ctx.strokeStyle = full ? '#7dffa8' : '#3a4a40'; ctx.fillStyle = full ? 'rgba(125,255,168,.55)' : 'transparent'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(x - 2, y + 4); ctx.lineTo(x - 6, y + 12); ctx.lineTo(x + 6, y + 12); ctx.lineTo(x + 2, y + 4); ctx.lineTo(x + 2, y); ctx.closePath(); if (full) ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#9a9486'; ctx.fillText('R', 28 + p.maxFlasks * 18, 79);
  // arme et pouvoirs
  const wp = weapon(), y0 = H - 30;
  ctx.font = '13px Georgia'; ctx.fillStyle = '#e8b85a';
  ctx.fillText(`⚔ ${wp.name}${wp.sec ? ` ×${fmt(potency(wp.sec))}` : ''}  ·  clic gauche`, 20, y0 - 44);
  ['Clic droit', 'E'].forEach((k, i) => {
    const id = S.load.p[i], pw = POWERS[id], y = y0 - 22 + i * 20;
    if (!pw) { ctx.fillStyle = '#5a5850'; ctx.fillText(`${k} : —`, 20, y); return; }
    const sealed = G.sealed.has(id), ok = p.mem >= pw.cost && !sealed;
    ctx.fillStyle = sealed ? '#ff4d5e' : ok ? '#6fd6ff' : '#5f7a88';
    ctx.fillText(`${k} : ${pw.name} (${pw.cost})${sealed ? ' — effacé' : ''}`, 20, y);
  });
  // niveau
  ctx.textAlign = 'right'; ctx.fillStyle = '#9a9486'; ctx.font = '13px Georgia';
  ctx.fillText(`${G.L.name}  ·  Échap : pause`, W - 20, 24);
  if (G.deaths) ctx.fillText(`Effacé ${G.deaths} fois`, W - 20, 42);
  // boss
  const b = G.boss;
  if (b && G.bossOn && !b.dead) {
    const w = Math.min(640, W - 120), x = (W - w) / 2, y = H - 46;
    ctx.textAlign = 'center'; ctx.font = '16px Georgia'; ctx.fillStyle = '#e9e4ff'; ctx.fillText(b.d.name, W / 2, y - 14);
    bar(x, y, w, 10, b.hp, b.max, b.vuln > 0 ? '#ffd36a' : '#e9e4ff');
    for (const k of [.66, .33]) { ctx.fillStyle = '#05060a'; ctx.fillRect(x + w * k - 1, y, 2, 10); }
  }
  // inscription
  const n = G.noteShown;
  if (n && n.text) {
    ctx.font = '15px Georgia';
    const lines = wrap(n.text, Math.min(620, W - 80));
    const bw = Math.min(660, W - 40), bh = 24 + lines.length * 21, bx = (W - bw) / 2, by = H - bh - (b && G.bossOn ? 90 : 70);
    ctx.fillStyle = 'rgba(239,228,200,.94)'; ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#c9b48a'; ctx.strokeRect(bx + 3.5, by + 3.5, bw - 7, bh - 7);
    ctx.fillStyle = '#2b2118'; ctx.textAlign = 'left';
    lines.forEach((l, i) => ctx.fillText(l, bx + 20, by + 22 + i * 21));
  }
  // bannière
  const bn = G.banner;
  if (bn) {
    const a = Math.min(1, bn.t * 3, (bn.dur - bn.t) * 2);
    ctx.globalAlpha = clamp(a, 0, 1); ctx.textAlign = 'center';
    ctx.font = 'small-caps 34px Georgia'; ctx.fillStyle = '#e8b85a'; ctx.shadowColor = '#e8b85a'; ctx.shadowBlur = 16;
    ctx.fillText(bn.text, W / 2, H * .26); ctx.shadowBlur = 0;
    if (bn.sub) { ctx.font = 'italic 16px Georgia'; ctx.fillStyle = '#e9e4d6'; ctx.fillText(bn.sub, W / 2, H * .26 + 34); }
    ctx.globalAlpha = 1;
  }
  // titre du niveau
  if (G.introT > 0) {
    const a = Math.min(1, G.introT, (4.5 - G.introT) * 2);
    ctx.globalAlpha = clamp(a, 0, 1); ctx.textAlign = 'center';
    ctx.font = 'small-caps 44px Georgia'; ctx.fillStyle = '#e9e4d6'; ctx.shadowColor = '#6fd6ff'; ctx.shadowBlur = 18;
    ctx.fillText(G.L.name, W / 2, H * .38); ctx.shadowBlur = 0;
    ctx.font = 'italic 16px Georgia'; ctx.fillStyle = '#9a9486'; ctx.fillText(G.L.sub, W / 2, H * .38 + 36);
    ctx.globalAlpha = 1;
  }
}
function wrap(text, maxW) {
  const words = text.split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}

/* ---------- questions de culture G ---------- */
function questionPool() {
  const passed = [], all = [];
  for (const ch of CONTENT.chapters) for (const th of ch.themes) for (const le of th.lessons) for (const q of le.questions) {
    if (q.type !== 'qcm' || !q.choices || q.choices.length < 2) continue;
    const item = { q, th, ch, le };
    all.push(item); if (Q.lessons[le.id]?.passed) passed.push(item);
  }
  return passed.length >= 8 ? passed : all;
}
function askQuestion(o) {
  G.paused = true; G.p.buf = null;
  for (const k in keys) keys[k] = false;
  let pool = questionPool().filter(it => !G.asked.has(it.q.q));
  if (!pool.length) pool = questionPool();
  const it = pool[Math.floor(Math.random() * pool.length)];
  G.asked.add(it.q.q);
  const order = shuffle(it.q.choices.map((c, i) => i));
  let answered = false, timer = null, left = o.time || 0, locked = true;
  const lockT = o.boss ? 2 : 1; // délai avant de pouvoir répondre (évite les clics involontaires)
  const finish = (ok) => {
    if (answered) return; answered = true; clearInterval(timer);
    const btns = [...document.querySelectorAll('.choice')];
    btns.forEach((b, k) => { const i = order[k]; if (i === it.q.answer) b.classList.add('ok'); else if (b.dataset.picked) b.classList.add('ko'); b.disabled = true; });
    $('qres').innerHTML = `<p><b>${ok ? 'Bonne réponse !' : left <= 0 && o.time ? 'Trop tard…' : 'Raté.'}</b> ${it.q.explain ? esc(it.q.explain) : ''}</p>
      <p class="small"><i>Leçon : ${esc(it.le.title)} · ${esc(it.th.title)} (${esc(it.ch.title)})</i></p>
      <div class="row"><button class="btn main" id="qok">Continuer <kbd>Espace</kbd></button></div>`;
    let canClose = false; setTimeout(() => { canClose = true; }, 600);
    $('qok').onclick = () => { if (canClose) close(); };
    UI.onKey = e => { if ((e.code === 'Space' || e.code === 'Enter') && canClose) { close(); return true; } return true; };
    pendingOk = ok;
  };
  let pendingOk = false;
  const close = () => { UI.close(); G.paused = false; o.done(pendingOk); };
  UI.open(`<div class="box" style="max-width:720px"><div class="paper">
      <h2 style="color:#7a2e22;text-shadow:none;margin-top:0">${esc(o.head)}</h2>
      <p class="small"><i>${esc(o.sub)}</i></p>
      ${o.time ? '<div class="timer"><div id="qtim" style="width:100%"></div></div>' : ''}
      <p class="q">${esc(it.q.q)}</p>
      <div class="choices">${order.map((i, k) => `<button class="choice" data-k="${k}" disabled><b>${k + 1}</b>${esc(it.q.choices[i])}</button>`).join('')}</div>
      <p class="small" id="qlock" style="text-align:center;color:#6d5c47"><i>Lis bien la question… (${lockT} s)</i></p>
      <div id="qres"></div></div></div>`, true);
  document.querySelectorAll('.choice').forEach(b => b.onclick = () => { if (locked || answered) return; b.dataset.picked = 1; finish(order[+b.dataset.k] === it.q.answer); });
  UI.onKey = e => {
    const n = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Numpad1: 0, Numpad2: 1, Numpad3: 2, Numpad4: 3 }[e.code];
    if (n !== undefined && n < order.length && !answered && !locked) { const b = document.querySelector(`.choice[data-k="${n}"]`); b.dataset.picked = 1; finish(order[n] === it.q.answer); }
    return true;
  };
  setTimeout(() => {
    locked = false;
    document.querySelectorAll('.choice').forEach(b => { b.disabled = false; });
    const lk = $('qlock'); if (lk) lk.remove();
    if (o.time) startTimer();
  }, lockT * 1000);
  function startTimer() {
    const t0 = performance.now();
    timer = setInterval(() => {
      left = o.time - (performance.now() - t0) / 1000;
      const el = $('qtim'); if (el) el.style.width = Math.max(0, left / o.time * 100) + '%';
      if (left <= 0) finish(false);
    }, 50);
  }
}

/* ---------- écrans ---------- */
const UI = {
  mode: null, onKey: null,
  open(html, light) { const ov = $('ov'); ov.innerHTML = html; ov.className = 'on' + (light ? ' light' : ''); UI.mode = true; },
  close() { const ov = $('ov'); ov.className = ''; ov.innerHTML = ''; UI.mode = null; UI.onKey = null; },
};
function arsenalHTML() {
  sanitizeLoadout();
  const w = Object.entries(WEAPONS).map(([id, d]) => {
    const pot = potency(d.sec), s = d.sec ? secInfo(d.sec) : null, on = pot > 0;
    return `<div class="item ${S.load.w === id ? 'sel' : ''} ${on ? '' : 'lock'}" data-w="${id}">
      <b>${esc(d.name)}</b><small>${esc(d.desc)}</small>
      <span class="pow">${!s ? 'Arme de départ' : on ? `${esc(s.title)} · ×${fmt(pot)} (${s.done} thème${s.done > 1 ? 's' : ''} fini${s.done > 1 ? 's' : ''}, ${s.crowns} 👑)` : `🔒 Termine un thème de ${esc(s.title)}`}</span></div>`;
  }).join('');
  const p = Object.entries(POWERS).map(([id, d]) => {
    const pot = potency(d.sec), s = secInfo(d.sec), on = pot > 0, slot = S.load.p.indexOf(id);
    return `<div class="item ${slot >= 0 ? 'sel' + (slot === 1 ? ' p2' : '') : ''} ${on ? '' : 'lock'}" data-p="${id}">
      <b>${esc(d.name)} <span class="small muted">· ${d.cost} Mémoire</span></b><small>${esc(d.desc)}</small>
      <span class="pow">${slot === 0 ? '[Clic droit] ' : slot === 1 ? '[E] ' : ''}${on ? `${esc(s.title)} · ×${fmt(pot)}` : `🔒 Termine un thème de ${esc(s.title)}`}</span></div>`;
  }).join('');
  return `<h2>Arme</h2><div class="grid">${w}</div>
    <h2>Pouvoirs <span class="small muted">(deux au plus : le premier choisi va sur le clic droit, le second sur E)</span></h2><div class="grid">${p}</div>
    <p class="small muted">PV max : ${100 + maxHpBonus()} (100 + 1 par tranche de 2 leçons réussies, ${lessonsPassed()} réussies). Puissance : +8 % par thème fini après le premier, +5 % par couronne, jusqu'à ×1,8.</p>`;
}
function bindArsenal(refresh) {
  document.querySelectorAll('[data-w]').forEach(el => el.onclick = () => { const d = WEAPONS[el.dataset.w]; if (!unlocked(d)) return; S.load.w = el.dataset.w; save(); refresh(); });
  document.querySelectorAll('[data-p]').forEach(el => el.onclick = () => {
    const id = el.dataset.p; if (!unlocked(POWERS[id])) return;
    const i = S.load.p.indexOf(id);
    if (i >= 0) S.load.p.splice(i, 1); else { if (S.load.p.length >= 2) S.load.p.shift(); S.load.p.push(id); }
    save(); refresh();
  });
}
/* Carte globale de l'aventure : les régions, les niveaux faits, où tu en es. */
const MAP_POS = [[70, 70], [150, 150], [250, 90], [330, 190], [450, 200], [540, 120], [640, 180], [730, 100], [830, 160]];
function adventureMap(cur, clickable) {
  const reached = S.reached;
  const here = cur >= 0 ? cur : Math.min(reached, LEVELS.length - 1);
  let path = '', nodes = '';
  MAP_POS.forEach(([x, y], i) => { if (i) { const [px, py] = MAP_POS[i - 1]; path += `<line x1="${px}" y1="${py}" x2="${x}" y2="${y}" stroke="${i <= reached ? '#e8b85a' : '#4a4a4a'}" stroke-width="3" stroke-dasharray="${i <= reached ? '0' : '6 6'}"/>`; } });
  LEVELS.forEach((L, i) => {
    const [x, y] = MAP_POS[i] || [0, 0], done = i < reached || (i === LEVELS.length - 1 && S.finalWin);
    const open = i <= reached, isHere = i === here;
    const fill = done ? '#e8b85a' : open ? (L.region === 'nature' ? '#2f6b3a' : '#2b3a7a') : '#2a2a2a';
    nodes += `<g ${clickable && open ? `data-l="${i}" style="cursor:pointer"` : ''}>
      ${isHere ? `<circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#6fd6ff" stroke-width="2"><animate attributeName="r" values="20;28;20" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/></circle>` : ''}
      <circle cx="${x}" cy="${y}" r="${L.boss ? 18 : 14}" fill="${fill}" stroke="${open ? '#f0e6cf' : '#555'}" stroke-width="2"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="bold" fill="${done ? '#1a1408' : '#e9e4d6'}">${done ? '✓' : L.boss ? '☠' : i + 1}</text>
      <text x="${x}" y="${y + (L.boss ? 36 : 32)}" text-anchor="middle" font-size="12" fill="${open ? '#e9e4d6' : '#777'}">${esc(L.name)}</text>
      ${isHere ? `<text x="${x}" y="${y - 30}" text-anchor="middle" font-size="12" fill="#6fd6ff" font-style="italic">${cur >= 0 ? 'Tu es ici' : 'Prochaine étape'}</text>` : ''}
    </g>`;
  });
  return `<svg viewBox="0 0 900 260" style="width:100%;display:block;border-radius:6px;font-family:Georgia,serif">
    <defs><linearGradient id="gn" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3f7a3a"/><stop offset="1" stop-color="#22431f"/></linearGradient></defs>
    <rect x="0" y="0" width="390" height="260" fill="#10131c"/>
    <rect x="390" y="0" width="510" height="260" fill="url(#gn)"/>
    <path d="M390 0 Q 400 130 390 260" stroke="#000" stroke-width="3" fill="none" opacity=".4"/>
    <text x="16" y="248" font-size="13" fill="#8fa3c0" font-variant="small-caps" letter-spacing="2">La Geôle de l'Oubli</text>
    <text x="406" y="248" font-size="13" fill="#e8f5c8" font-variant="small-caps" letter-spacing="2">Les Prairies et les Forêts</text>
    <text x="884" y="248" font-size="12" fill="#c9e2a8" text-anchor="end" font-style="italic">La Capitale : à venir…</text>
    ${[[470, 40], [610, 60], [700, 230], [860, 60], [560, 235]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#1d3a1a" opacity=".7"/><circle cx="${x - 4}" cy="${y - 4}" r="9" fill="#2f5a2a" opacity=".7"/>`).join('')}
    ${[[40, 200], [210, 30], [300, 240]].map(([x, y]) => `<rect x="${x}" y="${y}" width="30" height="16" fill="#1b2030"/>`).join('')}
    ${path}${nodes}</svg>`;
}

function openMenu() {
  readQuiz(); G = null;
  UI.open(`<div class="box">
    <p class="title">Mémoire interdite</p>
    <p class="tag">Un hack'n'slash nourri par tes leçons</p>
    <div class="paper"><b>Le Régime du Présent Éternel</b> a décrété que le passé n'existait pas. Livres brûlés, noms grattés, dates interdites.
      Toi, tu as gardé un livre d'histoire : on t'a jeté dans la Geôle de l'Oubli pour <i>hérésie</i>.
      Ce que tu as appris dans tes leçons, eux n'ont pas pu l'effacer : chaque thème terminé devient une arme ou un pouvoir.</div>
    <h2>Carte de l'aventure</h2>${adventureMap(-1, true)}
    ${arsenalHTML()}
    <p class="keys"><kbd>Z Q S D</kbd> ou <kbd>W A S D</kbd> se déplacer · souris : viser · <kbd>clic gauche</kbd> frapper · <kbd>Espace</kbd> roulade ·
      <kbd>clic droit</kbd> / <kbd>E</kbd> pouvoirs · <kbd>R</kbd> fiole · <kbd>F</kbd> lanterne, stèle · <kbd>Échap</kbd> pause</p>
    <p class="keys">${S.deaths ? `Effacé ${S.deaths} fois au total · ` : ''}${S.wins ? `Grand Effaceur vaincu ${S.wins} fois · ` : ''}<a href="../">← Retour aux leçons</a> · <a href="../jeu/">Le jeu de cartes</a></p>
  </div>`);
  bindArsenal(openMenu);
  document.querySelectorAll('[data-l]').forEach(el => el.onclick = () => { const i = +el.dataset.l; if (i <= S.reached) startLevel(i); });
  UI.onKey = e => { if (e.code === 'Enter' || e.code === 'Space') { startLevel(Math.min(S.reached, LEVELS.length - 1)); return true; } return false; };
}
function openLoadout(fromRest) {
  G.paused = true;
  const draw = () => {
    UI.open(`<div class="box"><p class="title" style="font-size:38px">${fromRest ? 'Repos à la lanterne' : 'Pause'}</p>
      <p class="tag">${fromRest ? 'PV et fioles restaurés. Les gardiens ont repris leur poste.' : esc(G.L.name)}</p>
      ${fromRest ? '' : adventureMap(G.li, false)}
      ${arsenalHTML()}
      <div class="row"><button class="btn main" id="go">Reprendre <kbd>Espace</kbd></button>
      ${fromRest ? '' : '<button class="btn" id="quit">Quitter vers le menu</button>'}</div></div>`);
    bindArsenal(draw);
    $('go').onclick = resume;
    if ($('quit')) $('quit').onclick = openMenu;
    UI.onKey = e => { if (e.code === 'Space' || e.code === 'Escape') { resume(); return true; } return true; };
  };
  const resume = () => { UI.close(); G.paused = false; };
  draw();
}
const openPause = () => openLoadout(false);
function openDeath() {
  G.paused = true;
  UI.open(`<div class="box center" style="text-align:center"><p class="big dead">Effacé</p>
    <p class="tag">Le Régime a cru t'oublier. Pas encore.</p>
    <div class="row"><button class="btn main" id="go">Reprendre à la lanterne <kbd>Espace</kbd></button><button class="btn" id="quit">Menu</button></div></div>`, true);
  const go = () => { G.paused = false; respawn(); };
  $('go').onclick = go; $('quit').onclick = openMenu;
  UI.onKey = e => { if (e.code === 'Space' || e.code === 'Enter') { go(); return true; } return true; };
}
function levelDone() {
  G.paused = true;
  const next = G.li + 1;
  S.reached = Math.max(S.reached, next); save();
  const secs = Math.round((performance.now() - G.startTime) / 1000);
  UI.open(`<div class="box" style="text-align:center"><p class="big win">${esc(G.L.name)}</p><p class="tag">Niveau terminé en ${Math.floor(secs / 60)} min ${secs % 60} s · effacé ${G.deaths} fois</p>
    <div class="paper" style="text-align:left">${esc(LEVELS[next].intro)}</div>
    <div class="row"><button class="btn main" id="go">${esc(LEVELS[next].name)} <kbd>Espace</kbd></button><button class="btn" id="quit">Menu</button></div></div>`);
  const go = () => startLevel(next);
  $('go').onclick = go; $('quit').onclick = openMenu;
  UI.onKey = e => { if (e.code === 'Space' || e.code === 'Enter') { go(); return true; } return true; };
}
function victory() {
  if (!G) return;
  G.paused = true; S.wins++;
  const secs = Math.round((performance.now() - G.startTime) / 1000), isB = G.boss && G.boss.k === 'B';
  const next = G.li + 1;
  S.reached = Math.max(S.reached, Math.min(next, LEVELS.length - 1));
  if (!LEVELS[next]) S.finalWin = true;
  save();
  const story = isB
    ? `Derrière le trône du Tribunal, un escalier remonte vers la surface. Dans la poche du juge, une liste : les noms de tous ceux que le Régime a enfermés pour s'être souvenus. Tu pousses une dernière porte… et la lumière du jour t'aveugle.`
    : `Le cor du Grand Veneur se tait. Au loin, derrière les collines, des fumées : la Capitale du Régime, où l'on dit que les dernières archives du monde attendent d'être brûlées. <i>À suivre…</i>`;
  UI.open(`<div class="box" style="text-align:center"><p class="big win">${isB ? 'Libre' : 'Victoire'}</p>
    <p class="tag">${esc(G.boss.d.name)} vaincu en ${Math.floor(secs / 60)} min ${secs % 60} s, après ${G.deaths} effacement${G.deaths > 1 ? 's' : ''}.</p>
    <div class="paper" style="text-align:left">${story}</div>
    <div class="row">${LEVELS[next] ? `<button class="btn main" id="go">${esc(LEVELS[next].name)} <kbd>Espace</kbd></button>` : ''}<button class="btn" id="quit">Carte de l'aventure</button></div></div>`);
  const go = () => LEVELS[next] ? startLevel(next) : openMenu();
  if ($('go')) $('go').onclick = go;
  $('quit').onclick = openMenu;
  UI.onKey = e => { if (e.code === 'Space' || e.code === 'Enter') { go(); return true; } return true; };
}
function openIntro() {
  UI.open(`<div class="box" style="max-width:720px"><p class="title">Mémoire interdite</p>
    <div class="paper"><p>${esc(LEVELS[0].intro)}</p>
    <p>Ici, chaque thème que tu as terminé dans tes leçons devient une <b>arme</b> ou un <b>pouvoir</b>, et les <b>stèles du Souvenir</b> te posent des questions de culture générale.</p>
    <p><i>Le jeu est exigeant : observe les gestes de tes ennemis (les zones rouges), roule au bon moment, frappe quand ils récupèrent.</i></p></div>
    <div class="row"><button class="btn main" id="go">Continuer <kbd>Espace</kbd></button></div></div>`);
  const go = () => { S.seenIntro = true; save(); openMenu(); };
  $('go').onclick = go;
  UI.onKey = e => { if (e.code === 'Space' || e.code === 'Enter') { go(); return true; } return true; };
}

/* ---------- démarrage ---------- */
UI.open('<p class="tag">Chargement des archives…</p>');
fetch('../data/content.json').then(r => r.json()).then(c => {
  CONTENT = c; readQuiz();
  if (S.seenIntro) openMenu(); else openIntro();
}).catch(() => UI.open('<div class="box"><div class="paper">Impossible de charger le contenu des leçons. Recharge la page.</div></div>'));
requestAnimationFrame(frame);
// Pour les tests automatiques.
window.__game = { get G() { return G; }, startLevel, get S() { return S; }, keys, mouse, buffer, usePower, interact, get ZOOM() { return ZOOM; } };
