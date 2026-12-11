'use strict';
/* Mémoire interdite — les niveaux de la Geôle de l'Oubli.
   Légende des cartes :
   #  mur          k  étagère d'archives (mur)   o  pilier       T  torche murale (mur)
   .  sol          P  départ                      L  lanterne (point de repos)
   S  stèle du Souvenir (question)                ?  inscription (texte de lore / tutoriel)
   X  sortie       D  grille qui se ferme derrière toi dans l'arène du boss
   r  rongeur      g  geôlier    c  censeur    e  effaceur    G  geôlier-gardien (scelle la sortie)    i  inquisiteur (élite)    B  le Grand Effaceur
   Région nature : t arbre   w eau   , chemin de terre   f fleurs   y champ de blé   m maison (toit)
   h limier   a arpenteur   b brûleur   p épouvantail   K garde-chasse (scelle la sortie)   V le Grand Veneur
   (espace) : vide hors de la carte. Les lignes trop courtes sont complétées avec le bord de la région. */

const LEVELS = [
  {
    rooms: [[14, 1, 27, 4], [17, 8, 23, 10], [4, 14, 19, 17]], // salles qui se ferment tant que leurs ennemis vivent
    name: 'Les Cachots', region: 'geole',
    sub: 'Niveau 1 · La Geôle de l\'Oubli',
    intro: "Tu te réveilles dans une cellule. Ton crime : avoir gardé un livre d'histoire. Le Régime du Présent Éternel interdit de se souvenir. Tes chaînes ont cédé pendant la nuit.",
    dark: 0.9,
    map: [
      '##T#######T###########T######',
      '#....#.......#..............#',
      '#.P..?.......#....r.....r...#',
      '#....#...?...#..............#',
      '######.......####.......r...#',
      '     ###.#####  ####.########',
      '       #.#         #.#       ',
      '  ######.######  ###.#####   ',
      '  #.......?...#  #.......#   ',
      '  #...........####.?.g...#   ',
      '  #...L.............S....#   ',
      '  ########.###############   ',
      '         #.#                 ',
      '   #######.######T####       ',
      '   #...........?.....#       ',
      '   #..c...o.....o....#       ',
      '   #.........e.......#       ',
      '   #.....G...........#       ',
      '   ##########.########       ',
      '            #X#              ',
      '            ###              ',
    ],
    notes: [
      "Gravé dans la pierre : « Ils m'ont pris mes livres, pas ma mémoire. »  ·  ZQSD (ou WASD) pour avancer, la souris pour viser.",
      "Clic gauche : frapper (on peut enchaîner). Espace : roulade, tu es intouchable pendant qu'elle dure. Frapper et rouler coûtent de l'endurance (barre verte).",
      "Une lanterne d'archiviste. Appuie sur F pour t'y reposer : PV et fioles restaurés, et tu changes d'arme ou de pouvoir. Mais tous les gardiens reviennent à leur poste.",
      "R : boire une fiole d'encre (soigne beaucoup, mais tu ralentis le temps de boire). Les stèles du Souvenir (F) posent une question : bonne réponse = fioles remplies et une fiole en plus.",
      "Plus loin, les gardiens de la Geôle. Un geôlier frappe lentement mais fort : attends son coup, roule, puis punis-le. Les rongeurs, eux, attaquent en meute.",
    ],
  },
  {
    rooms: [[9, 1, 23, 6], [25, 1, 29, 5], [1, 10, 29, 12], [18, 16, 27, 18]], // salles qui se ferment tant que leurs ennemis vivent
    name: 'Les Archives calcinées', region: 'geole',
    sub: 'Niveau 2 · La Geôle de l\'Oubli',
    intro: "Ici, le Régime a brûlé des siècles de registres. Les Censeurs veillent sur les cendres et lancent leur encre noire sur quiconque ose fouiller.",
    dark: 0.92,
    map: [
      '###T########T##########T#######',
      '#.......#.....k.k.k.....#.....#',
      '#..P....#..r..........r.#..S..#',
      '#.......#....k.k.k.k....#.....#',
      '#...?...+......c........+..c..#',
      '#.......#..k.k.k.k.k....#.....#',
      '####.####.......r.......###.###',
      '   #.#  ####.#######.####  #.# ',
      '   #.#     #.#     #.#     #.# ',
      '####.#######.#######.#######.##',
      '#....k..k..........k.....k....#',
      '#.L..........g.?......c.......#',
      '#....k..k.....r....k.....k....#',
      '##########.##########.#########',
      '        #...#       #.#        ',
      '        #.S.#    ####.#######  ',
      '        #...#    #..........#  ',
      '        #####    #.e..o..e..#  ',
      '                 #....G.....#  ',
      '                 #####X######  ',
      '                     ###       ',
    ],
    notes: [
      "Un registre à demi brûlé : « …an 1789… le peuple prit la Bastille… » La suite est illisible. Les Censeurs tirent de loin : rapproche-toi, ou esquive leurs salves au dernier moment.",
      "Sur un mur, à la craie : « Chaque thème que tu termines là-haut, dans tes leçons, forge une arme ou éveille un pouvoir. Plus tu en sais, plus ils frappent fort. »",
    ],
  },
  {
    rooms: [[7, 1, 21, 5], [1, 9, 23, 11], [8, 15, 17, 19]], // salles qui se ferment tant que leurs ennemis vivent
    name: 'La Crypte des Noms effacés', region: 'geole',
    sub: 'Niveau 3 · La Geôle de l\'Oubli',
    intro: "Sous la prison, une crypte où l'on a gratté chaque nom, chaque date. Les Effaceurs y glissent sans bruit. On murmure qu'un Inquisiteur garde le passage vers le Tribunal.",
    dark: 0.94,
    map: [
      '#####T#########T#########',
      '#.....#...............#.#',
      '#..P..#..o.....o..e...#.#',
      '#.....+...............+.#',
      '#..?..#..o..e..o......#.#',
      '###.###...............#.#',
      '  #.#  ######.#########.#',
      '  #.#       #.#       #.#',
      '###.#########.#########.#',
      '#.......................#',
      '#..L....r.r......S......#',
      '#.......................#',
      '####.##############.#####',
      '   #.#            #.#    ',
      '   #.#    ####T####.#    ',
      '   #.######.......#.#    ',
      '   #.......e.o.o..+.#    ',
      '   #......?.......#.#    ',
      '   #####...o.i.o..#.#    ',
      '       #.........c#.#    ',
      '       ####X#######.#    ',
      '          ###     ###    ',
    ],
    notes: [
      "Des centaines de noms grattés au couteau. Un seul a survécu, en bas : « Hypatie ». Les Effaceurs foncent en ligne droite après avoir pris leur élan : roule de côté.",
      "Un Inquisiteur ne recule devant rien et ne bronche pas quand tu le frappes. Observe ses gestes avant de t'engager.",
    ],
  },
  {
    name: 'Le Tribunal de l\'Oubli', region: 'geole',
    sub: 'Niveau 4 · Le boss de la Geôle',
    intro: "Au cœur de la Geôle siège le Grand Effaceur, juge suprême du Présent Éternel. C'est lui qui t'a condamné. Il veut effacer jusqu'à ton dernier souvenir.",
    dark: 0.88,
    boss: true,
    map: [
      '        ####T####T####        ',
      '      ###............###      ',
      '    ###................###    ',
      '   ##....................##   ',
      '  ##......o........o......##  ',
      '  #........................#  ',
      '  #............B...........#  ',
      '  #........................#  ',
      '  #........................#  ',
      '  ##......o........o......##  ',
      '   ##....................##   ',
      '    ###................###    ',
      '      #######DDD#######       ',
      '            #...#             ',
      '            #...#             ',
      '        #####...#####         ',
      '        #.....?.....#         ',
      '        #.L.......S.#         ',
      '        #.....P.....#         ',
      '        #############         ',
    ],
    notes: [
      "Une plaque de bronze : « Ici, on juge ceux qui se souviennent. » Derrière la grille, un souffle froid. Repose-toi d'abord à la lanterne : une fois la grille franchie, elle se refermera.",
    ],
  },
  {
    rooms: [[6, 1, 16, 6], [1, 10, 16, 16], [20, 1, 33, 7], [20, 9, 33, 16]], // salles qui se ferment tant que leurs ennemis vivent
    name: 'La Lisière', region: 'nature',
    sub: 'Niveau 5 · Les Prairies et les Forêts',
    intro: "Tu sors de la Geôle à l'air libre. Le soleil, l'herbe, le vent. Mais le Régime a lâché ses limiers dans les prairies, et ses arpenteurs effacent les vieux chemins des cartes.",
    dark: 0.08,
    map: [
      'ttttttttttttttttttwwtttttttttttttttt',
      't####t......f.....ww......f.....ttt',
      't#P.#t..h.........ww..........h..tt',
      't#..,,,,,,,,......ww.....tt.......t',
      't#?.#t.....,......ww.....tt..p....t',
      't####t..f..,..tt..ww..............t',
      'tt.........,..tt..ww......f.......t',
      't....L.....,......ww...h......tt..t',
      't.....S....,,,,,,,,,,,,,,,,,,.tt..t',
      't..........,..ttf.ww........,.....t',
      'tt..tt.....,......ww..?.....,..f..t',
      'tt..tt..a..,......ww........,.....t',
      't..........,..f...ww...tt...,.....t',
      't..f.......,......ww...tt...,,,,..t',
      'tttt...h...,..tt..ww...........,..t',
      't..........,..tt..ww...a.......,..t',
      't...p......?......ww......K....X..t',
      'tttttttttttttttttttttttttttttttttttt',
    ],
    notes: [
      "La porte de la Geôle, derrière toi. Devant, des prairies que tu n'as vues que dans les livres. Ici il fait jour : les ennemis te voient de plus loin.",
      "Un panneau arraché. Les arpenteurs du Régime effacent les noms des villages et lancent leurs jalons comme des javelots. Leur trait est droit : décale-toi.",
      "Les limiers chassent en meute et mordent en bondissant. Recule au moment du bond, puis frappe.",
    ],
  },
  {
    rooms: [[4, 2, 18, 5], [20, 1, 36, 7], [20, 9, 36, 13], [9, 10, 18, 13], [5, 15, 36, 15]], // salles qui se ferment tant que leurs ennemis vivent
    name: 'Les Champs en jachère', region: 'nature',
    sub: 'Niveau 6 · Les Prairies et les Forêts',
    intro: "Les champs ne sont plus cultivés : le Régime a interdit les semences anciennes, « trop chargées d'histoire ». Des brûleurs mettent le feu à ce qui repousse.",
    dark: 0.1,
    map: [
      'tttttttttttttttttttttttttttttttttttttt',
      'tP.,,,,,,,,,,,,,,,,......yyyyyyyy...tt',
      't..,.yyyyyyy.......,.....yyyyyyyy....t',
      't?.,.yyyyyyy..b....,..h..yy....yy....t',
      't..,.yyyyyyy.......,.....yy.b..yy....t',
      't..,...............,.....yyyyyyyy....t',
      'tt.,....mmmm..S....,,,,,,,,,,,,,,,,,.t',
      'tt.,....mmmm.......,...........h...,.t',
      't..,,,,,,,,,,,,,,,,,..yyyyyy.......,.t',
      't.......L..........,..yyyyyy..a....,.t',
      't..yyyyy..h....?...,..yyyyyy.......,.t',
      't..yyyyy...........,...............,.t',
      't..yyyyy..mmm..p...,..mmmm...yyyy..,.t',
      't..........mm......,..mmmm.b.yyyy..,.t',
      'ttttt..............,,,,,,,,,,,,,,,,,,t',
      't.........b..yyyy......h.......K..X..t',
      'tttttttttttttttttttttttttttttttttttttt',
    ],
    notes: [
      "Un brûleur lance des fioles de feu là où tu te tiens : le cercle rouge montre où elles tomberont, et le feu reste quelques secondes. Ne reste pas planté.",
      "Une grange intacte. Sur la porte, gravé : « Ici on semait le blé de nos grands-parents. » Les épouvantails du Régime tirent dans quatre directions : approche-toi en diagonale.",
    ],
  },
  {
    rooms: [[7, 1, 13, 3], [18, 1, 23, 3], [26, 1, 31, 3], [14, 5, 21, 7], [1, 10, 6, 14], [18, 10, 25, 13], [26, 9, 31, 15]], // salles qui se ferment tant que leurs ennemis vivent
    name: 'La Forêt des Murmures', region: 'nature',
    sub: 'Niveau 7 · Les Prairies et les Forêts',
    intro: "Une forêt si vieille que le Régime n'a pas réussi à la raser. Sous les branches, la lumière baisse ; on dit que les arbres murmurent encore les noms oubliés.",
    dark: 0.55,
    map: [
      'tttttttttttttttttttttttttttttttttt',
      'tP...tt.......tttt......tt.....ttt',
      't....tt..h....tttt..a...tt..h...tt',
      't?.......tt..........tt.........tt',
      'tttt.....tt...tt.....tt...tttt..tt',
      'tttt..t.......tt..........tttt..tt',
      't.....t..tttt....h....t.........tt',
      't..L..t..tttt.........t..S..tt..tt',
      't.......................?...tt..tt',
      'tttttt..tt..tttttttt..tttt......tt',
      't.......tt.......tt...tttt..a...tt',
      't..a.........w...tt.........tt..tt',
      't......tt...www.......h.....tt..tt',
      't..h...tt....w...ttttt..........tt',
      't......tt........ttttt..tt...p..tt',
      'tttt....................tt..K.X.tt',
      'tttttttttttttttttttttttttttttttttt',
    ],
    notes: [
      "Les troncs sont gravés d'initiales et de dates que personne n'a pu gratter. Il fait sombre ici : la minimap (en bas à droite) se dévoile à mesure que tu avances.",
      "Une source au milieu des arbres. Quelqu'un a écrit sur une pierre : « Le Grand Veneur chasse ceux qui se souviennent. Il attend au rendez-vous de chasse, après le village. »",
    ],
  },
  {
    rooms: [[16, 2, 20, 4], [32, 1, 34, 4], [4, 4, 11, 5], [24, 4, 34, 8], [10, 10, 25, 12], [26, 9, 34, 12], [24, 14, 34, 14]], // salles qui se ferment tant que leurs ennemis vivent
    name: 'Le Village sans mémoire', region: 'nature',
    sub: 'Niveau 8 · Les Prairies et les Forêts',
    intro: "Un village dont on a effacé le nom. Les habitants ont fui ; les agents du Régime fouillent les maisons à la recherche du moindre almanach.",
    dark: 0.12,
    map: [
      'tttttttttttttttttttttttttttttttttttt',
      'tP.,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,..t',
      't..,..mmmm..mmmm.....mmmm..mmmm..h.t',
      't?.,..mmmm..mmmm..a..mmmm..mmmm....t',
      't..,...............................t',
      't..,..p.....,,,,,,,,,,,,......b....t',
      'tt.,..mmm...,....?.....,....mmmm...t',
      'tt.,..mmm...,....o.....,....mmmm...t',
      't..,........,..........,..S........t',
      't..,..L.....,,,,,,,,,,,,...........t',
      't..,...........a..........mmm..a...t',
      't..,..mmmm..........h.....mmm......t',
      't..,..mmmm...b.....................t',
      't..,,,,,,,,,,,,,,,,,,,,,,,,,,,,,...t',
      'tff......mmmm...........ff...K..X..t',
      'tttttttttttttttttttttttttttttttttttt',
    ],
    notes: [
      "Le panneau à l'entrée du village a été repeint en blanc. Dessous, on devine encore une date de fondation.",
      "Le puits de la place. Une vieille femme y a caché un almanach dans un seau. Plus loin, au-delà des haies, le rendez-vous de chasse du Grand Veneur.",
    ],
  },
  {
    name: 'Le Rendez-vous de chasse', region: 'nature', boss: true,
    sub: 'Niveau 9 · Le boss des Prairies',
    intro: "Dans une clairière au soleil couchant, le Grand Veneur t'attend avec ses limiers. C'est lui qui traque tous les évadés de la Geôle.",
    dark: 0.3,
    map: [
      '          tttttttttttttttt          ',
      '       tttt..............tttt       ',
      '     ttt....f.........f.....ttt     ',
      '    tt........................tt    ',
      '   tt....t..............t......tt   ',
      '   t............................t   ',
      '   t.............V..............t   ',
      '   t............................t   ',
      '   tt....t..............t......tt   ',
      '    tt........................tt    ',
      '     ttt..f.............f...ttt     ',
      '       ttttttttttDDDttttttttt       ',
      '                t...t               ',
      '         ttttttt.....ttttttt        ',
      '         t.......?.......t          ',
      '         t..L.........S..t          ',
      '         t.......P.......t          ',
      '         ttttttttttttttttt          ',
    ],
    notes: [
      "Des ronces enchantées entourent la clairière : une fois entré, elles se refermeront. Repose-toi d'abord à la lanterne.",
    ],
  },
];

