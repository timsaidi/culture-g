'use strict';
/* Culture G — bêta. Aucune dépendance, aucun serveur : le contenu est dans data/content.json,
   la progression dans le localStorage du navigateur. */

const STORE_KEY = 'cg-state-v1';
// Rangs calibrés sur le contenu (environ 8 600 pts au total fin 2026). Seuils fixes : un rang acquis
// ne se perd jamais, même quand du contenu est ajouté. Chaque rang débloque une couleur de bandeau.
const RANKS = [
  { min: 0,    name: 'Curieux',          color: '#1f2a44', colorName: 'Bleu nuit' },
  { min: 100,  name: 'Apprenti',         color: '#3d6b5c', colorName: 'Sauge' },
  { min: 250,  name: 'Initié',           color: '#3e5f80', colorName: 'Ardoise' },
  { min: 500,  name: 'Amateur éclairé',  color: '#6a4f75', colorName: 'Prune' },
  { min: 900,  name: 'Lettré',           color: '#8a5a44', colorName: 'Terre cuite' },
  { min: 1500, name: 'Érudit',           color: '#2f6670', colorName: 'Pétrole' },
  { min: 2300, name: 'Savant',           color: '#5d6a3a', colorName: 'Olive' },
  { min: 3300, name: 'Humaniste',        color: '#7a4452', colorName: 'Bordeaux doux' },
  { min: 4600, name: 'Encyclopédiste',   color: '#4d5a7a', colorName: 'Lavande grise' },
  { min: 6200, name: 'Sage',             color: '#3f4a52', colorName: 'Graphite' },
  { min: 8000, name: 'Incollable',       color: '#8a6d2f', colorName: 'Bronze' },
];

let content = null;
let state = loadState();
let quiz = null; // quiz en cours (en mémoire seulement)

