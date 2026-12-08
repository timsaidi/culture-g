'use strict';
/* Dessins des ennemis (SVG). Style : créatures d'encre sur parchemin, contours épais, une couleur d'accent. */

const INK = '#1b1410';
const eyes = (x1, x2, y, r = 9, col = '#f3e3b0') => `
  <g class="blink"><circle cx="${x1}" cy="${y}" r="${r}" fill="${col}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${col}"/>
  <circle cx="${x1 + 1}" cy="${y + 2}" r="${r * 0.45}" fill="${INK}"/><circle cx="${x2 + 1}" cy="${y + 2}" r="${r * 0.45}" fill="${INK}"/></g>`;
const drips = (col, xs, y) => xs.map((x, i) => `<path d="M${x},${y} q4,${14 + i * 5} 8,0" fill="${col}" class="drip" style="animation-delay:${i * 0.4}s"/>`).join('');
const shadow = `<ellipse cx="100" cy="208" rx="62" ry="8" fill="${INK}" opacity=".18"/>`;

const ART = {
  rongeur: c => `${shadow}<g class="float">
    <path d="M150,170 C190,170 190,120 165,118" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="150" rx="58" ry="42" fill="${c}"/>
    <circle cx="62" cy="96" r="20" fill="${c}"/><circle cx="62" cy="96" r="10" fill="#c98f7a"/>
    <circle cx="122" cy="92" r="20" fill="${c}"/><circle cx="122" cy="92" r="10" fill="#c98f7a"/>
    <path d="M55,128 Q92,92 132,124 L110,160 Q92,170 74,160 Z" fill="${c}"/>
    ${eyes(80, 110, 122, 8, '#ffd166')}
    <path d="M86,150 l6,10 l6,-10" fill="#f8f0da" stroke="${INK}" stroke-width="2"/>
    <path d="M60,148 l-24,-6 M60,154 l-24,2 M128,148 l24,-6 M128,154 l24,2" stroke="${INK}" stroke-width="2"/></g>`,
  tache: c => `${shadow}<g class="float">
    <path d="M100,40 C150,38 178,80 168,118 C186,150 160,190 120,184 C96,200 50,196 40,160 C14,140 26,96 52,84 C54,56 74,42 100,40 Z" fill="${c}"/>
    ${drips(c, [58, 96, 134], 180)}
    <circle cx="100" cy="112" r="28" fill="#f3e3b0"/><circle cx="104" cy="116" r="13" fill="${INK}" class="pupil"/>
    <circle cx="150" cy="70" r="7" fill="${c}"/><circle cx="34" cy="120" r="5" fill="${c}"/></g>`,
  brouillard: c => `<g class="float" opacity=".92">
    <circle cx="70" cy="120" r="44" fill="${c}"/><circle cx="125" cy="105" r="52" fill="${c}"/><circle cx="150" cy="145" r="36" fill="${c}"/>
    <circle cx="90" cy="155" r="40" fill="${c}"/><circle cx="55" cy="160" r="26" fill="${c}"/>
    <ellipse cx="88" cy="118" rx="10" ry="15" fill="${INK}"/><ellipse cx="128" cy="114" rx="10" ry="15" fill="${INK}"/>
    <path d="M90,150 Q108,140 126,152" stroke="${INK}" stroke-width="5" fill="none"/>
    <path d="M20,190 Q60,175 100,190 T180,188" stroke="${c}" stroke-width="6" fill="none" opacity=".6"/></g>`,
  ver: c => `${shadow}<g class="wiggle">
    ${[[40, 175, 20], [62, 160, 22], [88, 150, 24], [114, 142, 25], [138, 128, 27]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="2"/>`).join('')}
    <circle cx="150" cy="100" r="30" fill="${c}" stroke="${INK}" stroke-width="2"/>
    ${eyes(140, 162, 94, 7)}<path d="M140,114 q11,8 22,0" stroke="${INK}" stroke-width="3" fill="none"/></g>`,
  copiste: c => `${shadow}<g class="float">
    <path d="M100,30 L160,190 L40,190 Z" fill="${c}"/>
    <path d="M100,30 C70,60 64,100 70,120 L130,120 C136,100 130,60 100,30 Z" fill="${INK}"/>
    <circle cx="88" cy="96" r="6" fill="#ffb347" class="glow"/><circle cx="112" cy="96" r="6" fill="#ffb347" class="glow"/>
    <path d="M150,150 L188,60" stroke="#f8f0da" stroke-width="4"/><path d="M188,60 q-14,10 -10,34 q10,-10 10,-34" fill="#f8f0da"/>
    <rect x="60" y="150" width="60" height="30" rx="3" fill="#f3e3b0" stroke="${INK}" stroke-width="2"/>
    <path d="M66,160 h46 M66,168 h40" stroke="${INK}" stroke-width="2"/></g>`,
  pilleur: c => `${shadow}<g class="float">
    <ellipse cx="146" cy="160" rx="34" ry="38" fill="#8a7448" stroke="${INK}" stroke-width="3"/><path d="M128,124 q18,-12 36,0" stroke="${INK}" stroke-width="4" fill="none"/>
    <path d="M60,200 L66,120 Q100,90 134,120 L140,200 Z" fill="${c}"/>
    <circle cx="100" cy="88" r="34" fill="${c}"/>
    <rect x="66" y="78" width="68" height="18" rx="8" fill="${INK}"/>${eyes(86, 114, 87, 6, '#ffd166')}
    <path d="M70,58 Q100,40 130,58" stroke="${INK}" stroke-width="6" fill="none"/></g>`,
  revisionniste: c => `${shadow}<g class="float">
    <path d="M56,200 L70,90 Q100,64 130,90 L144,200 Z" fill="${c}"/>
    <circle cx="100" cy="70" r="32" fill="#e9d6b0" stroke="${INK}" stroke-width="3"/>
    <rect x="74" y="60" width="52" height="14" fill="${INK}"/><path d="M84,92 h32" stroke="${INK}" stroke-width="4"/>
    <g class="sway"><rect x="140" y="40" width="34" height="64" rx="6" fill="#e58f9b" stroke="${INK}" stroke-width="3" transform="rotate(20 157 72)"/>
    <rect x="140" y="80" width="34" height="24" rx="4" fill="#4a6fa5" stroke="${INK}" stroke-width="3" transform="rotate(20 157 72)"/></g>
    <path d="M30,120 h40 M24,134 h40 M34,148 h30" stroke="${c}" stroke-width="5" opacity=".5"/></g>`,
  gardien: c => `${shadow}<g class="float">
    <rect x="52" y="130" width="96" height="66" rx="4" fill="#5a3a22" stroke="${INK}" stroke-width="3"/>
    <rect x="40" y="70" width="120" height="66" rx="4" fill="${c}" stroke="${INK}" stroke-width="3"/>
    <rect x="64" y="22" width="72" height="52" rx="4" fill="#7a2e22" stroke="${INK}" stroke-width="3"/>
    <path d="M52,70 v66 M148,70 v66 M64,130 v66 M136,130 v66" stroke="#d4af37" stroke-width="3"/>
    <rect x="76" y="40" width="48" height="12" fill="${INK}"/><circle cx="88" cy="46" r="4" fill="#7fffd4" class="glow"/><circle cx="112" cy="46" r="4" fill="#7fffd4" class="glow"/>
    <rect x="12" y="86" width="30" height="20" rx="3" fill="${c}" stroke="${INK}" stroke-width="3"/><rect x="158" y="86" width="30" height="20" rx="3" fill="${c}" stroke="${INK}" stroke-width="3"/>
    <path d="M70,100 h60 M70,112 h44" stroke="#d4af37" stroke-width="2" opacity=".7"/></g>`,
  anachronisme: c => `<defs><radialGradient id="ana" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#b38cff" stop-opacity=".55"/><stop offset="1" stop-color="#b38cff" stop-opacity="0"/></radialGradient></defs>
    <circle cx="100" cy="105" r="100" fill="url(#ana)" class="pulse"/>${shadow}
    <g class="float">
    <g class="spin-slow" style="transform-origin:100px 110px"><circle cx="100" cy="110" r="88" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="6 10"/></g>
    <path d="M52,40 h96 v10 C148,90 112,100 106,110 C112,120 148,130 148,170 v10 h-96 v-10 C52,130 88,120 94,110 C88,100 52,90 52,50 Z" fill="${c}" stroke="${INK}" stroke-width="4"/>
    <path d="M64,58 h72 C132,82 110,96 100,104 C90,96 68,82 64,58 Z" fill="#e8c97a"/>
    <path d="M100,118 C110,130 132,146 136,166 h-72 C68,146 90,130 100,118 Z" fill="#e8c97a" opacity=".85"/>
    <path d="M100,104 v14" stroke="#e8c97a" stroke-width="3" class="sand"/>
    <circle cx="100" cy="30" r="24" fill="#f3e3b0" stroke="${INK}" stroke-width="4"/>
    <g class="spin" style="transform-origin:100px 30px"><path d="M100,30 v-17" stroke="${INK}" stroke-width="3"/></g>
    <g class="spin-rev" style="transform-origin:100px 30px"><path d="M100,30 h12" stroke="#7a2e22" stroke-width="3"/></g>
    <circle cx="84" cy="74" r="7" fill="${INK}"/><circle cx="116" cy="74" r="7" fill="${INK}"/><circle cx="86" cy="72" r="2.5" fill="#fff"/><circle cx="118" cy="72" r="2.5" fill="#fff"/>
    <path d="M30,110 q-14,-20 0,-40 M170,110 q14,-20 0,-40" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
  faussaire: c => `${shadow}<g class="float">
    <rect x="34" y="30" width="132" height="160" fill="#b8862b" stroke="${INK}" stroke-width="4"/>
    <rect x="48" y="44" width="104" height="132" fill="#c9b48a"/>
    <path d="M48,176 C70,120 130,120 152,176 Z" fill="${c}"/><circle cx="100" cy="98" r="30" fill="#e5cfa0" stroke="${INK}" stroke-width="3"/>
    ${eyes(89, 111, 94, 5)}<path d="M86,112 q14,10 28,-4" stroke="${INK}" stroke-width="3" fill="none"/>
    <path d="M78,82 q10,-6 18,2 M104,84 q10,-8 18,-2" stroke="${INK}" stroke-width="2" fill="none"/>
    <path d="M160,30 l-30,40" stroke="#f8f0da" stroke-width="2" opacity=".6"/></g>`,
  critique: c => `${shadow}<g class="float">
    <path d="M56,200 L64,104 Q100,80 136,104 L144,200 Z" fill="${c}"/>
    <circle cx="100" cy="72" r="30" fill="#e5cfa0" stroke="${INK}" stroke-width="3"/>
    <circle cx="112" cy="70" r="11" fill="none" stroke="#d4af37" stroke-width="3"/><path d="M123,72 q12,20 4,40" stroke="#d4af37" stroke-width="1.5" fill="none"/>
    <circle cx="88" cy="70" r="3.5" fill="${INK}"/><circle cx="112" cy="70" r="3.5" fill="${INK}"/><path d="M84,60 l10,4 M106,62 l12,-6" stroke="${INK}" stroke-width="3"/>
    <path d="M88,90 q12,-6 24,0" stroke="${INK}" stroke-width="3" fill="none"/>
    <path d="M150,60 h40 v28 h-24 l-10,10 v-10 h-6 Z" fill="#f8f0da" stroke="${INK}" stroke-width="2"/><text x="170" y="80" font-size="18" text-anchor="middle" fill="#9b2c2c" font-weight="700">✗</text></g>`,
  vernis: c => `${shadow}<g class="float">
    <path d="M100,26 L170,56 C170,130 140,172 100,196 C60,172 30,130 30,56 Z" fill="${c}" stroke="${INK}" stroke-width="4"/>
    <path d="M100,40 L156,64 C156,124 132,158 100,178 C68,158 44,124 44,64 Z" fill="#d9b25a" opacity=".55"/>
    <path d="M70,60 l20,30 l-12,20 l26,22 M130,70 l-14,24 l18,16 l-10,30 M100,40 v24" stroke="${INK}" stroke-width="2" fill="none"/>
    ${eyes(84, 116, 110, 8, '#fff2c2')}</g>`,
  choeur: c => `${shadow}<g class="float">
    <ellipse cx="88" cy="160" rx="34" ry="26" fill="${c}" transform="rotate(-20 88 160)"/>
    <rect x="114" y="46" width="10" height="114" fill="${c}"/><path d="M124,46 q40,16 26,56 q-4,-30 -26,-34 Z" fill="${c}"/>
    ${eyes(76, 100, 156, 7)}<ellipse cx="88" cy="176" rx="9" ry="6" fill="${INK}"/>
    <path d="M30,90 q10,-10 20,0 M40,70 q10,-10 20,0" stroke="${c}" stroke-width="3" fill="none" opacity=".6"/></g>`,
  censeur: c => `${shadow}<g class="float">
    <path d="M48,200 L58,100 Q100,70 142,100 L152,200 Z" fill="${c}"/>
    <circle cx="100" cy="70" r="36" fill="#d8c8a6" stroke="${INK}" stroke-width="4"/>
    <rect x="56" y="56" width="88" height="22" fill="${INK}" transform="rotate(-6 100 67)"/>
    <path d="M84,96 h32" stroke="${INK}" stroke-width="4"/>
    <g class="sway"><rect x="146" y="96" width="40" height="22" rx="3" fill="#7a2e22" stroke="${INK}" stroke-width="3"/><rect x="160" y="70" width="12" height="28" fill="${INK}"/>
    <text x="166" y="112" font-size="10" text-anchor="middle" fill="#f8f0da" font-weight="700">CENSURÉ</text></g></g>`,
  iconoclaste: c => `${shadow}<g class="float">
    <path d="M44,200 C40,140 60,96 100,92 C140,96 160,140 156,200 Z" fill="${c}"/>
    <path d="M68,96 C66,50 134,50 132,96 Z" fill="${INK}"/><circle cx="88" cy="80" r="6" fill="#ff6b3d" class="glow"/><circle cx="112" cy="80" r="6" fill="#ff6b3d" class="glow"/>
    <g class="swing" style="transform-origin:150px 150px"><rect x="146" y="56" width="8" height="100" fill="#5a3a22"/><rect x="126" y="40" width="48" height="26" rx="3" fill="#777" stroke="${INK}" stroke-width="3"/></g>
    <path d="M30,190 q6,-18 0,-30 q14,10 10,30 Z M60,196 q4,-12 0,-20 q10,6 8,20 Z" fill="#ff8a3d" class="flame"/></g>`,
  silence: c => `<defs><radialGradient id="sil" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#6b7cff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    <circle cx="100" cy="100" r="100" fill="url(#sil)" class="pulse"/>${shadow}
    <g class="float">
    <path d="M20,210 C24,120 50,40 100,22 C150,40 176,120 180,210 Z" fill="${c}"/>
    <path d="M36,210 C40,140 60,70 100,50 C140,70 160,140 164,210" fill="none" stroke="#2c2f45" stroke-width="3"/>
    <ellipse cx="100" cy="104" rx="38" ry="48" fill="#e9e4da" stroke="${INK}" stroke-width="3"/>
    <path d="M78,92 q8,-6 16,0 M106,92 q8,-6 16,0" stroke="${INK}" stroke-width="4" fill="none"/>
    <path d="M78,126 h44" stroke="${INK}" stroke-width="3"/><path d="M82,120 v12 M90,120 v12 M98,120 v12 M106,120 v12 M114,120 v12" stroke="${INK}" stroke-width="2"/>
    <path d="M98,40 v130" stroke="#c9b48a" stroke-width="1" opacity=".3"/>
    <g class="sway"><path d="M150,150 C160,120 168,100 166,80" stroke="#e9e4da" stroke-width="12" stroke-linecap="round" fill="none"/></g>
    ${[0, 1, 2].map(i => `<circle cx="100" cy="104" r="${60 + i * 18}" fill="none" stroke="#6b7cff" stroke-width="1.5" opacity=".4" class="ring" style="animation-delay:${i * 0.7}s"/>`).join('')}</g>`,
};
function enemyArt(key, col) {
  const f = ART[key];
  return `<svg viewBox="-10 -10 220 230" class="blob art-${key}">${f ? f(col) : ''}</svg>`;
}
