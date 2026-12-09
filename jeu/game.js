'use strict';
/* Les Gardiens de la Mémoire — premier jet (salle d'Histoire).
   Lit la progression de l'app de quiz (localStorage cg-state-v1) sans jamais l'écrire.
   Sa propre sauvegarde est dans cg-jeu-v1. */

const QUIZ_KEY = 'cg-state-v1';
const SAVE_KEY = 'cg-jeu-v1';
const MAX_SIECLE = 10;
/* Ce que change chaque Siècle (cumulatif). */
function SI(s) {
  return {
    hpMult: s <= 5 ? 1 + 0.08 * s : 1.4 + 0.12 * (s - 5),
    dmg: Math.floor(s / 2) + Math.ceil(Math.max(0, s - 5) / 2), // + dégâts par coup ennemi
    armor: 2 * Math.floor(s / 2) + 2 * Math.ceil(Math.max(0, s - 5) / 2), // + armure quand un ennemi se protège
    ratures: s >= 10 ? 2 : s >= 3 ? 1 : 0,
    rooms: s >= 6 ? 2 : 1,
    rest: s >= 7 ? 0.2 : 0.3,
    eliteShell: s >= 7 ? 4 : 0,  // les élites gagnent de l'armure à chaque tour
    herOff: s >= 8,              // un Héritage éteint au hasard
    bossPhase: s >= 9,           // les boss ont une phase de plus
    fog: s >= 9,                 // brouillard : les lieux restent cachés tant qu'on ne peut pas y aller
    hpMinus: s >= 10 ? 10 : 0,
  };
}
const SIECLE_TXT = [
  [1, 'Ennemis +8 % de PV par Siècle ; tous les deux Siècles, +1 dégât par coup et +2 armure.'],
  [3, 'Une Rature dans ton deck de départ.'],
  [6, 'Deuxième salle : la Galerie des Œuvres et son boss, le Grand Silence. Au-delà du Siècle 5, les ennemis gagnent 12 % de PV par Siècle, et leurs coups et leur armure montent deux fois plus vite.'],
  [7, 'La salle de lecture ne soigne que 20 %. Les élites gagnent 4 armure à chaque tour.'],
  [8, 'Un de tes Héritages est éteint au hasard pour la partie.'],
  [9, 'Les boss ont une phase de plus : l\'Anachronisme inverse la Frise bien plus souvent, le Grand Silence ne te laisse jouer que 2 cartes. Brouillard : sur la carte, un lieu ne se révèle que quand tu peux t\'y rendre.'],
  [10, '10 PV maximum en moins et deux Ratures au départ.'],
];
const MULTS = [1, 1, 1.5, 2, 3]; // multiplicateur selon la longueur de la chaîne (1re carte ×1, 2e ×1,5, 3e ×2, 4e et + ×3)

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CARD = Object.fromEntries(CARDS.map(c => [c.id, c]));
const HIST = CARDS.filter(c => c.l && !c.sec);

/* ---------- progression des quiz (lecture seule) ---------- */
function readQuiz() {
  try { return Object.assign({ lessons: {}, stars: {}, crowns: {}, daily: {} }, JSON.parse(localStorage.getItem(QUIZ_KEY))); }
  catch { return { lessons: {}, stars: {}, crowns: {}, daily: {} }; }
}
let Q = readQuiz();
// tier : 0 = ébauche, 1 = complète, 2 = dorée
const tierOf = def => !def.l ? 1 : Q.stars[def.l] ? 2 : Q.lessons[def.l]?.passed ? 1 : 0;
const heritages = () => Object.keys(HERITAGES).filter(id => Q.crowns[id]);

/* ---------- sauvegarde du jeu ---------- */
function loadMeta() {
  const base = { run: null, wins: 0, runs: 0, maxSiecle: 0, insp: 0, inspSeen: {}, best: 0 };
  try { return Object.assign(base, JSON.parse(localStorage.getItem(SAVE_KEY))); } catch { return base; }
}
let M = loadMeta();
// L'ancien plafond était le Siècle 5 : une victoire au Siècle 5 débloque maintenant le 6.
if (M.best >= 5 && M.maxSiecle === 5) { M.maxSiecle = 6; localStorage.setItem(SAVE_KEY, JSON.stringify(M)); }
const save = () => localStorage.setItem(SAVE_KEY, JSON.stringify(M));
function syncInspirations() {
  // chaque défi du jour réussi (4/5) donne une Inspiration, stock de 3 au plus
  for (const [day, d] of Object.entries(Q.daily || {})) if (d && d.score >= 4 && !M.inspSeen[day]) {
    M.inspSeen[day] = 1; M.insp = Math.min(3, M.insp + 1);
  }
  save();
}

/* ---------- valeurs des cartes ---------- */
function scaled(v, tier, up) {
  if (!v) return 0;
  let x = tier === 0 ? Math.max(1, Math.floor(v * 0.7)) : tier === 2 ? Math.ceil(v * 1.25) : v;
  if (up) x += Math.max(1, Math.ceil(v * 0.3));
  return x;
}
function eff(card) { // effets réels d'une carte du deck {id, up}
  const def = CARD[card.id], t = tierOf(def), e = Object.assign({}, def.e), up = card.up;
  for (const k of ['dmg', 'block', 'heal']) if (e[k]) e[k] = scaled(e[k], t, up);
  if (e.cb) e.cb = { min: e.cb.min, dmg: scaled(e.cb.dmg, t, up) };
  if (up && !def.e.dmg && !def.e.block && !def.e.heal) {
    if (e.draw) e.draw++; else if (e.nextInk) e.nextInk++; else if (e.ink) e.ink++; else if (e.elan) e.elan++;
    else if (e.weak) e.weak++; else if (e.vuln) e.vuln++;
  }
  return e;
}
function cardText(card) {
  const def = CARD[card.id]; if (def.txt) return def.txt;
  const e = eff(card), p = [];
  const tous = e.aoe ? ' à tous' : '';
  if (e.dmg) p.push(`${e.dmg} dégâts${e.hits ? ` ×${e.hits}` : ''}${tous}`);
  if (e.cb) p.push(`Chaîne ≥ ${e.cb.min} : +${e.cb.dmg} dégâts`);
  if (e.block) p.push(`${e.block} armure`);
  if (e.weak) p.push(`Affaiblit${e.dmg ? '' : tous} (${e.weak})`);
  if (e.vuln) p.push(`Ébranle${e.dmg || e.weak ? '' : tous} (${e.vuln})`);
  if (e.elan) p.push(`+${e.elan} Élan`);
  if (e.draw) p.push(`Pioche ${e.draw}`);
  if (e.ink) p.push(`+${e.ink} Encre`);
  if (e.nextInk) p.push(`+${e.nextInk} Encre au prochain tour`);
  if (e.heal) p.push(`Soigne ${e.heal}`);
  if (e.self) p.push(`Tu perds ${e.self} PV`);
  if (def.x) p.push('<i>Épuisée</i>');
  const kw = { lit: '<b>Chapitre</b>', mus: '<b>Crescendo</b>', art: "<b>Chef-d'œuvre</b>" }[def.sec];
  return p.join('. ') + '.' + (kw ? ' ' + kw + '.' : '');
}
const KW_HELP = {
  lit: "Chapitre : chaque carte de Littérature jouée ajoute un chapitre ; la 3ᵉ déclenche le Dénouement, qui double ses effets (puis le compte repart à zéro).",
  mus: 'Crescendo : +2 dégâts (par coup) et +2 armure pour chaque carte déjà jouée ce tour.',
  art: "Chef-d'œuvre : la prochaine carte jouée ce tour a ses dégâts et son armure ×1,5.",
};
const costOf = card => CARD[card.id].c;
function costNow(card) { // coût réel en combat : Agora (Héritage), taxe de la Critique
  const r = R(), c = r.combat, def = CARD[card.id];
  let cost = def.c;
  if (c && c.played === 0 && !c.agoraUsed && r.her.includes('grece-antique')) cost = 0;
  if (c && c.played === 0 && c.tax) cost += c.tax;
  return cost;
}
const SECTIONS = {
  hist: { n: 'Histoire', col: '#7a2e22' }, geo: { n: 'Géopolitique', col: '#2f4a6b' }, lit: { n: 'Littérature', col: '#2f5d3a' },
  mus: { n: 'Musique', col: '#5b2a7a' }, art: { n: 'Beaux-arts', col: '#9a6a12' }, base: { n: 'Outils', col: '#5d5040' },
};
const secOf = def => def.sec || (def.l ? 'hist' : 'base');

