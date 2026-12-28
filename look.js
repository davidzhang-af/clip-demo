/* Which design, colors and light or dark setting this visitor sees. Runs in the head, before the page draws.
   A link can carry the choice: ?design=workbench&colors=green&mode=dark. ?design=any picks one at random and keeps it. */
const DESIGNS = [
  { id: 'folder', name: 'Folder', colors: 'indigo', line: 'Bold color fields and clipped cards, like a stack of case folders.', type: 'Public Sans, with Source Serif for reading', good: 'Browsing by picture, and showing it on a big screen.' },
  { id: 'briefing', name: 'Briefing', colors: 'green', line: 'A front page and a long read. White space, thin rules and a serif.', type: 'Newsreader, with Public Sans for buttons', good: 'Reading one case all the way through.' },
  { id: 'workbench', name: 'Workbench', colors: 'graphite', line: 'A menu down the side, a table of cases and more on each screen.', type: 'IBM Plex Sans', good: 'People who use it every week and want to scan quickly.' },
  { id: 'agency', name: 'Agency', colors: 'blue', line: 'Search first, with the layout people know from federal websites.', type: 'Merriweather and Source Sans', good: 'First time visitors who already use government sites.' },
  { id: 'poster', name: 'Poster', colors: 'plum', line: 'Very large type and color tiles. The number comes first.', type: 'Bricolage Grotesque and Public Sans', good: 'Getting attention at a conference or in an email.' }
];
const PALETTES = [
  { id: 'indigo', name: 'Indigo and red', dots: ['#333E98', '#C4202E', '#F6DF9F'] },
  { id: 'green', name: 'Evergreen and mulberry', dots: ['#1E5140', '#8A2456', '#DDE9C4'] },
  { id: 'graphite', name: 'Graphite and teal', dots: ['#2A3138', '#00707A', '#D6ECEE'] },
  { id: 'blue', name: 'Federal blue and gold', dots: ['#1A4480', '#005EA2', '#FFE9A8'] },
  { id: 'plum', name: 'Plum and marigold', dots: ['#56216B', '#C2185B', '#FFC83D'] }
];
const LOOK = { design: 'folder', colors: 'match', mode: 'auto' };
const lookOf = id => DESIGNS.find(d => d.id === id) || DESIGNS[0];
const showLook = () => {
  const r = document.documentElement.dataset;
  r.design = LOOK.design; r.colors = LOOK.colors === 'match' ? lookOf(LOOK.design).colors : LOOK.colors;
  if (LOOK.mode === 'auto') delete r.mode; else r.mode = LOOK.mode;
};
const lookQuery = () => { const q = new URLSearchParams(); if (LOOK.design !== 'folder') q.set('design', LOOK.design); if (LOOK.colors !== 'match') q.set('colors', LOOK.colors); if (LOOK.mode !== 'auto') q.set('mode', LOOK.mode); return q.toString(); };
const keepLook = () => {
  try { localStorage.setItem('clip26.look', JSON.stringify(LOOK)); } catch { /* no storage: the choice lasts until the page closes */ }
  try { const q = lookQuery(); history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); } catch { /* not allowed inside some viewers */ }
};
(() => {
  const ok = { design: v => DESIGNS.some(d => d.id === v), colors: v => v === 'match' || PALETTES.some(p => p.id === v), mode: v => /^(auto|light|dark)$/.test(v) };
  const take = o => { for (const k in ok) if (o && ok[k](o[k])) LOOK[k] = o[k]; };
  let was; try { was = JSON.parse(localStorage.getItem('clip26.look')); } catch { /* same */ }
  const q = Object.fromEntries(new URLSearchParams(location.search));
  if (q.design && q.design !== 'any') { LOOK.any = was?.any; take(q); }
  else { take(was); if (q.design === 'any') { LOOK.any = was?.any || DESIGNS[Math.floor(Math.random() * DESIGNS.length)].id; LOOK.design = LOOK.any; LOOK.colors = 'match'; } take({ colors: q.colors, mode: q.mode }); }
  showLook();
  try { localStorage.setItem('clip26.look', JSON.stringify(LOOK)); } catch { /* same */ }
})();