/* ---------- Générateur de grands niveaux (Décharge, Capitale) ----------
   Les cartes sont tirées d'une graine fixe : chaque niveau est toujours le même.
   Des salles en serpentin, reliées par des couloirs ; lanternes dans des salles sûres ;
   obstacles placés seulement s'ils ne coupent jamais le chemin. */
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function genMap(o) {
  const R = mulberry32(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const pickW = mix => { let tot = 0; for (const k in mix) tot += mix[k]; let x = R() * tot; for (const k in mix) { x -= mix[k]; if (x <= 0) return k; } return Object.keys(mix)[0]; };
  const { cols, rows, cw, ch } = o, W = cols * cw + 2, H = rows * ch + 2;
  const g = Array.from({ length: H }, () => Array(W).fill(o.wall));
  const cells = [];
  for (let r = 0; r < rows; r++) { const row = []; for (let c = 0; c < cols; c++) row.push([c, r]); if (r % 2) row.reverse(); cells.push(...row); }
  const n = cells.length, rooms = [];
  cells.forEach(([c, r], i) => {
    const big = o.boss && i === n - 1;
    const rw = big ? cw - 3 : ri(o.room[0], Math.min(o.room[1], cw - 3)), rh = big ? ch - 3 : ri(o.room[2], Math.min(o.room[3], ch - 3));
    const x = 1 + c * cw + 1 + ri(0, cw - rw - 2), y = 1 + r * ch + 1 + ri(0, ch - rh - 2);
    for (let yy = y; yy < y + rh; yy++) for (let xx = x; xx < x + rw; xx++) g[yy][xx] = '.';
    rooms.push({ x, y, w: rw, h: rh, cx: x + (rw >> 1), cy: y + (rh >> 1) });
  });
  const carve = (x, y) => { if (g[y][x] === o.wall) g[y][x] = o.path || '.'; };
  for (let i = 0; i + 1 < n; i++) {
    const a = rooms[i], b = rooms[i + 1];
    if (R() < .5) {
      for (let x = Math.min(a.cx, b.cx); x <= Math.max(a.cx, b.cx) + 1; x++) { carve(x, a.cy); carve(x, a.cy + 1); }
      for (let y = Math.min(a.cy, b.cy); y <= Math.max(a.cy, b.cy) + 1; y++) { carve(b.cx, y); carve(b.cx + 1, y); }
    } else {
      for (let y = Math.min(a.cy, b.cy); y <= Math.max(a.cy, b.cy) + 1; y++) { carve(a.cx, y); carve(a.cx + 1, y); }
      for (let x = Math.min(a.cx, b.cx); x <= Math.max(a.cx, b.cx) + 1; x++) { carve(x, b.cy); carve(x, b.cy + 1); }
    }
  }
  const last = rooms[n - 1], put = (x, y, c) => { g[y][x] = c; };
  // arène du boss : une grille sur chaque entrée
  if (o.boss) {
    for (let y = last.y - 1; y <= last.y + last.h; y++) for (let x = last.x - 1; x <= last.x + last.w; x++) {
      const border = y === last.y - 1 || y === last.y + last.h || x === last.x - 1 || x === last.x + last.w;
      if (border && g[y][x] !== o.wall) g[y][x] = 'D';
    }
    // piliers de l'arène
    for (const [fx, fy] of [[.25, .25], [.75, .25], [.25, .75], [.75, .75]]) put(last.x + Math.floor(last.w * fx), last.y + Math.floor(last.h * fy), 'o');
    put(last.cx, last.cy, o.boss);
  }
  const safe = new Set(o.lanterns);
  put(rooms[0].cx, rooms[0].cy, 'P');
  for (const i of o.lanterns) put(rooms[i].x + 1, rooms[i].y + 1, 'L');
  for (const i of o.steles) put(rooms[i].x + rooms[i].w - 2, rooms[i].y + 1, 'S');
  o.noteRooms.forEach(i => put(rooms[i].cx, rooms[i].y + 1, '?'));
  if (!o.boss) { put(last.x + last.w - 2, last.y + last.h - 2, 'X'); put(last.x + last.w - 4, last.y + last.h - 4, o.guard); }
  // obstacles (sans jamais bloquer le passage)
  const keyPts = () => { const k = []; g.forEach((row, y) => row.forEach((c, x) => { if ('PLS?X'.includes(c) || (c === 'D')) k.push([x, y]); })); rooms.forEach(r => k.push([r.cx, r.cy])); return k; };
  const pass = c => !(c === o.wall || c === 'o' || c === 'F' || c === 'w' || c === 'k' || c === 'm' || c === '#' || c === 't');
  const connected = pts => {
    const seen = new Uint8Array(W * H), q = [rooms[0].cx + rooms[0].cy * W]; seen[q[0]] = 1;
    for (let i = 0; i < q.length; i++) { const v = q[i], x = v % W, y = (v - x) / W; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = x + dx + (y + dy) * W; if (!seen[j] && pass(g[y + dy][x + dx])) { seen[j] = 1; q.push(j); } } }
    return pts.every(([x, y]) => seen[x + y * W]);
  };
  const kp = keyPts();
  rooms.forEach((rm, i) => {
    if (i === 0 || (o.boss && i === n - 1)) return;
    const k = Math.floor(rm.w * rm.h * o.clutter);
    for (let t = 0; t < k; t++) {
      const x = ri(rm.x + 2, rm.x + rm.w - 3), y = ri(rm.y + 2, rm.y + rm.h - 3);
      if (g[y][x] !== '.' || (Math.abs(x - rm.cx) < 2 && Math.abs(y - rm.cy) < 2)) continue;
      const c = pickW(o.obst);
      const cellsToSet = c === 'w' ? [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]].filter(([a, b]) => g[b][a] === '.' && a < rm.x + rm.w - 1 && b < rm.y + rm.h - 1) : [[x, y]];
      const old = cellsToSet.map(([a, b]) => g[b][a]);
      cellsToSet.forEach(([a, b]) => { g[b][a] = c; });
      if (!connected(kp)) cellsToSet.forEach(([a, b], j) => { g[b][a] = old[j]; });
    }
  });
  // ennemis
  rooms.forEach((rm, i) => {
    if (i === 0 || safe.has(i) || (o.boss && i === n - 1)) return;
    const cnt = o.count[0] + Math.floor(i * o.count[1]), mix = i >= n / 2 && o.mixLate ? o.mixLate : o.mix;
    for (let t = 0, tries = 0; t < cnt && tries < 80; tries++) {
      const x = ri(rm.x + 1, rm.x + rm.w - 2), y = ri(rm.y + 1, rm.y + rm.h - 2);
      if (g[y][x] !== '.') continue;
      g[y][x] = pickW(mix); t++;
    }
  });
  const out = g.map(r => r.join(''));
  out.rooms = rooms.filter((r, i) => i > 0 && !(o.boss && i === n - 1)).map(r => [r.x, r.y, r.x + r.w - 1, r.y + r.h - 1]);
  return out;
}