/* rendu d'une carte ; opts : {playable, onclick, small, price}. La date n'est jamais montrée : elle se révèle sur la Frise. */
function cardHtml(card, o = {}) {
  const def = CARD[card.id], t = tierOf(def), sec = def.r === 'curse' ? 'curse' : secOf(def);
  const cls = ['gcard', 'sec-' + sec, t === 0 ? 'ebauche' : t === 2 ? 'gold' : '', o.playable === false ? 'off' : '',
    o.small ? 'small' : '', card.up ? 'up' : '', def.n.length > 30 ? 'long' : ''].join(' ');
  const tierLbl = def.l ? (t === 0 ? 'Ébauche' : t === 2 ? 'Sans-faute ⭐' : '') : '';
  const cost = o.cost ?? def.c;
  const help = [def.th ? `Thème : ${def.th}` : '', KW_HELP[def.sec] || '', def.l && t === 0 ? "Ébauche : réussis la leçon dans l'app pour la carte complète." : ''].filter(Boolean).join('\n');
  return `<div class="${cls}" ${o.onclick ? `onclick="${o.onclick}"` : ''} ${o.key ? `data-key="${o.key}"` : ''} ${help ? `title="${esc(help)}"` : ''}>
    ${def.c >= 0 ? `<div class="cost ${cost !== def.c ? (cost > def.c ? 'more' : 'less') : ''}"><span>${cost}</span></div>` : ''}
    ${def.c >= 0 && cost !== def.c ? `<div class="cost-base" title="Coût normal de la carte : ${def.c} Encre">coût normal ${def.c}</div>` : ''}
    <div class="cname">${esc(def.n)}${card.up ? ' +' : ''}</div>
    <div class="cart"><span>${def.em}</span></div>
    <div class="ctype">${[sec === 'curse' ? 'Malédiction' : SECTIONS[sec].n, def.t && def.t !== SECTIONS[sec]?.n ? def.t : '', tierLbl].filter(Boolean).map(esc).join(' · ')}</div>
    <div class="ctext"><span>${cardText(card)}</span></div>
    ${def.y === null ? `<div class="cdate none">hors du temps</div>` : ''}
    ${o.price ? `<div class="price">${o.price} 📄</div>` : ''}
  </div>`;
}

/* ---------- nouvelle partie ---------- */
let uidSeq = 1;
const mk = (id, up = false) => ({ uid: uidSeq++, id, up });
function newRun(siecle) {
  Q = readQuiz(); syncInspirations();
  const si = SI(siecle);
  let her = heritages(), herOff = null;
  if (si.herOff && her.length) { herOff = pick(her); her = her.filter(h => h !== herOff); }
  const maxHp = 70 + (her.includes('egypte') ? 8 : 0) - si.hpMinus;
  // Deck de départ : 3 Plume, 3 Reliure, 1 Index et 4 événements d'Histoire tirés au hasard à chaque partie
  // (de préférence parmi les leçons réussies), pour que la Frise serve dès le premier combat.
  const deck = [...Array(3)].map(() => mk('plume')).concat([...Array(3)].map(() => mk('reliure')), [mk('index')], starterEvents(4).map(id => mk(id)));
  for (let i = 0; i < si.ratures; i++) deck.push(mk('rature'));
  M.run = { siecle, hp: maxHp, maxHp, gold: 60, deck, her, herOff, room: 1, map: genMap(), pos: null, layer: -1, screen: 'map',
    combat: null, reward: null, floor: 0 };
  M.runs++; inRun = true; save(); render();
}
function starterEvents(n) {
  const hist = CARDS.filter(d => d.l && d.r === 'c' && d.y != null);
  const done = shuffle(hist.filter(d => tierOf(d) > 0)), rest = shuffle(hist.filter(d => tierOf(d) === 0));
  return done.concat(rest).slice(0, n).map(d => d.id);
}
const R = () => M.run;

/* ---------- carte de la salle ---------- */
const LAYERS = 9; // couches 0..8, puis le boss
const ROOMS = {
  1: { n: 'Salle des Annales', sub: "L'Histoire, de l'Égypte à 1914", boss: 'anachronisme', enc: ENCOUNTERS },
  2: { n: 'Galerie des Œuvres', sub: 'Géopolitique, Littérature, Musique et Beaux-arts', boss: 'silence', enc: ENCOUNTERS2 },
};
const room = () => ROOMS[R().room || 1];
function genMapOnce() {
  // 1) la forme : couches 0..8, liens sans croisement, la plupart des lieux offrent deux sorties
  const layers = [];
  for (let L = 0; L < LAYERS; L++) {
    const n = L === 0 ? 3 : L === LAYERS - 1 ? 2 : 3 + rnd(2);
    layers.push([...Array(n)].map(() => ({ type: null, next: [] })));
  }
  for (let L = 0; L < LAYERS - 1; L++) {
    const a = layers[L], b = layers[L + 1];
    const base = a.map((_, i) => Math.round(i * (b.length - 1) / Math.max(1, a.length - 1)));
    a.forEach((node, i) => {
      const j = base[i]; node.next = [j];
      const lo = i > 0 ? Math.max(...a[i - 1].next) : 0, hi = i < a.length - 1 ? base[i + 1] : b.length - 1;
      const opts = [j - 1, j + 1].filter(k => k >= lo && k <= hi && k >= 0 && k < b.length);
      if (opts.length && Math.random() < 0.9) node.next.push(pick(opts));
      node.next.sort((x, y) => x - y);
    });
    b.forEach((_, j) => { if (!a.some(n => n.next.includes(j))) {
      const i = a.findIndex((n, k) => Math.max(...n.next) < j && (k === a.length - 1 || Math.min(...a[k + 1].next) > j));
      (a[i] || a[a.length - 1]).next.push(j); } });
  }
  // 2) les types, couche par couche, avec des règles locales
  const parents = (L, j) => L ? layers[L - 1].filter(n => n.next.includes(j)) : [];
  const W = { combat: 46, event: 24, bouquiniste: 12, repos: 9, elite: 16 };
  for (let L = 0; L < LAYERS; L++) layers[L].forEach((node, j) => {
    if (L === 0) { node.type = 'combat'; return; }
    if (L === LAYERS - 1) { node.type = 'repos'; return; }
    const ps = parents(L, j).map(p => p.type);
    const ok = Object.keys(W).filter(t => {
      if (t === 'elite' && (L < 3 || ps.includes('elite'))) return false;
      if ((t === 'repos' || t === 'bouquiniste') && (L < 2 || ps.includes(t))) return false;
      if (t === 'repos' && L === LAYERS - 2) return false; // la dernière couche est déjà une salle de lecture
      return true;
    });
    const tot = ok.reduce((s, t) => s + W[t], 0); let x = Math.random() * tot;
    node.type = ok.find(t => (x -= W[t]) < 0) || 'combat';
  });
  // jamais forcé vers une élite : si toutes les sorties d'un lieu sont des élites, l'une devient un combat
  for (let L = 0; L < LAYERS - 1; L++) for (const n of layers[L])
    if (n.next.every(j => layers[L + 1][j].type === 'elite')) layers[L + 1][n.next[0]].type = 'combat';
  return layers;
}
// Vérifie chaque chemin possible : des chemins différents, mais aucun aberrant
function mapOk(layers) {
  const paths = [];
  const walk = (L, i, acc) => { const acc2 = acc.concat(layers[L][i].type);
    if (L === LAYERS - 1) { paths.push(acc2); return; }
    for (const j of layers[L][i].next) walk(L + 1, j, acc2); };
  layers[0].forEach((_, i) => walk(0, i, []));
  for (const p of paths) {
    const elites = p.filter(t => t === 'elite').length, fights = p.filter(t => t === 'combat' || t === 'elite').length;
    if (elites > 2 || fights < 4 || fights > 7) return false;
  }
  const all = layers.flat().map(n => n.type), ne = all.filter(t => t === 'elite').length;
  return all.includes('bouquiniste') && ne >= 1 && ne <= 4;
}
function genMap() {
  let m;
  for (let t = 0; t < 500; t++) { m = genMapOnce(); if (mapOk(m)) return m; }
  return m;
}
const NODE = { combat: ['⚔️', 'Combat'], elite: ['💀', 'Élite'], event: ['❓', 'Événement'], bouquiniste: ['📚', 'Bouquiniste'],
  repos: ['🕯️', 'Salle de lecture'], boss: ['⌛', "L'Anachronisme"] };
