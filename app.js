/* CLIP prototype. Plain script, no build step, no network calls.
   State lives in this browser. Order: state, helpers, search, screening, parts, pages, actions, demo, boot. */
{
/* ---------- state ---------- */
const KEY = 'clip26.state';
const ROLES = [
  { n: 'Public visitor', d: 'Reads and searches. No account.' },
  { n: 'Explorer', d: 'Signed in, from government or industry.' },
  { n: 'Contributor', d: 'Verified .gov or .mil account.' },
  { n: 'Reviewer', d: 'Named by the council for a domain.' },
  { n: 'Steward', d: 'Runs the library.' }
];
const SAMPLE_WEAK = {
  id: 'sample-chatbot', art: 'generic', domain: 'service', year: 2026, task: 'Answer common questions faster',
  title: 'A help desk chatbot everyone likes', agency: 'Example agency', where: 'Example office',
  big: 'Not given', bigLabel: 'The submission has no number', summary: 'A made up example of a submission that passes screening and still needs a person to judge it.',
  evidence: 'agency', stage: 1, newest: '2026-11', tags: ['chatbot'],
  challenge: 'The help desk answered the same twenty questions every day.', did: 'We turned on a chatbot on the intranet page.',
  changed: 'Staff say it saves time and they really like it.', wrong: 'Nothing went wrong.',
  steps: [['Turn on the chatbot', ''], ['Tell staff about it', '']], fits: [], skip: [], measure: 'Tickets opened', allies: [], facts: [],
  sources: [{ t: 'Office web page', p: 'Example agency', d: 'November 2026', u: 'https://example.gov/', k: 'Submitted' }], contact: null, also: [], sample: true
};
const fresh = () => ({
  role: 1, q: '', tab: 'cases', sort: 'match', f: { domain: [], evidence: [], stage: [], recent: false },
  clips: { passport: { at: CHECKED, sample: true }, 'pilot-irs': { at: CHECKED, sample: true } },
  notes: { passport: 'Sample note. Ask whether our intake staff can process online requests today.', 'pilot-irs': 'Sample note. Try this for the records scanning problem.' },
  useful: {}, follow: { 'd-acq': true }, compare: [], reuse: {}, asks: {}, plan: null, draft: {}, sent: null,
  queue: [
    { id: 'q1', by: 'VA contributor, sample submission of a real case', at: '2026-12-18', c: QUEUED, ok: 1, checks: {}, st: 'waiting' },
    { id: 'q2', by: 'Made up example', at: '2026-12-22', c: SAMPLE_WEAK, ok: 0, checks: {}, st: 'waiting' }
  ],
  open: 'q1', published: [], archived: {}, checked: {}, noms: [], wanted: [],
  misses: [{ q: 'drone inspection', n: 4, sample: true }, { q: 'grant closeout', n: 3, sample: true }],
  fixes: [], reviewed: {}, vote: { first: '', second: '', works: '', change: '' }, log: [], me: { name: '', org: '', digest: 'monthly' }, tour: -1
});
let S = fresh();
const undo = () => { if (S.tour < 0) return; try { S = { ...fresh(), ...JSON.parse(S.before || '{}') }; } catch { S = fresh(); } S.tour = -1; delete S.before; };
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v) S = { ...fresh(), ...v }; } catch { /* no storage: keep going in memory */ } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* same */ } };

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const safeUrl = u => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const low = t => t.charAt(0).toLowerCase() + t.slice(1);
const list = a => a.map((t, i) => i && /^[A-Z][a-z]/.test(t) ? low(t) : t).join(', ');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const day = s => { const [y, m, d] = s.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
const month = s => { const [y, m] = s.split('-').map(Number); return `${MONTHS[m - 1]} ${y}`; };
const plus6 = s => { const [y, m, d] = s.split('-').map(Number); const t = m + 6; return `${y + (t > 12 ? 1 : 0)}-${String(t > 12 ? t - 12 : t).padStart(2, '0')}-${String(Math.min(d, 28)).padStart(2, '0')}`; };
const plural = (n, a, b) => `${n} ${n === 1 ? a : b || a + 's'}`;
const all = () => [...S.published, ...CASES].filter(c => !S.archived[c.id]);
const find = id => [...S.published, ...CASES].find(c => c.id === id);
const dom = id => DOMAINS.find(d => d.id === id);
const can = n => S.role >= n;
const looks = (...n) => n.includes(LOOK.design);
const SITE = /^(localhost|127\.|.*\.github\.io$)/.test(location.hostname) ? location.origin + location.pathname : 'https://davidzhang-af.github.io/clip-demo/';
const icon = {
  clip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8v9.5a4 4 0 0 0 8 0V6.2a2.7 2.7 0 0 0-5.4 0V17a1.3 1.3 0 0 0 2.6 0V8.5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>'
};
const age = c => {
  if (c.newest === 'undated') return { old: true, text: 'The agency page has no date', why: 'Undated source' };
  const [y, m] = c.newest.split('-').map(Number), n = new Date(), months = (n.getFullYear() - y) * 12 + n.getMonth() + 1 - m;
  return { old: months > 24, text: month(c.newest), why: months > 24 ? 'Newest source is more than two years old' : '' };
};
let timer;
let toastAt = 0;
const toast = m => { toastAt = Date.now(); $('#toast').textContent = m; clearTimeout(timer); timer = setTimeout(() => { $('#toast').textContent = ''; }, 5000); };
/* Spoken only. Waits until typing pauses, and skips repeats. */
let sayT;
const say = m => { clearTimeout(sayT); sayT = setTimeout(() => { if ($('#say').textContent !== m) $('#say').textContent = m; }, 700); };
const note = (what, who) => { S.log.unshift({ what, who: who || ROLES[S.role].n, at: Date.now() }); S.log = S.log.slice(0, 60); };

/* ---------- search ---------- */
const STOP = new Set('a an and are as at be by can do for from get have how i in into is it make my of on or our that the their them this to up us use using we what when where which who why with without you your need want help better more'.split(' '));
const WEAK = new Set(['fast', 'faster', 'speed', 'quick', 'quicker', 'streamline', 'shorten', 'accelerate', 'software', 'new', 'map']);
const stem = w => w.length < 4 || w === 'staffing' ? w : w.replace(/ies$/, 'y').replace(/(ing|ers|er|ed|es|s|ion|ions|ment|ments)$/, '').replace(/e$/, '');
const words = t => (String(t).toLowerCase().match(/[a-z0-9]+/g) || []);
const GROUPS = SYNONYMS.map(g => new Set(g.map(stem)));
const index = new WeakMap();
const fieldsOf = x => {
  if (index.has(x)) return index.get(x);
  const f = x.task !== undefined
    ? [[6, [x.task, x.title, (x.tags || []).join(' ')]], [3, [x.summary, x.bigLabel, x.agency, x.where, dom(x.domain).name]], [1, [x.challenge, x.did, x.changed, x.wrong]]]
    : [[6, [x.t]], [4, [x.n, x.k]], [1, [x.p]]];
  const v = f.map(([w, t]) => [w, new Set(words(t.join(' ')).map(stem))]);
  index.set(x, v); return v;
};
const terms = q => [...new Set(words(q).filter(w => !STOP.has(w)))];
const widen = t => { const s = stem(t); return GROUPS.filter(g => g.has(s)); };
const score = (x, ts) => {
  let total = 0, strong = 0;
  for (const t of ts) {
    const s = stem(t), gs = widen(t); let best = 0;
    for (const [w, set] of fieldsOf(x)) {
      if (set.has(s)) best = Math.max(best, w);
      else if (gs.some(g => [...g].some(k => set.has(k)))) best = Math.max(best, w * .6);
    }
    if (WEAK.has(t)) best *= .25; else if (best >= 1.8) strong++;
    total += best;
  }
  return strong ? total : 0;
};
const rank = (list, q) => {
  const ts = terms(q); if (!ts.length) return list.map(x => ({ x, s: 0 }));
  const r = list.map(x => ({ x, s: score(x, ts) })).filter(r => r.s > 0).sort((a, b) => b.s - a.s);
  return r.filter(k => k.s >= r[0].s * .3);
};
const alsoLooked = q => [...new Set(terms(q).flatMap(t => widen(t).length ? SYNONYMS[GROUPS.indexOf(widen(t)[0])].filter(w => stem(w) !== stem(t)).slice(0, 3) : []))].slice(0, 6);

/* ---------- screening ---------- */
const RULES = [
  { l: 'block', re: /\b\d{3}-\d{2}-\d{4}\b/, n: 'Looks like a Social Security number', f: 'Remove it. Personal information never belongs here.' },
  { l: 'block', re: /source selection (information|sensitive)|see FAR 2\.101/i, n: 'Source selection marking', f: 'Remove the marking and the details behind it. Ask your contracting officer what can be public.' },
  { l: 'block', re: /\bCUI\/\/|controlled unclassified information|for official use only|\bFOUO\b|law enforcement sensitive/i, n: 'Controlled information marking', f: 'Marked material cannot be published. Rewrite from public sources.' },
  { l: 'block', re: /\b(top secret|secret)\/\/|\bNOFORN\b/i, n: 'Classification marking', f: 'Stop here and tell your security office.' },
  { l: 'block', re: /\b(?:\d[ -]?){15,16}\b/, n: 'Looks like a payment card number', f: 'Remove it.' },
  { l: 'block', re: /\b(password|api key|secret key)\s*[:=]\s*\S+/i, n: 'Looks like a password or key', f: 'Remove it and change the password.' },
  { l: 'check', re: /\b[\w.+-]+@[\w-]+\.[\w.]+\b/, n: 'Email address', f: 'Use an office mailbox. A person has to agree before their address appears.' },
  { l: 'check', re: /\(?\b\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/, n: 'Phone number', f: 'Use an office page or mailbox in place of a direct number.' },
  { l: 'check', re: /\b(?:10|172\.(?:1[6-9]|2\d|3[01])|192\.168)(?:\.\d{1,3}){2,3}\b/, n: 'Internal network address', f: 'Remove it.' },
  { l: 'check', re: /\b(proprietary|trade secret|company confidential|business confidential)\b/i, n: 'Vendor rights', f: 'Get written permission, or describe it without the vendor’s material.' },
  { l: 'check', re: /\b(industry leading|best in class|revolutionary|game changing|cutting edge|world class|seamless(?:ly)?|unparalleled|turnkey)\b/i, n: 'Reads like marketing', f: 'Say what it did and by how much.' }
];
const scan = o => Object.entries(o).flatMap(([k, v]) => typeof v === 'string' ? RULES.flatMap(r => {
  const m = v.match(r.re); if (!m) return [];
  const a = Math.max(0, m.index - 28), b = Math.min(v.length, m.index + m[0].length + 28);
  return [{ ...r, k, html: `${a ? '… ' : ''}${esc(v.slice(a, m.index))}<mark>${esc(m[0])}</mark>${esc(v.slice(m.index + m[0].length, b))}${b < v.length ? ' …' : ''}` }];
}) : []);

/* ---------- shared parts ---------- */
const ev = c => `<span class="ev ${c.evidence}"><i></i>${EVIDENCE[c.evidence].name}</span>`;
const clipBtn = c => `<button class="clip" data-act="clip" data-id="${esc(c.id)}" aria-pressed="${!!S.clips[c.id]}" aria-label="${S.clips[c.id] ? 'Clipped' : 'Clip'}: ${esc(c.title)}"><span class="bar">${icon.clip}${S.clips[c.id] ? 'Clipped' : 'Clip'}</span></button>`;
const hue = c => `--d:${dom(c.domain).bg};--di:${dom(c.domain).ink}`;
const cmpBox = c => `<label><input type="checkbox" data-act="cmp" data-id="${esc(c.id)}" ${S.compare.includes(c.id) ? 'checked' : ''}>Compare<span class="vh"> ${esc(c.title)}</span></label>`;
const card = c => { const a = age(c); return `<li class="card" style="${hue(c)}">${clipBtn(c)}<a class="pic" href="#case-${esc(c.id)}" tabindex="-1" aria-hidden="true">${ART(c.art, c.domain)}</a><div class="bd">
  <h3><a href="#case-${esc(c.id)}">${esc(c.task)}</a></h3><p class="res1"><span class="big">${esc(c.big)}</span> <span class="small">${esc(c.bigLabel)}</span></p>
  <p class="small mute">${esc(c.agency)}. ${esc(dom(c.domain).name)}.${c.fresh ? ' <span class="tag r">New</span>' : ''}</p><p class="small">${ev(c)}</p></div>
  <div class="ft"><span class="mute">${a.old ? 'Older source' : esc(a.text)}</span>${cmpBox(c)}</div></li>`; };
const resRow = r => `<li><div><a href="${r.u}" target="_blank" rel="noopener">${esc(r.t)}<span class="vh">, opens in a new tab</span></a><p class="small">${esc(r.n)}</p><p class="small mute">${esc(r.k)} from ${esc(r.p)}. ${esc(dom(r.domain).name)}. Opens their site.</p></div>${can(1) ? `<button class="b" data-act="clipres" data-id="${r.id}" aria-pressed="${!!S.clips['r-' + r.id]}">${icon.clip}${S.clips['r-' + r.id] ? 'Clipped' : 'Clip'}<span class="vh"> ${esc(r.t)}</span></button>` : ''}</li>`;
const idxRow = c => `<li style="${hue(c)}"><a href="#case-${esc(c.id)}"><span class="pic">${ART(c.art, c.domain)}</span><span><strong>${esc(c.task)}</strong><span class="mute small">${esc(c.agency)}</span></span><span class="r"><b>${esc(c.big)}</b> <span class="small mute">${esc(c.bigLabel)}</span></span><span class="e">${ev(c)}</span></a></li>`;
/* The Workbench design shows cases as a table. The others show the same facts as rows, cards or tiles. */
const table = (cs, pick) => `<table class="dt stackt"><thead><tr><th scope="col">Case</th><th scope="col">Result</th><th scope="col">Agency</th><th scope="col">Evidence</th><th scope="col">Newest source</th>${pick ? '<th scope="col">Compare</th><th scope="col">Clip</th>' : ''}</tr></thead><tbody>${cs.map(c => `<tr><th scope="row"><a href="#case-${esc(c.id)}">${esc(c.task)}</a>${c.fresh ? ' <span class="tag r">New</span>' : ''}<span class="small mute">${esc(dom(c.domain).name)}</span></th><td data-l="Result"><strong>${esc(c.big)}</strong> <span class="small">${esc(c.bigLabel)}</span></td><td data-l="Agency">${esc(c.agency)}</td><td data-l="Evidence">${ev(c)}</td><td data-l="Newest source">${c.newest === 'undated' ? 'Undated' : esc(age(c).text)}</td>${pick ? `<td class="pk">${cmpBox(c)}</td><td class="pk">${clipBtn(c)}</td>` : ''}</tr>`).join('')}</tbody></table>`;
const idx = (cs, gap = 22) => `<div style="margin-top:${gap}px">${looks('workbench') ? table(cs) : `<ul class="idx cases">${cs.map(idxRow).join('')}</ul>`}</div>`;
const next = c => { const o = all().filter(x => x.id !== c.id), k = o.filter(x => x.domain === c.domain), t = rank(o, c.tags.join(' ')).map(r => r.x); return [...new Set([...k, ...t, ...o])].slice(0, 3); };
const HOW = () => `<ol>${[['Search', 'Describe the problem in everyday words.'], ['Clip', 'Keep the cases that fit your office.'], ['Plan', 'Turn one into steps, owners and a target.'], ['Report back', 'Say if it worked, so the next team knows.']].map(([t, x]) => `<li><strong>${t}</strong><span>${x}</span></li>`).join('')}</ol>`;
const empty = (h, p, b = '') => `<div class="empty"><h2>${h}</h2><p>${p}</p>${b ? `<div class="row">${b}</div>` : ''}</div>`;
const bandHead = (h, p) => `<div class="sb"><div class="stack"><h1 tabindex="-1">${h}</h1>${p ? `<p class="lead mute">${p}</p>` : ''}</div></div>`;

/* ---------- pages ---------- */
const P = {};

P.home = () => {
  const c = find('passport'), n = Object.values(S.reuse).flat().length, team = TEAMS[2];
  const wrong = [
    ['500,000', 'people applied through State’s first online passport system. Then it was paused and rebuilt.', 'passport'],
    ['6 days', 'is how far Pilot IRS missed its own 90 day goal. The program told everyone.', 'pilot-irs'],
    ['$27.5 million', 'is how much more six departments paid in one month because they moved late.', 'telecom-exit'],
    ['4 sites', 'tried a lifesaving VA practice without success. VA lists them beside the 100 that succeeded.', 'naloxone']
  ];
  return `<section class="hero band"><div class="in"><div>
    <h1 tabindex="-1">What are you trying to get done?</h1>
    <p class="lead" style="margin-top:14px"><strong>CLIP is the Curated Library of Innovation Practices.</strong> Find out how another federal team did it, what went wrong for them and how to repeat it in your agency.</p>
    <form class="ask" data-form="ask" role="search"><label class="vh" for="ask">Describe the problem</label><input id="ask" name="q" autocomplete="off" placeholder="Describe the problem"><button class="b p">${icon.search}Search</button></form>
    <div class="chips" role="group" aria-label="Try one of these">${TASK_PROMPTS.map(t => `<button data-act="ask" data-q="${t}">${t}</button>`).join('')}</div>
    <a class="b watch" href="#video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>Watch the video demo</a>
  </div><article class="spot" aria-label="Featured case">${clipBtn(c)}<div class="pic">${ART(c.art, c.domain, ART_LABEL[c.art])}</div><div class="bd"><a class="tt" href="#case-passport">${esc(c.title)}</a><p>${esc(c.summary)}</p></div></article></div></section>
  <section class="band how"><div class="in"><h2 class="vh">How CLIP works</h2>${HOW()}</div></section>
  <section class="band"><div class="in"><div class="sb"><div><h2>Start from the problem</h2><p class="mute" style="margin-top:6px">Each case shows its result and who reported it.</p></div><a href="#library">Open the library</a></div>
    ${idx(all())}</div></section>
  <section class="manila band"><div class="in"><h2>The part most case studies leave out</h2><p class="lead" style="margin-top:10px">Every case in CLIP has to say what went wrong. A writer cannot submit without it.</p>
    <div class="four">${wrong.map(([b, t, id]) => `<div><b>${b}</b><p>${t}</p><a href="#case-${id}">Read the case<span class="vh">: ${esc(find(id).title)}</span></a></div>`).join('')}</div></div></section>
  <section class="band"><div class="in two"><div class="stack"><h2>Meet the innovators</h2><h3>${esc(team.name)}, ${esc(team.agency)}</h3><p class="lead">${esc(team.line)}</p><p>Ask them: ${esc(team.ask.charAt(0).toLowerCase() + team.ask.slice(1))}.</p><p><a href="#innovators">See all five teams and nominate one</a></p></div>
    <div class="stack"><h2>Bring back the result</h2><p class="lead">Tried something from the library? Say whether it worked, what you changed and what you would tell the next team. Attempts that stopped count too.</p>
    <p>${n ? `${plural(n, 'report')} so far in this demo.` : 'Nobody has reported back in this demo yet.'}</p><p><a class="b" href="#library">Pick a case and report back</a></p></div></div></section>`;
};

const matchCases = () => {
  const f = S.f;
  let r = rank(all(), S.q).filter(({ x }) => (!f.domain.length || f.domain.includes(x.domain)) && (!f.evidence.length || f.evidence.includes(x.evidence)) && (!f.stage.length || f.stage.includes(x.stage)) && (!f.recent || !age(x).old));
  if (S.sort === 'new') r = [...r].sort((a, b) => (b.x.newest === 'undated' ? '0' : b.x.newest).localeCompare(a.x.newest === 'undated' ? '0' : a.x.newest));
  if (S.sort === 'evidence') { const o = ['independent', 'mixed', 'agency', 'press', 'vendor']; r = [...r].sort((a, b) => o.indexOf(a.x.evidence) - o.indexOf(b.x.evidence)); }
  return r;
};
const matchRes = () => rank(RESOURCES, S.q).filter(({ x }) => !S.f.domain.length || S.f.domain.includes(x.domain));
const results = () => {
  const cs = matchCases(), rs = matchRes(), q = S.q.trim(), top = cs.slice(0, 3).filter((r, i) => !i || r.s >= cs[0].s * .5), more = q ? alsoLooked(q) : [];
  const seg = `<div class="seg" role="group" aria-label="Kind of result"><button data-act="tab" data-v="cases" aria-pressed="${S.tab === 'cases'}">Cases, ${cs.length}</button><button data-act="tab" data-v="resources" aria-pressed="${S.tab === 'resources'}">Guides and templates, ${rs.length}</button></div>`;
  const ans = q && top.length && S.tab === 'cases' ? `<section class="ans" aria-labelledby="ans-h"><h2 id="ans-h" style="font-size:21px">What the library says</h2><ul>${top.map(({ x }) => `<li>${esc(x.summary)} <a href="#case-${esc(x.id)}">${esc(x.agency)}, ${EVIDENCE[x.evidence].name.toLowerCase()}</a></li>`).join('')}</ul><p class="small mute" style="margin-top:14px">These lines are copied from the case pages. Nothing here is generated.${more.length ? ` We also looked for ${more.join(', ')}.` : ''}</p></section>` : '';
  let body;
  if (S.tab === 'cases') body = cs.length ? `<h2 class="vh">Cases</h2>${looks('workbench') ? table(cs.map(({ x }) => x), true) : `<ul class="grid cards">${cs.map(({ x }) => card(x)).join('')}</ul>`}`
    : q ? empty(`No case for “${esc(q)}” yet`, rs.length ? 'There are guides that may help. You can also ask for a case, and a steward will look for one.' : 'Ask for it. A steward sees what people could not find and looks for a team that has done it.', `${rs.length ? '<button class="b" data-act="tab" data-v="resources">See the guides</button>' : ''}<button class="b p" data-act="want" data-q="${esc(q)}">Ask for this case</button>`)
      : empty('No case fits these filters', 'Clear one or two and look again.', '<button class="b" data-act="clear">Clear filters</button>');
  else body = rs.length ? `<ul class="res">${rs.map(({ x }) => resRow(x)).join('')}</ul>` : empty('No guide matches', 'Try fewer words, or look at the cases.', '<button class="b" data-act="tab" data-v="cases">See the cases</button>');
  return `<div class="sb"><p><strong>${q ? `Results for “${esc(q)}”` : 'Everything in the library'}</strong></p><label class="row">Sort by <select id="sort" class="inp" style="width:auto;min-height:44px" data-in="sort"><option value="match" ${S.sort === 'match' ? 'selected' : ''}>${q ? 'Best match' : 'Library order'}</option><option value="new" ${S.sort === 'new' ? 'selected' : ''}>Newest source</option><option value="evidence" ${S.sort === 'evidence' ? 'selected' : ''}>Strongest evidence</option></select></label></div>${seg}${ans}${body}`;
};
const refresh = () => { $('#results').innerHTML = results(); say(`${plural(matchCases().length, 'case')} and ${plural(matchRes().length, 'guide')}${S.q.trim() ? ` for ${S.q.trim()}` : ''}`); };
const anyF = () => !!(S.f.domain.length || S.f.evidence.length || S.f.stage.length || S.f.recent);
P.library = () => {
  const n = (k, v) => all().filter(c => c[k] === v).length, F = S.f;
  const box = (k, v, t, c) => `<label><input type="checkbox" id="f-${k}-${v}" data-act="filter" data-k="${k}" data-v="${v}" ${F[k].includes(v) ? 'checked' : ''}>${t}<span class="c">${c}</span></label>`;
  return `<div class="band"><div class="in">${bandHead('Library', `${['Ten', 'Eleven', 'Twelve', 'Thirteen'][all().length - 10] || all().length} cases, each checked against public sources, and the guides that go with them.`)}
    <form class="find" data-form="find" role="search" style="margin:26px 0 34px"><label class="vh" for="q">Search the library</label><input class="inp" id="q" name="q" data-in="q" value="${esc(S.q)}" placeholder="Describe the problem" autocomplete="off"><button class="b p">${icon.search}Search</button></form>
    <div class="lib"><div class="fil"><details ${innerWidth > 1020 && !looks('workbench', 'poster') || anyF() ? 'open' : ''}><summary style="font-weight:700;min-height:44px;cursor:pointer">Filters</summary><div>
      <fieldset><legend>Domain</legend>${DOMAINS.map(d => box('domain', d.id, d.name, n('domain', d.id))).join('')}</fieldset>
      <fieldset><legend>Evidence</legend>${Object.entries(EVIDENCE).map(([k, e]) => box('evidence', k, e.name, n('evidence', k))).join('')}</fieldset>
      <fieldset><legend>How far it has traveled</legend>${STAGES.map(s => box('stage', s.id, s.name, n('stage', s.id))).join('')}</fieldset>
      <fieldset><legend>Age</legend><label><input type="checkbox" id="f-recent" data-act="recent" ${F.recent ? 'checked' : ''}>Source from the last two years</label></fieldset>
      <button class="t" id="clearf" data-act="clear" ${anyF() ? '' : 'hidden'}>Clear filters</button></div></details></div><div id="results">${results()}</div></div></div></div>`;
};

const toc = c => `<nav class="toc" aria-labelledby="toc-h"><h2 id="toc-h">On this page</h2><ul>${[['problem', 'The problem'], ['did', 'What they did'], ['changed', 'What changed'], ['wrong', 'What went wrong'], ...(c.steps.length ? [['repeat', c.stage ? 'Repeat it' : 'Avoid it']] : []), ['reuse', 'Who else has tried it']].map(([i, t]) => `<li><button class="t" data-act="jump" data-id="${i}">${t}</button></li>`).join('')}</ul></nav>`;
const trust = c => { const a = age(c), k = S.checked[c.id] || CHECKED; return `<aside class="side" aria-labelledby="tr-h"><h2 id="tr-h">Can you trust it?</h2>${c.disclose ? `<p class="disc"><strong>Who gains from this case.</strong> ${esc(c.disclose)}</p>` : ''}<dl>
  <dt>${ev(c)}</dt><dd>${EVIDENCE[c.evidence].note}</dd>
  <dt>${c.stage ? STAGES[c.stage - 1].name : 'A warning'}</dt><dd>${c.stage ? `<span class="lad" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= c.stage ? 'fill' : ''}"></i>`).join('')}</span>${STAGES[c.stage - 1].note}` : 'This case shows what to avoid.'}</dd>
  <dt>Newest source: ${esc(a.text)}</dt><dd>${a.old ? (c.newest === 'undated' ? 'We cannot tell how old the numbers are. Ask the team what is current.' : 'That is more than two years ago. Ask the team what has changed.') : 'Less than two years old.'}</dd>
  <dt>${S.checked[c.id] ? 'Confirmed by a steward' : 'Checked against its sources'}</dt><dd>${day(k)}. Due again ${day(plus6(k))}.</dd>
  <dt>${S.reviewed[c.id] ? 'Reviewed by the agency' : 'Not yet reviewed by the agency'}</dt><dd>${S.reviewed[c.id] ? `Recorded by a steward on ${day(S.reviewed[c.id])}, in this demo.` : 'CLIP wrote this summary from public sources.'} <button class="t small" data-act="fix" data-id="${esc(c.id)}">Suggest a correction</button></dd></dl>
  <h3 style="margin-top:26px">Sources</h3><ul class="srcs">${c.sources.map(s => `<li>${safeUrl(s.u) ? `<a href="${esc(safeUrl(s.u))}" target="_blank" rel="noopener">${esc(s.t)}<span class="vh">, opens in a new tab</span></a>` : esc(s.t)}<small>${esc(s.p)}, ${esc(s.d)}. ${s.k === 'Press' ? 'News report.' : s.k === 'Independent' ? 'Independent review.' : s.k === 'Agency' ? 'Agency page.' : s.k === 'Vendor' ? 'Company page.' : 'Submitted link.'}</small></li>`).join('')}</ul>
  ${c.contact ? `<h3 style="margin-top:26px">Who to ask</h3><p class="small" style="margin-top:8px"><a href="${esc(c.contact.u)}" target="_blank" rel="noopener">${esc(c.contact.t)}<span class="vh">, opens in a new tab</span></a></p>` : ''}</aside>`; };
const reuseLog = c => {
  const mine = S.reuse[c.id] || [], r = c.reuse, st = { ok: 'Working', prog: 'In progress', stop: 'Stopped' };
  return `${r ? `<div class="tally" aria-hidden="true"><i style="flex:${r.ok};background:var(--good)"></i><i style="flex:${r.prog};background:var(--amber)"></i><i style="flex:${r.stop};background:var(--redfill)"></i></div><ul class="key">${[[r.ok, 'succeeded', '--good'], [r.prog, 'in progress', '--amber'], [r.stop, 'unsuccessful', '--redfill']].filter(k => k[0]).map(k => `<li><i style="background:var(${k[2]})"></i><strong>${k[0]}</strong> ${k[1]}</li>`).join('')}</ul><p class="small mute">Source: ${esc(r.src)}.</p>` : ''}
    ${mine.length ? `<ul class="log" style="margin-top:18px">${mine.map((m, i) => `<li><strong>${st[m.st]}</strong> at ${esc(m.where)} <span class="mute small">Added in this demo</span><p style="margin-top:6px">${esc(m.what)}</p>${m.fit ? `<p class="small mute" style="margin-top:4px">Changed to fit: ${esc(m.fit)}</p>` : ''}<button class="t small" data-act="unreport" data-id="${esc(c.id)}" data-i="${i}">Remove</button></li>`).join('')}</ul>` : r ? '' : '<p>No one has reported back yet.</p>'}`;
};
P.case = id => {
  const c = find(id);
  if (!c) return `<div class="band"><div class="in">${bandHead('That case is not here')}<p style="margin-top:20px"><a class="b" href="#library">Open the library</a></p></div></div>`;
  const d = dom(c.domain), dk = d.ink !== '#fff', asks = S.asks[c.id] || [], also = (c.also || []).map(i => RESOURCES.find(r => r.id === i)).filter(Boolean);
  return `<div class="cov band ${dk ? 'dk' : 'onfield'}" style="--d:${d.bg};--di:${d.ink}"><div class="in"><div>${looks('workbench', 'agency') ? `<nav class="crumb" aria-label="Breadcrumb"><ol><li><a href="#home">Home</a></li><li><a href="#library">Library</a></li><li aria-current="page">${esc(c.task)}</li></ol></nav>` : `<p class="task">${esc(c.task)}</p>`}<h1 tabindex="-1">${esc(c.title)}</h1><p class="lead">${esc(c.summary)}</p><p style="margin-top:14px">${esc(c.agency)}${c.where ? `, ${esc(c.where)}` : ''}. Started ${c.year}.</p>
    <div class="row">${clipBtn(c)}<button class="b p" data-act="plan" data-id="${esc(c.id)}">Make a plan from this</button><button class="b" data-act="report" data-id="${esc(c.id)}">Report back</button></div></div><div class="pic">${ART(c.art, c.domain, ART_LABEL[c.art])}</div></div></div>
  <div class="nums band" style="padding-block:clamp(26px,3vw,40px)"><div class="in"><div class="k"><b>${esc(c.big)}</b><span>${esc(c.bigLabel)}</span>${c.sources[c.bigSrc] ? `<a href="${esc(c.sources[c.bigSrc].u)}" target="_blank" rel="noopener">${esc(c.sources[c.bigSrc].p)}<span class="vh">, opens in a new tab</span></a>` : ''}</div>${c.facts.map(f => `<div class="k"><b>${esc(f[0])}</b><span>${esc(f[1])}</span><a href="${esc(c.sources[f[2]].u)}" target="_blank" rel="noopener">${esc(c.sources[f[2]].p)}<span class="vh">, opens in a new tab</span></a></div>`).join('')}</div></div>
  <div class="band"><div class="in read">${looks('workbench', 'agency') ? toc(c) : ''}<div class="prose"><section><h2 id="problem">The problem</h2><p>${esc(c.challenge)}</p></section><section><h2 id="did">What they did</h2><p>${esc(c.did)}</p></section><section><h2 id="changed">What changed</h2><p>${esc(c.changed)}</p></section><section class="wrong" id="wrong"><h2>What went wrong</h2><p>${esc(c.wrong)}</p></section>${c.clip ? `<section><h2>See it in use</h2><p>${c.clip.length}, no sound, with a made up requirement. The captions are in the picture.</p><video class="film" controls playsinline preload="none" poster="${c.clip.poster}" width="1920" height="1080" aria-label="${esc(c.clip.label)}. The steps are written out below."><source src="${c.clip.src}" type="video/mp4"></video><ol class="cs">${c.clip.steps.map(x => `<li>${x}</li>`).join('')}</ol></section>` : ''}</div>${trust(c)}</div></div>
  ${c.steps.length ? `<section class="field onfield band" id="repeat"><div class="in two"><div><h2>${c.stage ? 'Repeat it in your agency' : 'Avoid it in your agency'}</h2><ol class="steps">${c.steps.map(s => `<li><strong>${esc(s[0])}</strong><span>${esc(s[1])}</span></li>`).join('')}</ol></div>
    <div class="stack">${c.fits.length ? `<h3>Good fit when</h3><ul class="fit">${c.fits.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}${c.skip.length ? `<h3 style="margin-top:28px">Think twice when</h3><ul class="fit no">${c.skip.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}${c.measure ? `<h3 style="margin-top:28px">Measure this</h3><p>${esc(c.measure)}.</p>` : ''}${c.allies.length ? `<h3 style="margin-top:28px">Bring these people in</h3><p>${esc(list(c.allies))}.</p>` : ''}
    <p class="small" style="margin-top:28px">Steps and fit are the CLIP editor’s reading of the sources.${S.reviewed[c.id] ? '' : ' The agency has not reviewed them.'} Check current rules with your own counsel before you act.</p><div class="row" style="margin-top:18px"><button class="b" data-act="plan" data-id="${esc(c.id)}">Make a plan from this</button><button class="b" data-act="copy" data-id="${esc(c.id)}">Copy to share</button></div></div></div></section>` : ''}
  <div class="band"><div class="in two"><section id="reuse"><h2>Who else has tried it</h2><div style="margin-top:14px">${reuseLog(c)}</div><p style="margin-top:18px"><button class="b" data-act="report" data-id="${esc(c.id)}">Report back</button></p></section>
    <section><h2>Questions for the team</h2>${asks.length ? `<ul class="log" style="margin-top:14px">${asks.map((a, i) => `<li>${esc(a.t)}<p class="small mute">${esc(a.by)}, ${day(a.at)}. Waiting for a moderator.</p><button class="t small" data-act="unask" data-id="${esc(c.id)}" data-i="${i}">Remove</button></li>`).join('')}</ul>` : ''}<form data-form="question" data-id="${esc(c.id)}"><label class="f" for="askq"><span>Ask something</span><small>A moderator reads it before the team sees it.</small><textarea class="inp" id="askq" name="t" maxlength="600" required></textarea></label><button class="b" style="margin-top:10px">Send question</button></form></section></div></div>
  <div class="band" style="padding-top:0"><div class="in two"><section>${also.length ? `<h2>Guides and templates</h2><ul class="res" style="margin-top:16px">${also.map(resRow).join('')}</ul>` : '<h2>Guides and templates</h2><p style="margin-top:12px">None linked yet.</p>'}</section><section class="stack"><h2>Working files</h2>${can(2) ? '<p>Solicitation text, templates and samples from the team appear here for .gov and .mil accounts. This demo has none attached.</p>' : `<p>Files from the team are open to .gov and .mil accounts. You are viewing as ${/^[AEIOU]/.test(ROLES[S.role].n) ? 'an' : 'a'} ${ROLES[S.role].n.toLowerCase()}.</p>`}
    <h3 style="margin-top:26px">Keep track of this case</h3><div class="row"><button class="b ${S.useful[c.id] ? 'on' : ''}" data-act="useful" data-id="${esc(c.id)}" aria-pressed="${!!S.useful[c.id]}">${S.useful[c.id] ? 'Marked useful' : 'Mark as useful'}</button><button class="b ${S.follow[c.id] ? 'on' : ''}" data-act="follow" data-id="${esc(c.id)}" aria-pressed="${!!S.follow[c.id]}">${S.follow[c.id] ? 'Following' : 'Follow updates'}</button><button class="b ${S.compare.includes(c.id) ? 'on' : ''}" data-act="cmpbtn" data-id="${esc(c.id)}" aria-pressed="${S.compare.includes(c.id)}">${S.compare.includes(c.id) ? 'In comparison' : 'Compare'}</button></div></section></div></div>
  <section class="band" style="padding-top:0"><div class="in"><h2>Read next</h2>${idx(next(c), 18)}</div></section>`;
};

P.compare = () => {
  const cs = S.compare.map(find).filter(Boolean);
  const row = (h, f) => `<tr role="row"><th scope="row" role="rowheader">${h}</th>${cs.map(c => `<td role="cell">${f(c)}</td>`).join('')}</tr>`;
  return `<div class="band"><div class="in">${bandHead('Compare', 'Up to three cases side by side.')}<div style="margin-top:28px">${cs.length < 2 ? empty('Pick at least two cases', 'Tick Compare on any card in the library.', '<a class="b p" href="#library">Open the library</a>') : `<div class="scroll" tabindex="0" role="region" aria-label="Comparison table"><table class="cmp" role="table" style="--n:${cs.length}"><thead role="rowgroup"><tr role="row"><td role="cell"></td>${cs.map(c => `<th scope="col" role="columnheader"><div style="aspect-ratio:480/300;overflow:hidden;border-radius:4px;margin-bottom:12px">${ART(c.art, c.domain)}</div><a href="#case-${esc(c.id)}" style="font-size:18px;line-height:1.25;display:block">${esc(c.title)}</a><button class="t small" data-act="cmpbtn" data-id="${esc(c.id)}">Remove<span class="vh"> ${esc(c.title)}</span></button></th>`).join('')}</tr></thead><tbody role="rowgroup">
    ${row('Result', c => `<strong style="font-size:22px">${esc(c.big)}</strong><br>${esc(c.bigLabel)}`)}${row('Agency', c => esc(c.agency))}${row('Evidence', c => ev(c))}${row('Newest source', c => esc(age(c).text) + (age(c).old ? '<br><span class="small mute">Ask what has changed</span>' : ''))}${row('How far it has traveled', c => c.stage ? STAGES[c.stage - 1].name : 'A warning')}${row('What went wrong', c => esc(c.wrong))}${row('First step', c => esc(c.steps[0]?.[0] || 'Not given'))}${row('Good fit when', c => c.fits.map(esc).join('. ') || 'Not given')}${row('Think twice when', c => c.skip.map(esc).join('. ') || 'Not given')}${row('Bring in', c => esc(list(c.allies)) || 'Not given')}
    <tr role="row"><th scope="row" role="rowheader"><span class="vh">Next step</span></th>${cs.map(c => `<td role="cell"><button class="b" data-act="plan" data-id="${esc(c.id)}">Make a plan<span class="vh"> from ${esc(c.title)}</span></button></td>`).join('')}</tr></tbody></table></div>`}</div></div></div>`;
};

P.clips = () => {
  const ids = Object.keys(S.clips), cs = ids.map(find).filter(Boolean), rs = ids.filter(i => i.startsWith('r-')).map(i => RESOURCES.find(r => 'r-' + r.id === i)).filter(Boolean);
  const fol = Object.keys(S.follow).filter(k => S.follow[k]);
  return `<div class="band"><div class="in"><div class="sb">${bandHead('My clips', 'What you saved, and why. Only you see your notes.')}<div class="row">${cs.length ? '<button class="b p" data-act="planall">Make a plan from these</button><button class="b" data-act="copyclips">Copy as a briefing</button>' : ''}</div></div>
    <div style="margin-top:36px">${cs.length ? `<h2 class="vh">Cases</h2><ul class="grid mine">${cs.map(c => `<li class="card">${clipBtn(c)}<a class="pic" href="#case-${esc(c.id)}" tabindex="-1" aria-hidden="true">${ART(c.art, c.domain)}</a><div class="bd" style="padding-bottom:18px"><h3><a href="#case-${esc(c.id)}">${esc(c.title)}</a></h3><p class="small mute">${esc(c.big)} ${esc(c.bigLabel)}</p><label class="f" for="n-${esc(c.id)}" style="margin-top:4px"><span class="small">Why I saved it</span><textarea class="inp" id="n-${esc(c.id)}" data-in="note" data-id="${esc(c.id)}">${esc(S.notes[c.id] || '')}</textarea></label></div></li>`).join('')}</ul>` : empty('Nothing clipped yet', 'Press Clip on any case to keep it here.', '<a class="b p" href="#library">Open the library</a>')}</div>
    ${rs.length ? `<h2 style="margin-top:52px">Guides and templates</h2><ul class="res" style="margin-top:16px">${rs.map(resRow).join('')}</ul>` : ''}</div></div>
  <div class="band" style="background:var(--wash)"><div class="in two"><section><h2>Following</h2><p style="margin-top:8px">You hear when a case is added, changed or retired.</p><div class="row" style="margin-top:16px">${DOMAINS.map(d => `<button class="b ${S.follow['d-' + d.id] ? 'on' : ''}" data-act="follow" data-id="d-${d.id}" aria-pressed="${!!S.follow['d-' + d.id]}">${d.name}</button>`).join('')}</div>${fol.filter(k => !k.startsWith('d-')).length ? `<ul class="log" style="margin-top:18px">${fol.filter(k => find(k)).map(k => `<li><a href="#case-${esc(k)}">${esc(find(k).title)}</a></li>`).join('')}</ul>` : ''}</section>
    <section><h2>Your profile</h2><label class="f" for="me-name"><span>Name</span><small>Shown when you report back or ask a question.</small><input class="inp" id="me-name" data-in="me" data-k="name" value="${esc(S.me.name)}" autocomplete="off"></label><label class="f" for="me-org"><span>Organization</span><input class="inp" id="me-org" data-in="me" data-k="org" value="${esc(S.me.org)}" autocomplete="off"></label><label class="f" for="me-digest"><span>Email me</span><select class="inp" id="me-digest" data-in="me" data-k="digest">${[['each', 'Each time something changes'], ['monthly', 'Once a month'], ['never', 'Never']].map(([v, t]) => `<option value="${v}" ${S.me.digest === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label><p class="hint" style="margin-top:8px">The demo does not send email.</p></section></div></div>`;
};

/* plan */
const makePlan = ids => { const cs = ids.map(find).filter(Boolean); return { ids: cs.map(c => c.id), problem: '', where: '', now: '', goal: '', start: '', steps: cs.flatMap(c => c.steps.map(s => ({ t: s[0], d: s[1], from: c.id, who: '', done: false }))) }; };
const planText = () => {
  const p = S.plan, cs = p.ids.map(find).filter(Boolean), L = [];
  L.push(`# Pilot plan: ${cs[0] ? low(cs[0].task) : 'untitled'}`, '', TESTLINE, '', `**Where:** ${p.where || 'Not filled in'}`, `**Start:** ${p.start || 'Not filled in'}`, '', '## The problem', p.problem || 'Not filled in', '', '## What we are borrowing');
  cs.forEach(c => L.push(`* ${c.title} (${c.agency}). ${c.big} ${c.bigLabel}. ${EVIDENCE[c.evidence].name}.`));
  L.push('', '## What went wrong for them'); cs.forEach(c => L.push(`* ${c.agency}: ${c.wrong}`));
  L.push('', '## Steps'); p.steps.forEach((s, i) => L.push(`${i + 1}. ${s.t}. ${s.d}${s.who ? ` Owner: ${s.who}.` : ''}${s.done ? ' Done.' : ''}`));
  L.push('', '## How we will know', `Measure: ${cs.map(c => c.measure).filter(Boolean).join('; ')}`, `Today: ${p.now || 'Not filled in'}`, `Goal: ${p.goal || 'Not filled in'}`, '', '## Who needs to agree', list([...new Set(cs.flatMap(c => c.allies))]), '', '## Sources');
  cs.forEach(c => c.sources.forEach(s => L.push(`* ${s.t}, ${s.p}, ${s.d}. ${s.u}`)));
  return L.join('\n');
};
const planView = () => {
  const p = S.plan, cs = p.ids.map(find).filter(Boolean), nf = '<span class="mute">Not filled in</span>', done = p.steps.filter(s => s.done).length;
  return `<h2>Pilot plan: ${esc(low(cs[0].task))}</h2><p style="margin-top:8px">${p.where ? esc(p.where) : 'Your office'}${p.start ? `. Starts ${esc(p.start)}` : ''}. ${done} of ${p.steps.length} steps done.</p>
    <h3>The problem</h3><p>${p.problem ? esc(p.problem) : nf}</p><h3>What we are borrowing</h3><ul>${cs.map(c => `<li>${esc(c.title)}, ${esc(c.agency)}. ${esc(c.big)} ${esc(c.bigLabel)}.</li>`).join('')}</ul>
    <h3>What went wrong for them</h3><ul>${cs.map(c => `<li>${esc(c.wrong.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.'))}</li>`).join('')}</ul><h3>How we will know</h3><p>${cs.map(c => esc(c.measure)).join('. ')}.</p><p>Today: ${p.now ? esc(p.now) : nf}<br>Goal: ${p.goal ? esc(p.goal) : nf}</p><h3>Who needs to agree</h3><p>${esc(list([...new Set(cs.flatMap(c => c.allies))]))}.</p>`;
};
P.plan = () => {
  if (!S.plan || !S.plan.ids.map(find).filter(Boolean).length) return `<div class="band"><div class="in">${bandHead('Pilot plan', 'Turn a case into steps, owners and a number to beat.')}<div style="margin-top:28px">${empty('No plan yet', 'Open a case and press “Make a plan from this”. The steps come with it.', '<a class="b p" href="#library">Pick a case</a>')}</div></div></div>`;
  const p = S.plan, fld = (k, l, h, area) => `<label class="f" for="pl-${k}"><span>${l}</span>${h ? `<small>${h}</small>` : ''}${area ? `<textarea class="inp" id="pl-${k}" data-in="plan" data-k="${k}">${esc(p[k])}</textarea>` : `<input class="inp" id="pl-${k}" data-in="plan" data-k="${k}" value="${esc(p[k])}" autocomplete="off">`}</label>`;
  return `<div class="band"><div class="in"><div class="sb">${bandHead('Pilot plan', 'Start small, name an owner for each step and pick the number you want to move.')}<div class="row"><button class="b p" data-act="copyplan">Copy the plan</button><button class="b" id="saveplan" data-act="saveplan" ${canSave ? '' : 'hidden'}>Save as a file</button><button class="b" data-act="dropplan">Start over</button></div></div>
    <div class="work" style="margin-top:20px"><div>${fld('problem', 'What is the problem in your office?', 'One or two sentences. Who has it, and how often?', 1)}<div class="two" style="gap:0 24px">${fld('where', 'Your office')}${fld('start', 'Start date')}${fld('now', 'The number today', 'Your baseline')}${fld('goal', 'The number you want', 'Your target')}</div>
      <h2 style="margin-top:44px">Steps</h2><p class="mute" style="margin-top:6px">Taken from ${p.ids.map(find).filter(Boolean).map(c => `<a href="#case-${esc(c.id)}">${esc(c.title)}</a>`).join(' and ')}. Remove what does not fit.</p>
      <ul class="todo" style="margin-top:16px">${p.steps.map((s, i) => `<li><input type="checkbox" id="st-${i}" data-act="stepdone" data-i="${i}" ${s.done ? 'checked' : ''}><div><label for="st-${i}"><strong>${esc(s.t)}</strong></label><p class="small mute">${esc(s.d)}</p><button class="t small" data-act="stepdrop" data-i="${i}">Remove<span class="vh"> step: ${esc(s.t)}</span></button></div><input class="inp" id="who-${i}" data-in="who" data-i="${i}" value="${esc(s.who)}" placeholder="Owner" aria-label="Owner for: ${esc(s.t)}" autocomplete="off"></li>`).join('')}</ul>
      <form data-form="addstep" class="find" style="margin-top:12px"><label class="vh" for="newstep">Add your own step</label><input class="inp" id="newstep" name="t" placeholder="Add your own step" autocomplete="off"><button class="b">Add</button></form></div>
    <div class="sticky"><div class="plan" id="planview">${planView()}</div><p class="small" style="margin-top:12px">When the pilot ends, <button class="t small" data-act="report" data-id="${esc(p.ids[0])}">report back on ${esc(low(find(p.ids[0]).title))}</button>. That is how the next team learns.</p></div></div></div></div>`;
};

/* share */
const FIELDS = { task: 'Task', title: 'Title', challenge: 'Problem', did: 'What you did', changed: 'What changed', wrong: 'What went wrong', steps: 'Steps', source: 'Source', agency: 'Agency', where: 'Office', big: 'Main number', bigLabel: 'Number label' };
const needs = d => {
  const n = [];
  if (!(d.task || '').trim()) n.push(['task', 'Name the task']);
  if (!(d.title || '').trim()) n.push(['title', 'Add a title']);
  if (!(d.agency || '').trim()) n.push(['agency', 'Name the agency']);
  if (!(d.challenge || '').trim()) n.push(['challenge', 'Describe the problem']);
  if (!(d.did || '').trim()) n.push(['did', 'Say what you did']);
  if (!/\d/.test(d.changed || '')) n.push(['changed', 'Give at least one number for what changed']);
  if (words(d.wrong || '').length < 6) n.push(['wrong', 'Say what went wrong']);
  if ((d.steps || '').split('\n').filter(x => x.trim()).length < 2) n.push(['steps', 'List at least two steps']);
  if (!safeUrl(d.source || '')) n.push(['source', 'Link a public source']);
  if (!d.rights) n.push(['rights', 'Confirm you may share this']);
  return n;
};
const sayDraft = () => { const f = scan(S.draft), b = f.filter(x => x.l === 'block'), n = needs(S.draft).length; say(`${b.length ? `Must fix: ${b.map(x => x.n).join(', ')}. ` : ''}${f.length - b.length ? `${plural(f.length - b.length, 'thing')} to look at. ` : ''}${n ? `${plural(n, 'thing')} still needed.` : 'Ready to submit.'}`); };
const sharePanel = () => {
  const d = S.draft, f = scan(d), n = needs(d), any = Object.entries(d).some(([k, v]) => k !== 'domain' && v), like = any && (d.task || d.title) ? rank(all(), `${d.task || ''} ${d.title || ''}`).slice(0, 1).filter(r => r.s >= 12) : [], stop = f.some(x => x.l === 'block');
  return `<div class="box"><h2 style="font-size:22px">Before it goes to a reviewer</h2>
    <h3 style="margin-top:20px">Sensitive information</h3><ul class="fnd" style="margin-top:8px">${f.length ? f.map(x => `<li class="${x.l}"><strong>${x.l === 'block' ? 'Must fix' : 'Look again'}: ${x.n}</strong><span class="small">${FIELDS[x.k] || x.k}: ${x.html}</span><br><span class="small mute">${x.f}</span></li>`).join('') : `<li class="ok"><strong>${any ? 'Nothing found so far' : 'We check as you type'}</strong><span class="small mute">Pattern matching misses things. Two people also read it.</span></li>`}</ul>
    ${like.length ? `<h3 style="margin-top:20px">Is it already here?</h3><ul class="fnd" style="margin-top:8px">${like.map(({ x }) => `<li><a href="#case-${esc(x.id)}">${esc(x.title)}</a><br><span class="small mute">If you did the same thing, report back on that case. It takes two minutes.</span></li>`).join('')}</ul>` : ''}
    <h3 style="margin-top:20px">Still needed</h3>${n.length ? `<ul class="fnd" style="margin-top:8px">${n.map(([k, t]) => `<li><button class="t" style="padding:0;min-height:28px" data-act="focus" data-id="d-${k}">${t}</button></li>`).join('')}</ul>` : '<p class="small" style="margin-top:8px">Everything is here.</p>'}
    <button class="b p" style="width:100%;margin-top:20px" data-act="submit" ${stop || n.length ? 'disabled' : ''}>Send to review</button><p class="hint" style="margin-top:8px">${stop ? 'Fix the items marked “Must fix” first.' : n.length ? 'You can send it when the list is empty.' : 'Two reviewers have to approve it.'}</p></div>`;
};
P.share = () => {
  const wanted = S.wanted.length ? `<section class="box" style="margin-top:26px"><h2 style="font-size:21px">People are asking for</h2><p style="margin-top:6px">${S.wanted.map(w => `<span class="tag m">${esc(w)}</span>`).join(' ')}</p></section>` : '';
  if (!can(2)) return `<div class="band"><div class="in">${bandHead('Share a case', 'Writing a case takes a verified .gov or .mil account. Anyone signed in can suggest a link or report back.')}<div class="row" style="margin-top:26px"><button class="b p" data-act="role" data-v="2">View as a contributor</button><button class="b" data-act="suggest">Suggest a link</button></div>${wanted}</div></div>`;
  if (S.sent) return `<div class="band"><div class="in">${bandHead('Your case is in review', 'Two reviewers read it. If they need a change, it comes back to you with a note.')}<div class="row" style="margin-top:26px"><button class="b p" data-act="seereview">See it as a reviewer</button><button class="b" data-act="another">Share another</button></div></div></div>`;
  const d = S.draft, fld = (k, l, h, area, ph = '') => `<label class="f" for="d-${k}"><span>${l}</span>${h ? `<small>${h}</small>` : ''}${area ? `<textarea class="inp" id="d-${k}" data-in="draft" data-k="${k}">${esc(d[k] || '')}</textarea>` : `<input class="inp" id="d-${k}" data-in="draft" data-k="${k}" value="${esc(d[k] || '')}" placeholder="${ph}" autocomplete="off">`}</label>`;
  return `<div class="band"><div class="in"><div class="sb">${bandHead('Share a case', 'Something you did, with a result. Plans and product pitches do not belong here.')}<div class="row"><button class="b" data-act="planted">Load an example with problems</button><button class="b" data-act="cleardraft">Clear</button></div></div>${wanted}
    <div class="work" style="margin-top:14px"><form data-form="none">
      ${fld('task', 'What were you trying to get done?', 'Use the words a colleague would type into a search box.', 0)}${fld('title', 'Title', 'What happened, in under twelve words.', 0)}
      <div class="two" style="gap:0 24px">${fld('agency', 'Agency')}${fld('where', 'Office')}</div><label class="f" for="d-domain"><span>Domain</span><select class="inp" id="d-domain" data-in="draft" data-k="domain">${DOMAINS.map(x => `<option value="${x.id}" ${d.domain === x.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>
      <h2 style="margin-top:44px">The story</h2>${fld('challenge', 'The problem', 'Who had it, and what did it cost them?', 1)}${fld('did', 'What you did', 'Enough detail that someone could start.', 1)}${fld('changed', 'What changed', 'At least one number, before and after if you have it.', 1)}<div class="two" style="gap:0 24px">${fld('big', 'The main number', 'For example, 25 days')}${fld('bigLabel', 'What it counts', 'For example, from request to award')}</div>${fld('wrong', 'What went wrong', 'Required. What would you do differently?', 1)}
      <h2 style="margin-top:44px">Help someone repeat it</h2>${fld('steps', 'Steps', 'One per line, in order.', 1)}<label class="f" for="d-stage"><span>How far has it traveled?</span><select class="inp" id="d-stage" data-in="draft" data-k="stage">${STAGES.map(s => `<option value="${s.id}" ${+d.stage === s.id ? 'selected' : ''}>${s.name}. ${s.note}</option>`).join('')}</select></label>${fld('source', 'Public source', 'A link a reviewer can check.', 0, 'https://')}
      <label style="display:grid;grid-template-columns:24px 1fr;gap:12px;margin-top:22px"><input type="checkbox" id="d-rights" data-act="rights" ${d.rights ? 'checked' : ''}><span>I may share this. It has no controlled, personal or vendor owned information, and my office has cleared it for the public.</span></label></form><div class="sticky" id="sharepanel">${sharePanel()}</div></div></div></div>`;
};
const toCase = d => ({ id: 'u-' + Date.now(), art: 'generic', domain: d.domain || 'acq', year: new Date().getFullYear(), task: d.task, title: d.title, agency: d.agency, where: d.where || '', big: d.big || ((d.changed.match(/[$]?\d[\d,.]*\s*(?:%|percent|days|hours|weeks|million|billion)?/) || ['See below'])[0].trim()), bigLabel: d.bigLabel || 'from the submission', summary: d.changed.split('. ')[0].replace(/\.?$/, '.'), evidence: 'agency', stage: +(d.stage || 1), newest: today().slice(0, 7), tags: [], challenge: d.challenge, did: d.did, changed: d.changed, wrong: d.wrong, steps: d.steps.split('\n').filter(x => x.trim()).map(x => [x.trim().replace(/^\d+[.)]\s*/, ''), '']), fits: [], skip: [], measure: '', allies: [], facts: [], sources: [{ t: 'Source from the contributor', p: d.agency, d: month(today().slice(0, 7)), u: d.source, k: 'Submitted' }], contact: null, also: [], mine: true });

/* review */
const CHECKS = [
  ['accurate', 'The numbers match the source', 'Open the link and find each one.'],
  ['result', 'There is a measured result', 'Someone could check it.'],
  ['wrong', 'What went wrong is honest and specific', '“Nothing” is not an answer.'],
  ['safe', 'Nothing sensitive', 'No controlled, personal or source selection information.'],
  ['rights', 'We may use the material', 'No copied text or vendor content without permission.'],
  ['access', 'It is accessible and in plain language', 'Images described, links named, no marketing.']
];
P.review = () => {
  if (!can(3)) return `<div class="band"><div class="in">${bandHead('Review desk', 'Only reviewers see submissions.')}<p style="margin-top:24px"><button class="b p" data-act="role" data-v="3">View as a reviewer</button></p></div></div>`;
  const q = S.queue, w = q.filter(x => x.st === 'waiting'), cur = q.find(x => x.id === S.open) || w[0] || q[0];
  const stt = { waiting: 'Waiting', returned: 'Sent back', published: 'Published', declined: 'Declined' };
  const list = `<ul class="q">${q.map(x => `<li><button data-act="open" data-id="${x.id}" aria-current="${cur === x}"><strong>${esc(x.c.title)}</strong><br><span class="small mute">${stt[x.st]}${x.st === 'waiting' ? `, ${x.ok} of 2 approvals` : ''}</span></button></li>`).join('')}</ul>`;
  let det = '';
  if (cur) {
    const c = cur.c, f = scan({ challenge: c.challenge, did: c.did, changed: c.changed, wrong: c.wrong, steps: c.steps.flat().join('. ') }), left = CHECKS.filter(k => !cur.checks[k[0]]).length, live = cur.st === 'waiting' && !cur.mine;
    det = `<div><div class="sb"><div><h2>${esc(c.title)}</h2><p class="mute" style="margin-top:6px">${esc(cur.by)}. Sent ${day(cur.at)}.</p></div><span class="tag ${cur.st === 'waiting' ? 'm' : ''}">${stt[cur.st]}</span></div>
      <div class="prose" style="margin-top:20px"><p><strong>${esc(c.big)}</strong> ${esc(c.bigLabel)}</p><p><strong>Problem.</strong> ${esc(c.challenge)}</p><p><strong>What they did.</strong> ${esc(c.did)}</p><p><strong>What changed.</strong> ${esc(c.changed)}</p><p><strong>What went wrong.</strong> ${esc(c.wrong)}</p></div>
      <p style="margin-top:16px">Source: ${c.sources.map(s => `<a href="${esc(safeUrl(s.u))}" target="_blank" rel="noopener">${esc(s.t)}</a>`).join(', ')}</p>
      <h3 style="margin-top:28px">Automatic checks</h3><ul class="fnd" style="margin-top:8px">${f.length ? f.map(x => `<li class="${x.l}"><strong>${x.n}</strong><span class="small">${x.html}</span></li>`).join('') : '<li class="ok"><strong>No sensitive patterns found</strong></li>'}${/\d/.test(c.changed) ? '' : '<li class="check"><strong>No number in the result</strong><span class="small mute">Ask for one before you approve.</span></li>'}${words(c.wrong).length < 6 ? '<li class="check"><strong>What went wrong is very short</strong><span class="small mute">Ask what they would do differently.</span></li>' : ''}</ul>
      ${live ? `<fieldset style="margin-top:28px"><legend style="font-weight:800;font-size:20px;padding:0">Your review</legend><div class="chk" style="margin-top:8px">${CHECKS.map(k => `<label><input type="checkbox" id="ck-${k[0]}" data-act="check" data-k="${k[0]}" ${cur.checks[k[0]] ? 'checked' : ''}><span><strong>${k[1]}</strong><br><span class="small mute">${k[2]}</span></span></label>`).join('')}</div></fieldset>
      <div class="row" style="margin-top:18px"><button class="b p" data-act="approve" ${left ? 'disabled' : ''}>${cur.ok ? 'Approve and publish' : 'Approve'}</button><button class="b" data-act="return">Send back with a note</button></div><p class="hint" style="margin-top:8px">${left ? `${plural(left, 'check')} left. ` : ''}${cur.ok ? 'One reviewer has approved. Yours is the second.' : 'A second reviewer still has to approve.'}</p>` : `<p style="margin-top:22px">${cur.st === 'published' ? `In the library now. <a href="#case-${esc(c.id)}">Open the case</a>` : cur.mine ? `<strong>You approved this.</strong> The same person cannot approve twice, so it waits for a second reviewer.<br><button class="b" style="margin-top:14px" data-act="second">Continue as the second reviewer</button>` : cur.note ? `Your note: ${esc(cur.note)}` : ''}</p>`}</div>`;
  }
  return `<div class="band"><div class="in">${bandHead('Review desk', `${w.length ? plural(w.length, 'case') : 'No cases'} waiting. Two approvals publish a case.`)}<div class="queue" style="margin-top:32px">${list}${det}</div></div></div>`;
};

/* steward */
P.steward = () => {
  if (!can(4)) return `<div class="band"><div class="in">${bandHead('Stewardship', 'Only stewards see this page.')}<p style="margin-top:24px"><button class="b p" data-act="role" data-v="4">View as a steward</button></p></div></div>`;
  const cs = all(), look = cs.filter(c => age(c).old && !S.checked[c.id]), rep = Object.values(S.reuse).flat().length, strong = cs.filter(c => /independent|mixed/.test(c.evidence)).length, cur = cs.filter(c => !age(c).old).length, keys = Object.keys(EVIDENCE), gone = Object.keys(S.archived).filter(k => S.archived[k]).map(k => [...S.published, ...CASES].find(c => c.id === k)).filter(Boolean);
  return `<div class="band"><div class="in">${bandHead('Stewardship', 'Is the library current, trusted and used?')}</div></div>
  <div class="nums band" style="padding-block:34px"><div class="in"><div class="k"><b>${rep}</b><span>${rep === 1 ? 'report' : 'reports'} back from people who tried a case. This is the number that shows CLIP works.</span></div><div class="k"><b>${cur} of ${cs.length}</b><span>cases with a source from the last two years</span></div><div class="k"><b>${strong} of ${cs.length}</b><span>cases with independent evidence</span></div><div class="k"><b>${S.misses.reduce((a, m) => a + m.n, 0)}</b><span>searches that found nothing${S.misses.some(m => m.sample) ? ', with sample data' : ''}</span></div></div></div>
  <div class="band"><div class="in"><h2>Needs a look</h2><p class="mute" style="margin-top:8px">Every case is checked every six months. These have an old or undated source, so ask the agency what changed.</p>${look.length ? `<table class="stackt" style="margin-top:20px"><thead><tr><th scope="col">Case</th><th scope="col">Why</th><th scope="col">Next check</th><th scope="col">Action</th></tr></thead><tbody>${look.map(c => `<tr><td><a href="#case-${esc(c.id)}">${esc(c.title)}</a><br><span class="small mute">${esc(c.agency)}</span></td><td data-l="Why">${age(c).why}${c.newest === 'undated' ? '' : `, ${esc(age(c).text)}`}</td><td data-l="Next check" class="nw">${day(plus6(S.checked[c.id] || CHECKED))}</td><td class="nw"><span class="row"><button class="b" data-act="checked" data-id="${esc(c.id)}">Confirm<span class="vh"> ${esc(c.title)}</span></button><button class="b" data-act="archive" data-id="${esc(c.id)}">Retire<span class="vh"> ${esc(c.title)}</span></button></span></td></tr>`).join('')}</tbody></table>` : '<p style="margin-top:16px">Everything is confirmed.</p>'}${gone.length ? `<h3 style="margin-top:30px">Retired</h3><ul class="log" style="margin-top:8px">${gone.map(c => `<li class="sb"><span>${esc(c.title)}</span><button class="b" data-act="restore" data-id="${esc(c.id)}">Restore</button></li>`).join('')}</ul>` : ''}</div></div>
  <div class="band" style="padding-top:0"><div class="in two"><section id="fixes"><h2>Corrections</h2><p class="mute" style="margin-top:8px">Sent from the case pages by agencies and readers.</p>${S.fixes.length ? `<ul class="log" style="margin-top:14px">${S.fixes.map((x, i) => `<li><strong><a href="#case-${esc(x.id)}">${esc(find(x.id)?.title || '')}</a></strong><p style="margin-top:4px">${esc(x.what)}</p>${x.say ? `<p class="small" style="margin-top:4px">Should say: ${esc(x.say)}</p>` : ''}<p class="small mute" style="margin-top:4px">${x.who === 'agency' ? 'From someone at the agency' : 'From a reader'}, ${day(x.at)}</p><button class="b" style="margin-top:8px" data-act="fixed" data-i="${i}">Mark as fixed<span class="vh">: ${esc(find(x.id)?.title || '')}</span></button></li>`).join('')}</ul>` : '<p style="margin-top:14px">None waiting. Readers use “Suggest a correction” on any case.</p>'}</section>
    <section><h2>Agency review</h2><p class="mute" style="margin-top:8px">${cs.filter(c => S.reviewed[c.id]).length} of ${cs.length} cases have been read by the agency they describe.</p><details style="margin-top:14px"><summary style="font-weight:700;min-height:44px;cursor:pointer">Record a review</summary><ul class="log">${cs.map(c => `<li class="sb"><span>${esc(c.title)}<br><span class="small mute">${esc(c.agency)}</span></span>${S.reviewed[c.id] ? `<span class="tag m">Reviewed</span>` : `<button class="b" data-act="reviewed" data-id="${esc(c.id)}">Record<span class="vh"> an agency review of ${esc(c.title)}</span></button>`}</li>`).join('')}</ul></details></section></div></div>
  <div class="band" style="padding-top:0"><div class="in two"><section><h2>What people could not find</h2><p class="mute" style="margin-top:8px">Turn a missing topic into a request. It shows on the Share page.</p><ul class="log" style="margin-top:16px">${S.misses.map(m => `<li class="sb"><span><strong>${esc(m.q)}</strong><br><span class="small mute">${plural(m.n, 'search', 'searches')}${m.sample ? ', sample data' : ''}</span></span>${S.wanted.includes(m.q) ? '<span class="tag m">Asked for</span>' : `<button class="b" data-act="callfor" data-q="${esc(m.q)}">Ask for a case<span class="vh"> on ${esc(m.q)}</span></button>`}</li>`).join('')}</ul></section>
    <section><h2>Where the library is thin</h2><p class="mute" style="margin-top:8px">Cases by domain and strength of evidence.</p><div class="scroll" tabindex="0" role="region" aria-label="Coverage table" style="margin-top:16px"><table class="heat"><thead><tr><th scope="col">Domain</th>${keys.map(k => `<th scope="col" style="text-align:center;padding-inline:4px;font-size:14px">${EVIDENCE[k].name.replace(/ (evidence|review|reported)/, '')}</th>`).join('')}</tr></thead><tbody>${DOMAINS.map(d => `<tr><th scope="row" style="border:0;font-weight:600;padding:6px 10px 6px 0">${d.name}</th>${keys.map(k => { const n = cs.filter(c => c.domain === d.id && c.evidence === k).length; return `<td><span class="${n ? 'x' : 'none'}">${n || 0}</span></td>`; }).join('')}</tr>`).join('')}</tbody></table></div></section></div></div>
  <div class="band" style="padding-top:0"><div class="in two"><section><h2>Nominations</h2>${S.noms.length ? `<ul class="log" style="margin-top:14px">${S.noms.map(n => `<li><strong>${esc(n.team)}</strong><p>${esc(n.why)}</p></li>`).join('')}</ul>` : '<p style="margin-top:12px">None yet. People nominate teams on the <a href="#innovators">Innovators page</a>.</p>'}</section><section><h2>Activity</h2>${S.log.length ? `<ul class="log" style="margin-top:14px">${S.log.slice(0, 12).map(l => `<li>${esc(l.what)}<br><span class="small mute">${esc(l.who)}, ${new Date(l.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span></li>`).join('')}</ul>` : '<p style="margin-top:12px">Every approval, change and removal is recorded here.</p>'}</section></div></div>`;
};

P.innovators = () => `<div class="hero band"><div class="in" style="grid-template-columns:minmax(0,1fr)"><div><h1 tabindex="-1">Meet the innovators</h1><p class="lead" style="margin-top:14px">The teams behind the cases, and what to ask them.</p></div></div></div>
  <div class="band"><div class="in"><ul class="idx">${TEAMS.map(t => { const c = find(t.case); return `<li><div class="team"><div class="pic">${ART(c.art, c.domain)}</div><div><h2 style="font-size:24px">${esc(t.name)}</h2><p class="mute">${esc(t.agency)}</p><p style="margin-top:10px">${esc(t.line)}</p></div><div><h3 style="font-size:17px">Ask them</h3><p>${esc(t.ask)}</p><p style="margin-top:12px"><a class="lk" href="#case-${t.case}">Read their case<span class="vh">: ${esc(c.title)}</span></a></p><p style="margin-top:6px"><a class="lk" href="${t.u}" target="_blank" rel="noopener">Public page<span class="vh"> for ${esc(t.name)}</span></a></p></div></div></li>`; }).join('')}</ul><p class="small mute" style="margin-top:18px">Profiles come from public pages. A person’s name appears only after they say yes.</p></div></div>
  <div class="manila band"><div class="in two"><section><h2>The forum</h2><p class="lead" style="margin-top:10px">One team, one hour, once a month. This is a proposed format. Nothing is scheduled, and no team has been asked yet.</p><ul class="bars" style="margin-top:22px">${[['The story', 10], ['What went wrong', 15], ['Questions', 25], ['Who will try it', 10]].map(([t, m]) => `<li><span>${t}</span><i style="width:${m / 25 * 100}%"></i><b>${m} min</b></li>`).join('')}</ul></section>
    <section><h2>Suggested first guests</h2><ul class="log" style="margin-top:12px">${[['nodd', 'How to turn an experiment into a contract'], ['doe', 'Why four sites did not succeed'], ['icam', 'What has to be true before passwords go away']].map(([i, t]) => { const x = TEAMS.find(k => k.id === i); return `<li><strong>${esc(x.name)}</strong><br>${t}</li>`; }).join('')}</ul></section></div></div>
  <div class="band"><div class="in two"><div><h2>Nominate a team</h2><p class="lead" style="margin-top:12px">Know a federal team that made something work, or learned why it did not? Send it to the stewards.</p></div><form data-form="nominate" style="margin-top:-18px"><label class="f" for="nm-team"><span>Team and agency</span><input class="inp" id="nm-team" name="team" required autocomplete="off"></label><label class="f" for="nm-why"><span>What did they do, and what changed?</span><textarea class="inp" id="nm-why" name="why" required></textarea></label><button class="b p" style="margin-top:14px">Send nomination</button></form></div></div>`;

P.designs = () => {
  const V = S.vote, now = LOOK.colors === 'match' ? lookOf(LOOK.design).colors : LOOK.colors;
  const pick = (k, l) => `<label class="f" for="v-${k}"><span>${l}</span><select class="inp" id="v-${k}" data-in="vote" data-k="${k}"><option value="">Choose one</option>${DESIGNS.map(d => `<option ${V[k] === d.name ? 'selected' : ''}>${d.name}</option>`).join('')}</select></label>`;
  return `<div class="band"><div class="in">${bandHead('Five designs to try', 'The cases and the features are the same in all of them. Only the colors, the type and the layout change. Pick one and use it for a few minutes, then try another.')}
    <ul class="looks">${DESIGNS.map(d => `<li><div class="shot"><img src="designs/${d.id}.webp" width="960" height="600" alt="The home page in the ${d.name} design" loading="lazy"></div><div class="stack"><h2>${d.name}</h2><p class="lead">${d.line}</p><p><strong>Good for:</strong> ${d.good.charAt(0).toLowerCase() + d.good.slice(1)}</p><p class="small mute">${PALETTES.find(p => p.id === d.colors).name}. ${d.type}.</p><div class="row"><button class="b ${LOOK.design === d.id ? 'on' : 'p'}" data-act="uselook" data-id="${d.id}" aria-pressed="${LOOK.design === d.id}">${LOOK.design === d.id ? 'You are using this' : 'Use this design'}<span class="vh">: ${d.name}</span></button><button class="b" data-act="copylook" data-id="${d.id}">Copy link<span class="vh"> to ${d.name}</span></button></div></div></li>`).join('')}</ul></div></div>
  <div class="band" style="background:var(--wash)"><div class="in two"><section><h2>Mix the colors</h2><p class="mute" style="margin-top:8px">Any palette works with any design.</p><fieldset class="sw" style="margin-top:14px"><legend class="vh">Colors</legend>${[{ id: 'match', name: `Match the design`, dots: PALETTES.find(p => p.id === lookOf(LOOK.design).colors).dots }, ...PALETTES].map(p => `<label><input type="radio" name="lk-colors" id="lc-${p.id}" value="${p.id}" data-in="lookcolors" ${LOOK.colors === p.id ? 'checked' : ''}><span class="dots" aria-hidden="true">${p.dots.map(h => `<i style="background:${h}"></i>`).join('')}</span>${p.name}</label>`).join('')}</fieldset>
      <h3 style="margin-top:26px">Light or dark</h3><fieldset class="sw" style="margin-top:6px"><legend class="vh">Light or dark</legend>${[['auto', 'Same as my device'], ['light', 'Light'], ['dark', 'Dark']].map(([v, t]) => `<label><input type="radio" name="lk-mode" id="lm-${v}" value="${v}" data-in="lookmode" ${LOOK.mode === v ? 'checked' : ''}>${t}</label>`).join('')}</fieldset>
      <p style="margin-top:20px"><button class="b" data-act="copylook">Copy a link to this exact look</button></p></section>
    <section><h2>Which one should CLIP use?</h2><p class="mute" style="margin-top:8px">Nothing is sent. Copy your answer and paste it into an email to the working group.</p><div class="two" style="gap:0 24px">${pick('first', 'First choice')}${pick('second', 'Second choice')}</div>
      <label class="f" for="v-works"><span>What works in it?</span><textarea class="inp" id="v-works" data-in="vote" data-k="works">${esc(V.works)}</textarea></label><label class="f" for="v-change"><span>What would you change?</span><textarea class="inp" id="v-change" data-in="vote" data-k="change">${esc(V.change)}</textarea></label><p style="margin-top:16px"><button class="b p" data-act="copyvote">Copy my answer</button></p></section></div></div>
  <div class="band"><div class="in"><h2>To run an A/B test</h2><p class="lead" style="margin-top:10px">Send this link. It gives each person one design at random and shows them the same one next time.</p><p style="margin-top:16px"><button class="b" data-act="copylook" data-id="any">Copy the random link</button></p><p class="small mute" style="margin-top:14px">The demo does not track anyone, so ask people for their answer. The copied answer says which design they were using.</p></div></div>`;
};
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
P.video = () => `<div class="band"><div class="in">${bandHead('Video demo', `See CLIP in use, from a first search to a published case. ${VIDEO.length}, no sound. The captions are part of the picture.`)}
  <video class="film" id="film" controls playsinline preload="metadata" poster="video/clip-demo.jpg" width="1920" height="1080" aria-label="Video demo of CLIP. The steps are written out below."><source src="video/clip-demo.mp4" type="video/mp4"><p>This browser cannot play the video. <a href="video/clip-demo.mp4">Download it</a>.</p></video>
  <div class="row" style="margin-top:18px"><button class="b p" data-act="tour">Try the guided demo yourself</button><a class="b" href="video/clip-demo.mp4" download>Download the video</a></div></div></div>
  <div class="band" style="padding-top:0"><div class="in"><h2>What the video shows</h2><p class="mute" style="margin-top:6px">Pick a step to jump to it.</p><ol class="steps2">${VIDEO.steps.map(([t, h, p]) => `<li><button data-act="seek" data-t="${t}"><span class="tm">${clock(t)}</span><span><strong>${h}</strong><span class="mute">${p}</span></span></button></li>`).join('')}</ol>
  <p class="small mute" style="margin-top:20px">Most of the video shows the Folder design. Text marked Sample was typed for the recording. The case summaries come from public sources.</p></div></div>`;
P.about = () => `<div class="band"><div class="in">${bandHead('About CLIP', 'CLIP stands for Curated Library of Innovation Practices. Its job is to make innovation in government repeatable, learnable and expected.')}
    <section class="ans" style="margin:30px 0 0"><h2>What is sample and what is not</h2><p style="margin-top:10px;max-width:76ch">This is a demo for testing. Treat everything in it as sample data, and do not use it as official data or to make a decision.</p><div class="two" style="margin-top:20px"><div><h3>Made up for the demo</h3><p style="margin-top:6px">The people, saved clips, notes, searches, requests, submissions, reviews and approvals. Anything you type stays in your browser.</p></div><div><h3>Taken from public sources</h3><p style="margin-top:6px">The case summaries, their numbers and their links. The agencies have not reviewed them, and they may contain mistakes. Go to the linked source before you quote one.</p></div></div></section>
    <h2 style="margin-top:44px">How it works</h2><div class="how bare" style="margin-top:20px">${HOW()}</div></div></div>
  <div class="manila band"><div class="in two"><section><h2>What belongs here</h2><ul class="log" style="margin-top:14px">${['Something a federal team did, with a measured result', 'What went wrong, in plain words', 'Links to the original source', 'Warnings that save someone else the trouble', 'A company’s own case, if it says who sells what and what went wrong'].map(t => `<li>${t}</li>`).join('')}</ul></section><section><h2>What does not</h2><ul class="log" style="margin-top:14px">${['Product pitches', 'Ideas nobody has tried', 'Policy. CLIP is not an authority', 'Copies of documents that live on another federal site'].map(t => `<li>${t}</li>`).join('')}</ul></section></div></div>
  <div class="band"><div class="in"><h2>How a case gets published</h2><ol class="three loop" style="margin-top:28px"><li><h3>Write</h3><p>A contributor with a .gov or .mil account fills in a form. It checks for sensitive information and similar cases as they type.</p></li><li><h3>Review</h3><p>Two reviewers check six things, open every source and can send it back with a note.</p></li><li><h3>Keep current</h3><p>A steward confirms each case every six months or retires it. Every change is logged.</p></li></ol></div></div>
  <div class="band" style="padding-top:0"><div class="in"><h2>Who can do what</h2><p class="mute" style="margin-top:8px">Each role can also do everything above it.</p><ol class="ladder">${[['Read, search and compare cases', 'No account needed'], ['Clip cases, make plans, ask questions and report back', 'Anyone from government or industry, signed in'], ['Write cases and see working files', 'A verified .gov or .mil account'], ['Approve cases or send them back', 'Named by the council for a domain'], ['Confirm, retire and restore cases', 'Runs the library']].map(([t, w], i) => `<li><strong>${ROLES[i].n}</strong><span>${t}</span><span class="mute">${w}</span></li>`).join('')}</ol></div></div>`;

P.access = () => `<div class="band"><div class="in">${bandHead('Accessibility', 'CLIP is meant to work for everyone, whatever they use to read the web. This page says what has been checked and what has not.')}
  <div class="two" style="margin-top:36px"><section><h2>Checked</h2><ul class="log" style="margin-top:14px">${ACCESS.done.map(([t, x]) => `<li><strong>${t}</strong><p>${x}</p></li>`).join('')}</ul></section>
  <section><h2>Not checked yet</h2><ul class="log" style="margin-top:14px">${ACCESS.todo.map(([t, x]) => `<li><strong>${t}</strong><p>${x}</p></li>`).join('')}</ul></section></div></div></div>
  <div class="band" style="padding-top:0"><div class="in"><h2>If something gets in your way</h2><p class="lead" style="margin-top:10px">Tell the person who sent you this link. Say which page, which design and what you use, for example JAWS, a magnifier or only a keyboard.</p><p style="margin-top:16px"><button class="b" data-act="copyaccess">Copy a note to fill in</button></p></div></div>`;

/* ---------- frame ---------- */
const NAV = () => [['library', 'Library'], ...(can(1) ? [['clips', 'My clips', Object.keys(S.clips).length], ['plan', 'Plan']] : []), ['innovators', 'Innovators'], ...(can(3) ? [['review', 'Review', S.queue.filter(x => x.st === 'waiting').length]] : []), ...(can(4) ? [['steward', 'Stewardship']] : []), ['about', 'About']];
const LOGO = '<svg viewBox="0 0 32 34" aria-hidden="true"><path class="pg" d="M4 9.5A2.5 2.5 0 0 1 6.5 7h19A2.5 2.5 0 0 1 28 9.5v20a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 4 29.5z"/><path class="ln" d="M18.5 14H23M18.5 19H23M9 25.5h14"/><path class="pc" d="M8.5 7.5v9.2a3.7 3.7 0 0 0 7.4 0V5.3a2.5 2.5 0 0 0-5 0v11a1.2 1.2 0 0 0 2.4 0V7.8"/></svg>';
let route = 'home', arg = '', canSave = null, menu = false;
const frame = () => {
  $('#demo').innerHTML = `<div class="in"><label><span class="lb">View as </span><select id="role" data-in="role">${ROLES.map((r, i) => `<option value="${i}" ${S.role === i ? 'selected' : ''}>${r.n}</option>`).join('')}</select></label><span class="rd">${ROLES[S.role].d}</span><span class="lk"><button data-act="flip" data-v="-1" aria-label="Previous design">‹</button><label><span class="lb">Design </span><select id="look" data-in="look">${DESIGNS.map(d => `<option value="${d.id}" ${LOOK.design === d.id ? 'selected' : ''}>${d.name}</option>`).join('')}</select></label><button data-act="flip" data-v="1" aria-label="Next design">›</button> <a href="#designs">Compare designs</a></span><a class="sp" href="#video">Watch the video</a><button class="go" data-act="tour">${S.tour >= 0 ? 'Demo running' : 'Run the demo'}</button><button data-act="reset">Reset</button></div>`;
  $('#top').innerHTML = `<a class="logo" href="#home">${LOGO}CLIP <small>Curated Library of <br>Innovation Practices</small><span class="vh"> home</span></a><button class="b menu" id="menu" data-act="menu" aria-expanded="${menu}" aria-controls="nav">${menu ? 'Close' : 'Menu'}</button><nav id="nav" class="${menu ? 'open' : ''}" aria-label="Main">${NAV().map(([h, t, n]) => `<a href="#${h}" ${route === h || (h === 'library' && /case|compare/.test(route)) ? 'aria-current="page"' : ''}>${t}${n ? `<span class="n">${n}<span class="vh"> items</span></span>` : ''}</a>`).join('')}</nav>${looks('agency') && !/home|library/.test(route) ? `<form class="hs" data-form="find" role="search" aria-label="Search the library"><label class="vh" for="hq">Search the library</label><input id="hq" name="q" placeholder="Search the library" autocomplete="off"><button class="b p" aria-label="Search">${icon.search}</button></form>` : ''}<a class="b p" href="#share">Share a case</a>`;
  $('#tray').innerHTML = S.compare.length && /library|case/.test(route) ? `<section class="tray" aria-label="Cases to compare"><div class="in"><strong>${plural(S.compare.length, 'case')} to compare</strong><span class="small">${S.compare.map(i => esc(find(i)?.title || '')).join('. ')}</span><a class="b p" style="margin-inline-start:auto" href="#compare">${S.compare.length > 1 ? 'Compare them' : 'Pick one more'}</a><button class="b" data-act="cmpclear">Clear</button></div></section>` : '';
  tourPanel();
};
$('#foot').innerHTML = `<div class="stack"><p><strong>CLIP, the Curated Library of Innovation Practices.</strong> A test demo for the <span class="nw">ACT-IAC</span> Federal Innovation Council, Project 2. Treat everything in it as sample data. It is not an official <span class="nw">ACT-IAC</span> or government site.</p><p>Case summaries come from the public sources linked on each page. The agencies have not reviewed them. One case is about A-Frame Solutions, whose chief executive made this demo. SI means super intelligence, the federal term for artificial intelligence since September 2026.</p></div><div class="stack"><p>What you add stays in this browser. Nothing is sent anywhere. Do not enter sensitive information.</p><p class="fl"><a href="#library">Library</a> <a href="#video">Video demo</a> <a href="#designs">Designs</a> <a href="#about">About CLIP</a> <a href="#access">Accessibility</a>${self.CLIP_PRIVATE ? ' <a href="#design">How this version was designed</a>' : ''}</p></div>`;
const render = (move = false) => {
  const a = document.activeElement, keep = !move && a && a !== document.body ? (a.id ? '#' + CSS.escape(a.id) : a.dataset?.act ? `[data-act="${a.dataset.act}"]${a.dataset.id ? `[data-id="${CSS.escape(a.dataset.id)}"]` : ''}${a.dataset.v ? `[data-v="${a.dataset.v}"]` : ''}` : '') : '';
  frame(); $('#main').innerHTML = (P[route] || P.home)(arg); save();
  document.title = route === 'home' ? 'CLIP: Curated Library of Innovation Practices' : `${$('#main h1')?.textContent || 'CLIP'} | CLIP demo`;
  if (move) { if (toastAt + 400 < Date.now()) $('#toast').textContent = ''; scrollTo(0, 0); $('#main h1')?.focus({ preventScroll: true }); }
  else if (keep) { const e = $(keep); if (e && e !== document.activeElement) e.focus({ preventScroll: true }); }
};
const readHash = () => { const h = location.hash.slice(1); if (h.startsWith('case-')) { route = 'case'; arg = h.slice(5); } else { route = P[h] ? h : 'home'; arg = ''; } };
const go = h => { if (location.hash === '#' + h) { readHash(); render(true); } else location.hash = h; };

/* ---------- dialogs ---------- */
const dlg = $('#dlg');
const ask = html => { dlg.innerHTML = `<form method="dialog" data-form="dlg">${html}</form>`; dlg.showModal(); $('h2', dlg)?.focus(); };
const gate = (n, what, then) => { if (can(n)) return true; ask(`<h2 id="dlg-h" tabindex="-1">Sign in to ${what}</h2><p style="margin-top:10px">${n === 1 ? 'Anyone from government or industry can have an Explorer account.' : 'This takes a verified .gov or .mil account.'} This demo has no real accounts.</p><div class="row" style="margin-top:20px"><button class="b p" value="ok">View as ${n === 1 ? 'an Explorer' : 'a Contributor'}</button><button class="b" value="no">Not now</button></div>`); onDlg = () => { S.role = n; then(); }; return false; };
let onDlg = null;
const copy = async (text, msg) => { try { await navigator.clipboard.writeText(text); toast(msg); } catch { ask(`<h2 id="dlg-h" tabindex="-1">Copy this text</h2><label class="f" for="cp"><span class="vh">Text to copy</span><textarea class="inp" id="cp" readonly style="min-height:260px">${esc(text)}</textarea></label><div class="row" style="margin-top:16px"><button class="b p" value="no">Close</button></div>`); $('#cp').select(); } };
const TESTLINE = 'From a test demo of CLIP. Treat it as sample data, not official agency data, and check the source before you use it.';
const brief = c => [`# ${c.title}`, TESTLINE, '', `${c.agency}${c.where ? ', ' + c.where : ''}. Started ${c.year}.`, '', `**${c.big}** ${c.bigLabel}`, `Evidence: ${EVIDENCE[c.evidence].name}. Newest source: ${age(c).text}.`, ...(c.disclose ? [`Who gains from this case: ${c.disclose}`] : []), '', '## Problem', c.challenge, '', '## What they did', c.did, '', '## What changed', c.changed, '', '## What went wrong', c.wrong, '', '## Steps to repeat it (CLIP editor’s reading)', ...c.steps.map((s, i) => `${i + 1}. ${s[0]}. ${s[1]}`), '', '## Sources', ...c.sources.map(s => `* ${s.t}, ${s.p}, ${s.d}. ${s.u}`)].join('\n');
const forSI = c => `Use only the case below. If it does not answer my question, say so. Name the source for every number. Do not guess at dates, costs or rules.\n\nHelp me decide whether this would work in my office. Ask me what you need to know first.\n\n${brief(c)}`;

/* ---------- designs ---------- */
const restyle = to => { Object.assign(LOOK, to); showLook(); keepLook(); render(); if (to.design) toast(`This is the ${lookOf(LOOK.design).name} design.`); };

/* ---------- actions ---------- */
const search = (q, submit) => {
  S.q = q; S.tab = 'cases'; S.sort = 'match'; S.f = fresh().f;
  if (submit && terms(q).length && !matchCases().length) { const m = S.misses.find(m => m.q.toLowerCase() === q.trim().toLowerCase()); if (m) m.n++; else S.misses.unshift({ q: q.trim(), n: 1 }); if (matchRes().length) S.tab = 'resources'; }
  go('library');
};
const startPlan = ids => { S.plan = makePlan(ids); note(`Started a plan from ${ids.length === 1 ? find(ids[0]).title : plural(ids.length, 'case')}`); go('plan'); };
const plan = ids => { if (!gate(1, 'make a plan', () => plan(ids))) return; const p = S.plan;
  if (p && (p.problem || p.where || p.steps.some(s => s.who || s.done))) { ask(`<h2 id="dlg-h" tabindex="-1">You already have a plan</h2><p style="margin-top:10px">Add these steps to it, or start a new one? A new plan replaces what you wrote.</p><div class="row" style="margin-top:20px"><button class="b p" value="add">Add the steps</button><button class="b" value="new">Start a new plan</button><button class="b" value="no">Cancel</button></div>`); onDlg = v => { if (v === 'new') startPlan(ids); else { const n = makePlan(ids.filter(i => !p.ids.includes(i))); p.ids.push(...n.ids); p.steps.push(...n.steps); go('plan'); } }; }
  else startPlan(ids); };
const report = id => { if (!gate(1, 'report back', () => report(id))) return; const c = find(id);
  ask(`<h2 id="dlg-h" tabindex="-1">Report back</h2><p style="margin-top:6px">${esc(c.title)}</p><fieldset style="margin-top:18px"><legend class="lab">How did it go?</legend><div class="row">${[['ok', 'Working'], ['prog', 'In progress'], ['stop', 'We stopped']].map(([v, t], i) => `<label class="row" style="min-height:44px;margin-inline-end:12px"><input type="radio" name="st" value="${v}" ${i ? '' : 'checked'}>${t}</label>`).join('')}</div></fieldset>
    <label class="f" for="rp-where"><span>Where</span><input class="inp" id="rp-where" name="where" value="${esc(S.me.org)}" required autocomplete="off"></label><label class="f" for="rp-what"><span>What happened?</span><small>Include a number if you have one.</small><textarea class="inp" id="rp-what" name="what" required></textarea></label><label class="f" for="rp-fit"><span>What did you change to make it fit?</span><input class="inp" id="rp-fit" name="fit" autocomplete="off"></label><p id="rp-err" role="alert" style="color:var(--red);font-weight:650;margin-top:12px"></p><div class="row" style="margin-top:12px"><button class="b p" value="ok" data-validate="report">Add report</button><button class="b" value="no" formnovalidate>Cancel</button></div>`);
  onDlg = (_, d) => { (S.reuse[id] ||= []).unshift({ st: d.get('st'), where: d.get('where'), what: d.get('what'), fit: d.get('fit') }); note(`Report added to ${c.title}`); toast('Report added. Thank you.'); render(); $('#reuse')?.scrollIntoView({ block: 'center' }); }; };

const A = {
  skip: (e, ev) => { ev.preventDefault(); $('#main').focus(); $('#main').scrollIntoView(); },
  ask: e => search(e.dataset.q, true),
  tab: e => { S.tab = e.dataset.v; refresh(); save(); $(`[data-act=tab][data-v=${S.tab}]`)?.focus(); },
  filter: e => { const k = e.dataset.k, v = k === 'stage' ? +e.dataset.v : e.dataset.v, l = S.f[k]; S.f[k] = l.includes(v) ? l.filter(x => x !== v) : [...l, v]; refresh(); $('#clearf').hidden = !anyF(); save(); },
  recent: e => { S.f.recent = e.checked; refresh(); $('#clearf').hidden = !anyF(); save(); },
  clear: () => { S.f = fresh().f; render(); },
  want: e => { const q = e.dataset.q; if (!S.wanted.includes(q)) S.wanted.unshift(q); note(`Asked for a case on ${q}`); toast('Request sent to the stewards.'); save(); },
  clip: e => { const id = e.dataset.id; if (!gate(1, 'clip a case', () => { S.clips[id] = { at: today() }; render(); })) return; if (S.clips[id]) { delete S.clips[id]; toast('Removed from My clips. Your note is kept.'); } else { S.clips[id] = { at: today() }; toast('Clipped. Add a note in My clips.'); } render(); },
  clipres: e => { const id = 'r-' + e.dataset.id; if (S.clips[id]) delete S.clips[id]; else S.clips[id] = { at: today() }; render(); },
  cmp: e => A.cmpbtn(e),
  cmpbtn: e => { const id = e.dataset.id; if (S.compare.includes(id)) S.compare = S.compare.filter(x => x !== id); else if (S.compare.length >= 3) { toast('Three is the limit. Remove one first.'); } else S.compare.push(id); render(); },
  cmpclear: () => { S.compare = []; render(); },
  plan: e => plan([e.dataset.id]),
  planall: () => plan(Object.keys(S.clips).filter(find)),
  report: e => report(e.dataset.id),
  unreport: e => { S.reuse[e.dataset.id].splice(+e.dataset.i, 1); note('Report removed'); render(); },
  unask: e => { S.asks[e.dataset.id].splice(+e.dataset.i, 1); render(); },
  useful: e => { const id = e.dataset.id; if (!gate(1, 'mark a case as useful', () => { S.useful[id] = true; render(); })) return; S.useful[id] = !S.useful[id]; render(); },
  follow: e => { const id = e.dataset.id; if (!gate(1, 'follow a case', () => { S.follow[id] = true; render(); })) return; S.follow[id] = !S.follow[id]; render(); },
  copy: e => { const c = find(e.dataset.id); ask(`<h2 id="dlg-h" tabindex="-1">Copy to share</h2><div class="stack" style="margin-top:16px"><button class="b" style="width:100%;justify-content:flex-start" value="msg">A short message for a colleague</button><button class="b" style="width:100%;justify-content:flex-start" value="brief">The full case as a briefing</button><button class="b" style="width:100%;justify-content:flex-start" value="si">The case with instructions for your SI assistant</button><p class="hint">Use the assistant your agency has approved. CLIP does not send anything to it.</p><button class="t" value="no">Cancel</button></div>`);
    onDlg = v => copy(v === 'si' ? forSI(c) : v === 'brief' ? brief(c) : `${c.title}. ${c.summary} ${c.big} ${c.bigLabel}. ${c.agency}. Source: ${c.sources[0].u} ${TESTLINE}`, 'Copied.'); },
  copyclips: () => copy(Object.keys(S.clips).map(find).filter(Boolean).map(c => (S.notes[c.id] ? `My note: ${S.notes[c.id]}\n\n` : '') + brief(c)).join('\n\n'), 'Briefing copied.'),
  copyplan: () => copy(planText(), 'Plan copied.'),
  saveplan: async () => { try { await canSave({ filename: 'pilot-plan.md', data: planText() }); } catch { toast('The file was not saved. Use Copy the plan.'); } },
  dropplan: () => { ask('<h2 id="dlg-h" tabindex="-1">Start over?</h2><p style="margin-top:10px">This deletes the plan and everything you wrote in it.</p><div class="row" style="margin-top:20px"><button class="b p" value="ok">Delete the plan</button><button class="b" value="no">Keep it</button></div>'); onDlg = () => { S.plan = null; render(true); }; },
  stepdone: e => { S.plan.steps[+e.dataset.i].done = e.checked; $('#planview').innerHTML = planView(); save(); },
  stepdrop: e => { S.plan.steps.splice(+e.dataset.i, 1); render(); toast('Step removed.'); },
  rights: e => { S.draft.rights = e.checked; $('#sharepanel').innerHTML = sharePanel(); sayDraft(); save(); },
  focus: e => { const t = $('#' + e.dataset.id); t?.focus(); t?.scrollIntoView({ block: 'center' }); },
  planted: () => { S.draft = { ...PLANTED }; render(); toast('Made up example loaded.'); },
  cleardraft: () => { S.draft = {}; render(); },
  submit: () => { const c = toCase(S.draft), id = 'q' + Date.now(); S.queue.unshift({ id, by: S.me.name ? esc(S.me.name) : 'You', at: today(), c, ok: 0, checks: {}, st: 'waiting' }); S.open = id; S.draft = {}; S.sent = id; note(`Submitted ${c.title}`); render(true); },
  another: () => { S.sent = null; render(true); },
  seereview: () => { S.role = Math.max(3, S.role); S.sent = null; go('review'); },
  role: e => { S.role = +e.dataset.v; render(true); },
  suggest: () => { if (!gate(1, 'suggest a link', () => A.suggest())) return; ask('<h2 id="dlg-h" tabindex="-1">Suggest a link</h2><label class="f" for="sg-u"><span>Link</span><input class="inp" id="sg-u" name="u" type="url" placeholder="https://" required autocomplete="off"></label><label class="f" for="sg-w"><span>Who would use it, and for what?</span><textarea class="inp" id="sg-w" name="w" required></textarea></label><div class="row" style="margin-top:18px"><button class="b p" value="ok">Send to the stewards</button><button class="b" value="no" formnovalidate>Cancel</button></div>'); onDlg = (_, d) => { note(`Link suggested: ${d.get('u')}`); toast('Sent to the stewards.'); save(); }; },
  open: e => { S.open = e.dataset.id; render(); },
  check: e => { const q = S.queue.find(x => x.id === S.open); q.checks[e.dataset.k] = e.checked; render(); },
  second: () => { S.queue.find(x => x.id === S.open).mine = false; render(); $('#ck-accurate')?.focus(); },
  approve: () => { const q = S.queue.find(x => x.id === S.open); q.ok++; q.mine = q.ok < 2; q.checks = {}; note(`Approved ${q.c.title}`); if (q.ok >= 2) { q.st = 'published'; S.published.unshift({ ...q.c, fresh: true }); note(`Published ${q.c.title}`); toast('Published. It is in the library now.'); } else toast('Approved. A second reviewer is next.'); render(); },
  return: () => { ask('<h2 id="dlg-h" tabindex="-1">Send back with a note</h2><label class="f" for="rt"><span>What needs to change?</span><textarea class="inp" id="rt" name="n" required></textarea></label><div class="row" style="margin-top:18px"><button class="b p" value="ok">Send back</button><button class="b" value="no" formnovalidate>Cancel</button></div>'); onDlg = (_, d) => { const q = S.queue.find(x => x.id === S.open); q.st = 'returned'; q.note = d.get('n'); note(`Sent back ${q.c.title}`); render(); toast('Sent back to the writer.'); }; },
  checked: e => { S.checked[e.dataset.id] = today(); note(`Confirmed ${find(e.dataset.id).title}`); render(); toast('Confirmed for six months.'); },
  archive: e => { S.archived[e.dataset.id] = true; note(`Retired ${find(e.dataset.id).title}`); render(); toast('Retired. You can restore it below.'); },
  restore: e => { delete S.archived[e.dataset.id]; note(`Restored ${find(e.dataset.id).title}`); render(); },
  callfor: e => { S.wanted.unshift(e.dataset.q); note(`Asked contributors for a case on ${e.dataset.q}`); render(); },
  reset: () => { ask('<h2 id="dlg-h" tabindex="-1">Reset the demo?</h2><p style="margin-top:10px">This removes everything you added in this browser.</p><div class="row" style="margin-top:20px"><button class="b p" value="ok">Reset</button><button class="b" value="no">Cancel</button></div>'); onDlg = () => { S = fresh(); save(); go('home'); toast('Demo reset.'); }; },
  tour: () => { if (S.tour < 0) { const was = JSON.stringify(S); S = { ...fresh(), before: was, tour: 0 }; } step(); },
  next: () => { S.tour++; step(); }, back: () => { S.tour--; step(); },
  flip: e => { const i = DESIGNS.findIndex(d => d.id === LOOK.design); restyle({ design: DESIGNS[(i + +e.dataset.v + DESIGNS.length) % DESIGNS.length].id, colors: 'match' }); },
  uselook: e => restyle({ design: e.dataset.id, colors: 'match' }),
  copylook: e => { const q = e.dataset.id ? 'design=' + e.dataset.id : lookQuery() || 'design=folder'; copy(`${SITE}?${q}`, 'Link copied.'); },
  copyvote: () => { const V = S.vote, d = lookOf(LOOK.design), p = PALETTES.find(p => p.id === (LOOK.colors === 'match' ? d.colors : LOOK.colors)); copy([`First choice: ${V.first || 'Not given'}`, `Second choice: ${V.second || 'Not given'}`, `What works: ${V.works.trim() || 'Not given'}`, `What I would change: ${V.change.trim() || 'Not given'}`, `I was using: ${d.name}, ${p.name.toLowerCase()}, ${LOOK.mode === 'auto' ? 'light or dark set by my device' : LOOK.mode}, window ${innerWidth} pixels wide`].join('\n'), 'Answer copied.'); },
  copyaccess: () => copy(['Page: ' + location.href, `Design: ${lookOf(LOOK.design).name}`, 'What I use: ', 'What I was trying to do: ', 'What happened: '].join('\n'), 'Note copied.'),
  jump: e => { const t = $('#' + e.dataset.id), h = /^H\d$/.test(t.tagName) ? t : $('h2', t); h.tabIndex = -1; h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'start' }); },
  fix: e => { const id = e.dataset.id, c = find(id); ask(`<h2 id="dlg-h" tabindex="-1">Suggest a correction</h2><p style="margin-top:6px">${esc(c.title)}</p><fieldset style="margin-top:16px"><legend class="lab">Where are you writing from?</legend><div class="row">${[['agency', `I work at ${esc(c.agency)}`], ['reader', 'Somewhere else']].map(([v, t], i) => `<label class="row" style="min-height:44px;margin-inline-end:12px"><input type="radio" name="who" value="${v}" ${i ? 'checked' : ''}>${t}</label>`).join('')}</div></fieldset><label class="f" for="fx-what"><span>What is wrong or out of date?</span><textarea class="inp" id="fx-what" name="what" required></textarea></label><label class="f" for="fx-say"><span>What should it say?</span><small>Link a public source if you have one.</small><textarea class="inp" id="fx-say" name="fit"></textarea></label><p id="rp-err" role="alert" style="color:var(--red);font-weight:650;margin-top:12px"></p><div class="row" style="margin-top:12px"><button class="b p" value="ok" data-validate="report">Send to the stewards</button><button class="b" value="no" formnovalidate>Cancel</button></div>`);
    onDlg = (_, d) => { S.fixes.unshift({ id, who: d.get('who'), what: d.get('what'), say: d.get('fit'), at: today() }); note(`Correction suggested on ${c.title}`); save(); toast('Sent to the stewards.'); }; },
  fixed: e => { const x = S.fixes.splice(+e.dataset.i, 1)[0]; note(`Correction handled on ${find(x.id)?.title || 'a case'}`); render(); toast('Marked as fixed.'); $('#fixes h2').tabIndex = -1; $('#fixes h2').focus(); },
  reviewed: e => { const id = e.dataset.id; S.reviewed[id] = today(); note(`Agency review recorded for ${find(id).title}`); render(); const d = $('#main details'); if (d) d.open = true; toast('Recorded. The case page now says so.'); },
  menu: () => { menu = !menu; frame(); $('#menu').focus(); },
  seek: e => { const v = $('#film'); v.currentTime = +e.dataset.t; v.scrollIntoView({ block: 'center' }); v.play().catch(() => {}); },
  endtour: () => { undo(); save(); go('home'); }
};

/* ---------- guided demo ---------- */
const TOUR = [
  ['Start with the problem', 'CLIP is the Curated Library of Innovation Practices. Ask the room for something they are stuck on. People search for the task, not for the word innovation, so every case is filed by what someone was trying to get done.', () => { S.role = 1; go('home'); }],
  ['Search the way people talk', 'Everyday words like “speed up hiring” find the hiring case. The answer quotes the page and names the source.', () => { search('speed up hiring', true); setTimeout(() => $('#results')?.scrollIntoView({ block: 'start' }), 60); }],
  ['Show what went wrong', 'A program reported good results. An independent study was less sure. CLIP shows both and says how old the sources are.', () => { go('case-sme-qa'); setTimeout(() => $('#wrong')?.scrollIntoView({ block: 'center' }), 60); }],
  ['Compare before you choose', 'Two ways the IRS moved faster, side by side. Look at the row about what went wrong.', () => { S.compare = ['pilot-irs', 'contract-bot']; go('compare'); }],
  ['Make it repeatable', 'One press turns the case into steps. Type a problem and an owner, and the plan on the right fills in. It copies out as a briefing.', () => { S.plan = { ...makePlan(['pilot-irs']), problem: 'Sample. Field offices mail in 40,000 paper forms a year and staff retype them.', where: 'Sample records office', now: '19 days per form', goal: '5 days per form' }; S.plan.steps[0].who = 'Program lead'; go('plan'); }],
  ['Bring back the result', 'VA counts the unsuccessful sites along with the ones that worked. Press Report back and add one. This is the number that shows CLIP is working.', () => { go('case-naloxone'); setTimeout(() => $('#reuse')?.scrollIntoView({ block: 'center' }), 60); }],
  ['Share safely', 'You are now a contributor. This made up submission has a source selection marking, a phone number, sales language and no result. The panel on the right catches each one and blocks it.', () => { S.role = 2; S.sent = null; S.draft = { ...PLANTED }; go('share'); }],
  ['Two people check everything', 'You are now a reviewer. Tick the six checks on the VA case and approve it. It goes straight into the library.', () => { S.role = 3; S.open = 'q1'; go('review'); }],
  ['Keep it alive', 'You are now a steward. The page shows which cases have old sources, what people could not find and where the library is thin.', () => { S.role = 4; go('steward'); }],
  ['Pick the look together', 'The same cases and features in five designs. Choose one at the top of any page, mix the colors, and copy a link so everyone sees the same thing.', () => go('designs')]
];
self.CLIP_PRIVATE?.({ P, TOUR, bandHead, day, esc, go });
const step = () => { S.tour = Math.max(0, Math.min(TOUR.length - 1, S.tour)); TOUR[S.tour][2](); frame(); $('#tour-h')?.focus({ preventScroll: true }); };
const tourPanel = () => { const i = S.tour; document.body.classList.toggle('touring', i >= 0); $('#tour').innerHTML = i < 0 ? '' : `<section class="tour" aria-label="Guided demo"><div class="in"><div><h2 id="tour-h" tabindex="-1"><span class="small">${i + 1} of ${TOUR.length}</span> ${TOUR[i][0]}</h2><p>${TOUR[i][1]}</p></div><div class="row"><button class="t small" data-act="endtour">End demo</button><button class="b" data-act="back" ${i ? '' : 'disabled'}>Back</button>${i < TOUR.length - 1 ? '<button class="b p" data-act="next">Next</button>' : '<button class="b p" data-act="endtour">Finish</button>'}</div></div></section>`; fit(); };
const fit = () => document.documentElement.style.setProperty('--th', `${$('.tour')?.offsetHeight || 0}px`);
addEventListener('resize', fit);

/* ---------- events ---------- */
document.addEventListener('click', e => { const t = e.target.closest('[data-act]'); if (t && !(t.matches('input') && e.type !== 'click')) A[t.dataset.act]?.(t, e); });
const IN = {
  q: e => { S.q = e.value; S.tab = 'cases'; refresh(); },
  sort: e => { S.sort = e.value; refresh(); $('#sort').focus(); },
  note: e => { S.notes[e.dataset.id] = e.value; }, me: e => { S.me[e.dataset.k] = e.value; },
  plan: e => { S.plan[e.dataset.k] = e.value; $('#planview').innerHTML = planView(); }, who: e => { S.plan.steps[+e.dataset.i].who = e.value; },
  draft: e => { S.draft[e.dataset.k] = e.value; $('#sharepanel').innerHTML = sharePanel(); sayDraft(); },
  role: e => { S.role = +e.value; render(); },
  look: e => restyle({ design: e.value, colors: 'match' }), lookcolors: e => restyle({ colors: e.value }), lookmode: e => restyle({ mode: e.value }), vote: e => { S.vote[e.dataset.k] = e.value; }
};
document.addEventListener('input', e => { const k = e.target.dataset?.in; if (k && IN[k]) { IN[k](e.target); save(); } });
document.addEventListener('submit', e => {
  const k = e.target.dataset.form, d = new FormData(e.target, k === 'dlg' ? e.submitter : undefined);
  if (k === 'dlg') { const b = e.submitter, v = b?.value || 'no';
    if (b?.dataset.validate === 'report') { const bad = scan({ what: d.get('what'), fit: d.get('fit') }).find(x => x.l === 'block'); if (bad) { e.preventDefault(); $('#rp-err').textContent = `${bad.n}. ${bad.f}`; return; } }
    const f = onDlg; onDlg = null; if (v !== 'no' && f) setTimeout(() => f(v, d), 0); return; }
  e.preventDefault();
  if (k === 'ask' || k === 'find') { const q = String(d.get('q')).trim(); if (q) search(q, true); else { S.q = ''; go('library'); } }
  if (k === 'question') { const id = e.target.dataset.id, t = String(d.get('t')).trim(), bad = scan({ t }).find(x => x.l === 'block'); if (bad) return toast(`${bad.n}. ${bad.f}`); const add = () => { (S.asks[id] ||= []).push({ t, by: S.me.name || 'You', at: today() }); note(`Question on ${find(id).title}`); render(); toast('Sent to a moderator.'); }; if (gate(1, 'ask a question', add)) add(); }
  if (k === 'addstep') { const t = String(d.get('t')).trim(); if (t) { S.plan.steps.push({ t, d: '', from: '', who: '', done: false }); render(); $('#newstep').focus(); } }
  if (k === 'nominate') { S.noms.unshift({ team: d.get('team'), why: d.get('why') }); note(`Nominated ${d.get('team')}`); save(); e.target.reset(); toast('Nomination sent to the stewards.'); }
});
dlg.addEventListener('close', () => { dlg.innerHTML = ''; });
addEventListener('hashchange', () => { if (dlg.open) dlg.close(); menu = false; readHash(); render(true); if (S.tour >= 0) $('#tour-h')?.focus({ preventScroll: true }); });

/* ---------- boot ---------- */
const start = () => { load(); undo(); readHash(); render(); };
start();
canSave = async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/markdown' })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
}