/* Arsenal : chaque section terminée (au moins un thème entier) débloque une arme ou un pouvoir. */
const WEAPONS = {
  chaines: { name: 'Chaînes brisées', sec: null, desc: 'Tes anciennes entraves. Courtes, rapides, faibles.',
    combo: [
      { dmg: 10, range: 52, arc: 1.7, wind: .07, act: .1, rec: .2, st: 11, lunge: 60, kb: 140 },
      { dmg: 12, range: 56, arc: 1.9, wind: .08, act: .1, rec: .26, st: 13, lunge: 70, kb: 180 },
    ] },
  glaive: { name: 'Glaive du Chroniqueur', sec: 'histoire', desc: 'Équilibré. Trois coups enchaînés, le dernier en estoc.',
    combo: [
      { dmg: 18, range: 66, arc: 2.0, wind: .1, act: .1, rec: .24, st: 15, lunge: 80, kb: 160 },
      { dmg: 18, range: 66, arc: 2.0, wind: .09, act: .1, rec: .24, st: 15, lunge: 80, kb: 160 },
      { dmg: 30, range: 84, arc: .7, wind: .16, act: .12, rec: .36, st: 20, lunge: 170, kb: 300 },
    ] },
  hallebarde: { name: 'Hallebarde des Frontières', sec: 'geopolitique', desc: 'Très longue allonge, lente. Garde les ennemis à distance.',
    combo: [
      { dmg: 28, range: 112, arc: .55, wind: .2, act: .12, rec: .4, st: 22, lunge: 50, kb: 260 },
      { dmg: 32, range: 104, arc: 2.4, wind: .24, act: .14, rec: .46, st: 26, lunge: 30, kb: 300 },
    ] },
  plume: { name: 'Plume-lame', sec: 'litterature', desc: 'Une plume affûtée. Coups très rapides et peu coûteux.',
    combo: [
      { dmg: 8, range: 50, arc: 1.5, wind: .04, act: .07, rec: .12, st: 7, lunge: 70, kb: 60 },
      { dmg: 8, range: 50, arc: 1.5, wind: .04, act: .07, rec: .12, st: 7, lunge: 70, kb: 60 },
      { dmg: 8, range: 50, arc: 1.5, wind: .04, act: .07, rec: .12, st: 7, lunge: 70, kb: 60 },
      { dmg: 14, range: 58, arc: 2.2, wind: .06, act: .08, rec: .26, st: 10, lunge: 120, kb: 160 },
    ] },
  gantelet: { name: 'Gantelet voltaïque', sec: 'sciences', desc: 'Lance des éclairs à distance. Gourmand en endurance.',
    combo: [
      { dmg: 13, proj: 620, wind: .1, act: .05, rec: .26, st: 17, lunge: 0, kb: 90 },
      { dmg: 13, proj: 620, wind: .08, act: .05, rec: .26, st: 17, lunge: 0, kb: 90 },
    ] },
  fleau: { name: 'Fléau des Méridiens', sec: 'geographie', desc: 'Une boule de fer qui balaie tout autour de toi.',
    combo: [
      { dmg: 22, range: 82, arc: 6.3, wind: .2, act: .16, rec: .4, st: 24, lunge: 0, kb: 240 },
    ] },
};
const POWERS = {
  diapason: { name: 'Onde du Diapason', sec: 'musique', cost: 35, desc: 'Une onde de choc autour de toi qui blesse et repousse.' },
  fresque: { name: 'Fresque protectrice', sec: 'beaux-arts', cost: 40, desc: 'Pendant 4 s, un cercle peint arrête les projectiles et réduit les coups de 60 %.' },
  arret: { name: 'Arrêt sur image', sec: 'cinema', cost: 60, desc: 'Pendant 3 s, les ennemis bougent au ralenti.' },
  interets: { name: 'Intérêts composés', sec: 'economie', cost: 35, desc: 'Pendant 6 s, chaque coup porté te rend des PV.' },
  tribun: { name: 'Voix du Tribun', sec: 'politique-francaise', cost: 45, desc: 'Un discours qui étourdit les ennemis proches (le boss, brièvement).' },
  introspection: { name: 'Introspection', sec: 'sciences-humaines', cost: 50, desc: 'Rend 30 % de tes PV en 3 s.' },
  theatre: { name: 'Coup de théâtre', sec: 'anecdotes', cost: 30, desc: 'Tu te téléportes vers le curseur ; ton ancienne place explose.' },
};