function reachable(L, i) {
  const r = R();
  if (L !== r.layer + 1) return false;
  if (r.layer === -1) return true;
  if (r.layer === LAYERS - 1) return false;
  return r.map[r.layer][r.pos].next.includes(i);
}
function viewMap() {
  const r = R(), W = 1160, H = 480, colW = (W - 120) / LAYERS, rm = room(), boss = ENEMIES[rm.boss];
  const jit = (L, i, k) => ((L * 37 + i * 91 + k * 13 + (r.room || 1) * 7) % 23) - 11; // petit décalage stable
  const pos = (L, i, n) => [40 + colW * (L + 0.5) + jit(L, i, 1), H * (i + 1) / (n + 1) + jit(L, i, 2)];
  const bx = W - 70, by = H / 2;
  const curve = (x, y, x2, y2, live) => `<path d="M${x},${y} C${(x + x2) / 2},${y} ${(x + x2) / 2},${y2} ${x2},${y2}" class="${live ? 'live' : ''}"/>`;
  let lines = '', nodes = '';
  r.map.forEach((layer, L) => layer.forEach((node, i) => {
    const [x, y] = pos(L, i, layer.length), here = L === r.layer && i === r.pos;
    if (L < LAYERS - 1) node.next.forEach(j => { const [x2, y2] = pos(L + 1, j, r.map[L + 1].length); lines += curve(x, y, x2, y2, here); });
    else lines += curve(x, y, bx, by, here);
    const ok = reachable(L, i), past = L < r.layer, fog = SI(r.siecle).fog && !ok && !past && !here;
    nodes += `<div class="node ${fog ? 'fog' : node.type} ${ok ? 'ok' : ''} ${here ? 'here' : ''} ${past ? 'past' : ''}"
      style="left:${x}px;top:${y}px" ${ok ? `onclick="enter(${L},${i})"` : ''}><span>${fog ? '🌫️' : NODE[node.type][0]}</span><label>${fog ? 'Brouillard' : NODE[node.type][1]}</label></div>`;
  }));
  const bossOk = r.layer === LAYERS - 1;
  nodes += `<div class="node bossnode ${bossOk ? 'ok' : ''}" style="left:${bx}px;top:${by}px" ${bossOk ? 'onclick="enterBoss()"' : ''}>
    ${enemyArt(rm.boss, boss.col)}<label>${esc(boss.n)}</label></div>`;
  const nRooms = SI(r.siecle).rooms;
  $('app').innerHTML = `${topbar()}
    <div class="panel mappanel"><div class="maphead"><h2>${esc(rm.n)}</h2><span class="muted">${esc(rm.sub)}${nRooms > 1 ? ` · salle ${r.room || 1} sur ${nRooms}` : ''}</span></div>
    <p class="muted">Choisis ta route de gauche à droite. Le boss t'attend au bout.</p>
    <div class="map" style="width:${W}px;height:${H}px"><svg width="${W}" height="${H}">${lines}</svg>${nodes}</div>
    <div class="legend">${Object.entries(NODE).filter(([k]) => k !== 'boss').map(([, [e, n]]) => `<span>${e} ${n}</span>`).join('')}</div></div>`;
}
function enter(L, i) {
  const r = R(); r.layer = L; r.pos = i; r.floor++;
  const t = r.map[L][i].type;
  if (t === 'combat') startCombat(pick(L < 3 ? room().enc.easy : room().enc.hard), 'combat');
  else if (t === 'elite') startCombat(pick(room().enc.elite), 'elite');
  else if (t === 'event') startEvent();
  else if (t === 'bouquiniste') startShop();
  else if (t === 'repos') { r.screen = 'repos'; save(); render(); }
}
function enterBoss() { R().floor++; startCombat(room().enc.boss[0], 'boss'); }

/* ---------- combat ---------- */
function mkEnemy(key, i) {
  const d = ENEMIES[key], s = R().siecle;
  const hp = Math.round((d.hp[0] + rnd(d.hp[1] - d.hp[0] + 1)) * SI(s).hpMult);
  const e = { key, hp, max: hp, block: 0, weak: 0, vuln: 0, elan: 0, step: rnd(d.moves.length), uid: i };
  if (d.pat === 'cycle') e.step = d.boss ? 0 : rnd(d.moves.length);
  e.intent = movesOf(e)[e.step];
  return e;
}
function movesOf(e) { const d = ENEMIES[e.key]; return SI(R().siecle).bossPhase && d.moves9 ? d.moves9 : d.moves; }
function startCombat(keys, kind) {
  const r = R();
  const draw = shuffle(r.deck.map(c => ({ ...c })));
  r.combat = { kind, enemies: keys.map(mkEnemy), draw, hand: [], discard: [], exhaust: [], ink: 0, block: 0,
    weak: 0, vuln: 0, elan: 0, turn: 0, frise: [], chain: 0, lastY: null, inverted: false, pendingInv: false,
    cap: false, pendingCap: false, nextInk: 0, chap: 0, inspire: 0, tax: 0, pendingTax: 0, ban: null, pendingBan: null, limit: 0, pendingLimit: 0, revision: null, target: 0, played: 0, firstAtk: true, msg: '' };
  const c = r.combat;
  if (r.her.includes('rome')) c.block = 6;
  if (r.her.includes('moyen-age')) c.elan = 1;
  r.screen = 'combat';
  startTurn();
}
function drawCards(n) {
  const c = R().combat;
  for (let i = 0; i < n; i++) {
    if (!c.draw.length) { if (!c.discard.length) break; c.draw = shuffle(c.discard); c.discard = []; }
    if (c.hand.length >= 10) break;
    c.hand.push(c.draw.pop());
  }
}
function startTurn() {
  const r = R(), c = r.combat;
  c.turn++;
  if (c.turn > 1 || !r.her.includes('rome')) c.block = 0;
  c.ink = 3 + c.nextInk + (c.turn === 1 && r.her.includes('revolution-industrielle') ? 1 : 0); c.nextInk = 0;
  c.frise = []; c.chain = 0; c.lastY = null;
  c.inverted = c.pendingInv; c.pendingInv = false; c.cap = c.pendingCap; c.pendingCap = false;
  c.tax = c.pendingTax; c.pendingTax = 0; c.ban = c.pendingBan; c.pendingBan = null; c.limit = c.pendingLimit; c.pendingLimit = 0; c.inspire = 0;
  drawCards(5 + (c.turn === 1 && r.her.includes('renaissance-decouvertes') ? 2 : 0));
  save(); render();
}
const alive = () => R().combat.enemies.filter(e => e.hp > 0);
function mult(chain) { const c = R().combat; let m = MULTS[Math.min(chain, 4)]; if (c.cap) m = Math.min(m, 1.5); return m; }