const $app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- état ---------- */
function loadState() {
  try { return Object.assign({ points: 0, lessons: {}, locks: {} }, JSON.parse(localStorage.getItem(STORE_KEY))); }
  catch { return { points: 0, lessons: {}, locks: {} }; }
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

function rankOf(points) {
  let i = 0;
  RANKS.forEach((r, k) => { if (points >= r.min) i = k; });
  return { current: RANKS[i], next: RANKS[i + 1] || null };
}

/* ---------- index du contenu ---------- */
const idx = { theme: {}, lesson: {}, themeOfLesson: {}, chapterOfTheme: {} };
function indexContent() {
  for (const ch of content.chapters) for (const th of ch.themes) {
    idx.theme[th.id] = th; idx.chapterOfTheme[th.id] = ch;
    for (const le of th.lessons) { idx.lesson[le.id] = le; idx.themeOfLesson[le.id] = th; }
  }
}
const lessonPassed = id => !!state.lessons[id]?.passed;
const themeDone = th => th.lessons.every(l => lessonPassed(l.id));
const lockRemaining = id => Math.max(0, (state.locks[id] || 0) - Date.now());

/* ---------- utilitaires ---------- */
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function norm(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ').replace(/\b(le|la|les|l|de|du|des|d|un|une)\b/g, ' ').replace(/\s+/g, ' ').trim();
}
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function textMatches(input, accepted) {
  const x = norm(input);
  if (!x) return false;
  return accepted.some(a => { const y = norm(a); const tol = y.length >= 9 ? 2 : y.length >= 5 ? 1 : 0; return lev(x, y) <= tol; });
}
function fmtDelay(ms) { const m = Math.ceil(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; }

/* ---------- rendu ---------- */
function renderRank() {
  const { current } = rankOf(state.points);
  document.getElementById('rank-badge').innerHTML = `<b>${esc(current.name)}</b><br>${state.points} pts`;
}

function viewHome() {
  const { current, next } = rankOf(state.points);
  const pct = next ? Math.round(100 * (state.points - current.min) / (next.min - current.min)) : 100;
  let h = `<div class="card"><div class="muted">Ton rang</div><div class="big">${esc(current.name)}</div>
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="muted">${next ? `${next.min - state.points} pts avant <b>${esc(next.name)}</b>` : 'Rang maximal atteint'}</div>
    <button class="btn secondary" onclick="go('#/collection')">Ma collection et couleurs</button></div>`;
  h += pathCard();
  h += `<h2>Les sections</h2><div class="sections">`;
  for (const ch of content.chapters) {
    if (!ch.themes.length) continue; // section sans pack pour l'instant
    const done = ch.themes.filter(themeDone).length;
    h += `<button class="section-tile" onclick="go('#/section/${ch.id}')"><span class="emoji">${ch.emoji || '📘'}</span>
      <b>${esc(ch.title)}</b><small>${ch.themes.length} thèmes · ${done} acquis</small></button>`;
  }
  $app.innerHTML = h + '</div>';
}
function themeTile(th) {
  const n = th.lessons.filter(l => lessonPassed(l.id)).length;
  return `<button class="tile" onclick="go('#/theme/${th.id}')"><span>${th.emoji || ''} <b>${esc(th.title)}</b>
    <small>${n}/${th.lessons.length} leçons</small></span>
    <span class="tag ${themeDone(th) ? 'done' : ''}">${themeDone(th) ? 'Acquis' : themePoints(th) + ' pts'}</span></button>`;
}
function viewSection(id) {
  const ch = content.chapters.find(c => c.id === id); if (!ch) return go('#/');
  let h = `<p class="muted"><a href="#/">Accueil</a></p><h1>${ch.emoji || ''} ${esc(ch.title)}</h1>`;
  if (ch.description) h += `<p>${esc(ch.description)}</p>`;
  // Les thèmes sont regroupés en sous-sections (champ « group »), dans l'ordre d'apparition.
  const groups = [];
  for (const th of ch.themes) {
    const g = th.group || '';
    let e = groups.find(x => x.name === g); if (!e) groups.push(e = { name: g, themes: [] });
    e.themes.push(th);
  }
  for (const g of groups) { if (g.name) h += `<h2>${esc(g.name)}</h2>`; h += g.themes.map(themeTile).join(''); }
  $app.innerHTML = h;
  window.scrollTo(0, 0);
}
/* ---------- parcours : une leçon choisie pour toi ---------- */
// On prend la première leçon non réussie de chaque thème (l'ordre interne d'un thème est respecté),
// hors leçons en attente. On privilégie les thèmes déjà commencés (pour décrocher leur bonus), sinon au hasard.
function suggestLesson(exclude) {
  const cands = [];
  for (const ch of content.chapters) for (const th of ch.themes) {
    const le = th.lessons.find(l => !lessonPassed(l.id));
    if (le && !lockRemaining(le.id) && le.id !== exclude) cands.push({ le, started: th.lessons.some(l => lessonPassed(l.id)) });
  }
  if (!cands.length) return null;
  const started = cands.filter(c => c.started);
  const pool = started.length && Math.random() < 0.6 ? started : cands;
  return pool[Math.floor(Math.random() * pool.length)].le;
}
function currentSuggestion() {
  const id = state.suggest;
  if (id && idx.lesson[id] && !lessonPassed(id) && !lockRemaining(id)) return idx.lesson[id];
  const le = suggestLesson(); state.suggest = le?.id; saveState(); return le;
}
function startPath() { const le = currentSuggestion(); if (le) go('#/lesson/' + le.id); }
function rerollPath() { const le = suggestLesson(state.suggest); if (le) { state.suggest = le.id; saveState(); } viewHome(); }
function pathCard() {
  const le = currentSuggestion();
  if (!le) return `<div class="card path"><b>Parcours</b><p class="muted">Aucune leçon disponible pour l'instant : tout est réussi ou en attente.</p></div>`;
  const th = idx.themeOfLesson[le.id], ch = idx.chapterOfTheme[th.id];
  return `<div class="card path"><div class="muted">🧭 Mon parcours : la leçon suivante</div>
    <div class="path-title">${esc(le.title)}</div><div class="muted">${ch.emoji || ''} ${esc(ch.title)} · ${esc(th.title)}</div>
    <button class="btn" onclick="startPath()">C'est parti</button>
    <button class="btn secondary" onclick="rerollPath()">Une autre</button></div>`;
}
const themePoints = th => th.lessons.reduce((s, l) => s + l.points, 0) + (th.bonus || 0);

function viewTheme(id) {
  const th = idx.theme[id]; if (!th) return go('#/');
  let h = `<p class="muted"><a href="#/section/${idx.chapterOfTheme[id].id}">${esc(idx.chapterOfTheme[id].title)}</a>${th.group ? ' · ' + esc(th.group) : ''}</p><h1>${th.emoji || ''} ${esc(th.title)}</h1>
    <p>${esc(th.description || '')}</p>`;
  th.lessons.forEach((l, i) => {
    const lock = lockRemaining(l.id);
    const tag = lessonPassed(l.id) ? '<span class="tag done">Réussie</span>'
      : lock ? `<span class="tag wait">Quiz dans ${fmtDelay(lock)}</span>` : `<span class="tag">${l.points} pts</span>`;
    h += `<button class="tile" onclick="go('#/lesson/${l.id}')"><span><small>Leçon ${i + 1}</small><b>${esc(l.title)}</b></span>${tag}</button>`;
  });
  if (th.bonus) h += `<p class="muted">Bonus de ${th.bonus} pts quand toutes les leçons sont réussies : le thème rejoint ta collection.</p>`;
  $app.innerHTML = h;
}

function viewLesson(id) {
  const le = idx.lesson[id]; if (!le) return go('#/');
  const th = idx.themeOfLesson[id];
  const lock = lockRemaining(id);
  const passed = lessonPassed(id);
  $app.innerHTML = `<p class="muted"><a href="#/theme/${th.id}">${esc(th.title)}</a></p><h1>${esc(le.title)}</h1>
    ${figure(le.images?.[0])}
    <article class="lesson">${le.html}</article>
    ${(le.images || []).slice(1).map(figure).join('')}
    ${le.sources?.length ? `<p class="muted">Sources : ${le.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ')}</p>` : ''}
    <div class="card"><b>Quiz : ${le.pick} questions</b>, une seule réponse par question.
      Il faut ${passMark(le)}/${le.pick} pour réussir${passed ? ' (déjà réussie : tu peux t\'entraîner, sans points)' : ` et gagner ${le.points} pts`}.
      ${lock && !passed ? `<p>Prochain essai possible dans ${fmtDelay(lock)}. Relis la leçon en attendant.</p>` : ''}
      <br><button class="btn" ${lock && !passed ? 'disabled' : ''} onclick="startQuiz('${id}')">Commencer le quiz</button></div>`;
  window.scrollTo(0, 0);
}
function figure(img) {
  if (!img) return '';
  return `<figure class="illus"><img src="${esc(img.src)}" alt="${esc(img.caption)}" loading="lazy" onerror="this.closest('figure').remove()">
    <figcaption>${esc(img.caption)} <a href="${esc(img.page)}" target="_blank" rel="noopener">${esc(img.credit)}</a></figcaption></figure>`;
}
const passMark = le => Math.ceil(le.pick * (content.settings.passRatio || 0.8));

/* ---------- quiz ---------- */
function startQuiz(id) {
  const le = idx.lesson[id];
  const practice = lessonPassed(id);
  if (!practice && lockRemaining(id)) return viewLesson(id);
  // Anti-triche : l'essai compte dès le début. Quitter ou recharger la page = essai raté.
  if (!practice) { state.locks[id] = Date.now() + content.settings.retryDelayMinutes * 60000; saveState(); }
  const qs = shuffle(le.questions).slice(0, le.pick).map(q => {
    const c = Object.assign({}, q);
    if (q.type === 'qcm') { c.order = shuffle(q.choices.map((_, i) => i)); }
    if (q.type === 'order') { c.current = shuffle(q.items.map((_, i) => i)); }
    return c;
  });
  quiz = { id, practice, qs, i: 0, score: 0, answered: false, picked: null };
  location.hash = `#/quiz/${id}`;
  viewQuiz();
}

function viewQuiz() {
  if (!quiz) return go('#/');
  const q = quiz.qs[quiz.i];
  let body = '';
  if (q.type === 'qcm') {
    body = q.order.map(k => `<button class="choice${k === quiz.picked ? ' picked' : ''}" data-k="${k}" onclick="pick(${k})">${esc(q.choices[k])}</button>`).join('');
  } else if (q.type === 'number') {
    body = `<input class="answer" id="ans" inputmode="numeric" autocomplete="off" placeholder="Un nombre${q.unit ? ' (' + esc(q.unit) + ')' : ''}">`;
  } else if (q.type === 'text') {
    body = `<input class="answer" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse">`;
  } else if (q.type === 'order') {
    body = `<p class="muted">${esc(q.hint || 'Du plus ancien (en haut) au plus récent (en bas).')}</p><div id="order">${orderHtml(q)}</div>`;
  }
  $app.innerHTML = `<p class="muted">${quiz.practice ? 'Entraînement · ' : ''}Question ${quiz.i + 1}/${quiz.qs.length}</p>
    <div class="card"><h3>${esc(q.q)}</h3>${body}<div id="fb"></div>
    <button class="btn" id="validate" onclick="validate()">Valider</button></div>`;
  const inp = document.getElementById('ans');
  if (inp) { inp.focus(); inp.addEventListener('keydown', e => { if (e.key === 'Enter') validate(); }); }
}
function orderHtml(q) {
  return q.current.map((k, pos) => `<div class="order-item"><span>${esc(q.items[k])}</span>
    <button aria-label="Monter" onclick="moveItem(${pos},-1)" ${pos === 0 || quiz.answered ? 'disabled' : ''}>↑</button>
    <button aria-label="Descendre" onclick="moveItem(${pos},1)" ${pos === q.current.length - 1 || quiz.answered ? 'disabled' : ''}>↓</button></div>`).join('');
}
function moveItem(pos, d) {
  const q = quiz.qs[quiz.i]; const a = q.current; const t = pos + d;
  if (t < 0 || t >= a.length || quiz.answered) return;
  [a[pos], a[t]] = [a[t], a[pos]];
  document.getElementById('order').innerHTML = orderHtml(q);
}
function pick(k) {
  if (quiz.answered) return;
  quiz.picked = k;
  document.querySelectorAll('.choice').forEach(b => b.classList.toggle('picked', +b.dataset.k === k));
}

function validate() {
  if (quiz.answered) return next();
  const q = quiz.qs[quiz.i];
  let ok = false, expected = '';
  if (q.type === 'qcm') {
    if (quiz.picked === null) return;
    ok = quiz.picked === q.answer;
    document.querySelectorAll('.choice').forEach(b => {
      const k = +b.dataset.k; b.disabled = true;
      if (k === q.answer) b.classList.add('right'); else if (k === quiz.picked) b.classList.add('wrong');
    });
  } else if (q.type === 'number') {
    const raw = document.getElementById('ans').value.replace(/\s/g, '').replace(',', '.');
    if (raw === '' || isNaN(+raw)) return;
    ok = Math.abs(+raw - q.answer) <= (q.tolerance || 0);
    expected = `${q.answer.toLocaleString('fr-FR')}${q.unit ? ' ' + q.unit : ''}`;
    document.getElementById('ans').disabled = true;
  } else if (q.type === 'text') {
    const v = document.getElementById('ans').value;
    if (!v.trim()) return;
    ok = textMatches(v, q.answers);
    expected = q.answers[0];
    document.getElementById('ans').disabled = true;
  } else if (q.type === 'order') {
    ok = q.current.every((k, i) => k === i);
    expected = q.items.join(' → ');
  }
  quiz.answered = true;
  if (ok) quiz.score++;
  if (q.type === 'order') document.getElementById('order').innerHTML = orderHtml(q);
  document.getElementById('fb').innerHTML = `<div class="feedback ${ok ? '' : 'ko'}">
    <b>${ok ? 'Bonne réponse !' : 'Raté.'}</b> ${!ok && expected ? `Réponse : <b>${esc(expected)}</b>. ` : ''}${esc(q.explain || '')}
    ${q.source ? `<br><small>Source : <a href="${esc(q.source.url)}" target="_blank" rel="noopener">${esc(q.source.label)}</a></small>` : ''}
    <br><small><a href="${reportUrl(q)}" target="_blank" rel="noopener">⚑ Signaler une erreur</a></small></div>`;
  document.getElementById('validate').textContent = quiz.i + 1 < quiz.qs.length ? 'Question suivante' : 'Voir le résultat';
}

// Ouvre un ticket GitHub prérempli (le joueur ajoute son commentaire et valide).
function reportUrl(q) {
  const good = q.type === 'qcm' ? q.choices[q.answer] : q.type === 'number' ? q.answer : q.type === 'text' ? q.answers[0] : q.items.join(' → ');
  const title = `Erreur : ${quiz.id} — ${q.q}`.slice(0, 120);
  const body = `Leçon : ${quiz.id}\nQuestion : ${q.q}\nRéponse attendue : ${good}\n\nCe qui ne va pas : `;
  return `https://github.com/timsaidi/culture-g/issues/new?labels=erreur&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

function next() {
  quiz.i++; quiz.answered = false; quiz.picked = null;
  if (quiz.i < quiz.qs.length) return viewQuiz();
  finishQuiz();
}

function finishQuiz() {
  const le = idx.lesson[quiz.id], th = idx.themeOfLesson[quiz.id];
  const need = passMark(le), passed = quiz.score >= need;
  let msg = '';
  if (quiz.practice) {
    msg = `Entraînement : ${quiz.score}/${quiz.qs.length}. Pas de points en jeu (leçon déjà réussie).`;
  } else if (passed) {
    const wasDone = themeDone(th);
    state.lessons[quiz.id] = { passed: true, at: new Date().toISOString(), score: quiz.score };
    delete state.locks[quiz.id];
    state.points += le.points;
    msg = `<div class="big">+${le.points} pts</div>Leçon réussie avec ${quiz.score}/${quiz.qs.length}.`;
    if (!wasDone && themeDone(th)) {
      state.points += th.bonus || 0;
      msg += `<p>🏆 Thème <b>${esc(th.title)}</b> terminé : il rejoint ta collection${th.bonus ? ` (+${th.bonus} pts bonus)` : ''} !</p>`;
    }
    saveState();
  } else {
    msg = `${quiz.score}/${quiz.qs.length} : il fallait ${need}. Relis la leçon ; prochain essai dans ${fmtDelay(lockRemaining(quiz.id))}.`;
  }
  const before = rankOf(state.points - (passed && !quiz.practice ? le.points : 0)).current.name;
  const after = rankOf(state.points).current.name;
  if (before !== after) msg += `<p>⭐ Nouveau rang : <b>${esc(after)}</b></p>`;
  quiz = null;
  renderRank();
  $app.innerHTML = `<div class="card"><h1>${passed ? 'Bravo' : 'Pas encore'}</h1>${msg}<br>
    ${passed ? `<button class="btn" onclick="state.suggest=null;startPath()">🧭 Leçon suivante du parcours</button>` : ''}
    <button class="btn ${passed ? 'secondary' : ''}" onclick="go('#/theme/${th.id}')">Retour au thème</button>
    <button class="btn secondary" onclick="go('#/lesson/${le.id}')">Relire la leçon</button></div>`;
}

/* ---------- collection & profil ---------- */
function viewCollection() {
  const all = content.chapters.flatMap(c => c.themes);
  const owned = all.filter(themeDone).length;
  let h = `<h1>Ma collection</h1><p class="muted">${owned}/${all.length} thèmes acquis · ${state.points} pts gagnés à vie</p><div class="collection">`;
  for (const th of all) h += `<div class="badge ${themeDone(th) ? 'owned' : ''}"><span class="emoji">${themeDone(th) ? th.emoji || '📘' : '🔒'}</span>${esc(th.title)}</div>`;
  h += `</div><h2>Les rangs</h2>`;
  h += `<p class="muted">Chaque rang débloque une couleur pour le bandeau. Touche une couleur débloquée pour l'appliquer.</p>`;
  const cur = localStorage.getItem('cg-color') || RANKS[0].color;
  for (const r of RANKS) {
    const ok = state.points >= r.min;
    h += `<button class="tile rank-tile ${cur === r.color ? 'chosen' : ''}" ${ok ? `onclick="setColor('${r.color}')"` : 'disabled'}>
      <span class="swatch" style="background:${ok ? r.color : 'var(--line)'}">${ok ? '' : '🔒'}</span>
      <span style="flex:1"><b>${esc(r.name)}</b><small>${esc(r.colorName)}${cur === r.color ? ' · couleur actuelle' : ''}</small></span>
      <span class="tag ${ok ? 'done' : ''}">${r.min} pts</span></button>`;
  }
  h += `<h2>Données</h2><p class="muted">Ta progression est gardée dans ce navigateur, sur cet appareil.</p>
    <button class="btn secondary" onclick="resetAll()">Tout effacer (bêta)</button>`;
  $app.innerHTML = h;
}
function resetAll() {
  if (prompt('Tape EFFACER pour remettre la progression à zéro') !== 'EFFACER') return;
  state = { points: 0, lessons: {}, locks: {} }; saveState(); localStorage.removeItem('cg-color'); applyColor(); renderRank(); go('#/');
}

/* ---------- routage ---------- */
function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
function route() {
  const [, view, id] = location.hash.split('/');
  if (view !== 'quiz') quiz = null; // quitter un quiz = essai consommé (le verrou est déjà posé)
  renderRank();
  if (view === 'section') return viewSection(id);
  if (view === 'theme') return viewTheme(id);
  if (view === 'lesson') return viewLesson(id);
  if (view === 'quiz') return quiz ? viewQuiz() : viewLesson(id);
  if (view === 'collection') return viewCollection();
  viewHome();
  window.scrollTo(0, 0);
}
document.getElementById('home-btn').onclick = () => go('#/');
// Thème clair par défaut, sombre au choix (mémorisé sur l'appareil).
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  document.getElementById('theme-btn').textContent = t === 'dark' ? '☀️' : '🌙';
  applyColor();
}
// Couleur du bandeau débloquée par les rangs (mémorisée sur l'appareil).
function applyColor() {
  const c = localStorage.getItem('cg-color') || RANKS[0].color;
  document.documentElement.style.setProperty('--navy', c);
  document.querySelector('meta[name=theme-color]').content = c;
}
function setColor(c) { localStorage.setItem('cg-color', c); applyColor(); viewCollection(); }
applyTheme(localStorage.getItem('cg-theme') || 'light');
document.getElementById('theme-btn').onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('cg-theme', t); applyTheme(t);
};
// Raccourcis clavier sur ordinateur : 1-4 pour choisir une réponse, Entrée pour valider.
document.addEventListener('keydown', e => {
  if (!quiz || e.target.tagName === 'INPUT') return;
  const q = quiz.qs[quiz.i];
  if (q.type === 'qcm' && /^[1-9]$/.test(e.key) && +e.key <= q.order.length) pick(q.order[+e.key - 1]);
  else if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); validate(); }
});
window.addEventListener('hashchange', route);

fetch('data/content.json', { cache: 'no-cache' })
  .then(r => r.json())
  .then(c => { content = c; indexContent(); route(); })
  .catch(e => { $app.innerHTML = `<div class="card">Impossible de charger le contenu : ${esc(e.message)}</div>`; });

if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