/* ---------- Région 3 : la Décharge (3 niveaux + boss) et Région 4 : la Capitale dorée (5 niveaux + boss) ----------
   Niveaux 3 à 4 fois plus longs que les précédents. hpMul / dmgMul : les ennemis se renforcent à mesure qu'on avance. */
const DUMP = { wall: '#', path: ',', cols: 4, rows: 3, cw: 20, ch: 15, room: [9, 16, 7, 11], clutter: .045,
  obst: { o: 3, '#': 3, F: 1, k: 2, w: 1 }, lanterns: [4, 8], steles: [3, 7, 10] };
const GOLD = { wall: '#', path: ',', cols: 4, rows: 3, cw: 21, ch: 15, room: [10, 17, 7, 11], clutter: .035,
  obst: { o: 5, F: 2, w: 2, m: 1 }, lanterns: [4, 8], steles: [3, 6, 10] };
LEVELS.push(
  {
    name: 'Les Remparts de rebut', region: 'decharge', sub: 'Niveau 10 · La Décharge', dark: .4, hpMul: 1.35, dmgMul: 1.2,
    intro: "Une muraille de ferraille, de meubles et de statues brisées encercle la Capitale. Tout ce que le Régime juge « ancien » finit ici. Ses Ferrailleurs broient ce qui reste.",
    map: genMap(Object.assign({}, DUMP, { seed: 101, mix: { r: 3, h: 2, j: 2, u: 1 }, mixLate: { j: 3, u: 2, h: 2, b: 1 }, count: [2, .25], guard: 'Q', noteRooms: [0, 2, 5] })),
    notes: [
      "Tout ce que le Régime juge « ancien » finit ici : horloges, statues, pianos, livres. La Décharge entoure la Capitale comme un anneau de rouille. Les niveaux sont longs : la minimap et les lanternes sont tes alliées.",
      "Un enfant a tracé à la craie une frise sur une carcasse de voiture : des dates, des rois, des inventions. Quelqu'un ici se souvient encore.",
      "Les Ferrailleurs travaillent pour la Grande Presse. Leur crochet frappe lourd, et de loin ils lancent des blocs de ferraille. Ici, les ennemis sont plus robustes qu'avant.",
    ],
  },
  {
    name: 'La Vallée des Ferrailles', region: 'decharge', sub: 'Niveau 11 · La Décharge', dark: .45, hpMul: 1.5, dmgMul: 1.25,
    intro: "Une vallée de tôles et de carcasses, traversée de flaques de boue rouillée. Les boues vivent, et elles ont faim.",
    map: genMap(Object.assign({}, DUMP, { seed: 207, mix: { u: 3, j: 2, r: 2, b: 1 }, mixLate: { u: 3, j: 3, b: 2, h: 1 }, count: [2, .3], guard: 'Q', noteRooms: [1, 6] })),
    notes: [
      "Les boues de rouille se divisent quand on les crève. Ne te laisse pas encercler par les petites.",
      "Une pile de vieux journaux, intacte. La une : « L'Homme a marché sur la Lune ». Le Régime enseigne que c'est une légende.",
    ],
  },
  {
    name: 'Le Cimetière des Livres', region: 'decharge', sub: 'Niveau 12 · La Décharge', dark: .55, hpMul: 1.65, dmgMul: 1.3,
    intro: "Des montagnes de livres, à perte de vue. Certaines piles brûlent depuis des années. C'est ici que le Régime jette la mémoire du monde.",
    map: genMap(Object.assign({}, DUMP, { seed: 313, obst: { k: 6, F: 2, o: 1, '#': 1 }, clutter: .06, mix: { j: 2, b: 2, u: 2, h: 1 }, mixLate: { j: 3, b: 2, u: 2, c: 1 }, count: [3, .3], guard: 'Q', noteRooms: [0, 7] })),
    notes: [
      "Des montagnes de livres, certaines en feu. Tu reconnais des titres que tu as étudiés : ce que tu as appris, eux ne peuvent plus le brûler.",
      "Une page arrachée, collée sur une tôle : « Ceux qui ne peuvent se souvenir du passé sont condamnés à le répéter. » (George Santayana, 1905)",
    ],
  },
  {
    name: 'La Fosse de la Grande Presse', region: 'decharge', sub: 'Niveau 13 · Le boss de la Décharge', dark: .45, hpMul: 1.7, dmgMul: 1.3, boss: true,
    intro: "Au fond de la Décharge, une fosse immense. La Grande Presse y broie chaque jour des tonnes de mémoire. Elle est la porte de la Capitale.",
    outro: "La Grande Presse s'effondre dans un fracas de tôle et de pages libérées, qui s'envolent par milliers. Au-delà de la fosse, les murailles dorées de la Capitale scintillent.",
    map: genMap(Object.assign({}, DUMP, { seed: 419, cols: 3, rows: 2, cw: 26, ch: 19, room: [10, 16, 8, 12], lanterns: [4], steles: [4], mix: { j: 2, u: 2, h: 1 }, count: [3, .3], boss: 'W', noteRooms: [4] })),
    notes: ["Le grondement de la Grande Presse fait trembler la ferraille. Repose-toi à la lanterne : une fois dans la fosse, plus de retour."],
  },
  {
    name: 'La Porte d\'Or', region: 'capitale', sub: 'Niveau 14 · La Capitale dorée', dark: .06, hpMul: 1.9, dmgMul: 1.4,
    intro: "La Capitale dorée. Tout y est neuf, poli, éclatant. Pas une plaque, pas une date, pas un nom de rue : le Présent Éternel n'a besoin d'aucun passé.",
    map: genMap(Object.assign({}, GOLD, { seed: 503, mix: { z: 2, c: 2, l: 1, e: 1 }, mixLate: { z: 3, l: 2, x: 1, c: 1 }, count: [2, .25], guard: 'Z', noteRooms: [0, 2] })),
    notes: [
      "Les murailles d'or de la Capitale. Ici, les gardes sont d'élite : chaque combat compte.",
      "Les Prétoriens portent un bouclier : de face, tes coups ricochent. Frappe-les de côté, de dos, ou pendant qu'ils attaquent.",
    ],
  },
  {
    name: 'Les Avenues sans nom', region: 'capitale', sub: 'Niveau 15 · La Capitale dorée', dark: .06, hpMul: 2.05, dmgMul: 1.45,
    intro: "De larges avenues bordées de statues sans visage. On les a polies jusqu'à effacer les traits de ceux qu'elles représentaient.",
    map: genMap(Object.assign({}, GOLD, { seed: 617, mix: { l: 2, z: 2, x: 2, e: 1 }, mixLate: { l: 3, z: 2, x: 2 }, count: [2, .3], guard: 'Z', noteRooms: [1, 6] })),
    notes: [
      "Les Lanciers dorés frappent loin, en ligne droite. Sur le côté, tu es à l'abri un instant.",
      "Les Arbalétriers tirent trois carreaux à la fois. Les piliers d'or arrêtent leurs tirs.",
    ],
  },
  {
    name: 'Les Jardins suspendus', region: 'capitale', sub: 'Niveau 16 · La Capitale dorée', dark: .05, hpMul: 2.2, dmgMul: 1.5,
    intro: "Des jardins en terrasses où l'eau des fontaines tourne en rond, sans source ni fin. Comme le temps, ici.",
    map: genMap(Object.assign({}, GOLD, { seed: 733, obst: { w: 4, o: 3, F: 1 }, clutter: .045, mix: { x: 2, z: 2, l: 1, c: 1 }, mixLate: { z: 3, x: 2, l: 2 }, count: [2, .3], guard: 'Z', noteRooms: [2, 5] })),
    notes: [
      "Un jardinier t'a laissé passer sans un mot. Sur sa main, un nom tatoué à l'encre : le sien, qu'on lui interdit de porter.",
      "Au bord d'une fontaine, une pièce de monnaie ancienne, effigie limée. Même l'argent n'a plus de passé ici.",
    ],
  },
  {
    name: 'Le Quartier des Prétoriens', region: 'capitale', sub: 'Niveau 17 · La Capitale dorée', dark: .08, hpMul: 2.35, dmgMul: 1.55,
    intro: "Les casernes de la garde du Souverain. Ici, tout le monde t'attend.",
    map: genMap(Object.assign({}, GOLD, { seed: 839, mix: { z: 4, l: 2, x: 1 }, mixLate: { z: 4, l: 3, x: 2 }, count: [3, .3], guard: 'Z', noteRooms: [0, 7] })),
    notes: [
      "Les casernes de la garde. Avance prudemment : un groupe de Prétoriens peut te broyer en quelques coups.",
      "Un Champion doré garde la sortie du quartier. On dit qu'aucun évadé ne l'a jamais dépassé.",
    ],
  },
  {
    name: 'Le Palais du Présent', region: 'capitale', sub: 'Niveau 18 · La Capitale dorée', dark: .1, hpMul: 2.5, dmgMul: 1.6,
    intro: "Le palais du Souverain. Des tapisseries blanches, vierges, couvrent les murs : on y tissait autrefois l'histoire du pays.",
    map: genMap(Object.assign({}, GOLD, { seed: 947, mix: { z: 3, l: 2, x: 2, e: 1, c: 1 }, mixLate: { z: 4, l: 3, x: 2 }, count: [3, .35], guard: 'Z', noteRooms: [1, 9] })),
    notes: [
      "Les tapisseries blanches du palais. En les touchant, tu sens sous tes doigts le relief des anciennes broderies : des batailles, des couronnements, des moissons.",
      "Dans une salle cachée, les archives du monde entier, rangées et intactes. Le Souverain les garde pour lui seul.",
    ],
  },
  {
    name: 'La Salle du Trône éternel', region: 'capitale', sub: 'Niveau 19 · Le boss final', dark: .08, hpMul: 2.5, dmgMul: 1.5, boss: true,
    intro: "Au sommet du palais, le Souverain du Présent t'attend sur son trône d'or. On murmure qu'il ne peut pas mourir… pas tout à fait.",
    outro: "Le Présent Éternel se brise comme un miroir. Dans la salle cachée du palais, tu ouvres les archives du monde : les dates, les noms, les visages reviennent. Le passé est de retour. <i>Fin de la première aventure de Mémoire interdite.</i>",
    map: genMap(Object.assign({}, GOLD, { seed: 1061, cols: 3, rows: 2, cw: 27, ch: 19, room: [11, 17, 8, 12], lanterns: [4], steles: [4], mix: { z: 2, l: 2, x: 1 }, count: [3, .3], boss: 'Y', noteRooms: [4] })),
    notes: ["Les portes de la Salle du Trône. Une fois franchies, elles se refermeront. Repose-toi, et choisis bien tes armes."],
  },
);
LEVELS[3].outro = "Derrière le trône du Tribunal, un escalier remonte vers la surface. Dans la poche du juge, une liste : les noms de tous ceux que le Régime a enfermés pour s'être souvenus. Tu pousses une dernière porte… et la lumière du jour t'aveugle.";
LEVELS[8].outro = "Le cor du Grand Veneur se tait. Derrière les collines, une muraille de rouille encercle une ville d'or : la Décharge, puis la Capitale du Régime, où l'on dit que les dernières archives du monde attendent d'être brûlées.";
for (const L of LEVELS) if (!L.rooms && L.map.rooms) L.rooms = L.map.rooms;