function playCard(handIdx) {
  const r = R(), c = r.combat; if (!c || c.over) return;
  const card = c.hand[handIdx]; if (!card) return;
  const def = CARD[card.id];
  let note2 = '';
  if (def.c < 0) { flash('Une Rature ne se joue pas.'); return; }
  if (c.ban && secOf(def) === c.ban) { flash(`${SECTIONS[c.ban].n} est censurée ce tour.`); return; }
  if (c.limit && c.played >= c.limit) { flash(`Le Silence : ${c.limit} cartes au plus ce tour.`); return; }
  const cost = costNow(card);
  if (cost > c.ink) { flash("Pas assez d'Encre."); return; }
  if (c.played === 0 && r.her.includes('grece-antique')) c.agoraUsed = true;
  c.ink -= cost; c.played++;
  c.hand.splice(handIdx, 1);
  const e = eff(card);
  // mécaniques de section : Chapitres (Littérature), Crescendo (Musique), Chef-d'œuvre (Beaux-arts reçu)
  const sec = secOf(def);
  let factor = 1, plus = 0;
  if (sec === 'lit') { c.chap++; if (c.chap >= 3) { c.chap = 0; factor = 2; note2 = 'Dénouement : effet doublé !'; } }
  if (sec === 'mus') plus = 2 * (c.played - 1);
  if (c.inspire) { factor *= 1.5; c.inspire = 0; }
  if (factor !== 1 || plus) for (const k of ['dmg', 'block']) if (e[k]) e[k] = Math.floor(e[k] * factor) + plus;
  if (factor === 2) { if (e.weak) e.weak *= 2; if (e.vuln) e.vuln *= 2; if (e.draw) e.draw *= 2; }
  if (sec === 'art') c.inspire = 1;
  // la Frise
  let m = 1, note = '';
  if (def.y != null) {
    if (c.lastY == null) c.chain = 1;
    else if (def.y === c.lastY) { /* même date : neutre */ }
    else if (c.inverted ? def.y < c.lastY : def.y > c.lastY) c.chain++;
    else { c.chain = 1; note = 'broken'; }
    c.lastY = def.y; m = mult(c.chain);
    c.frise.push({ id: card.id, d: def.d, y: def.y, m, broken: note === 'broken' });
  } else if (def.y === null) c.frise.push({ id: card.id, d: 'hors du temps', y: null, m: 1 });
  // cible
  let tgt = c.enemies[c.target]; if (!tgt || tgt.hp <= 0) { tgt = alive()[0]; c.target = c.enemies.indexOf(tgt); }
  const targets = e.aoe ? alive() : [tgt];
  // effets
  if (e.self) hurtPlayer(e.self, true);
  if (e.dmg) {
    let base = e.dmg + (e.cb && c.chain >= e.cb.min ? e.cb.dmg : 0);
    if (c.firstAtk && r.her.includes('napoleon')) base += 6;
    c.firstAtk = false;
    for (let h = 0; h < (e.hits || 1); h++) for (const t of targets) if (t.hp > 0) {
      let d = Math.floor((base * m + c.elan) * (c.weak ? 0.75 : 1));
      if (t.vuln) d = Math.floor(d * 1.5);
      hitEnemy(t, d);
    }
  }
  if (e.block) c.block += Math.floor(e.block * m);
  for (const t of targets) { if (e.weak) t.weak += e.weak; if (e.vuln) t.vuln += e.vuln; }
  if (e.elan) c.elan += e.elan;
  if (e.ink) c.ink += e.ink;
  if (e.nextInk) c.nextInk += e.nextInk;
  if (e.heal) r.hp = Math.min(r.maxHp, r.hp + e.heal);
  (def.x ? c.exhaust : c.discard).push(card);
  if (e.draw) drawCards(e.draw);
  if (note === 'broken') flash('Chaîne cassée !'); else if (note2) flash(note2);
  checkEnd(); save(); render();
}
function hitEnemy(t, d) {
  const a = Math.min(t.block, d); t.block -= a; t.hp = Math.max(0, t.hp - (d - a));
  pop(t.uid, d - a, a);
}
function hurtPlayer(d, direct) {
  const r = R(), c = r.combat;
  if (!direct) { const a = Math.min(c.block, d); c.block -= a; d -= a; }
  r.hp = Math.max(0, r.hp - d);
}
function checkEnd() {
  const r = R(), c = r.combat;
  if (!alive().length) { c.over = true; setTimeout(winCombat, 450); return true; }
  if (r.hp <= 0) { c.over = true; setTimeout(loseCombat, 450); return true; }
  return false;
}
function endTurn() {
  const r = R(), c = r.combat; if (!c || c.over) return;
  c.discard.push(...c.hand); c.hand = [];
  if (c.weak) c.weak--; if (c.vuln) c.vuln--;
  const si = SI(r.siecle);
  for (const e of alive()) {
    const d = ENEMIES[e.key], mv = e.intent;
    e.block = d.elite ? si.eliteShell : 0;
    if (mv.b) e.block += mv.b + si.armor;
    if (mv.s) e.elan += mv.s;
    if (mv.a) {
      const phase2 = d.boss && e.hp <= e.max / 2 ? (d.p2 || 4) : 0;
      for (let h = 0; h < (mv.h || 1); h++) {
        let dmg = Math.floor((mv.a + si.dmg + phase2 + e.elan) * (e.weak ? 0.75 : 1));
        if (c.vuln) dmg = Math.floor(dmg * 1.5);
        hurtPlayer(dmg);
      }
    }
    if (mv.w) c.weak += mv.w;
    if (mv.v) c.vuln += mv.v;
    if (mv.k) for (let i = 0; i < mv.k; i++) c.discard.push(mk('rature'));
    if (mv.inv) c.pendingInv = true;
    if (mv.cap) c.pendingCap = true;
    if (mv.tax) c.pendingTax = mv.tax;
    if (mv.sil) c.pendingLimit = si.bossPhase ? Math.min(mv.sil, 2) : mv.sil;
    if (mv.cen) { const secs = [...new Set(r.deck.map(x => secOf(CARD[x.id])).filter(x => x !== 'base'))]; if (secs.length) c.pendingBan = pick(secs); }
    if (mv.burn) for (let i = 0; i < mv.burn && c.discard.length; i++) c.exhaust.push(c.discard.splice(rnd(c.discard.length), 1)[0]);
    if (e.weak) e.weak--; if (e.vuln) e.vuln--;
    const mvs = movesOf(e);
    e.step = d.pat === 'cycle' ? (e.step + 1) % mvs.length : rnd(mvs.length);
    e.intent = mvs[e.step];
    if (r.hp <= 0) break;
  }
  c.played = 0;
  if (checkEnd()) { save(); render(); return; }
  startTurn();
}
function intentHtml(e) {
  const mv = e.intent, si = SI(R().siecle), d = ENEMIES[e.key], p = [];
  const phase2 = d.boss && e.hp <= e.max / 2 ? (d.p2 || 4) : 0;
  if (mv.a) { let x = Math.floor((mv.a + si.dmg + phase2 + e.elan) * (e.weak ? 0.75 : 1)); if (R().combat.vuln) x = Math.floor(x * 1.5);
    p.push(`<span class="i-atk">🗡️ ${x}${mv.h ? `×${mv.h}` : ''}</span>`); }
  if (mv.b) p.push(`<span title="Armure">🛡️ ${mv.b + si.armor}</span>`);
  if (mv.s) p.push(`<span title="Gagne de l'Élan">💪 +${mv.s}</span>`);
  if (mv.w) p.push(`<span title="T'affaiblit">🌫️ Affaibli ${mv.w}</span>`);
  if (mv.v) p.push(`<span title="T'ébranle">💢 Ébranlé ${mv.v}</span>`);
  if (mv.k) p.push(`<span title="Ajoute des Ratures à ta défausse">✖️ Rature ×${mv.k}</span>`);
  if (mv.inv) p.push(`<span class="i-spec" title="Pendant ton prochain tour, la Frise se lit à l'envers : il faudra jouer du plus récent au plus ancien">🔄 Inversion</span>`);
  if (mv.tax) p.push(`<span class="i-spec" title="Critique : ta première carte du prochain tour coûte ${mv.tax} Encre de plus">💸 Critique</span>`);
  if (mv.cen) p.push(`<span class="i-spec" title="Censure : au prochain tour, les cartes d'une de tes sections (au hasard) ne pourront pas être jouées">⛔ Censure</span>`);
  if (mv.sil) p.push(`<span class="i-spec" title="Silence : au prochain tour, tu ne pourras jouer que ${SI(R().siecle).bossPhase ? Math.min(mv.sil, 2) : mv.sil} cartes">🤫 Silence</span>`);
  if (mv.burn) p.push(`<span class="i-spec" title="Autodafé : ${mv.burn} carte(s) de ta défausse brûlée(s) pour le reste du combat">🔥 Autodafé ${mv.burn}</span>`);
  if (mv.cap) p.push(`<span class="i-spec" title="Pendant ton prochain tour, le multiplicateur de la Frise ne dépasse pas ×1,5">✂️ Réécriture</span>`);
  return p.join(' ');
}
function blob(seed, col) {
  let s = 0; for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) % 9973;
  const pts = [], N = 10;
  for (let i = 0; i < N; i++) { s = (s * 73 + 41) % 9973; const r = 60 + (s % 22); const a = i / N * Math.PI * 2; pts.push([100 + r * Math.cos(a), 105 + r * Math.sin(a) * 0.9]); }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < N; i++) { const p1 = pts[(i + 1) % N], p0 = pts[i]; d += ` Q${p0[0] + (p1[0] - p0[0]) * 0.5 + (s % 9 - 4)},${p0[1] + (p1[1] - p0[1]) * 0.5 + (s % 7 - 3)} ${p1[0]},${p1[1]}`; }
  return `<svg viewBox="0 0 200 210" class="blob"><path d="${d}Z" fill="${col}" opacity=".92"/>
    <path d="M70,180 q4,22 8,0 M120,185 q3,18 7,0" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="80" cy="95" r="11" fill="#f3e9d2"/><circle cx="122" cy="95" r="11" fill="#f3e9d2"/>
    <circle cx="82" cy="98" r="5" fill="#111"/><circle cx="120" cy="98" r="5" fill="#111"/></svg>`;
}
function viewCombat() {
  const r = R(), c = r.combat;
  const enemies = c.enemies.map((e, i) => {
    const d = ENEMIES[e.key];
    if (e.hp <= 0) return `<div class="enemy dead"><div class="ename">${esc(d.n)}</div><div class="gone">Effacé</div></div>`;
    return `<div class="enemy ${i === c.target ? 'target' : ''} ${d.boss ? 'boss' : ''}" onclick="setTarget(${i})" data-uid="${e.uid}">
      <div class="intent">${intentHtml(e)}</div>${enemyArt(e.key, d.col)}
      <div class="ename">${esc(d.n)}</div>
      <div class="hpbar"><div style="width:${100 * e.hp / e.max}%"></div><span>${e.hp}/${e.max}${e.block ? ` · 🛡️${e.block}` : ''}</span></div>
      <div class="status">${e.weak ? `<span title="Affaibli : inflige 25 % de dégâts en moins">🌫️${e.weak}</span>` : ''}${e.vuln ? `<span title="Ébranlé : subit 50 % de dégâts en plus">💢${e.vuln}</span>` : ''}${e.elan ? `<span title="Élan : + dégâts par coup">💪${e.elan}</span>` : ''}</div></div>`;
  }).join('');
  const frise = c.frise.map(f => `<div class="fslot ${f.y == null ? 'none' : ''} ${f.broken ? 'broken' : ''}">
      <b>${esc(CARD[f.id].n)}</b><span>${esc(f.d)}</span>${f.y != null ? `<i>×${String(f.m).replace('.', ',')}</i>` : ''}</div>`).join('<div class="farrow">→</div>');
  const nextM = mult(c.chain + 1);
  const hand = c.hand.map((card, i) => {
    const def = CARD[card.id], cost = costNow(card);
    const ok = def.c >= 0 && cost <= c.ink && !(c.ban && secOf(def) === c.ban) && !(c.limit && c.played >= c.limit);
    return cardHtml(card, { playable: ok, cost, onclick: `playCard(${i})`, key: i + 1 });
  }).join('');
  const rev = c.revision;
  $('app').innerHTML = `${topbar()}
  <div class="arena">
    <div class="enemies">${enemies}</div>
    <div class="frise ${c.inverted ? 'inv' : ''}">
      <div class="flabel">Frise ${c.inverted ? '<b>inversée</b> (du plus récent au plus ancien)' : '(du plus ancien au plus récent)'}
        ${c.cap ? ' · <b>bridée à ×1,5</b>' : ''} · chaîne ${c.chain} · prochaine carte datée dans l'ordre : ×${String(nextM).replace('.', ',')}</div>
      <div class="frow">${frise || '<span class="muted">Joue des cartes datées dans l\'ordre chronologique pour multiplier leurs effets.</span>'}</div>
    </div>
    <div class="player">
      <div class="pstats">
        <div class="ink" title="Encre : l'énergie pour jouer tes cartes">${c.ink}<small>Encre</small></div>
        <div>❤️ <b>${r.hp}</b>/${r.maxHp}</div>
        <div>🛡️ <b>${c.block}</b></div>
        ${c.elan ? `<div title="Élan : + dégâts par coup">💪 ${c.elan}</div>` : ''}
        ${c.weak ? `<div title="Affaibli : tu infliges 25 % de dégâts en moins">🌫️ ${c.weak}</div>` : ''}
        ${c.vuln ? `<div title="Ébranlé : tu subis 50 % de dégâts en plus">💢 ${c.vuln}</div>` : ''}
        ${c.nextInk ? `<div>Encre au prochain tour : +${c.nextInk}</div>` : ''}
        ${c.chap ? `<div class="tag-lit" title="${esc(KW_HELP.lit)}">📖 Chapitre ${c.chap}/3</div>` : ''}
        ${c.inspire ? `<div class="tag-art" title="${esc(KW_HELP.art)}">🎨 Chef-d'œuvre : prochaine carte ×1,5</div>` : ''}
        ${c.played && c.hand.some(h => CARD[h.id].sec === 'mus') ? `<div class="tag-mus" title="${esc(KW_HELP.mus)}">🎵 Crescendo +${2 * c.played}</div>` : ''}
        ${c.tax ? `<div class="tag-bad" title="La Critique : ta première carte de ce tour coûte plus cher">💸 1re carte +${c.tax}</div>` : ''}
        ${c.ban ? `<div class="tag-bad" title="Le Censeur : ces cartes ne peuvent pas être jouées ce tour">⛔ ${SECTIONS[c.ban].n} censurée</div>` : ''}
        ${c.limit ? `<div class="tag-bad" title="Le Grand Silence : nombre de cartes limité ce tour">🤫 ${c.played}/${c.limit} cartes</div>` : ''}
      </div>
      <div class="pbtns">
        <button class="btn secondary" onclick="openRevision()" ${rev || !hasRevision() ? 'disabled' : ''} title="${hasRevision() ? 'Une question tirée de tes leçons réussies. Bonne réponse : +1 Encre et tu pioches 1 carte. Mauvaise réponse : rien. Une seule par combat.' : 'Réussis des leçons dans l\'app pour débloquer la révision'}">📖 ${rev ? (rev.ok ? 'Révision réussie' : 'Révision faite') : 'Révision : +1 Encre, +1 carte'}</button>
        <button class="btn secondary" onclick="showPile('draw')">Pioche ${c.draw.length}</button>
        <button class="btn secondary" onclick="showPile('discard')">Défausse ${c.discard.length}</button>
        <button class="btn" onclick="endTurn()">Fin du tour <small>(Espace)</small></button>
      </div>
    </div>
    <div class="hand">${hand}</div>
  </div><div id="flash" class="flash">${esc(c.msg || '')}</div>`;
}
function setTarget(i) { R().combat.target = i; render(); }
let flashT;
function flash(t) { const el = $('flash'); if (!el) return; el.textContent = t; el.classList.add('show'); clearTimeout(flashT); flashT = setTimeout(() => el.classList.remove('show'), 1400); }
function pop(uid, d, a) {
  setTimeout(() => { const el = document.querySelector(`.enemy[data-uid="${uid}"]`); if (!el) return;
    el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); const p = document.createElement('div'); p.className = 'dmgpop'; p.textContent = d ? `-${d}` : `🛡️-${a}`; el.appendChild(p);
    setTimeout(() => p.remove(), 900); }, 30);
}
function showPile(which) {
  const c = R().combat, list = which === 'draw' ? [...c.draw].sort((a, b) => CARD[a.id].n.localeCompare(CARD[b.id].n)) : c.discard;
  modal(`<h3>${which === 'draw' ? 'Pioche (ordre caché)' : 'Défausse'}</h3><div class="grid">${list.map(x => cardHtml(x, { small: 1 })).join('') || '<p class="muted">Vide.</p>'}</div>`);
}

/* ---------- révision (une question par combat, tirée des leçons réussies) ---------- */
let CONTENT = null;
fetch('../data/content.json').then(r => r.json()).then(j => { CONTENT = j; if (!inRun) viewHome(); }).catch(() => {});
function revisionPool() {
  if (!CONTENT) return [];
  const out = [];
  for (const ch of CONTENT.chapters) for (const th of ch.themes) for (const l of th.lessons)
    if (Q.lessons[l.id]?.passed) for (const q of l.questions) if (q.type === 'qcm') out.push({ q, lesson: l.title, theme: th.title });
  return out;
}
const hasRevision = () => revisionPool().length > 0;
function openRevision() {
  const c = R().combat; if (c.revision || c.over) return;
  const pool = revisionPool(); if (!pool.length) return;
  const it = pick(pool), order = shuffle(it.q.choices.map((_, i) => i));
  c.revision = { done: false }; save();
  window._rev = { it, order };
  modal(`<h3>📖 Révision</h3><p><b>Bonne réponse : +1 Encre tout de suite et tu pioches 1 carte.</b> Mauvaise réponse : rien, mais tu vois la bonne réponse. Une seule révision par combat.</p><p class="muted">Tirée de : <b>${esc(it.lesson)}</b> (${esc(it.theme)})</p><p class="q">${esc(it.q.q)}</p>
    ${order.map(k => `<button class="choice" onclick="answerRevision(${k})">${esc(it.q.choices[k])}</button>`).join('')}<div id="revfb"></div>`, true);
}
function answerRevision(k) {
  const { it } = window._rev, c = R().combat; if (c.revision.done) return;
  const ok = k === it.q.answer; c.revision = { done: true, ok };
  document.querySelectorAll('.modal .choice').forEach(b => { b.disabled = true;
    if (b.textContent === it.q.choices[it.q.answer]) b.classList.add('right'); else if (b.textContent === it.q.choices[k]) b.classList.add('wrong'); });
  if (ok) { c.ink += 1; drawCards(1); }
  $('revfb').innerHTML = `<div class="feedback ${ok ? '' : 'ko'}"><b>${ok ? 'Bonne réponse : +1 Encre et une carte piochée.' : `Raté. La réponse : ${esc(it.q.choices[it.q.answer])}.`}</b>
    ${it.q.explain ? `<p>${esc(it.q.explain)}</p>` : ''}</div><button class="btn" onclick="closeModal();render()">Continuer</button>`;
  save();
}

/* ---------- fin de combat ---------- */
function winCombat() {
  const r = R(), c = r.combat; if (!c) return;
  if (r.her.includes('revolution')) r.hp = Math.min(r.maxHp, r.hp + 4);
  if (c.kind === 'boss' && (r.room || 1) < SI(r.siecle).rooms) {
    r.room = 2; r.map = genMap(); r.layer = -1; r.pos = null; r.hp = Math.min(r.maxHp, r.hp + Math.ceil(r.maxHp * 0.25));
    const gold = 60; r.gold += gold;
    r.reward = { gold, cards: rollCards(3, true), rerolled: false, next: 'Galerie des Œuvres' };
    r.combat = null; r.screen = 'reward'; save(); render(); return;
  }
  if (c.kind === 'boss') { M.wins++; if (r.siecle === M.maxSiecle && M.maxSiecle < MAX_SIECLE) M.maxSiecle++;
    M.best = Math.max(M.best, r.siecle); r.screen = 'victory'; r.combat = null; save(); render(); return; }
  const gold = c.kind === 'elite' ? 35 + rnd(10) : 14 + rnd(8);
  r.gold += gold;
  r.reward = { gold, cards: rollCards(3, c.kind === 'elite'), rerolled: false };
  r.combat = null; r.screen = 'reward'; save(); render();
}
function loseCombat() {
  const r = R(); r.screen = 'defeat'; save(); render();
}
function revive() {
  const r = R(); if (M.insp < 1) return; M.insp--;
  r.hp = Math.ceil(r.maxHp * 0.3); r.combat.over = false; r.screen = 'combat'; save(); startTurnAfterRevive();
}
function startTurnAfterRevive() { const c = R().combat; c.discard.push(...c.hand); c.hand = []; startTurn(); }
function giveUp() { M.run = null; inRun = false; save(); render(); }

function rollCards(n, rare) {
  // Poids : carte d'Histoire débloquée 3, Ébauche 1,3, carte générique 1,3 ; rares moins fréquentes hors élites.
  // Anti-répétition : une carte déjà proposée dans la partie, ou déjà dans le deck, revient beaucoup moins.
  const r = R(), seen = r.seen || (r.seen = {});
  const owned = {}; r.deck.forEach(c => owned[c.id] = (owned[c.id] || 0) + 1);
  const pool = [];
  for (const def of CARDS) {
    if (def.r === 'base' || def.r === 'curse') continue;
    if ((r.room || 1) === 1 && def.sec) continue;
    const t = tierOf(def);
    let w = def.l ? (t === 0 ? 1.3 : 3) : 1.3;
    if ((r.room || 1) === 2 && secOf(def) === 'hist') w *= 0.4;
    if (def.r === 'r') w *= rare ? 1.6 : 0.5;
    w /= (1 + 1.5 * (seen[def.id] || 0)) * (1 + 2 * (owned[def.id] || 0));
    pool.push([def.id, w]);
  }
  const out = [];
  while (out.length < n && pool.length) {
    const tot = pool.reduce((s, [, w]) => s + w, 0); let x = Math.random() * tot;
    let k = pool.findIndex(([, w]) => (x -= w) < 0); if (k < 0) k = pool.length - 1;
    out.push(pool[k][0]); pool.splice(k, 1);
  }
  out.forEach(id => seen[id] = (seen[id] || 0) + 1);
  return out;
}
function viewReward() {
  const r = R(), rw = r.reward;
  $('app').innerHTML = `${topbar()}<div class="panel center"><h2>${rw.next ? "L'Anachronisme est vaincu !" : 'Victoire'}</h2><p>+${rw.gold} feuillets 📄</p>
    ${rw.next ? `<p><b>En route vers la ${esc(rw.next)}</b> (soigné de 25 % de tes PV). Les cartes de Géopolitique, Littérature, Musique et Beaux-arts peuvent maintenant être proposées.</p>` : ''}
    <p class="muted">Choisis une carte à ajouter à ton deck, ou passe.</p>
    <div class="choices">${rw.cards.map((id, i) => cardHtml({ id }, { onclick: `takeCard(${i})` })).join('')}</div>
    <button class="btn secondary" onclick="takeCard(-1)">Passer</button>
    ${M.insp > 0 && !rw.rerolled ? `<button class="btn secondary" onclick="rerollReward()">✨ Relancer (1 Inspiration, il t'en reste ${M.insp})</button>` : ''}
    ${ebaucheHint(rw.cards)}</div>`;
}
function ebaucheHint(ids) {
  const eb = ids.map(id => CARD[id]).filter(d => d.l && tierOf(d) === 0);
  if (!eb.length) return '';
  return `<p class="muted small">Les Ébauches sont plus faibles : réussis la leçon dans l'app pour obtenir la carte complète, et fais un sans-faute pour la carte dorée (25 % plus forte).</p>`;
}
function rerollReward() { if (M.insp < 1) return; M.insp--; const rw = R().reward; rw.cards = rollCards(3, false); rw.rerolled = true; save(); render(); }
function takeCard(i) { const r = R(); if (i >= 0) r.deck.push(mk(r.reward.cards[i])); r.reward = null; r.screen = 'map'; save(); render(); }

