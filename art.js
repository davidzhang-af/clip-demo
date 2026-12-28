/* Cover drawings. Each one shows how the practice works, so the picture carries information.
   All are flat shapes on a 480 by 300 field, drawn for this project. */

const ART = (() => {
  const W = '#fff', M = 'var(--a-light)', R = 'var(--a-hot)', K = 'var(--a-dark)', S = 'var(--a-grey)', S2 = 'var(--a-grey2)', X = 'rgba(0,0,0,.28)';
  const dots = (n, cols, x, y, gap, r, fill) => Array.from({ length: n }, (_, i) =>
    `<circle cx="${x + (i % cols) * gap}" cy="${y + Math.floor(i / cols) * gap}" r="${r}" fill="${fill}"/>`).join('');

  const pic = {
    /* 165 applicants, 36 qualified, 7 selected */
    smeqa: () => `
      ${dots(165, 11, 34, 26, 17, 5, 'rgba(32,22,10,.42)')}
      <rect x="232" y="18" width="12" height="264" rx="3" fill="${K}"/><rect x="226" y="120" width="24" height="60" fill="var(--d-talent)"/>
      ${dots(36, 6, 272, 107, 17, 6, '#fff')}
      <rect x="374" y="18" width="12" height="264" rx="3" fill="${K}"/><rect x="368" y="126" width="24" height="48" fill="var(--d-talent)"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${i < 4 ? 414 : 442}" cy="${i < 4 ? 102 + i * 32 : 118 + (i - 4) * 32}" r="12" fill="${R}"/>`).join('')}`,

    /* A wall you cannot climb, then stairs you can */
    passport: () => `
      <path d="M0 262H480V300H0z" fill="${X}"/>
      <path d="M48 262V70h64v192z" fill="${X}"/><path d="M48 70h64v14H48z" fill="${X}"/>
      <path d="M84 84l-16 34 26 20-20 34 16 26" fill="none" stroke="${M}" stroke-width="5" stroke-linejoin="round"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${176 + i * 50} ${262 - (i + 1) * 28}h50v${(i + 1) * 28}h-50z" fill="${M}"/><path d="M${176 + i * 50} ${262 - (i + 1) * 28}h50v6h-50z" fill="${W}"/>`).join('')}
      <g transform="translate(350 22) rotate(6 42 50)"><rect width="82" height="104" rx="7" fill="var(--a-blue)"/><rect x="0" width="10" height="104" rx="4" fill="${K}"/><circle cx="46" cy="42" r="17" fill="none" stroke="${M}" stroke-width="4"/><path d="M29 42h34M46 25c-9 10-9 24 0 34M46 25c9 10 9 24 0 34" fill="none" stroke="${M}" stroke-width="2.5"/><path d="M28 76h36M34 86h24" stroke="${M}" stroke-width="4"/></g>`,

    /* Five small awards, two bigger ones, one in use */
    phases: () => `
      <path d="M84 40C190 40 190 104 262 104M84 95C190 95 190 104 262 104M84 150C190 150 190 196 262 196M84 205C180 205 176 196 262 196M84 260C180 260 176 196 262 196" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="7"/>
      <path d="M262 104C340 104 330 150 396 150M262 196C340 196 330 150 396 150" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="11"/>
      ${[40, 95, 150, 205, 260].map((y, i) => `<circle cx="72" cy="${y}" r="19" fill="${i === 1 || i === 2 ? M : S2}"/><path d="${i === 1 || i === 2 ? `M63 ${y}l7 7 13-14` : `M65 ${y - 7}l14 14M79 ${y - 7}l-14 14`}" fill="none" stroke="${K}" stroke-width="4"/>`).join('')}
      <circle cx="262" cy="104" r="34" fill="${M}"/><circle cx="262" cy="196" r="34" fill="${M}"/>
      <path d="M248 104l10 10 19-21M248 196l10 10 19-21" fill="none" stroke="${K}" stroke-width="6"/>
      <circle cx="402" cy="150" r="58" fill="${R}"/><path d="M376 151l18 19 35-40" fill="none" stroke="${W}" stroke-width="10"/>`,

    /* The hook finds nothing to catch */
    key: () => `
      <path d="M118 0v128a34 34 0 0 0 68 0v-20" fill="none" stroke="${S}" stroke-width="9" stroke-linecap="round"/><path d="M186 92l-15 24h30z" fill="${S}"/>
      <path d="M0 236c40-16 80 16 120 0s80-16 120 0 80 16 120 0 80-16 120 0v64H0z" fill="rgba(255,255,255,.13)"/>
      <g transform="translate(252 78) rotate(-12 90 60)"><rect x="0" y="22" width="150" height="82" rx="20" fill="${R}"/><circle cx="50" cy="63" r="23" fill="#fff"/><path d="M50 50a13 13 0 0 1 13 13M50 56a7 7 0 0 1 7 7M50 43a20 20 0 0 1 20 20" fill="none" stroke="${R}" stroke-width="3.5"/><circle cx="50" cy="65" r="3.5" fill="${R}"/><rect x="150" y="38" width="54" height="50" fill="${S}"/><rect x="164" y="48" width="28" height="9" fill="${K}"/><rect x="164" y="69" width="28" height="9" fill="${K}"/><path d="M0 84a20 20 0 0 0 20 20h110a20 20 0 0 0 20-20v-6H0z" fill="rgba(0,0,0,.2)"/></g>`,

    /* A beam lights up the altered line */
    check: () => `
      <g transform="translate(0 6)"><rect x="70" y="44" width="350" height="176" rx="6" fill="${X}"/><rect x="58" y="58" width="350" height="176" rx="6" fill="#fff"/>
      <rect x="58" y="58" width="350" height="30" rx="6" fill="${M}"/><path d="M78 73h110" stroke="${K}" stroke-width="6"/><path d="M338 73h50" stroke="${K}" stroke-width="6"/>
      <path d="M78 122h180M78 156h130" stroke="${S}" stroke-width="7"/><rect x="296" y="108" width="92" height="28" fill="none" stroke="${S2}" stroke-width="3"/>
      <path d="M288 198c16-22 22 12 36-6s18 10 34-6 14 6 28 2" fill="none" stroke="${K}" stroke-width="4"/>
      <path d="M78 212h140" stroke="${S2}" stroke-width="5" stroke-dasharray="7 5"/>
      <path d="M268 0h58l78 100H282z" fill="${R}" opacity=".2"/><rect x="286" y="98" width="112" height="48" fill="none" stroke="${R}" stroke-width="7"/><rect x="262" y="-10" width="72" height="24" rx="4" fill="${K}"/></g>`,

    /* Cabinet on the wall, sealed and marked */
    cabinet: () => `
      <path d="M0 240h480v60H0z" fill="${X}"/>
      <rect x="152" y="42" width="184" height="198" rx="10" fill="${X}"/><rect x="142" y="34" width="184" height="198" rx="10" fill="#fff"/><rect x="156" y="70" width="156" height="148" rx="5" fill="#DFE7E9"/>
      <path d="M156 44h156v16H156z" fill="${R}"/>
      <path d="M208 190s-38-23-38-50a20 20 0 0 1 38-9 20 20 0 0 1 38 9c0 27-38 50-38 50z" fill="${R}"/><path d="M213 134l-15 22h12l-5 18 17-24h-12z" fill="#fff"/>
      <g><rect x="256" y="142" width="48" height="62" rx="4" fill="${M}"/><path d="M268 190v-32l24 32v-32" fill="none" stroke="${R}" stroke-width="7"/></g>
      <g transform="translate(372 170)"><circle cx="28" cy="-28" r="21" fill="${M}"/><path d="M-8 70V24a24 24 0 0 1 24-24h24a24 24 0 0 1 24 24v46z" fill="${M}"/><path d="M-4 30l-40-26" stroke="${M}" stroke-width="16" stroke-linecap="round"/></g>
      <g transform="translate(34 178)"><circle cx="28" cy="-28" r="21" fill="rgba(255,255,255,.55)"/><path d="M-8 62V24a24 24 0 0 1 24-24h24a24 24 0 0 1 24 24v38z" fill="rgba(255,255,255,.55)"/></g>`,

    /* One source, three clouds, many people */
    clouds: () => `
      <path d="M0 258h480v42H0z" fill="${X}"/>
      <path d="M36 258l20-66h12l20 66z" fill="${S}"/><path d="M22 150a52 52 0 0 0 86 44z" fill="#fff"/><path d="M65 172l34-40" stroke="#fff" stroke-width="6"/><circle cx="101" cy="130" r="8" fill="${R}"/>
      <path d="M118 126C170 100 172 62 214 62M122 140h92M118 154c52 26 54 64 96 64" fill="none" stroke="${M}" stroke-width="6" stroke-dasharray="3 11" stroke-linecap="round"/>
      ${[62, 140, 218].map(y => `<path d="M236 ${y + 24}a21 21 0 0 1 2-42 27 27 0 0 1 51-6 22 22 0 0 1 28 23 13 13 0 0 1-2 25z" fill="#fff"/>`).join('')}
      ${dots(35, 5, 356, 46, 25, 7, M)}`,

    /* The pile and the stamp */
    stack: () => `
      <path d="M0 244h480v56H0z" fill="${X}"/>
      ${Array.from({ length: 11 }, (_, i) => `<path d="M${62 + (i % 3) * 4} ${232 - i * 17}h176v12H${62 + (i % 3) * 4}z" fill="${i % 2 ? '#fff' : S}"/>`).join('')}
      <path d="M268 160h38" stroke="${M}" stroke-width="8"/><path d="M298 144l20 16-20 16z" fill="${M}"/>
      ${[0, 1, 2].map(i => `<path d="M${338 + i * 6} ${232 - i * 17}h108v12h-108z" fill="${i % 2 ? '#fff' : S}"/>`).join('')}
      <g transform="translate(350 40)"><path d="M46-46v52" stroke="${S}" stroke-width="16"/><rect x="18" y="6" width="56" height="54" rx="8" fill="${R}"/><circle cx="36" cy="30" r="6" fill="#fff"/><circle cx="56" cy="30" r="6" fill="#fff"/><rect x="6" y="60" width="80" height="18" rx="3" fill="${K}"/></g>
      <path d="M392 166l9 9 17-19" fill="none" stroke="${M}" stroke-width="7"/>`,

    /* February's bill, March's bill, and the cable still plugged in */
    meter: () => `
      <path d="M0 252h480v48H0z" fill="${X}"/>
      <rect x="74" y="188" width="84" height="64" fill="${S}"/><rect x="196" y="56" width="84" height="196" fill="${R}"/><path d="M196 56h84v12h-84z" fill="rgba(255,255,255,.28)"/>
      <path d="M176 188h-14M176 56h-14M169 188V56" stroke="${M}" stroke-width="5"/>
      <path d="M480 96h-52a26 26 0 0 0-26 26v44" fill="none" stroke="${M}" stroke-width="12"/>
      <rect x="376" y="160" width="52" height="42" rx="7" fill="${M}"/><path d="M390 202v20M414 202v20" stroke="${S}" stroke-width="9"/><rect x="362" y="216" width="80" height="36" rx="5" fill="${K}"/>
      <text x="116" y="280" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">$13.4M</text><text x="238" y="280" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">$40.9M</text>`,

    /* Twelve weeks of squares turn into a screen */
    sprint: () => `
      ${Array.from({ length: 12 }, (_, i) => { const x = 44 + (i % 4) * 46, y = 72 + Math.floor(i / 4) * 54; return `<rect x="${x}" y="${y}" width="36" height="42" rx="4" fill="${i < 11 ? M : R}"/><path d="M${x} ${y + 4}a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v7h-36z" fill="${i < 11 ? '#fff' : '#fff'}" opacity=".55"/>`; }).join('')}
      <path d="M240 150h42" stroke="#fff" stroke-width="8"/><path d="M276 134l20 16-20 16z" fill="#fff"/>
      <g transform="translate(320 36)"><rect width="122" height="222" rx="17" fill="${K}"/><rect x="9" y="18" width="104" height="182" rx="4" fill="#fff"/><path d="M9 88l26-22 24 16 30-30 24 18v58H9z" fill="${S}"/><path d="M61 46c-11 0-19 8-19 19 0 14 19 32 19 32s19-18 19-32c0-11-8-19-19-19z" fill="${R}"/><circle cx="61" cy="65" r="7" fill="#fff"/><path d="M20 146h82M20 162h58M20 178h70" stroke="${S}" stroke-width="7"/></g>`,

    brush: () => `
      <path d="M0 246h480v54H0z" fill="${X}"/>
      <g transform="rotate(-14 240 150)"><rect x="70" y="138" width="318" height="24" rx="12" fill="${M}"/><rect x="70" y="138" width="190" height="24" rx="12" fill="${R}"/><path d="M318 104h62v34h-62z" fill="#fff"/><path d="M331 104v34M344 104v34M357 104v34M370 104v34" stroke="${S}" stroke-width="3"/></g>
      <circle cx="92" cy="72" r="28" fill="${M}"/><path d="M92 26v-12M92 130v-12M46 72H34M150 72h-12M60 40l-9-9M133 113l-9-9M124 40l9-9M51 113l9-9" stroke="${M}" stroke-width="6"/>
      <path d="M410 44a32 32 0 1 0 26 52 36 36 0 0 1-26-52z" fill="#fff"/>`,

    /* Loose papers go in, one draft comes out, and the open lines stay open */
    draft: () => `
      <path d="M0 256h480v44H0z" fill="${X}"/>
      <g transform="translate(34 92) rotate(-11 40 50)"><rect width="84" height="108" rx="5" fill="${S}"/><path d="M14 24h56M14 42h56M14 60h36" stroke="${S2}" stroke-width="6"/></g>
      <g transform="translate(92 118) rotate(8 40 50)"><rect width="84" height="108" rx="5" fill="#fff"/><path d="M14 22h56v46H14zM14 38h56M14 53h56M42 22v46" fill="none" stroke="${S2}" stroke-width="4"/><path d="M14 86h36" stroke="${S}" stroke-width="6"/></g>
      <path d="M204 152h36" stroke="${M}" stroke-width="8"/><path d="M234 136l20 16-20 16z" fill="${M}"/>
      <rect x="276" y="26" width="168" height="230" rx="8" fill="#fff"/><path d="M276 34a8 8 0 0 1 8-8h152a8 8 0 0 1 8 8v20H276z" fill="${K}"/>
      <path d="M296 80h128M296 98h104M296 146h128M296 164h88" stroke="${S}" stroke-width="7"/>
      <rect x="296" y="112" width="92" height="20" rx="4" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="7 5"/><rect x="296" y="180" width="116" height="20" rx="4" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="7 5"/>
      <path d="M296 220l9 9 17-19M334 222h72" fill="none" stroke="${K}" stroke-width="6"/>
      <g transform="translate(396 168) rotate(38 20 50)"><rect width="22" height="86" rx="3" fill="${R}"/><path d="M0 86h22l-11 24z" fill="${M}"/><rect width="22" height="14" rx="3" fill="${S2}"/></g>`,

    generic: () => `
      <rect x="120" y="70" width="240" height="170" rx="6" fill="rgba(255,255,255,.28)"/><rect x="106" y="58" width="240" height="170" rx="6" fill="#fff"/>
      <path d="M134 100h150M134 130h184M134 160h184M134 190h110" stroke="${S}" stroke-width="9"/>`
  };

  return (name, domain, label) => {
    const d = DOMAINS.find(x => x.id === domain) || DOMAINS[0];
    return `<svg class="art" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><rect width="480" height="300" fill="${d.bg}"/>${(pic[name] || pic.generic)()}</svg>`;
  };
})();

const ART_LABEL = {
  smeqa: 'Many applicants pass through two gates. Few remain at the end.',
  passport: 'A cracked wall on the left, and stairs leading up to a passport on the right.',
  phases: 'Five small awards narrow to two, then to one.',
  key: 'A fishing hook hangs in the water and misses a security key.',
  check: 'A scanner marks one box on a paper check.',
  cabinet: 'A wall cabinet with a red seal marked N, between two people.',
  clouds: 'One dish sends data to three clouds, which reach many people.',
  stack: 'A tall pile of paper next to a robot stamp and a short finished pile.',
  meter: 'A short bar marked 13.4 million dollars beside a tall bar marked 40.9 million, with a cable still plugged in.',
  sprint: 'Twelve weekly squares lead to a working phone application.',
  brush: 'A toothbrush between a sun and a moon.',
  draft: 'Loose papers on the left become one draft on the right, with two boxes left open for a pencil.',
  generic: 'A page of text.'
};