/* ---------- événements ---------- */
const EVENTS = [
  { id: 'etagere', t: 'Étagère effondrée', txt: 'Une étagère s\'est effondrée. Sous les décombres, un ouvrage rare dépasse.',
    opts: [['Dégager l\'ouvrage (perds 7 PV, choisis une carte rare)', 'ev_etagere'], ['Passer ton chemin', 'ev_leave']] },
  { id: 'biblio', t: 'Le Bibliothécaire', txt: 'Un vieux bibliothécaire t\'arrête : « Réponds juste, et je t\'aiderai. »',
    opts: [['Répondre à sa question', 'ev_biblio'], ['Décliner poliment', 'ev_leave']] },
  { id: 'palimp', t: 'Le grattoir', txt: 'Un grattoir de copiste traîne sur un pupitre : il permet d\'effacer une page pour la réécrire.',
    opts: [['Effacer une carte de ton deck (perds 4 PV)', 'ev_remove'], ['Passer ton chemin', 'ev_leave']] },
  { id: 'source', t: "Source d'encre", txt: 'Une vasque d\'encre pure, encore intacte malgré l\'Oubli.',
    opts: [['Y puiser des forces (soigne 15 PV)', 'ev_heal'], ['La conserver (+5 PV maximum)', 'ev_maxhp']] },
];
function startEvent() { const r = R(); r.event = pick(EVENTS).id; r.screen = 'event'; save(); render(); }
function viewEvent() {
  const r = R(), ev = EVENTS.find(e => e.id === r.event);
  $('app').innerHTML = `${topbar()}<div class="panel center narrow"><h2>${esc(ev.t)}</h2><p>${esc(ev.txt)}</p>
    ${ev.opts.map(([l, f]) => `<button class="btn ${f === 'ev_leave' ? 'secondary' : ''}" onclick="${f}()">${esc(l)}</button>`).join('<br>')}</div>`;
}
const toMap = () => { const r = R(); r.screen = 'map'; r.event = null; save(); render(); };
function ev_leave() { toMap(); }
function ev_heal() { const r = R(); r.hp = Math.min(r.maxHp, r.hp + 15); toMap(); }
function ev_maxhp() { const r = R(); r.maxHp += 5; r.hp += 5; toMap(); }
function ev_etagere() {
  const r = R(); r.hp = Math.max(1, r.hp - 7);
  const rares = shuffle(CARDS.filter(d => d.r === 'r').map(d => d.id)).sort((a, b) => tierOf(CARD[b]) - tierOf(CARD[a])).slice(0, 3);
  r.reward = { gold: 0, cards: shuffle(rares), rerolled: true }; r.screen = 'reward'; r.event = null; save(); render();
}
function ev_remove() { R().hp = Math.max(1, R().hp - 4); deckPicker('Effacer quelle carte ?', 'removeCard'); }
function removeCard(uid) { const r = R(); r.deck = r.deck.filter(c => c.uid !== uid); closeModal(); r.screen === 'shop' ? render() : toMap(); }
function ev_biblio() {
  const pool = revisionPool();
  if (!pool.length) { R().gold += 15; modal(`<p>« Tu n'as encore rien lu ? Tiens, quelques feuillets pour commencer. » (+15 📄)</p><button class="btn" onclick="closeModal();toMap()">Continuer</button>`, true); return; }
  const it = pick(pool), order = shuffle(it.q.choices.map((_, i) => i)); window._bib = it;
  modal(`<h3>Le Bibliothécaire</h3><p class="muted">Tirée de : <b>${esc(it.lesson)}</b></p><p class="q">${esc(it.q.q)}</p>
    ${order.map(k => `<button class="choice" onclick="bibAnswer(${k})">${esc(it.q.choices[k])}</button>`).join('')}<div id="revfb"></div>`, true);
}
function bibAnswer(k) {
  const it = window._bib, r = R(), ok = k === it.q.answer;
  document.querySelectorAll('.modal .choice').forEach(b => { b.disabled = true; if (b.textContent === it.q.choices[it.q.answer]) b.classList.add('right'); else if (b.textContent === it.q.choices[k]) b.classList.add('wrong'); });
  let gain = '';
  if (ok) { r.gold += 25; const cands = r.deck.filter(c => !c.up && CARD[c.id].r !== 'curse'); if (cands.length) { const c = pick(cands); c.up = true; gain = ` Il annote ta carte « ${CARD[c.id].n} » (améliorée).`; } }
  $('revfb').innerHTML = `<div class="feedback ${ok ? '' : 'ko'}"><b>${ok ? `Bravo : +25 feuillets.${esc(gain)}` : `Raté. La réponse : ${esc(it.q.choices[it.q.answer])}.`}</b>${it.q.explain ? `<p>${esc(it.q.explain)}</p>` : ''}</div>
    <button class="btn" onclick="closeModal();toMap()">Continuer</button>`;
  save();
}

/* ---------- bouquiniste ---------- */
function startShop() {
  const r = R();
  const ids = rollCards(5, true);
  r.shop = { items: ids.map(id => ({ id, price: (CARD[id].r === 'r' ? 70 : 45) + rnd(15), sold: false })), removed: false };
  r.screen = 'shop'; save(); render();
}
function viewShop() {
  const r = R(), s = r.shop;
  $('app').innerHTML = `${topbar()}<div class="panel center"><h2>📚 Le Bouquiniste</h2><p class="muted">Tu as ${r.gold} feuillets.</p>
    <div class="choices">${s.items.map((it, i) => it.sold ? '<div class="gcard sold">Vendu</div>' : cardHtml({ id: it.id }, { price: it.price, playable: r.gold >= it.price, onclick: `buy(${i})` })).join('')}</div>
    <button class="btn secondary" ${s.removed || r.gold < 60 ? 'disabled' : ''} onclick="shopRemove()">Effacer une carte (60 📄)</button>
    <button class="btn secondary" ${r.gold < 30 || r.hp >= r.maxHp ? 'disabled' : ''} onclick="shopHeal()">Soigner 15 PV (30 📄)</button>
    <button class="btn" onclick="toMap()">Repartir</button>${ebaucheHint(s.items.map(i => i.id))}</div>`;
}
function buy(i) { const r = R(), it = r.shop.items[i]; if (it.sold || r.gold < it.price) return; r.gold -= it.price; it.sold = true; r.deck.push(mk(it.id)); save(); render(); }
function shopRemove() { const r = R(); if (r.gold < 60) return; deckPicker('Effacer quelle carte ? (60 📄)', 'shopRemoveCard'); }
function shopRemoveCard(uid) { const r = R(); r.gold -= 60; r.shop.removed = true; removeCard(uid); }
function shopHeal() { const r = R(); if (r.gold < 30) return; r.gold -= 30; r.hp = Math.min(r.maxHp, r.hp + 15); save(); render(); }

/* ---------- salle de lecture ---------- */
function viewRepos() {
  const r = R(), heal = Math.ceil(r.maxHp * SI(r.siecle).rest);
  $('app').innerHTML = `${topbar()}<div class="panel center narrow"><h2>🕯️ Salle de lecture</h2><p>Un instant de calme entre les rayonnages.</p>
    <button class="btn" onclick="restHeal()">Se reposer (soigne ${heal} PV)</button><br>
    <button class="btn" onclick="deckPicker('Annoter quelle carte ? (elle devient plus forte)','upgradeCard', true)">Annoter une carte (l'améliorer)</button></div>`;
}
function restHeal() { const r = R(); r.hp = Math.min(r.maxHp, r.hp + Math.ceil(r.maxHp * SI(r.siecle).rest)); toMap(); }
function upgradeCard(uid) { const c = R().deck.find(x => x.uid === uid); if (c) c.up = true; closeModal(); toMap(); }

/* ---------- écrans divers ---------- */
function deckPicker(title, fn, onlyUp) {
  const deck = R().deck.filter(c => !onlyUp || (!c.up && CARD[c.id].r !== 'curse'));
  modal(`<h3>${esc(title)}</h3><div class="grid">${deck.map(c => cardHtml(c, { small: 1, onclick: `${fn}(${c.uid})` })).join('')}</div>
    <button class="btn secondary" onclick="closeModal()">Annuler</button>`, true);
}
function showDeck() {
  const d = [...R().deck].sort((a, b) => (CARD[a.id].y ?? 1e9) - (CARD[b.id].y ?? 1e9));
  modal(`<h3>Ton deck (${d.length} cartes)</h3><div class="grid">${d.map(c => cardHtml(c, { small: 1 })).join('')}</div>`);
}
function modal(html, locked) {
  closeModal();
  const m = document.createElement('div'); m.className = 'overlay'; m.id = 'overlay';
  m.innerHTML = `<div class="modal">${locked ? '' : '<button class="x" onclick="closeModal()">✕</button>'}${html}</div>`;
  if (!locked) m.onclick = e => { if (e.target === m) closeModal(); };
  document.body.appendChild(m);
}
function closeModal() { $('overlay')?.remove(); }
function topbar() {
  const r = R();
  return `<div class="topbar"><b class="logo">Les Gardiens de la Mémoire</b>
    <span>❤️ ${r.hp}/${r.maxHp}</span><span>📄 ${r.gold}</span><span>Siècle ${r.siecle}</span><span>✨ ${M.insp}</span>
    ${r.herOff ? `<span class="off-her" title="Siècle 8 et plus : cet Héritage est éteint pour la partie">${HERITAGES[r.herOff].em}̸</span>` : ''}
    ${r.her.length ? `<span title="${r.her.map(h => HERITAGES[h].n + ' : ' + HERITAGES[h].txt).join('\n')}">${r.her.map(h => HERITAGES[h].em).join('')}</span>` : ''}
    <button class="link" onclick="showDeck()">Deck (${r.deck.length})</button>
    <button class="link" onclick="showHelp()">Règles</button>
    <button class="link" onclick="if(confirmQuit())giveUp()">Abandonner</button></div>`;
}
function confirmQuit() { return window.confirm('Abandonner cette partie ?'); }
function showHelp() {
  modal(`<h3>Règles des Gardiens de la Mémoire</h3>
  <h4>Le but</h4>
  <p>Traverser la Salle des Annales de gauche à droite, puis vaincre son boss, l'Anachronisme. À partir du Siècle 6, une deuxième salle suit : la Galerie des Œuvres, gardée par le Grand Silence (tu y arrives soigné de 25 %). Si tes PV tombent à 0, la partie est perdue et tout recommence (sauf ce que tu as débloqué grâce aux quiz). Tes PV ne remontent pas tout seuls entre deux combats.</p>
  <h4>La carte de la salle</h4>
  <p>⚔️ <b>Combat</b> : un ou plusieurs ennemis ; une victoire rapporte des feuillets 📄 et le choix d'une carte parmi trois (tu peux passer). 💀 <b>Élite</b> : ennemi bien plus dur, meilleure récompense (plus de feuillets, plus de cartes rares). ❓ <b>Événement</b> : une rencontre avec un choix. 📚 <b>Bouquiniste</b> : acheter des cartes, effacer une carte de ton deck, se soigner, avec tes feuillets. 🕯️ <b>Salle de lecture</b> : te soigner de 30 % de tes PV max, ou annoter une carte. ⌛ <b>Boss</b>.</p>
  <h4>Un tour de combat</h4>
  <p>Au début de ton tour, tu as <b>3 Encre</b> et tu pioches <b>5 cartes</b>. Chaque carte coûte le nombre d'Encre indiqué dans la goutte, en haut à gauche. Clique une carte (ou tape 1 à 9) pour la jouer. Quand tu as fini, « Fin du tour » (Espace) : les cartes restantes vont à la défausse, puis les ennemis agissent. Quand la pioche est vide, la défausse est mélangée pour former une nouvelle pioche.</p>
  <p><b>Armure</b> 🛡️ : elle absorbe les dégâts avant tes PV. Elle disparaît au début de ton tour suivant. Les ennemis ont aussi de l'armure.</p>
  <p><b>Cible</b> : clique un ennemi (ou Tab) pour le viser. Les cartes « à tous » touchent tous les ennemis.</p>
  <p><b>Intention</b> : au-dessus de chaque ennemi s'affiche ce qu'il fera à la fin de ton tour : 🗡️ attaque (dégâts déjà calculés, ×2 = deux coups), 🛡️ armure, 💪 il gagne de l'Élan, et les effets spéciaux ci-dessous. Passe la souris dessus pour le détail.</p>
  <h4>La Frise (le cœur du jeu)</h4>
  <p>Les cartes d'Histoire sont datées. Chaque carte datée que tu joues se pose sur la Frise de ce tour, et sa date s'y affiche. Si chaque carte est <b>plus récente</b> que la précédente, la chaîne monte et multiplie <b>les dégâts et l'armure</b> de la carte jouée : 1re carte ×1, 2e ×1,5, 3e ×2, 4e et suivantes ×3. Une carte <b>plus ancienne</b> que la précédente casse la chaîne : elle repart à ×1. Une carte de <b>même date</b> ne fait ni monter ni casser la chaîne. La Frise se vide à chaque nouveau tour.</p>
  <p><b>Les dates ne sont jamais affichées sur les cartes</b> en main, au deck ou à la boutique : à toi de t'en souvenir. Elles se révèlent sur la Frise quand tu joues la carte.</p>
  <p><b>Hors du temps</b> : quelques cartes d'Histoire n'ont pas de date (une idée, un rite). Elles se posent sur la Frise sans compter ni casser la chaîne, et ne sont pas multipliées. Les cartes de base (Plume, Reliure…) ne vont pas sur la Frise.</p>
  <h4>Les autres sections (deuxième salle)</h4>
  <p>Dans la Galerie des Œuvres, on te propose aussi des cartes des autres sections (une par leçon). Chaque section a sa couleur et sa mécanique :</p>
  <ul><li><b>Géopolitique</b> (bleu) : des événements de 1914 à nos jours, datés : ils vont sur la Frise comme l'Histoire et prolongent la chaîne après 1914.</li>
  <li><b>Littérature</b> (vert), <b>Chapitre</b> : chaque carte de Littérature jouée ajoute un chapitre (le compteur dure tout le combat). La 3ᵉ déclenche le <b>Dénouement</b> : ses dégâts, son armure, ses états et sa pioche sont doublés, puis le compte repart à zéro.</li>
  <li><b>Musique</b> (violet), <b>Crescendo</b> : la carte gagne +2 dégâts par coup et +2 armure pour chaque carte déjà jouée ce tour. Joue-la en dernier.</li>
  <li><b>Beaux-arts</b> (ocre), <b>Chef-d'œuvre</b> : la carte suivante jouée ce tour a ses dégâts et son armure ×1,5.</li></ul>
  <p>Ces trois sections sont hors du temps : elles ne comptent pas sur la Frise et ne la cassent pas.</p>
  <h4>Les effets spéciaux des ennemis</h4>
  <p>🔄 <b>Inversion</b> (l'Anachronisme) : pendant ton tour suivant, la Frise se lit à l'envers. Il faut jouer du plus <b>récent</b> au plus <b>ancien</b> pour faire monter la chaîne ; jouer dans l'ordre habituel la casse. La Frise devient violette tant que l'inversion dure.</p>
  <p>✂️ <b>Réécriture</b> (le Révisionniste) : pendant ton tour suivant, le multiplicateur de la Frise ne dépasse pas ×1,5.</p>
  <p>💸 <b>Critique</b> (la Critique acerbe) : la première carte de ton tour suivant coûte 1 Encre de plus.</p>
  <p>⛔ <b>Censure</b> (le Censeur, le Grand Silence) : au tour suivant, les cartes d'une de tes sections, tirée au hasard, ne peuvent pas être jouées.</p>
  <p>🤫 <b>Silence</b> (le Grand Silence) : au tour suivant, tu ne peux jouer que 3 cartes (2 au Siècle 9 et plus).</p>
  <p>🔥 <b>Autodafé</b> (l'Iconoclaste) : des cartes de ta défausse sont brûlées pour le reste du combat.</p>
  <p>🛡️ <b>Carapace</b> (Siècle 7 et plus) : les élites gagnent 4 armure à chaque tour.</p>
  <p>✖️ <b>Rature</b> : l'ennemi glisse des cartes Rature dans ta défausse. Une Rature ne se joue pas : elle prend une place dans ta main quand tu la pioches, jusqu'à la fin du combat. Les Ratures disparaissent après le combat. Au Siècle 3 et plus, tu commences avec une Rature dans ton deck (efface-la chez le Bouquiniste ou avec le grattoir).</p>
  <h4>Les états</h4>
  <p>🌫️ <b>Affaibli</b> : inflige 25 % de dégâts en moins. 💢 <b>Ébranlé</b> : subit 50 % de dégâts en plus. 💪 <b>Élan</b> : ajoute ce nombre aux dégâts de chaque coup, jusqu'à la fin du combat. Le chiffre d'Affaibli et d'Ébranlé est un nombre de tours : il baisse de 1 à la fin de chaque tour de celui qui le porte.</p>
  <h4>Les mots sur les cartes</h4>
  <p><b>Pioche N</b> : tu tires N cartes. <b>+N Encre</b> : utilisable tout de suite. <b>Encre au prochain tour</b> : s'ajoute aux 3 Encre du tour suivant. <b>Soigne N</b> : rend des PV. <b>Tu perds N PV</b> : ignore ton armure. <b>Chaîne ≥ N</b> : bonus si la carte arrive à ce rang de la Frise ou plus loin. <b>Épuisée</b> : après usage, la carte est retirée jusqu'à la fin du combat. <b>Annotée (+)</b> : carte améliorée à la Salle de lecture ou par le Bibliothécaire (environ 30 % plus forte).</p>
  <h4>Ce que tes quiz t'apportent</h4>
  <p><b>Leçon pas faite</b> : sa carte n'existe qu'en <b>Ébauche</b> (bordure en pointillés, 30 % plus faible, rarement proposée). <b>Leçon réussie</b> : la carte complète, proposée bien plus souvent. <b>Sans-faute</b> ⭐ : la carte <b>dorée</b>, 25 % plus forte.</p>
  <p><b>Héritages</b> 👑 : une couronne (toutes les leçons d'un thème d'Histoire en sans-faute) donne un pouvoir permanent, actif à chaque partie :</p>
  <ul>${Object.values(HERITAGES).map(h => `<li>${h.em} <b>${esc(h.n)}</b> : ${esc(h.txt)}</li>`).join('')}</ul>
  <p><b>Inspirations</b> ✨ : chaque défi du jour réussi (4/5) dans l'app t'en donne une, 3 au plus. Une Inspiration sert à relancer les trois cartes proposées après un combat, ou à revenir d'une défaite avec 30 % de tes PV.</p>
  <p><b>Révision</b> 📖 : une fois par combat, le bouton Révision te pose une question tirée de tes leçons réussies (toutes sections). <b>Bonne réponse : +1 Encre tout de suite et tu pioches 1 carte.</b> Mauvaise réponse : rien, mais la bonne réponse et son explication s'affichent. Le Bibliothécaire (événement) pose aussi une question : bonne réponse = 25 feuillets et une carte annotée.</p>
  <h4>Les Siècles (difficulté)</h4>
  <p>Gagner au Siècle le plus haut débloque le suivant, jusqu'au Siècle 10. Les effets s'additionnent :</p>
  <ul>${SIECLE_TXT.map(([n, t]) => `<li><b>Siècle ${n}${n === 1 ? ' et plus' : ''}</b> : ${esc(t)}</li>`).join('')}</ul>`);
}
function viewEnd(win) {
  const r = R();
  $('app').innerHTML = `<div class="panel center narrow end"><h1>${win ? '⌛ L\'Anachronisme est vaincu' : 'L\'Oubli t\'a rattrapé'}</h1>
    <p>${win ? `La mémoire du monde est sauvée, pour cette fois. ${r.siecle === M.maxSiecle - 1 ? `Le Siècle ${M.maxSiecle} est débloqué.` : ''}` : `Tu es tombé au ${r.floor}ᵉ lieu de la salle.`}</p>
    ${!win && M.insp > 0 ? `<button class="btn" onclick="revive()">✨ Utiliser une Inspiration (revenir avec 30 % de PV)</button><br>` : ''}
    <button class="btn ${!win && M.insp > 0 ? 'secondary' : ''}" onclick="giveUp()">Retour à l'accueil</button></div>`;
}
function viewHome() {
  Q = readQuiz(); syncInspirations();
  const her = heritages();
  const sie = [...Array(M.maxSiecle + 1).keys()];
  $('app').innerHTML = `<div class="home">
    <h1>Les Gardiens de la Mémoire</h1>
    <p class="tagline">L'Oubli ronge les archives du monde. Défends la Salle des Annales avec ce que tu sais.</p>
    ${M.run ? `<div class="panel"><h2>Partie en cours</h2><p>Siècle ${M.run.siecle} · ${M.run.hp}/${M.run.maxHp} PV · ${M.run.deck.length} cartes</p>
      <button class="btn" onclick="resume()">Reprendre</button> <button class="btn secondary" onclick="if(confirmQuit())giveUp()">Abandonner</button></div>`
    : `<div class="panel"><h2>Nouvelle partie</h2><p class="muted">Les Siècles rendent le jeu plus dur. Gagne au Siècle le plus haut pour débloquer le suivant.</p>
      ${sie.map(s => `<button class="btn ${s === M.maxSiecle ? '' : 'secondary'}" onclick="newRun(${s})">Siècle ${s}</button>`).join(' ')}
      <details class="siecles"><summary>Ce que change chaque Siècle</summary><ul>${SIECLE_TXT.map(([n, t]) => `<li class="${n <= M.maxSiecle ? '' : 'muted'}"><b>Siècle ${n}${n === 1 ? ' et plus' : ''}</b> : ${esc(t)}</li>`).join('')}</ul></details></div>`}
    <div class="panel"><h2>Ce que tes quiz t'apportent</h2>
      <p>🃏 Cartes complètes (leçon réussie), dorées (sans-faute) et total par section ; les autres restent des Ébauches :</p>
      <ul class="secstats">${['hist', 'geo', 'lit', 'mus', 'art'].map(k => { const all = CARDS.filter(d => d.l && secOf(d) === k);
        return `<li><span class="dot" style="background:${SECTIONS[k].col}"></span>${SECTIONS[k].n} : <b>${all.filter(d => tierOf(d) >= 1).length}</b> · ⭐ ${all.filter(d => tierOf(d) === 2).length} / ${all.length}</li>`; }).join('')}</ul>
      <p class="muted small">Les cartes de Géopolitique, Littérature, Musique et Beaux-arts apparaissent dans la deuxième salle (Siècle 6 et plus).</p>
      <p>👑 Héritages : ${her.length ? her.map(h => `<b>${HERITAGES[h].em} ${HERITAGES[h].n}</b> (${HERITAGES[h].txt})`).join(', ') : 'aucun pour l\'instant. Fais un sans-faute à toutes les leçons d\'un thème d\'Histoire pour en gagner un.'}</p>
      <p>✨ Inspirations : <b>${M.insp}</b> / 3 (une par défi du jour réussi).</p>
      <p>📖 Révision en combat : ${revisionPool().length ? `<b>${revisionPool().length}</b> questions disponibles.` : CONTENT ? 'réussis des leçons pour la débloquer.' : 'chargement…'}</p>
      <p class="muted"><a href="../">Retour à l'app de quiz</a></p></div>
    <div class="panel"><p class="muted">Parties : ${M.runs} · victoires : ${M.wins}${M.wins ? ` · meilleur Siècle gagné : ${M.best}` : ''}</p>
      <button class="btn secondary" onclick="showHelp()">Règles</button></div></div>`;
}
let inRun = false; // l'accueil s'affiche au chargement ; « Reprendre » ou « Nouvelle partie » ouvre la partie
function resume() { inRun = true; render(); }
function render() {
  const r = M.run;
  if (!r || !inRun) return viewHome();
  switch (r.screen) {
    case 'map': return viewMap();
    case 'combat': return viewCombat();
    case 'reward': return viewReward();
    case 'event': return viewEvent();
    case 'shop': return viewShop();
    case 'repos': return viewRepos();
    case 'victory': return viewEnd(true);
    case 'defeat': return viewEnd(false);
  }
}

document.addEventListener('keydown', ev => {
  if ($('overlay')) { if (ev.key === 'Escape') closeModal(); return; }
  const r = M.run; if (!r || !inRun || r.screen !== 'combat') return;
  if (ev.key === ' ') { ev.preventDefault(); endTurn(); }
  else if (/^[1-9]$/.test(ev.key)) playCard(+ev.key - 1);
  else if (ev.key === 'Tab') { ev.preventDefault(); const c = r.combat, n = c.enemies.length;
    for (let k = 1; k <= n; k++) { const j = (c.target + k) % n; if (c.enemies[j].hp > 0) { c.target = j; break; } } render(); }
});
window.addEventListener('storage', e => { if (e.key === QUIZ_KEY) { Q = readQuiz(); render(); } });
if (M.run) { const c = M.run.combat, all = M.run.deck.concat(c ? [...c.draw, ...c.hand, ...c.discard, ...c.exhaust] : []);
  uidSeq = Math.max(1, ...all.map(x => x.uid + 1)); }
render();
