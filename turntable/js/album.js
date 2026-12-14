/* album.js: the portfolio as an album package (TT.album).
   Cover → About → Tracklist → 7 project spreads → Credits. One screen is one open booklet spread.
   The cover opens like a gatefold (the CD slides out first); every other move turns a page over the fold.
   Turn pages with the dog-eared corners on the pages themselves, or the keys:
   Enter opens, ← → turn pages, ↑ ↓ choose a track, Esc back to the tracklist, Home closes to the cover.
   Needs content.js (TT.PROJ, TT.PAGE, TT.DETAIL). */
window.TT = window.TT || {};
TT.album = function (root, opt) {
  opt = opt || {};
  const P = (TT.PROJ || []).slice(), PG = TT.PAGE || [], D = TT.DETAIL || [];
  // every picture is an uploaded asset of the canvas (relative file paths don't load inside a board)
  const A = {"img/wmg/atl-autoalert.pdf": "./img/wmg/atl/atl-autoalert.pdf", "img/wmg/results.html": "./img/wmg/parsitic/results.html", "img/body/spine/1.png": "./img/_web/body/spine_1.jpg", "img/body/spine/2.png": "./img/_web/body/spine_2.jpg", "img/body/spine/3.png": "./img/_web/body/spine_3.jpg", "img/body/spine/4.png": "./img/_web/body/spine_4.jpg", "img/body/spine/5.png": "./img/_web/body/spine_5.jpg", "img/body/spine/6.png": "./img/_web/body/spine_6.jpg", "img/body/heart/1.png": "./img/_web/body/heart_1.jpg", "img/body/heart/2.png": "./img/_web/body/heart_2.jpg", "img/body/heart/3.png": "./img/_web/body/heart_3.jpg", "img/body/heart/4.png": "./img/_web/body/heart_4.jpg", "img/body/heart/5.png": "./img/_web/body/heart_5.jpg", "img/body/magazine/1.png": "./img/_web/body/magazine_1.jpg", "img/body/magazine/2.png": "./img/_web/body/magazine_2.jpg", "img/body/magazine/3.png": "./img/_web/body/magazine_3.jpg", "img/body/magazine/4.png": "./img/_web/body/magazine_4.jpg", "img/body/f1.png": "./img/_web/body/f1.jpg", "img/body/f2.png": "./img/_web/body/f2.jpg", "img/body/heart-1.jpg": "./img/_web/body_heart_1.jpg", "img/body/heart-2.jpg": "./img/_web/body_heart_2.jpg", "img/body/heart-3.jpg": "./img/_web/body_heart_3.jpg", "img/body/heart-4.jpg": "./img/_web/body_heart_4.jpg", "img/body/heart-5.jpg": "./img/_web/body_heart_5.jpg", "img/body/spine-1.jpg": "./img/_web/body_spine_1.jpg", "img/body/spine-2.jpg": "./img/_web/body_spine_2.jpg", "img/body/spine-3.jpg": "./img/_web/body_spine_3.jpg", "img/body/spine-4.jpg": "./img/_web/body_spine_4.jpg", "img/cd/cd-blue.png": "./img/_web/cd_cd-blue.jpg", "img/cd/cd-silver.png": "./img/cd/cd-silver.png", "img/ck/ck-cover.jpg": "./img/ck/ck-cover.jpg", "img/ck/money-rings.jpg": "./img/ck/money-rings.jpg", "img/ck/onboarding.jpg": "./img/ck/onboarding.jpg", "img/ck/personas.jpg": "./img/ck/personas.jpg", "img/ck/recap.jpg": "./img/ck/recap.jpg", "img/ck/sunday-recap.jpg": "./img/ck/sunday-recap.jpg", "img/ck/wall.jpg": "./img/ck/wall.jpg", "img/ck/widget.jpg": "./img/ck/widget.jpg", "img/concert/bnd/bnd.jpg": "./img/concert/bnd/bnd.JPG", "img/concert/bnd/bnd1.jpg": "./img/concert/bnd/bnd1.JPG", "img/concert/bnd/bnd10.jpg": "./img/concert/bnd/bnd10.JPG", "img/concert/bnd/bnd2.jpg": "./img/concert/bnd/bnd2.JPG", "img/concert/bnd/bnd4.jpg": "./img/concert/bnd/bnd4.JPG", "img/concert/bnd/bnd5.jpg": "./img/concert/bnd/bnd5.JPG", "img/concert/bnd/bnd6.jpg": "./img/concert/bnd/bnd6.JPG", "img/concert/bnd/bnd7.jpg": "./img/concert/bnd/bnd7.JPG", "img/concert/bnd/bnd8.jpg": "./img/concert/bnd/bnd8.JPG", "img/concert/bnd/bnd9.jpg": "./img/concert/bnd/bnd9.JPG", "img/concert/df/df1.jpg": "./img/concert/df/df1.JPG", "img/concert/df/df2.jpg": "./img/concert/df/df2.JPG", "img/concert/df/df3.jpg": "./img/concert/df/df3.JPG", "img/concert/df/df4.jpg": "./img/concert/df/df4.JPG", "img/concert/df/df5.jpg": "./img/concert/df/df5.JPG", "img/concert/df/df6.jpg": "./img/concert/df/df6.JPG", "img/concert/df/df7.jpg": "./img/concert/df/df7.JPG", "img/concert/df/df8.jpg": "./img/concert/df/df8.JPG", "img/concert/df/df9.jpg": "./img/concert/df/df9.JPG", "img/concert/mit/mit.jpg": "./img/concert/mit/mit_1.JPEG", "img/concert/mit/mit1.jpg": "./img/concert/mit/mit1.JPEG", "img/concert/mit/mit10.jpg": "./img/concert/mit/mit10.JPEG", "img/concert/mit/mit12.jpg": "./img/concert/mit/mit12.JPEG", "img/concert/mit/mit2.jpg": "./img/concert/mit/mit2.JPEG", "img/concert/mit/mit3.jpg": "./img/concert/mit/mit3.JPEG", "img/concert/mit/mit4.jpg": "./img/concert/mit/mit4.JPEG", "img/concert/mit/mit5.jpg": "./img/concert/mit/mit5.JPEG", "img/concert/mit/mit6.jpg": "./img/concert/mit/mit6.JPEG", "img/concert/mit/mit7.jpg": "./img/concert/mit/mit7.JPEG", "img/concert/mit/mit9.jpg": "./img/concert/mit/mit9.JPEG", "img/concert/mit/mit_1.jpg": "./img/concert/mit/mit_1.JPEG", "img/concert/sp/sp1.jpg": "./img/concert/sp/sp1.JPG", "img/concert/sp/sp2.jpg": "./img/concert/sp/sp2.JPG", "img/concert/sp/sp3.jpg": "./img/concert/sp/sp3.JPG", "img/concert/sw/sw.jpg": "./img/concert/sw/sw.jpg", "img/concert/sw/sw1.jpg": "./img/concert/sw/sw1.jpg", "img/concert/sw/sw10.jpg": "./img/concert/sw/sw10.JPG", "img/concert/sw/sw11.jpg": "./img/concert/sw/sw11.JPG", "img/concert/sw/sw12.jpg": "./img/concert/sw/sw12.JPG", "img/concert/sw/sw13.jpg": "./img/concert/sw/sw13.JPG", "img/concert/sw/sw2.jpg": "./img/concert/sw/sw2.JPG", "img/concert/sw/sw3.jpg": "./img/concert/sw/sw3.JPG", "img/concert/sw/sw4.jpg": "./img/concert/sw/sw4.JPG", "img/concert/sw/sw5.jpg": "./img/concert/sw/sw5.JPG", "img/concert/sw/sw6.jpg": "./img/concert/sw/sw6.JPG", "img/concert/sw/sw7.jpg": "./img/concert/sw/sw7.JPG", "img/concert/sw/sw8.jpg": "./img/concert/sw/sw8.JPG", "img/concert/sw/sw9.jpg": "./img/concert/sw/sw9.JPG", "img/cradlewave/concepts.webp": "./img/cradlewave/concepts.webp", "img/cradlewave/demo-1.webp": "./img/cradlewave/demo-1.webp", "img/cradlewave/final-beach.webp": "./img/cradlewave/final-beach.webp", "img/cradlewave/progression.webp": "./img/cradlewave/progression.webp", "img/cradlewave/rib-plan.webp": "./img/cradlewave/rib-plan.webp", "img/dv-cover.jpg": "./img/dv-cover.jpg", "img/glow/evaluations.jpg": "./img/glow/evaluations.jpg", "img/glow/final-screens.jpg": "./img/glow/final-screens.jpg", "img/glow/lofi.jpg": "./img/glow/lofi.jpg", "img/glow/midfi.jpg": "./img/glow/midfi.jpg", "img/glow/product.png": "./img/glow/product.png", "img/mag/body-1.jpg": "./img/body/magazine/1.png", "img/mag/body-2.jpg": "./img/body/magazine/2.png", "img/mag/body-3.jpg": "./img/body/magazine/3.png", "img/mag/body-4.jpg": "./img/body/magazine/4.png", "img/news/1_volume_over_time.jpg": "./img/news/1_volume_over_time.jpg", "img/news/2_wording_by_tier.jpg": "./img/news/2_wording_by_tier.jpg", "img/news/3_texas_naming_by_outlet.jpg": "./img/news/3_texas_naming_by_outlet.jpg", "img/news/4_texas_per_day.jpg": "./img/news/4_texas_per_day.jpg", "img/polaris/archive.jpg": "./img/polaris/archive.jpg", "img/polaris/before.jpg": "./img/polaris/before.png", "img/polaris/choose_color.jpg": "./img/polaris/choose_color.jpg", "img/polaris/cover.jpg": "./img/polaris/cover.jpg", "img/polaris/example.jpg": "./img/polaris/example.jpg", "img/polaris/final.jpg": "./img/_web/polaris_final.jpg", "img/polaris/full_view.jpg": "./img/polaris/full_view.jpg", "img/polaris/grows_bridges.jpg": "./img/polaris/grows-bridges.png", "img/polaris/grows_clusters.jpg": "./img/polaris/grows-clusters.png", "img/polaris/grows_signals.jpg": "./img/polaris/grows-signals.png", "img/polaris/insights.jpg": "./img/polaris/insights.jpg", "img/polaris/intensity.jpg": "./img/polaris/intensity.jpg", "img/polaris/landing.jpg": "./img/polaris/landing.jpg", "img/polaris/main_page.jpg": "./img/polaris/main_page.jpg", "img/polaris/make_color.jpg": "./img/polaris/make_color.jpg", "img/polaris/new_star.jpg": "./img/polaris/new_star.jpg", "img/polaris/sensory.jpg": "./img/polaris/sensory.jpg", "img/sna/betweenness_2010.jpg": "./img/sna/betweenness_2010.webp", "img/sna/network_2010.jpg": "./img/sna/network_2010.webp", "img/sna/network_2014.jpg": "./img/sna/network_2014.webp", "img/sna/network_2018.jpg": "./img/sna/network_2018.webp", "img/sna/network_2022.jpg": "./img/sna/network_2022.webp", "img/sna/network_2026.jpg": "./img/sna/network_2026.webp", "img/sna/network_2026.webp": "./img/sna/network_2026.webp", "img/stitch/artificial-allure.jpg": "./img/stitch/artificial-allure.jpg", "img/stitch/color-emotion.jpg": "./img/stitch/color-emotion.jpg", "img/stitch/decades-cover-1.jpg": "./img/stitch/decades-cover-1.jpg", "img/stitch/decades-cover-2.jpg": "./img/stitch/decades-cover-2.jpg", "img/stitch/decades-cover-3.jpg": "./img/stitch/decades-cover-3.jpg", "img/stitch/decades-cover.jpg": "./img/stitch/decades-cover.jpg", "img/stitch/krautrock-1.jpg": "./img/stitch/krautrock-1.jpg", "img/stitch/krautrock-2.jpg": "./img/stitch/krautrock-2.jpg", "img/stitch/nostalgic-lookbook.jpg": "./img/stitch/nostalgic-lookbook.jpg", "img/stitch/on-point.jpg": "./img/stitch/on-point.jpg", "img/stitch/uncanny-stickers.webp": "./img/stitch/uncanny-stickers.webp", "img/stitch/wnba.jpg": "./img/stitch/wnba.jpg", "img/wmg/alert-bulk.jpg": "./img/wmg/atl/alert-bulk.jpg", "img/wmg/alert-nonurgent.jpg": "./img/wmg/atl/alert-nonurgent.jpg", "img/wmg/alert-unassigned.jpg": "./img/wmg/atl/alert-unassigned.jpg", "img/wmg/alert-urgent.jpg": "./img/wmg/atl/alert-urgent.jpg", "img/wmg/confusion-matrix.jpg": "./img/wmg/parsitic/confusion-matrix.jpg", "img/wmg/wireframe.jpg": "./img/wmg/parsitic/wireframe.jpg"};
  const u = p => encodeURI(A[p] || p);
  const CDS = opt.silver || './assets/22790711ff94fc2f0ca6f3f44236ab06.png', CDB = opt.blue || './assets/60e30f90122df2765207bd2e05d77832.png';
  const SONGS = (TT.SONGS || []).filter(x => x && x.t);
  const cdOf = i => (i % 2 ? CDS : CDB);      // tracks alternate: blue, silver, blue …
  const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // ---------- glossary: hoverable definitions (TT.GLOSS, see content.js) ----------
  // The first match of each entry in a page or liner-note view is wrapped in <span class="gl">;
  // one shared bubble (.gltip, built below) shows its definition on hover, focus or tap.
  const GL = (TT.GLOSS || []).map(([re, name, def]) => ({ re, name, def }));
  const GRE = GL.length ? new RegExp('(?<![\\w-])(?:' + GL.map(g => '(' + g.re + ')').join('|') + ')(?![\\w-])', 'gi') : null;
  let seen = new Set();
  const gloss = h => !GRE ? h : h.replace(GRE, (m, ...g) => {
    const i = g.slice(0, GL.length).findIndex(x => x !== undefined);
    if (i < 0 || seen.has(i)) return m;
    seen.add(i);
    return `<span class="gl" tabindex="0" data-gl="${i}">${m}</span>`;
  });
  const escg = t => gloss(esc(t));   // like esc(), plus definitions; only for visible running text
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = 10;                     // 0 about, 1 tracklist, 2–8 projects, 9 credits
  let cur = -1, sel = -1, busy = false;
  const FLIP = !!opt.flip;   // the version where the cover is one leaf: the title page on the right turns over to the left

  // ---------- content helpers ----------
  const walk = (ps, f) => (ps || []).forEach(p => { f(p); walk(p.panels, f); });
  function para(i, re) { let out = ''; walk(D[i] && D[i].panels, p => { if (!out && p.h && re.test(p.h) && p.p) out = p.p.find(x => !/:\s*$/.test(x)) || ''; }); return out; }
  function items(i, re) { let out = []; walk(D[i] && D[i].panels, p => { if (!out.length && p.h && re.test(p.h) && p.list) out = p.list; }); return out; }
  const facts = (i, n) => `<dl class="facts">${((D[i] && D[i].f) || (PG[i] && PG[i].f) || []).slice(0, n || 5).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${escg(v)}</dd>`).join('')}</dl>`;
  const intro = i => escg((D[i] && D[i].intro) || (PG[i] && PG[i].s) || P[i].d);
  const no = i => String(i + 1).padStart(2, '0');
  const fig = (src, css, cap, alt, crop) => `<figure class="fig${crop ? ' crop' : ''}" style="${css}"><img src="${u(src)}" alt="${esc(alt || cap || '')}" loading="lazy">${cap ? `<figcaption class="cap">${esc(cap)}</figcaption>` : ''}</figure>`;
  const reg = css => `<span class="reg" style="${css}"><i></i></span>`;
  const cdw = (src, css, cls) => `<span class="cdw ${cls || ''}" style="${css}"><img src="${src}" alt=""></span>`;

  // a seeded random, so each page's ornaments are the same every visit
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // a music staff, as on the record: five hairlines, bar lines and a few notes (w × 40 units)
  function staff(css, seed, w, col) {
    const r = rng(seed || 7), W = w || 400, c = col || '#000'; let g = '';
    for (let l = 0; l < 5; l++) g += `<line x1="0" x2="${W}" y1="${12 + l * 5}" y2="${12 + l * 5}" stroke="${c}" stroke-width=".5" opacity=".55"/>`;
    for (let x = 0; x <= W; x += W / 4) g += `<line x1="${x}" x2="${x}" y1="12" y2="32" stroke="${c}" stroke-width=".5" opacity=".55"/>`;
    let x = 14 + r() * 10, prev = null;
    while (x < W - 12) {
      const st = Math.round(r() * 10) - 1, y = 32 - st * 2.5, up = st < 4, hol = r() < .22;
      g += `<ellipse cx="${x}" cy="${y}" rx="3" ry="2.1" transform="rotate(-22 ${x} ${y})" fill="${hol ? 'none' : c}" stroke="${c}" stroke-width=".9"/>`;
      const sx = up ? x + 2.7 : x - 2.7, ey = up ? y - 15 : y + 15;
      g += `<line x1="${sx}" x2="${sx}" y1="${y}" y2="${ey}" stroke="${c}" stroke-width=".7"/>`;
      if (!hol && r() < .3) g += `<path d="M${sx} ${ey} q 5 ${up ? 4 : -4} 3 ${up ? 9 : -9}" fill="none" stroke="${c}" stroke-width=".7"/>`;
      if (st > 8 || st < 0) g += `<line x1="${x - 5}" x2="${x + 5}" y1="${st < 0 ? 34.5 : 9.5}" y2="${st < 0 ? 34.5 : 9.5}" stroke="${c}" stroke-width=".6"/>`;
      x += 18 + r() * 26;
    }
    return `<svg class="staff" style="${css}" viewBox="0 -4 ${W} 52" preserveAspectRatio="xMinYMid meet" aria-hidden="true">${g}</svg>`;
  }
  // the record's star map: plus signs, asterisks, rings and dots, a few joined by hairlines, some with tiny labels
  function sky(css, seed, n, col, w, h, nolinks, cls, o) {
    o = o || {};
    const r = rng(seed || 3), W = w || 300, H = h || 200, c = col || '#000', L = ['118', '8B', '효지', '96', '12A', '140', '5A', '128'], pts = []; let g = '';
    for (let i = 0, tries = 0; i < (n || 7) && tries < 400; tries++) {
      const x = 8 + r() * (W - 16), y = 8 + r() * (H - 16);
      if (o.avoid && Math.hypot(x - o.avoid[0], y - o.avoid[1]) < o.avoid[2]) continue;   // keep clear of the CD
      i++; pts.push([x, y]);
      const t = o.plain ? (r() < .5 ? 0 : 3) : Math.floor(r() * 4), s = 3 + r() * 3; let e = '';
      if (t === 0) e = `<line x1="${x - s}" x2="${x + s}" y1="${y}" y2="${y}" stroke="${c}" stroke-width=".6"/><line x1="${x}" x2="${x}" y1="${y - s}" y2="${y + s}" stroke="${c}" stroke-width=".6"/>`;
      else if (t === 1) for (let a = 0; a < 3; a++) { const q = a * Math.PI / 3; e += `<line x1="${x - s * Math.cos(q)}" x2="${x + s * Math.cos(q)}" y1="${y - s * Math.sin(q)}" y2="${y + s * Math.sin(q)}" stroke="${c}" stroke-width=".6"/>`; }
      else if (t === 2) e = `<circle cx="${x}" cy="${y}" r="${s * .45}" fill="none" stroke="${c}" stroke-width=".6"/>`;
      else e = `<circle cx="${x}" cy="${y}" r="1.2" fill="${c}"/>`;
      if (!o.plain && r() < .4) e += `<text x="${x + s + 2}" y="${y + 2.2}" font-size="6.2" fill="${c}" opacity=".6">${L[Math.floor(r() * L.length)]}</text>`;
      g += `<g class="st" style="animation-duration:${(5 + r() * 9).toFixed(1)}s;animation-delay:-${(r() * 12).toFixed(1)}s">${e}</g>`;
    }
    if (!nolinks) { const lim = Math.min(W, H) * .32;   // short links between neighbours only, never a line across the page
      for (let i = 0; i < pts.length; i++) { let best = -1, bd = 1e9; for (let j = 0; j < i; j++) { const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]); if (d < bd) { bd = d; best = j; } }
        if (best >= 0 && bd < lim && r() < .6) g += `<line x1="${pts[best][0]}" y1="${pts[best][1]}" x2="${pts[i][0]}" y2="${pts[i][1]}" stroke="${c}" stroke-width=".5" opacity=".5"/>`; } }
    return `<svg class="sky${cls ? ' ' + cls : ''}" style="${css}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`;
  }

  // turning on the page: dog-eared corners at the outer bottom of each page
  const SHORT = S => S.t === 'vinyl' ? 'Intro' : S.t === 'about' ? 'About' : S.t === 'list' ? 'Tracklist' : S.t === 'end' ? 'Contact' : S.t === 'sub' ? PJ[S.i].subs[S.j].t : 'Track ' + no(S.i);
  const nxt = k => { const S = SP[k]; if (S.t === 'sub') return S.last ? S.coll : k + 1; if (S.t === 'coll' && S.q > 0) return MAIN[S.i + 1] != null ? MAIN[S.i + 1] : SP.length - 1; return Math.min(k + 1, SP.length - 1); };
  const prv = k => { const S = SP[k]; if (S.t === 'sub' && S.first) return S.coll; if ((S.t === 'proj' || S.t === 'coll') && S.q === 0 && S.i > 0) return MAIN[S.i - 1]; return Math.max(k - 1, 0); };
  // where a page's corner (and its outer edge) leads: [data attribute, small label, destination]
  function turnTo(side, k) {
    const S = SP[k];
    if (side === 'r') {
      if (k >= SP.length - 1) return ['data-home', 'Close', 'The cover'];
      const n = nxt(k), back = S.t === 'sub' && S.last;
      if (S.q === 0 && (S.t === 'proj' || S.t === 'coll' || S.t === 'sub')) return ['data-next', 'Open', S.t === 'sub' ? PJ[S.i].subs[S.j].t : PJ[S.i].t];
      return [back ? `data-go="${n}"` : 'data-next', back ? 'Back to' : 'Next', back ? PJ[S.i].t : SHORT(SP[n])];
    }
    if (k === 0) return ['data-home', 'Back', 'Cover'];   // the first page closes the album
    const n = prv(k);
    return [n === k - 1 ? 'data-prev' : `data-go="${n}"`, 'Back', SHORT(SP[n])];
  }
  function turnBtn(side, k) {
    const [at, sm, lab] = turnTo(side, k), ar = side === 'r' ? '▸' : '◂';
    return `<button class="pturn" ${at} aria-label="${esc(sm + ': ' + lab)}"><span class="ear"></span><span class="ar">${ar}</span><span class="nl"><small>${esc(sm)}</small>${esc(lab)}</span></button>`
      + `<button class="edge" ${at} tabindex="-1" aria-hidden="true"><span class="eg"></span><span class="el"><span class="ar">${ar}</span>${esc(lab)}</span></button>`;
  }
  const sliver = k => { const S = SP[k], items = [['Cover', -1], ['About', 1], ['List', 2], ...P.map((_, i) => [no(i), MAIN[i]])];
    return `<nav class="sliver" aria-label="Sections"><span class="sl">Index</span>${items.map(([t, n]) => `<button ${n < 0 ? 'data-home' : `data-go="${n}"`} class="${n === k || (S.i != null && n === MAIN[S.i]) ? 'on' : ''}${t === '01' ? ' first' : ''}" aria-label="${/^\d/.test(t) ? 'Track ' + t : t}">${t}</button>`).join('')}
    <div class="keys2"><span><span class="k" data-key="arrowleft">←</span><span class="k" data-key="arrowright">→</span><em>Turn</em></span><span><span class="k" data-key="arrowup">↑</span><span class="k" data-key="arrowdown">↓</span><em>Track</em></span><span><span class="k" data-key="enter">Enter</span><em>Open</em></span></div></nav>`; };
  const folio = n => `<p class="folio"><b>${String(n).padStart(2, '0')}</b></p>`;
  let K = 0;   // the spread being built, for the page turners
  const page = (side, inner, n, deco, cls) => `<section class="pg ${side}${cls ? ' ' + cls : ''}">${side === 'l' ? sliver(K) : ''}${deco || ''}<div class="in">${inner}</div>${folio(n)}${turnBtn(side, K)}</section>`;
  const fol = k => [2 * k + 2, 2 * k + 3];

  // a barcode that reads as print, not data
  const barcode = () => { let s = '', x = 7; for (let i = 0; i < 46; i++) { x = (x * 37 + 11) % 97; s += `<i style="width:${x % 3 === 0 ? .26 : .12}cqw;margin-right:${(x % 4) * .07 + .07}cqw"></i>`; } return `<span class="barcode">${s}</span>`; };

  // ---------- the cover ----------
  // tiles of the loops and pictures from the earlier portfolio, joined edge to edge in a loose cluster on the cover's left
  const POOL = [
    ['mono-v1.mp4', 'v'], ['mono-v2.mp4', 'v'], ['mono-v3.mp4', 'v'],
    ['mono-v4.mp4', 'v'], ['mono-v5.mp4', 'v'], ['mono-i1.jpg', 'i'],
    ['vib-v1.mp4', 'v'], ['vib-v2.mp4', 'v'], ['vib-v3.mp4', 'v'], ['vib-i1.jpg', 'i']
  ];
  // tiles as pixels: a dense core of media blocks that breaks up into single cells and small loose pixels at its edges
  function tiles() {
    const r = rng(29), C = 7, R = 5, cell = 6, gap = .45, x0 = 2.2, y0 = 2.6, step = cell + gap;
    const blobs = [[2.2, 1.8, 2.7], [4.6, 1.3, 2.3], [3.2, 3.3, 2.1]];
    const on = new Set(), dens = (x, y) => Math.max(...blobs.map(([bx, by, br]) => 1.25 - Math.hypot(x - bx, y - by) / br));
    for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) if (r() < dens(x, y)) on.add(x + ',' + y);
    const used = new Set(), out = [];
    const free = (x, y, w) => { for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) { const k = (x + i) + ',' + (y + j); if (!on.has(k) || used.has(k)) return false; } return x + w <= C && y + w <= R; };
    const take = (x, y, w) => { for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) used.add((x + i) + ',' + (y + j)); out.push([x, y, w * step - gap, 0]); };
    [[2, 2], [2, 2]].forEach(([w, n]) => { for (let t = 0, got = 0; t < 400 && got < n; t++) { const x = Math.floor(r() * C), y = Math.floor(r() * R); if (free(x, y, w) && r() < .8) { take(x, y, w); got++; } } });
    for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const k = x + ',' + y; if (on.has(k) && !used.has(k)) { used.add(k); out.push([x, y, cell, 0]); } }
    // loose pixels just outside the edge: half and quarter cells, offset within their square
    for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const k = x + ',' + y; if (on.has(k)) continue;
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => on.has((x + dx) + ',' + (y + dy)));
      if (nb && r() < .5) { const z = r() < .5 ? cell / 2 - gap / 2 : cell / 4; out.push([x + (r() < .5 ? 0 : (cell - z) / step), y + (r() < .5 ? 0 : (cell - z) / step), z, 1]); } }
    // mostly the monochrome files; each colourful one appears at most once, and touching tiles never match
    // mostly the monochrome files; each colourful one appears at most once, and touching tiles never match
    const MONO = [['mono-v1.mp4', 'v'], ['mono-v2.mp4', 'v'], ['mono-v3.mp4', 'v'], ['mono-v4.mp4', 'v'], ['mono-v5.mp4', 'v'], ['mono-i1.jpg', 'i']];
    const VIB = [['vib-v1.mp4', 'v'], ['vib-v2.mp4', 'v'], ['vib-v3.mp4', 'v'], ['vib-i1.jpg', 'i']];
    const box = t => [t[0] * step, t[1] * step, t[2]], picked = [], seen = {};
    out.forEach((t, i) => {
      const [x, y, z] = box(t), near = new Set(picked.filter((_, j) => { const [a, b, c] = box(out[j]); return x < a + c + gap * 2 && a < x + z + gap * 2 && y < b + c + gap * 2 && b < y + z + gap * 2; }).map(m => m[0]));
      let pool = MONO; if (VIB.length && i % 7 === 3) pool = [VIB.shift()];
      const opts = pool.filter(m => !near.has(m[0])); const c = (opts.length ? opts : pool).slice().sort((m, n) => (seen[m[0]] || 0) - (seen[n[0]] || 0))[0];
      seen[c[0]] = (seen[c[0]] || 0) + 1; picked.push(c);
    });
    const q = rng(83);   // separate seed: varies the look of each tile without moving any of them
    return out.map(([cx, cy, sz, small], i) => {
      const [id, kind] = picked[i], src = './img/cover/' + id;
      const media = kind === 'v' ? `<video src="${src}" muted autoplay loop playsinline preload="auto" aria-hidden="true"></video>` : `<img src="${src}" alt="">`;
      // look of each tile: big blocks stay fairly solid and sharp as anchors; small ones range from clear to faint and hazy
      const big = sz > cell * 1.5, o = big ? .8 + .2 * q() : .4 + .55 * q(),   // opacity
        b = q() < (big ? .2 : .4) ? (.06 + (big ? .12 : .26) * q()) : 0,       // softness (blur, cqw)
        h = q() < .55 ? .1 + .38 * q() : 0, hx = Math.round(15 + 70 * q()), hy = Math.round(10 + 70 * q());   // cloudy haze strength and where it sits
      return `<span class="ct${small ? ' px' : ''}" style="left:${(x0 + cx * step).toFixed(2)}cqw;top:${(y0 + cy * step).toFixed(2)}cqw;width:${sz.toFixed(2)}cqw;height:${sz.toFixed(2)}cqw;--o:${o.toFixed(2)};--b:${b.toFixed(2)}cqw;--h:${h.toFixed(2)};--hx:${hx}%;--hy:${hy}%">${media}</span>`;
    }).join('');
  }
  // faint turquoise and light blue tiles behind the media tiles: on the same grid, rounded, never overlapping each other
  const ghosts = () => { const r = rng(61), q = rng(97), step = 6.45, half = step / 2, taken = new Set(), out = [], cols = ['rgba(127,206,214,.15)', 'rgba(150,190,235,.14)', 'rgba(127,206,214,.09)', 'rgba(170,205,240,.11)'];
    for (let t = 0; t < 400 && out.length < 18; t++) {
      const w = [2, 2, 4, 1, 2, 6][Math.floor(r() * 6)], gx = Math.floor(r() * (14 - w + 1)), gy = Math.floor(r() * (13 - w + 1));   // in half-cells
      let ok = true; for (let i = 0; i < w && ok; i++) for (let j = 0; j < w; j++) if (taken.has((gx + i) + ',' + (gy + j))) { ok = false; break; }
      if (!ok) continue;
      for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) taken.add((gx + i) + ',' + (gy + j));
      out.push(`<i style="left:${(2.2 + gx * half).toFixed(2)}cqw;top:${(2.6 + gy * half).toFixed(2)}cqw;width:${(w * half - .45).toFixed(2)}cqw;height:${(w * half - .45).toFixed(2)}cqw;background:${cols[out.length % 4]};opacity:${(.5 + .5 * q()).toFixed(2)}${q() < .4 ? ';filter:blur(' + (.15 + .45 * q()).toFixed(2) + 'cqw)' : ''}"></i>`);
    }
    return `<div class="ghosts" aria-hidden="true">${out.join('')}</div>`; };
  // sunlight on the white half: small warm and white spots drifting slowly across, very faint
  const sun = () => { const r = rng(57), cols = ['rgba(255,246,214,.55)', 'rgba(255,255,255,.7)', 'rgba(255,238,190,.45)'];
    return `<div class="sun" aria-hidden="true"><i class="sweep"></i>${Array.from({ length: 14 }, (_, i) => { const d = 1.6 + r() * 4.2; return `<i class="sb" style="left:${(r() * 48).toFixed(1)}cqw;top:${(r() * 52).toFixed(1)}cqw;width:${d.toFixed(1)}cqw;height:${d.toFixed(1)}cqw;background:${cols[i % 3]};animation-duration:${(16 + r() * 14).toFixed(1)}s;animation-delay:-${(r() * 20).toFixed(1)}s"></i>`; }).join('')}</div>`; };
  // white sparkles on the turquoise half, twinkling at their own pace
  const sparkles = () => { const r = rng(77); return Array.from({ length: 16 }, () => { const d = .7 + r() * 1.5; return `<svg class="spk" viewBox="-10 -10 20 20" style="left:${(51 + r() * 47).toFixed(1)}cqw;top:${(2 + r() * 56).toFixed(1)}cqw;width:${d.toFixed(2)}cqw;height:${d.toFixed(2)}cqw;animation-duration:${(2.6 + r() * 3).toFixed(1)}s;animation-delay:-${(r() * 4).toFixed(1)}s" aria-hidden="true"><path d="M0 -10 L1.6 -1.6 L10 0 L1.6 1.6 L0 10 L-1.6 1.6 L-10 0 L-1.6 -1.6 Z" fill="#fff"/></svg>`; }).join(''); };
  // large soft bokeh on the turquoise half, alternating colours
  const bokeh = () => { const r = rng(41), cols = ['rgba(255,255,255,.42)', 'rgba(140,185,230,.32)', 'rgba(255,255,255,.3)', 'rgba(15,176,168,.22)', 'rgba(215,232,248,.42)', 'rgba(255,255,255,.36)'];
    return Array.from({ length: 16 }, (_, i) => { const d = 10 + r() * 18; return `<i class="bk" style="left:${(r() * 50 - 8).toFixed(1)}cqw;top:${(r() * 62 - 10).toFixed(1)}cqw;width:${d.toFixed(1)}cqw;height:${d.toFixed(1)}cqw;background:radial-gradient(circle closest-side,${cols[i % cols.length]},rgba(255,255,255,0))"></i>`; }).join(''); };
  // the name, spelled as one trajectory of points (a single-line letterform, sampled evenly)
  const NAMEPTS = '0.0,2.6;0.0,7.2;0.0,11.8;0.0,16.4;0.0,21.0;0.0,25.6;0.0,30.2;0.0,34.8;0.0,39.4;0.0,44.0;0.0,48.6;0.0,53.2;0.0,57.8;0.0,62.4;0.0,67.0;0.0,71.6;0.0,76.2;50.0,2.6;50.0,7.2;50.0,11.8;50.0,16.4;50.0,21.0;50.0,25.6;50.0,30.2;50.0,34.8;50.0,39.4;50.0,44.0;50.0,48.6;50.0,53.2;50.0,57.8;50.0,62.4;50.0,67.0;50.0,71.6;50.0,76.2;4.6,38.3;9.2,38.3;13.8,38.3;18.4,38.3;23.0,38.3;27.6,38.3;32.2,38.3;36.8,38.3;41.4,38.3;46.0,38.3;62.6,27.6;64.4,31.8;66.2,36.1;68.0,40.3;69.8,44.5;71.6,48.8;73.4,53.0;75.3,57.2;77.1,61.4;78.9,65.7;80.7,69.9;82.5,74.1;84.0,77.6;105.4,27.6;103.6,31.8;101.8,36.1;100.0,40.3;98.2,44.5;96.4,48.8;94.6,53.0;92.7,57.2;90.9,61.4;89.1,65.7;87.3,69.9;85.5,74.1;81.6,82.4;79.5,86.6;77.5,90.7;74.6,94.2;71.3,97.4;67.6,100.1;63.5,102.1;59.0,102.6;132.3,27.6;128.2,29.7;124.3,32.0;121.0,35.3;117.9,38.6;116.4,43.0;115.0,47.4;114.4,51.9;114.5,56.4;116.0,60.8;117.4,65.2;120.0,68.9;123.2,72.1;126.8,74.9;130.9,76.9;135.4,77.6;140.0,77.6;144.4,76.9;148.5,74.9;152.1,72.1;155.4,68.8;157.9,65.1;159.3,60.7;160.8,56.4;160.9,51.8;160.3,47.3;158.8,42.9;157.4,38.6;154.2,35.2;150.9,32.0;147.0,29.6;142.9,27.6;138.3,27.6;169.9,27.6;169.9,32.2;169.9,36.8;169.9,41.4;169.9,46.0;169.9,50.6;169.9,55.2;169.9,59.8;170.2,64.4;171.7,68.7;173.1,73.1;176.6,75.7;180.8,77.6;185.4,77.6;190.0,77.6;194.2,76.1;198.3,74.1;201.6,70.9;204.9,67.6;208.1,64.4;209.1,27.6;209.1,32.2;209.1,36.8;209.1,41.4;209.1,46.0;209.1,50.6;209.1,55.2;209.1,59.8;209.1,69.0;209.1,73.6;209.1,77.6;232.4,2.6;235.7,5.9;238.9,3.3;237.0,0.0;236.0,27.6;236.0,32.2;236.0,36.8;236.0,41.4;236.0,46.0;236.0,50.6;236.0,55.2;236.0,59.8;236.0,64.4;236.0,69.0;236.0,73.6;236.0,78.2;236.0,82.8;236.0,87.4;234.8,91.8;233.4,96.2;231.0,99.8;226.9,101.8;222.5,102.6;218.1,102.6;248.6,2.6;251.8,5.9;255.1,3.3;253.1,0.0;252.1,27.6;252.1,32.2;252.1,36.8;252.1,41.4;252.1,46.0;252.1,50.6;252.1,55.2;252.1,59.8;252.1,64.4;252.1,69.0;252.1,73.6;252.1,77.6;344.7,13.3;341.5,10.1;338.2,6.8;334.1,5.0;329.7,3.6;325.3,2.6;320.7,2.6;316.1,2.6;311.5,3.0;307.1,4.4;302.8,5.9;299.3,8.7;296.0,12.0;294.7,16.1;294.8,20.6;296.9,24.7;299.3,28.6;302.7,31.6;306.8,33.7;311.0,35.4;315.4,36.9;319.8,38.3;324.1,39.8;328.5,41.3;332.7,43.1;336.8,45.1;340.2,48.1;342.6,52.0;344.7,56.1;344.7,60.7;344.7,65.3;342.6,69.0;339.3,72.3;335.5,74.7;331.2,76.2;326.8,77.6;322.2,77.6;317.6,77.6;313.0,77.6;308.6,76.3;304.3,74.8;300.4,72.6;297.1,69.3;294.7,66.9;396.6,27.6;396.6,32.2;396.6,36.8;396.6,41.4;396.6,46.0;396.6,50.6;396.6,55.2;396.6,59.8;396.6,64.4;396.6,69.0;396.6,73.6;396.6,77.6;393.3,35.1;390.1,31.8;386.1,29.5;382.0,27.6;377.4,27.6;372.8,27.6;368.5,29.1;364.4,31.2;361.2,34.4;357.9,37.7;356.1,41.8;354.7,46.2;353.7,50.7;353.7,55.3;354.9,59.7;356.3,64.0;358.4,68.0;361.7,71.3;365.0,74.3;369.1,76.4;373.5,77.6;378.1,77.6;382.6,77.4;386.7,75.4;390.6,72.9;393.8,69.7;405.6,2.6;405.6,7.2;405.6,11.8;405.6,16.4;405.6,21.0;405.6,25.6;405.6,30.2;405.6,34.8;405.6,39.4;405.6,44.0;405.6,48.6;405.6,53.2;405.6,57.8;405.6,62.4;405.6,67.0;405.6,71.6;405.6,76.2;414.6,2.6;414.6,7.2;414.6,11.8;414.6,16.4;414.6,21.0;414.6,25.6;414.6,30.2;414.6,34.8;414.6,39.4;414.6,44.0;414.6,48.6;414.6,53.2;414.6,57.8;414.6,62.4;414.6,67.0;414.6,71.6;414.6,76.2;427.1,27.6;429.0,31.8;430.8,36.1;432.6,40.3;434.4,44.5;436.2,48.8;438.0,53.0;439.8,57.2;441.6,61.4;443.5,65.7;445.3,69.9;447.1,74.1;448.6,77.6;470.0,27.6;468.2,31.8;466.4,36.1;464.6,40.3;462.8,44.5;460.9,48.8;459.1,53.0;457.3,57.2;455.5,61.4;453.7,65.7;451.9,69.9;450.1,74.1;446.2,82.4;444.1,86.6;442.0,90.7;439.1,94.2;435.9,97.4;432.2,100.1;428.1,102.1;423.6,102.6;544.7,2.6;544.7,7.2;544.7,11.8;544.7,16.4;544.7,21.0;544.7,25.6;544.7,30.2;544.7,34.8;544.7,39.4;544.7,44.0;544.7,48.6;544.7,53.2;544.7,57.8;543.9,62.3;542.4,66.6;540.7,70.9;537.5,74.1;533.4,76.2;529.1,77.6;524.5,77.6;520.3,76.1;516.1,74.0;512.9,70.8;511.3,66.5;509.8,62.2;509.0,57.7;509.0,53.1;571.6,27.6;567.5,29.7;563.6,32.0;560.3,35.3;557.2,38.6;555.7,43.0;554.3,47.4;553.7,51.9;553.8,56.4;555.3,60.8;556.7,65.2;559.3,68.9;562.5,72.1;566.1,74.9;570.2,76.9;574.7,77.6;579.3,77.6;583.7,76.9;587.8,74.9;591.4,72.1;594.7,68.8;597.2,65.1;598.6,60.7;600.1,56.4;600.1,51.8;599.6,47.3;598.1,42.9;596.6,38.6;593.5,35.2;590.2,32.0;586.3,29.6;582.2,27.6;577.6,27.6;627.0,27.6;622.9,29.7;619.0,32.0;615.7,35.3;612.6,38.6;611.2,43.0;609.7,47.4;609.1,51.9;609.2,56.4;610.7,60.8;612.1,65.2;614.7,68.9;617.9,72.1;621.5,74.9;625.7,76.9;630.1,77.6;634.7,77.6;639.1,76.9;643.2,74.9;646.8,72.1;650.1,68.8;652.6,65.1;654.1,60.7;655.5,56.4;655.6,51.8;655.0,47.3;653.5,42.9;652.1,38.6;648.9,35.2;645.7,32.0;641.8,29.6;637.6,27.6;633.0,27.6';
  const dotName = () => `<svg class="cname" viewBox="-3 -3 661.6 108.6" role="img" aria-label="Hyouji Sally Joo">${NAMEPTS.split(';').map(q => { const [x, y] = q.split(','); return `<circle cx="${x}" cy="${y}" r="1.55"/>`; }).join('')}</svg>`;
  const COVER = FLIP ? `
    ${ghosts()}
    <div class="ctiles">${tiles()}</div>
    <span class="spine" aria-hidden="true"></span>
    <h1 class="cname2">Hyouji Sally Joo</h1>
    <p class="csub">Digital Projects &amp; Design</p>` : `
    <div class="cright"><span class="bgscene"><span class="bgdeck"><span class="bgcd"><img src="./assets/a02dde8fa7e9fa435c4b3c8e204d08d5.webp" alt=""></span></span></span><i class="bgsheen"></i></div>
    ${ghosts()}
    <div class="ctiles">${tiles()}</div>
    <div class="popzone cdz" aria-hidden="true"></div>
    <span class="cline" aria-hidden="true"></span>
    <h1 class="cname2">Hyouji Sally Joo</h1>
    <p class="csub">Digital Projects &amp; Design</p>`;

  // ---------- Polaris memory orbs (HJ's orb generator, drawn here once and kept as pictures) ----------
  const EMO = [
    { id: 'anxious', label: 'Anxious', colors: ['#d4706a', '#e89090', '#b04848'] },
    { id: 'bitterness', label: 'Bitterness', colors: ['#d94fa0', '#8b3a9e', '#e066b4'] },
    { id: 'joyful', label: 'Joyful', colors: ['#e8c84a', '#f0d870', '#c0a020'] },
    { id: 'melancholy', label: 'Melancholy', colors: ['#4a4aaa', '#6868cc', '#282888'] },
    { id: 'nostalgic', label: 'Nostalgic', colors: ['#a0722a', '#c09040', '#784e10'] },
    { id: 'peaceful', label: 'Peaceful', colors: ['#2a8a8a', '#4ab8b8', '#1a5858'] }];
  const orbCache = {};
  function orbSrc(ix) {
    const key = ix.join(','); if (orbCache[key]) return orbCache[key];
    const size = 220, cv = document.createElement('canvas'); cv.width = cv.height = size;
    const ctx = cv.getContext('2d'), E = ix.map(i => EMO[i]), n = E.length, cx = size / 2, cy = size / 2, r = size / 2 - 2;
    const rg = (x0, y0, r0, x1, y1, r1, stops) => { const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
    const fill = g => { ctx.fillStyle = g; ctx.fillRect(0, 0, size, size); };
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#05060e'; ctx.fillRect(0, 0, size, size);
    if (n === 1) { const e = E[0]; fill(rg(cx * .8, cy * .7, 0, cx, cy, r, [[0, e.colors[1] + 'ee'], [.55, e.colors[0] + 'cc'], [1, e.colors[2] + 'aa']])); }
    if (n === 2) { const [a, b] = E;
      fill(rg(cx * .6, cy * .6, 0, cx, cy, r, [[0, a.colors[0] + 'dd'], [.5, b.colors[0] + 'bb'], [1, a.colors[2] + '99']]));
      fill(rg(cx * 1.3, cy * 1.2, 0, cx * 1.1, cy * 1.1, r * .7, [[0, b.colors[1] + 'cc'], [.6, b.colors[0] + '66'], [1, 'transparent']]));
      fill(rg(cx, cy, r * .5, cx, cy, r, [[0, 'transparent'], [.75, 'transparent'], [1, a.colors[2] + '55']])); }
    if (n === 3) { const [a, b, c] = E;
      fill(rg(cx * .5, cy * .5, 0, cx, cy, r, [[0, a.colors[0] + 'cc'], [.45, b.colors[0] + 'aa'], [1, c.colors[2] + '99']]));
      fill(rg(cx * 1.25, cy * .7, 0, cx * 1.1, cy * .8, r * .65, [[0, b.colors[1] + 'bb'], [.5, b.colors[0] + '55'], [1, 'transparent']]));
      fill(rg(cx * .8, cy * 1.35, 0, cx * .9, cy * 1.2, r * .6, [[0, c.colors[0] + 'bb'], [.5, c.colors[1] + '55'], [1, 'transparent']]));
      fill(rg(cx, cy, r * .5, cx, cy, r, [[0, 'transparent'], [.7, 'transparent'], [1, a.colors[2] + '44']])); }
    const nc = n === 1 ? 2 : n === 2 ? 3 : 4;   // the overlapping translucent inner circles
    for (let i = 0; i < nc; i++) { const an = i / nc * Math.PI * 2 + .4, d = r * .28, ox = cx + Math.cos(an) * d * .5, oy = cy + Math.sin(an) * d * .6, cr = r * (.42 + i * .06);
      ctx.beginPath(); ctx.arc(ox, oy, cr, 0, Math.PI * 2); ctx.fillStyle = rg(ox, oy, 0, ox, oy, cr, [[0, 'rgba(0,0,0,.18)'], [.6, 'rgba(0,0,0,.08)'], [1, 'transparent']]); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.04)'; ctx.lineWidth = .5; ctx.stroke(); }
    const ns = n === 3 ? 8 : n === 2 ? 6 : 4, sx = cx * 1.1, sy = cy * .95;   // the star's diffraction spikes
    for (let i = 0; i < ns; i++) { const an = i / ns * Math.PI * 2, len = r * (i % 2 ? .22 : .45), g = ctx.createLinearGradient(sx, sy, sx + Math.cos(an) * len, sy + Math.sin(an) * len);
      g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(.4, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(an) * len, sy + Math.sin(an) * len); ctx.strokeStyle = g; ctx.lineWidth = i % 2 ? .6 : 1.2; ctx.stroke(); }
    fill(rg(sx, sy, 0, sx, sy, r * .18, [[0, 'rgba(255,255,255,.55)'], [.4, 'rgba(255,255,255,.12)'], [1, 'transparent']]));
    const im = ctx.getImageData(0, 0, size, size), dd = im.data, rr = rng(7 + ix.reduce((a, b) => a * 7 + b, 1));   // grain
    for (let i = 0; i < dd.length; i += 4) { const q = (rr() - .5) * 28; dd[i] = Math.max(0, Math.min(255, dd[i] + q)); dd[i + 1] = Math.max(0, Math.min(255, dd[i + 1] + q)); dd[i + 2] = Math.max(0, Math.min(255, dd[i + 2] + q)); }
    ctx.putImageData(im, 0, 0); ctx.restore();
    // the circle is clipped again so the grain stays inside the orb
    const out = document.createElement('canvas'); out.width = out.height = size; const c2 = out.getContext('2d');
    c2.beginPath(); c2.arc(cx, cy, r, 0, Math.PI * 2); c2.clip(); c2.drawImage(cv, 0, 0);
    return (orbCache[key] = out.toDataURL('image/png'));
  }
  const orb = (ix, cls) => `<figure class="orb ${cls || ''}"><img src="${orbSrc(ix)}" alt="Memory orb: ${ix.map(i => EMO[i].label).join(', ')}"><figcaption>${ix.map(i => `<span><i style="background:${EMO[i].colors[0]}"></i>${EMO[i].label}</span>`).join('')}</figcaption></figure>`;
  function orbSets() {
    const one = [], two = [], three = [];
    for (let i = 0; i < 6; i++) { one.push([i]); for (let j = i + 1; j < 6; j++) { two.push([i, j]); for (let k = j + 1; k < 6; k++) three.push([i, j, k]); } }
    return `<p class="nk">Single colours · 6</p><div class="orbs o6">${one.map(x => orb(x)).join('')}</div>
      <p class="nk">Two-colour blends · 15</p><div class="orbs o5">${two.map(x => orb(x)).join('')}</div>
      <p class="nk">Three-colour blends · 20</p><div class="orbs o5">${three.map(x => orb(x)).join('')}</div>
      <p class="cap">All 41 memory orbs, drawn live in this page from my orb generator.</p>`;
  }

  // ---------- liner notes: the whole project, on an insert that slides over the facing page ----------
  // extra pictures for Polaris, placed after the section whose heading matches
  const EXTRA = {};
  const isWeb = h => /^https?:/.test(h || '');
  function notePanel(p, i) {
    let o = '';
    if (p.h) o += p.sub ? `<h5 class="nsub">${esc(p.h)}</h5>` : `<h4 class="nh4">${esc(p.h)}</h4>`;
    (p.p || []).forEach(x => { o += `<p>${escg(x)}</p>`; });
    if (p.facts) o += `<dl class="facts">${p.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${escg(v)}</dd>`).join('')}</dl>`;
    (p.list || []).forEach(l => { o += `<div class="nl"><p class="nk">${esc(l.t)}</p><ul>${(l.items || []).map(x => `<li>${escg(x)}</li>`).join('')}</ul></div>`; });
    if (p.figs) o += p.grid ? `<div class="ngrid">${p.figs.map(f => `<img src="${u(f.src)}" alt="${esc(f.alt || '')}" loading="lazy">`).join('')}</div>`
      : p.figs.map(f => `<figure class="nfig"><img src="${u(f.src)}" alt="${esc(f.alt || f.cap || '')}" loading="lazy">${f.cap ? `<figcaption class="cap">${esc(f.cap)}</figcaption>` : ''}</figure>`).join('');
    if (p.orbs) o += orbSets();
    [p.link, p.link2].forEach(l => { if (l && isWeb(l.href)) o += `<p><a class="nlink" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></p>`; });
    (p.panels || []).forEach(q => { o += notePanel(q, i); });
    (EXTRA[i] || []).forEach(([re, x]) => { if (p.h && re.test(p.h)) o += notePanel(x, i); });
    return o;
  }
  function notes(i) {
    seen = new Set();
    const d = D[i] || {}, g = PG[i] || {};
    return `<div class="notes" role="dialog" aria-label="${esc(P[i].t)}: liner notes">
      <div class="nhd"><p class="tk">Track ${no(i)} · Liner notes</p><p class="ntl">${esc(P[i].t)}</p><button class="nx" data-notesx aria-label="Close the liner notes">Close <span class="k">Esc</span></button></div>
      <div class="nbd">
        ${d.cover ? `<figure class="nfig"><img src="${u(d.cover)}" alt=""></figure>` : ''}
        ${d.lede ? `<p class="nlede">${esc(d.lede)}</p>` : ''}
        <p class="nlede">${escg(d.intro || g.s || P[i].d)}</p>
        <dl class="facts">${(d.f || g.f || []).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${escg(v)}</dd>`).join('')}</dl>
        ${isWeb(d.live) ? `<p><a class="nlink" href="${esc(d.live)}" target="_blank" rel="noopener">Open the live prototype ↗</a></p>` : ''}
        ${(d.panels || []).map(p => notePanel(p, i)).join('')}
        <p class="nend">End of track ${no(i)}</p>
      </div></div>`;
  }
  const notesBtn = i => `<button class="go notesb" data-notes="${i}">Liner notes: the full project</button>`;

  // ---------- spreads ----------
  function spread(k) {
    K = k; seen = new Set(); const [a, b] = fol(k), S = SP[k];
    if (S.t === 'vinyl') return vinyl(a, b);
    if (S.t === 'about') {   // about: the first interior pages
      return page('l', `
        <p class="lab">About me</p>
        <p class="ttl" style="margin-top:1cqw;max-width:34cqw">Data driven creativity</p>
        <div class="body" style="margin-top:1.4cqw;font-size:1.02cqw;max-width:34cqw">
          <p>Hello, my name is Hyouji (or Sally) Joo. I’d like to describe myself as a data-driven thinker with a creative heart and a passion for <span style="color:var(--acc)">empathetic design</span>.</p>
          <p>I love finding the stories behind numbers, understanding how people think, and translating abstract ideas into <span style="color:var(--acc)">intuitive, meaningful experiences</span>.</p></div>
        <dl class="facts" style="margin-top:2cqw;max-width:34cqw"><dt>Personal</dt><dd><a href="mailto:sallyjoo18@gmail.com" style="color:inherit">sallyjoo18@gmail.com</a></dd><dt>School</dt><dd><a href="mailto:hyoujijoo2027@u.northwestern.edu" style="color:inherit">hyoujijoo2027@u.northwestern.edu</a></dd><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/hyoujijoo" target="_blank" rel="noopener" style="color:inherit">www.linkedin.com/in/hyoujijoo</a></dd><dt>GitHub</dt><dd><a href="https://github.com/hyoujisally" target="_blank" rel="noopener" style="color:inherit">github.com/hyoujisally</a></dd><dt>Resume</dt><dd><a href="#" style="color:inherit">Download (PDF)</a></dd></dl>`, a,
        `${staff('left:3.6cqw;right:4.4cqw;bottom:5.4cqw;height:4cqw;width:calc(100% - 8cqw)', 23, 520)}${reg('right:2cqw;top:1.1cqw')}`)
        + page('r', `<div class="rep">${Array.from({ length: 7 }, (_, j) => `<p style="opacity:${(.35 + j * .108).toFixed(2)}">Hyouji Sally Joo</p>`).join('')}</div>`, b,
        `${sky('right:3cqw;top:3cqw;width:22cqw;height:14cqw', 9, 8, '#fff', 300, 190, true, 'tw')}`, 'tq');
    }
    if (S.t === 'list') {
      return page('l', `
        <p class="lab">Tracklist</p>
        <p class="ttl" style="margin-top:.8cqw">Portfolio</p>
        <p class="ty">${P.length} tracks</p>
        <div class="tracks" role="listbox" aria-label="Projects">
          <span class="cursor" aria-hidden="true"><span>▸</span></span>
          ${P.map((p, i) => `<button class="trk" role="option" data-trk="${i}" id="al-t${i}"><span class="n">${no(i)}</span><span>${esc(p.t)}</span><span class="ty2">${esc(p.ty)}</span></button>`).join('')}
        </div>`, a, `${reg('right:2cqw;top:1.1cqw')}${staff('left:3.6cqw;bottom:5.2cqw;width:calc(100% - 8cqw);height:3.6cqw', 41, 520)}`)
        + page('r', `<div class="pv" aria-live="polite"></div>`, b, '');
    }
    if (S.t === 'end') {   // the back page: contact, once more
      return page('l', `
        <p class="lab">Contact</p>
        <p class="ttl" style="margin-top:.8cqw">Hyouji Sally Joo</p>
        <p class="ty">Digital Projects &amp; Design</p>
        <dl class="facts" style="margin-top:1.8cqw;grid-template-columns:6cqw 1fr;font-size:.95cqw;max-width:34cqw">
          <dt>Personal</dt><dd><a href="mailto:sallyjoo18@gmail.com" style="color:inherit">sallyjoo18@gmail.com</a></dd>
          <dt>School</dt><dd><a href="mailto:hyoujijoo2027@u.northwestern.edu" style="color:inherit">hyoujijoo2027@u.northwestern.edu</a></dd>
          <dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/hyoujijoo" target="_blank" rel="noopener" style="color:inherit">www.linkedin.com/in/hyoujijoo</a></dd>
          <dt>GitHub</dt><dd><a href="https://github.com/hyoujisally" target="_blank" rel="noopener" style="color:inherit">github.com/hyoujisally</a></dd>
          <dt>Resume</dt><dd><a href="#" style="color:inherit">Download (PDF)</a></dd></dl>
        <p style="margin-top:2cqw"><button class="go" data-go="2">Back to the tracklist</button></p>`, a, `${reg('right:2cqw;top:1.1cqw')}${staff('left:3.6cqw;bottom:5.2cqw;width:calc(100% - 8cqw);height:3.6cqw', 53, 520)}`)
        + page('r', '', b, `${cdw(CDS, 'right:-12cqw;top:-10cqw;width:30cqw;height:30cqw')}${sky('left:4.4cqw;top:19cqw;width:20cqw;height:9cqw', 61, 6, '#000', 280, 120)}`);
    }
    return ent(S, a, b);
  }

  // ---------- the projects ----------
  // Every project (and every project inside a collection) is: a title page on the left (title, the problem or question it
  // starts from, facts, links and any embedded page, all at the top left), then as many write-up pages as its content needs.
  // The write-up is set the way the digital site sets it (section headings, sub-headings, + lists, captioned pictures) and
  // poured into pages when the album opens, so nothing is cut off.
  const ROM = ['I', 'II', 'III', 'IV'];
  const W = 35;                                   // the text column of every project page, in cqw (the same on both sides)
  const ASP = TT.ASP || {};
  const asp = s => ASP[decodeURI(u(s)).replace(/^\.\//, '')] || 1.5;
  let GLOSS = true;
  // Emphasis is chosen by hand in the content, not automatic:
  //   **text**  → highlighter (the most important figures and findings)
  //   ^^text^^  → the project's colour (a key term or a turn in the argument)
  //   [[text|id]] → linked to the picture with that id: hovering either one points at the other
  const marks = h => h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\^\^(.+?)\^\^/g, '<em class="acc">$1</em>')
    .replace(/\[\[(.+?)\|([\w-]+)\]\]/g, '<span class="lk" data-lk="$2">$1</span>');
  const tx = t => marks(GLOSS ? escg(t) : esc(t));
  const chunk = (a, n) => a.reduce((o, x, i) => (i % n ? o[o.length - 1].push(x) : o.push([x]), o), []);
  const plink = (href, label) => `<a class="plink" href="${esc(isWeb(href) ? href : u(href))}" target="_blank" rel="noopener"><span class="ar">↗</span>${esc(label)}</a>`;
  // a picture: every one opens large when clicked
  const zimg = (f, w, h, crop) => `<img class="zm${crop ? ' crop' : ''}"${f.id ? ` data-fid="${f.id}"` : ''} src="${u(f.src)}" alt="${esc(f.alt || f.t || f.cap || '')}" data-cap="${esc([f.t, f.cap].filter(Boolean).join(' · '))}" loading="lazy" style="width:${w.toFixed(2)}cqw;height:${h.toFixed(2)}cqw">`;
  const capOf = f => !f.nc && (f.t || f.cap) ? `<figcaption>${f.t ? `<b>${esc(f.t)}</b>` : ''}${tx(f.cap || '')}</figcaption>` : '';
  function figOne(f, mh, w) { w = w || W; const a = asp(f.src), h = Math.min(w / a, mh || 26); return `<figure class="pf gfx">${zimg(f, h * a, h)}${capOf(f)}</figure>`; }
  function figRow(fs, mh, n, w) {                 // a row of whole pictures at one height
    w = w || W; n = n || fs.length; const cw = (w - 1.4 * (n - 1)) / n, h = Math.min(mh || 26, ...fs.map(f => cw / asp(f.src)));
    return `<div class="prow gfx" style="grid-template-columns:repeat(${n},1fr)">${fs.map(f => `<figure class="pf">${zimg(f, h * asp(f.src), h)}${capOf(f)}</figure>`).join('')}</div>`;
  }
  function cropRow(fs, n, ratio) {                // a row of pictures cut to one shape (photos)
    const cw = (W - .6 * (n - 1)) / n, h = cw * (ratio || .75);
    return `<div class="prow tight gfx" style="grid-template-columns:repeat(${n},1fr)">${fs.map(f => `<figure class="pf">${zimg(f, cw, h, 1)}</figure>`).join('')}</div>`;
  }
  // a tiny music-note divider and the section's stage (Intro, Research …) above every section heading
  const NOTES = ['♪', '♫', '♩', '♬'];
  let SECN = 0;
  const secHead = (p) => { const n = SECN++; return `<div class="shd"><div class="sdiv" aria-hidden="true"><i></i><span>${NOTES[n % 4]}</span><span>${NOTES[(n + 1) % 4]}</span><i></i></div>${p.stage ? `<p class="stage">${esc(p.stage)}</p>` : ''}<h3 class="sh3">${esc(p.h)}</h3></div>`; };
  // graphics that stand in for text
  const statsHtml = st => `<div class="stats gfx" style="grid-template-columns:repeat(${st.length},1fr)">${st.map(([n, l]) => `<div class="sti"><b>${esc(n)}</b><span>${tx(l)}</span></div>`).join('')}</div>`;
  const flowHtml = fl => `<ol class="flowc gfx" style="grid-template-columns:repeat(${fl.length},1fr)">${fl.map((x, k) => `<li><span class="fn">${String(k + 1).padStart(2, '0')}</span><b>${esc(x.t)}</b>${x.d ? `<span>${tx(x.d)}</span>` : ''}</li>`).join('')}</ol>`;
  const cardsHtml = (cs, n) => `<div class="cards gfx" style="grid-template-columns:repeat(${n || Math.min(cs.length, 3)},1fr)">${cs.map(c => `<div class="card"><b>${esc(c.t)}</b>${c.d ? `<span>${tx(c.d)}</span>` : ''}${c.items ? `<ul>${c.items.map(x => `<li>${tx(x)}</li>`).join('')}</ul>` : ''}</div>`).join('')}</div>`;
  const vsHtml = v => `<div class="vs gfx">${v.map(c => `<div class="vcol"><p class="vh">${esc(c.t)}</p><ul>${c.items.map(x => `<li>${tx(x)}</li>`).join('')}</ul></div>`).join('<span class="vx" aria-hidden="true">✦</span>')}</div>`;
  const quoteHtml = q => `<blockquote class="pq">${tx(q[0])}${q[1] ? `<cite>${esc(q[1])}</cite>` : ''}</blockquote>`;
  const pdfHtml = m => `<div class="pdfb gfx" style="height:${m.h || 40}cqw"><iframe src="${esc(isWeb(m.src) ? m.src : u(m.src))}${/\.pdf$/i.test(m.src) ? '#view=FitH&navpanes=0' : ''}" title="${esc(m.t || 'Document')}" loading="lazy" allow="fullscreen"></iframe></div><p class="plr">${plink(m.src, m.label || 'Open in a new tab')}</p>`;
  // a page from another site, drawn at its own width (data-w) and scaled to fit, like a phone or a desktop screen
  const scaledHtml = (m, cls) => `<div class="scaled ${cls || ''} gfx"><div class="scr" data-w="${m.w || 1280}"><iframe src="${esc(m.src)}" title="${esc(m.t || 'Embedded page')}" loading="lazy" allow="fullscreen"></iframe></div></div>`;
  // text beside one picture; side alternates so pictures don't always sit in the same place
  let SIDE = 0;
  function pairHtml(p, f) {
    const side = p.side || (SIDE++ % 2 ? 'l' : 'r'), fw = p.fw || 15.5, tw = W - fw - 1.8;
    const a = asp(f.src), h = Math.min(fw / a, p.mh || 24);
    const text = (p.p || []).map(x => `<p class="pp">${tx(x)}</p>`).join('') + (p.list || []).map(l => `<ul class="pl"><li>${typeof l === 'string' ? tx(l) : `<span class="lt">${esc(l.t)}</span>${(l.items || []).length ? `<ul>${l.items.map(x => `<li>${tx(x)}</li>`).join('')}</ul>` : ''}`}</li></ul>`).join('') + (p.quote ? quoteHtml(p.quote) : '');
    return `<div class="pair gfx ${side}" style="grid-template-columns:${side === 'l' ? `${fw}cqw ${tw}cqw` : `${tw}cqw ${fw}cqw`}"><div class="ptx">${text}</div><figure class="pf">${zimg(f, h * a, h)}${capOf(f)}</figure></div>`;
  }
  // a project's write-up (TT.DETAIL panels) as a list of blocks; a heading always stays with what follows it
  function rblocks(ps, depth, i, out) {
    (ps || []).forEach(p => {
      if (p.br) { out.push({ br: 1 }); return; }
      const d = depth + (p.sub ? 1 : 0);
      if (p.h) out.push(d ? { html: `<h4 class="sh4">${esc(p.h)}</h4>`, keep: 1, lvl: 4 } : { html: secHead(p), keep: 1, lvl: 3 });
      if (p.lead) out.push({ html: `<p class="plead">${tx(p.lead)}</p>` });
      if (p.pair && p.figs && p.figs.length) { out.push({ html: pairHtml(p, p.figs[0]) }); p = Object.assign({}, p, { p: null, list: null, quote: null, figs: p.figs.slice(1) }); }
      if (p.stats) out.push({ html: statsHtml(p.stats) });
      (p.p || []).forEach(x => out.push({ html: `<p class="pp${p.fold ? ' fold-s' : ''}">${tx(x)}</p>` }));
      if (p.quote) out.push({ html: quoteHtml(p.quote) });
      if (p.facts) out.push({ html: `<dl class="facts pfx">${p.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${tx(v)}</dd>`).join('')}</dl>` });
      if (p.flow) out.push({ html: flowHtml(p.flow) });
      if (p.cards) out.push({ html: cardsHtml(p.cards, p.cols) });
      if (p.vs) out.push({ html: vsHtml(p.vs) });
      (p.list || []).forEach(l => out.push({ html: `<ul class="pl"><li>${typeof l === 'string' ? tx(l) : `<span class="lt">${esc(l.t)}</span>${(l.items || []).length ? `<ul>${l.items.map(x => `<li>${tx(x)}</li>`).join('')}</ul>` : ''}`}</li></ul>` }));
      if (p.figs && p.figs.length) {
        if (p.grid) { const rows = chunk(p.figs, 3); if (rows.length <= 2) out.push({ html: `<div class="pgridb gfx">${rows.map(r => figRow(r, 16, 3)).join('')}</div>` }); else rows.forEach(r => out.push({ html: figRow(r, 19, 3) })); }
        else if (p.slide) p.figs.forEach(f => out.push({ html: figOne(f, 30) }));          // slides: the full column
        else if (p.figs.length === 1) out.push({ html: figOne(p.figs[0], p.mh || 27, p.fw) });
        else if (!p.cols && p.figs.reduce((t, f) => t + asp(f.src), 0) / p.figs.length > 1.8) p.figs.forEach(f => out.push({ html: figOne(f, p.mh || 27) }));
        else chunk(p.figs, p.cols || 2).forEach(r => out.push({ html: figRow(r, p.mh || 22, p.cols || 2) }));
      }
      if (p.orbs) out.push({ html: orbAll() });
      if (p.pdf) out.push({ html: pdfHtml(p.pdf) });
      if (p.site) out.push({ html: scaledHtml(p.site, 'desk') });
      [p.link, p.link2].forEach(l => { if (l) out.push({ html: `<p class="plr">${plink(l.href, l.label)}</p>` }); });
      rblocks(p.panels, d + 1, i, out);
      (EXTRA[i] || []).forEach(([re, x]) => { if (p.h && re.test(p.h)) rblocks([x], d + 1, i, out); });
    });
    return out;
  }
  // all 41 memory orbs on one page
  function orbAll() {
    const one = [], two = [], three = [];
    for (let i = 0; i < 6; i++) { one.push([i]); for (let j = i + 1; j < 6; j++) { two.push([i, j]); for (let k = j + 1; k < 6; k++) three.push([i, j, k]); } }
    const g = (lab, xs, n) => `<p class="nk">${lab} · ${xs.length}</p><div class="orbs" style="grid-template-columns:repeat(${n},1fr)">${xs.map(x => orb(x)).join('')}</div>`;
    return `<div class="orbb gfx">${g('Single colours', one, 6)}${g('Two-colour blends', two, 8)}${g('Three-colour blends', three, 10)}</div>`;
  }
  // every link in a write-up, so the title page can list them all
  function linksOf(ps, acc) { walk(ps, p => [p.link, p.link2].forEach(l => { if (l && !acc.some(a => a[0] === l.href)) acc.push([l.href, l.label]); })); return acc; }
  const sub_ = (i, h) => ((D[i] && D[i].panels) || []).find(p => p.h && h.test(p.h)) || {};

  // magazine rows: the spread (or pages) on the left, its title, edition and link beside it
  function mrow(it, mh) {
    const gap = .4, maxw = 22, ws = it.imgs.map(s => asp(s)), tot = ws.reduce((a, b) => a + b, 0);
    const h = Math.min(mh || 15, (maxw - gap * (it.imgs.length - 1)) / tot);
    return `<div class="mrow"><div class="mims">${it.imgs.map(s => zimg({ src: s, t: it.t, cap: it.ed, alt: it.t }, h * asp(s), h)).join('')}</div>
      <div class="mtx"><p class="mt">${esc(it.t)}</p><p class="med">${esc(it.ed)}</p><p class="mds">${esc(it.d)}</p>${it.link ? plink(it.link, 'Read the issue') : ''}</div></div>`;
  }
  const BODY = TT.BODY || { pages: [] }, ST = TT.STITCH || { spreads: [], graphics: [] };
  const bodySrc = (g, n) => g.files ? g.files[n] : `img/body/${g.folder}/${n + 1}.png`;
  const SNA = sub_(5, /Social Network/), FOX = sub_(5, /Dominion/), ACN = sub_(5, /Animal Crossing/);
  const CON = sub_(6, /Concert/);

  const CKCAP = ['Your week, by the numbers', 'Money Rings: 2 of 3 closed', 'Your credit score, with no impact', 'Put it on your home screen', 'The Sunday notification', 'Budget pace: $85 spent, $32 under plan'];
  const PJ = [
    { t: 'Warner Music Group (Internship)', ty: 'Digital Operations, 2026', k: 'Problem',
      s: 'The Digital Specialty Products team’s YouTube claiming for Atlantic Records relied on manual sheet-checking and chasing missing information. I designed and prototyped two automated systems, an alert system and a parasitic-claim detector, to move that work into the background.',
      f: [['Role', 'Digital Operations Intern, Emerging Talent Associate'], ['Timing', 'Summer 2026'], ['Team', 'Digital Specialty Products'], ['Location', 'Los Angeles'], ['Skills', 'Workflow automation, SQL reporting, classification modeling, systems design']],
      blocks: () => rblocks(D[0].panels, 0, 0, []), links: () => linksOf(D[0].panels, []) },
    { t: 'Credit Karma Client Project', ty: 'Digital Product Design, 2026', k: 'Question',
      s: 'How could Credit Karma become an everyday money habit for Gen Z? Gen Z checks their money constantly, but 84% only look at their balance and just 5% at their credit score. We surveyed 44 Gen Z adults, tested three prototypes with 25, and designed a weekly recap that leads with spending instead of credit.',
      f: [['Role', 'UX Designer and Data Analyst'], ['Timing', 'Fall 2026'], ['Team', 'Kaytie Chung, Christine Shin, Jaimie Chun, Sally Joo'], ['Client', 'Intuit, Credit Karma']],
      // the six screens, cut out, under the title; the live prototype fills the page beside it
      fill: () => `<div class="scr6">${[1, 2, 3, 4, 5, 6].map(k => `<img class="zm" src="${u('img/ck/cut/screen' + k + '.png')}" alt="Karma Recap screen ${k}" data-cap="${esc(CKCAP[k - 1])}" loading="lazy">`).join('')}</div>`,
      right: () => `<div class="phone"><div class="scr" data-w="390"><iframe src="https://jaimiechun.github.io/credit-karma-v2/" title="Credit Karma prototype, Karma Recap" loading="lazy" allow="fullscreen"></iframe></div></div><p class="rfn"><span class="qk">Try it</span>The live prototype. Scroll and tap through it as Maya would: onboarding, Money Rings and the Sunday recap.</p>`,
      blocks: () => rblocks(D[1].panels, 0, 1, []), links: () => [['img/ck/whitepaper.pdf', 'Read the white paper (PDF)'], ...linksOf(D[1].panels, [])], gloss: 0 },
    { t: 'Polaris - FigBuild 2026', ty: 'Hackathon, 2026', k: 'Problem',
      s: 'We remember moments through senses and emotions, but our tools only record objective details, so the patterns behind comfort, joy and nostalgia go untracked. In a 3-day hackathon we built Polaris, which maps memories by how they felt, not when they happened.',
      f: [['Role', 'Concept Lead · UX/UI Designer'], ['Team', 'Rosie Nguyen, Hyouji Joo, Cheryl Nguyen, Reese Odvina'], ['Context', 'FigBuild 2026 · 3-day hackathon'], ['Skills', 'Concept development, UI design, wireframing, prototyping']],
      deco: 'stars',
      right: () => `<div class="scaled site gfx"><div class="scr" data-w="1440"><iframe src="https://zone-droop-75286977.figma.site/" title="Polaris live prototype" loading="lazy" allow="fullscreen"></iframe></div></div><p class="rfn"><span class="qk">Try it</span>The live Polaris site. Add a memory and watch it become a star.</p>`,
      blocks: () => rblocks(D[2].panels, 0, 2, []), links: () => [['https://zone-droop-75286977.figma.site/', 'Open the live prototype'], ...linksOf(D[2].panels, []).filter(l => !/color-combinations/.test(l[0]))], gloss: 0 },
    { t: 'User Research: CradleWave', ty: 'Human-Centered Product Design, 2026', k: 'Problem',
      s: 'Roll tacking can normally only be practiced on the water; on land it takes several people lifting a boat. I led the user research behind CradleWave, a land-based simulator for the Northwestern Sailing Team, so each design decision traces back to something sailors said or did.',
      f: [['Role', 'User research: observation, interviews, synthesis, prototype testing'], ['Team', 'Nolan Hannan, Sera Hong, Sally Joo, Amantle Peloewetse, Ben Runde'], ['Context', 'Human-centered design course'], ['Outcome', 'A full-scale prototype built around a real 420, delivered to the Northwestern Sailing Center']],
      blocks: () => rblocks(D[3].panels, 0, 3, []), links: () => linksOf(D[3].panels, []), gloss: 0 },
    { t: 'Glow&Go', ty: 'HCI, 2025', k: 'Problem',
      s: 'For students abroad, quick messages feel unfulfilling and long calls across time zones are draining. Glow&Go is an app and bracelet that show at a glance when loved ones are free to talk.',
      f: [['Role', 'UX Designer'], ['Timing', '2025'], ['Team', 'Sally (Hyouji) Joo, Sharini Rahman, Brady Kamali, Yitian Zhang'], ['Context', 'HCI course, Group 2'], ['Skills', 'Needs-finding, prototyping, usability testing']],
      blocks: () => rblocks(D[4].panels, 0, 4, []), links: () => linksOf(D[4].panels, []), gloss: 0 },
    { t: 'Data Visualization', ty: 'Collection of 3 Projects', k: 'Task',
      s: 'Three questions answered with data: how players explore Animal Crossing villagers, who sits at the center of the Billboard Hot 100’s credit network, and how Dominion v. Fox News tested the checks on US news media.',
      f: [['Role', 'Data Analyst'], ['Skills', 'Data visualization, UX design, social network analysis'], ['Tools', 'R, Python (NetworkX, lyricsgenius), Genius API, HTML, CSS']],
      subs: [
        { t: 'Animal Crossing: New Horizons Dashboard', ty: 'Interactive dashboard', c: '#1a8fa8', k: 'Problem',
          s: 'Players want to explore villagers, not read statistics. I turned a large Animal Crossing: New Horizons villager dataset into an interactive R Shiny dashboard built as a discovery tool rather than a report.',
          f: [['Role', 'Data Analyst'], ['Tools', 'R, Shiny, HTML, CSS'], ['Format', 'Interactive dashboard']],
          embed: { src: 'https://hyouji-joo.shinyapps.io/ac-app/', t: 'Animal Crossing villager dashboard' },
          links: () => [['https://hyouji-joo.shinyapps.io/ac-app/', 'Open the dashboard in a new tab']],
          blocks: () => rblocks(ACN.panels, 0, -1, []), gloss: 0 },
        { t: 'The Social Network of Music Production', ty: 'Social network analysis', c: '#2b79b2', k: 'Question', cover: 'img/sna/network_2026.webp',
          s: 'How has the concentration of producers and writers in the Billboard Hot 100 changed from 2010 to the present day, and has the pool grown more exclusive, with very few individuals at the center of the network?',
          f: [['Data', 'Billboard Hot 100 (2010–2026), Genius API'], ['Tools', 'Python, NetworkX, lyricsgenius'], ['Method', 'Weighted collaboration networks, betweenness centrality']],
          links: () => linksOf(SNA.panels, []).reverse(), blocks: () => rblocks(SNA.panels, 0, -1, []) },
        { t: 'Dominion Voting Systems v. Fox News', ty: 'Sociology of Online News · Team presentation', c: '#3d66a8', k: 'Question', cover: 'img/fox/four-ways.jpg',
          s: 'US news media was held in check by market competition and reputation rather than regulation. Did those checks hold in Dominion v. Fox News, and should lawsuits stay the main way we hold news accountable?',
          f: [['Team', 'Team #6'], ['Format', 'Final presentation'], ['Topics', 'Media regulation, press freedom, digital technology and misinformation']],
          links: () => [], blocks: () => rblocks(FOX.panels, 0, -1, []), gloss: 0 }] },
    { t: 'Creatives', ty: 'Photography, Fashion & Graphic Design', k: 'Task',
      s: 'Three creative briefs: capturing live music from the crowd, turning the body’s perception of time into garments, and designing STITCH magazine layouts around the stories they carry.',
      f: [['Role', 'Photographer, designer and art director'], ['Skills', 'Live event photography, fashion design, editorial layout, typography']],
      subs: [
        { t: 'Live Concert Photography', ty: 'Photography', c: '#2486b4', k: 'Task', cover: 'img/concert/df/df1.jpg',
          s: 'Capturing the energy of a live performance from the crowd, in low light and constant motion: Men I Trust, Suki Waterhouse, Dominic Fike, BOYNEXTDOOR and The Smashing Pumpkins.',
          f: [['Role', 'Photographer'], ['Skills', 'Live event photography, editing']], links: () => [], gloss: 0,
          blocks: () => (CON.panels || []).filter(p => p.figs).reduce((o, p) => { o.push({ html: `<h3 class="sh3">${esc(p.h)}</h3>`, keep: 1, lvl: 3 }, { html: `<p class="pp dim">${esc((p.p || [])[0] || '')}</p>`, keep: 1 });
            chunk(p.figs, 3).forEach(r => o.push({ html: cropRow(r, 3, .72) })); return o; }, []) },
        { t: 'Digital Fashion and the Body', ty: 'Fashion design and art direction', c: '#3b72b8', k: 'Question', cover: BODY.cover,
          s: 'What happens when our own bodies reject chronological consistency? The Chronology of the Disobedient Body is a three-garment series, one garment for each player in how we perceive time.',
          f: [['Role', 'Designer and art director'], ['Skills', 'Fashion design, 3D prototyping, art direction']], gloss: 0,
          links: () => BODY.pdf ? [[BODY.pdf, 'Read the magazine (PDF)']] : [],
          fill: () => `<div class="mag4">${(BODY.magazine || []).map((s, n) => `<img class="zm" src="${u(s)}" alt="The Chronology of the Disobedient Body, magazine page ${n + 1}" data-cap="Magazine page ${n + 1}" loading="lazy">`).join('')}</div>`,
          blocks: () => BODY.pages.reduce((o, g) => { const n = g.files ? g.files.length : g.n, fs = Array.from({ length: n }, (_, q) => ({ src: bodySrc(g, q), t: g.h, cap: `Photo ${q + 1} of ${n}`, alt: `${g.h}, photo ${q + 1}`, nc: 1 }));
            o.push({ br: 1 }, { html: `<h3 class="sh3">${esc(g.h)}</h3>`, keep: 1, lvl: 3 }, { html: `<p class="pp">${esc(g.p)}</p>`, keep: 1 });
            const h = n > 2 ? Math.min(...fs.map(f => (W - 2.4) / 3 / asp(f.src))) : 27;
            chunk(fs, n > 2 ? 3 : 2).forEach(r => o.push({ html: figRow(r, h, n > 2 ? 3 : 2) })); return o; }, []) },
        { t: 'Magazine Templates and Layouts', ty: 'Graphic design', c: '#5089c4', k: 'Task', cover: 'img/stitch/decades-cover.jpg',
          s: 'Designing layouts and covers for STITCH magazine in which each composition echoes the story it carries.',
          f: [['Role', 'Layout designer'], ['Publication', 'STITCH magazine'], ['Timing', 'Fall 2024 to Winter 2026'], ['Skills', 'Editorial layout, typography, cover design']], gloss: 0,
          links: () => [...ST.spreads, ST.covers, ...ST.graphics].filter(x => x && x.link).map(x => [x.link, x.t]),
          blocks: () => { const o = [], gr = ST.graphics || []; if (gr[0]) o.push({ html: mrow(gr[0], 14) });   // the title page: the first graphic
            chunk(ST.spreads || [], 3).forEach(r => { o.push({ br: 1 }); r.forEach(s => o.push({ html: mrow(s, 15.2) })); });   // spreads, three to a page
            gr.slice(1).forEach(g => o.push({ html: mrow(g, 14) }));   // the other graphics after the last spreads
            const c = ST.covers; if (c) o.push({ br: 1 }, { html: `<h3 class="sh3">${esc(c.t)}</h3>`, keep: 1, lvl: 3 }, { html: `<p class="pp"><span class="med">${esc(c.ed)}</span> ${esc(c.d)}</p>`, keep: 1 },
              ...chunk(c.imgs.map((s, n) => ({ src: s, t: c.t, cap: `Cover study ${n + 1}`, alt: `${c.t}, cover study ${n + 1}`, nc: 1 })), 2).map(r => ({ html: figRow(r, 18, 2) })));
            return o; } }] }];
  PJ.forEach((x, i) => { if (P[i]) P[i] = Object.assign({}, P[i], { t: x.t, ty: x.ty, d: x.s }); });

  // ---------- pouring each project into pages ----------
  const tkOf = (i, j) => j == null ? `Track ${no(i)}` : `Track ${no(i)} · ${ROM[j]}`;
  function head(e, i, j) {
    const links = (e.links ? e.links() : []);
    return `<div class="thead"><p class="tk">${tkOf(i, j)}</p><p class="ttl${e.t.length < 12 ? ' big' : ''}">${esc(e.t)}</p><p class="ty">${esc(e.ty)}</p>
      <p class="lead"><span class="qk">${esc(e.k || 'Problem')}</span>${tx(e.s)}</p>
      ${e.subs ? `<ol class="tlist">${e.subs.map((l, q) => `<li><span class="tk">${ROM[q]}</span>${esc(l.t)}</li>`).join('')}</ol>` : ''}
      <dl class="facts">${e.f.map(([k, val]) => `<dt>${esc(k)}</dt><dd>${tx(val)}</dd>`).join('')}</dl>
      ${links.length ? `<p class="tlinks">${links.map(([h, l]) => plink(h, l)).join('')}</p>` : ''}
      ${j != null ? `<p class="tback"><button class="go gobk" data-go="@coll">Back to ${esc(PJ[i].t)}</button></p>` : ''}</div>`;
  }
  // a phone-sized prototype runs at a real phone width (390 px) inside a drawn phone, scaled to fit (fitPhones)
  const phoneHtml = m => `<div class="phwrap"><div class="phone"><div class="scr"><iframe src="${esc(m.src)}" title="${esc(m.t || 'Prototype')}" loading="lazy" allow="fullscreen"></iframe></div></div>${m.note ? `<p class="phnote"><span class="qk">Try it</span>${esc(m.note)}</p>` : ''}</div>`;
  const embedHtml = m => m.phone ? phoneHtml(m) : `<div class="emb"><iframe src="${esc(m.src)}" title="${esc(m.t || 'Embedded page')}" loading="lazy" allow="fullscreen" referrerpolicy="no-referrer-when-downgrade"></iframe></div>`;
  let MH = null;
  function paginate(e, i, j) {
    seen = new Set(); GLOSS = e.gloss !== 0; SECN = 0; SIDE = 0;
    const fill = e.embed ? embedHtml(e.embed) : e.fill ? e.fill() : '';
    const H0 = head(e, i, j), blocks = e.subs ? [] : (e.blocks ? e.blocks() : []);
    if (!MH) { MH = document.createElement('div'); MH.className = 'spread meas'; MH.setAttribute('aria-hidden', 'true'); book.appendChild(MH); }
    MH.innerHTML = `<section class="pg l tp"><div class="in"><div class="tpage">${H0}${fill ? `<div class="fill">${fill.replace(/<iframe[^>]*><\/iframe>/, '')}</div>` : '<div class="flow"></div>'}</div></div></section><section class="pg r rp"><div class="in"><div class="flow cflow"></div></div></section><section class="pg r rp"><div class="in"><div class="flow cflow probe"></div></div></section>`;
    const tflow = fill ? null : MH.querySelector('.tp .flow'), cflow = MH.querySelector('.cflow:not(.probe)'), probe = MH.querySelector('.probe');
    const pages = [[]]; let box = tflow, cur = pages[0];
    const next = () => { pages.push(cur = []); box = cflow; box.innerHTML = ''; };
    if (!box) next();
    const over = () => box.scrollHeight > box.clientHeight + 1;
    // Sections are kept whole. A section (a heading and everything under it, pictures included) goes on the current page
    // if it fits, otherwise on a fresh page. Only a section taller than a whole page is divided, at its sub-sections
    // first, and only a sub-section taller than a page is divided between blocks (a heading never ends a page).
    const fitsFresh = bl => { probe.innerHTML = bl.map(x => x.html).join(''); const ok = probe.scrollHeight <= probe.clientHeight + 1; probe.innerHTML = ''; return ok; };
    const tryAdd = bl => { const n0 = box.children.length; bl.forEach(x => box.insertAdjacentHTML('beforeend', x.html));
      if (over()) { while (box.children.length > n0) box.lastElementChild.remove(); return false; } cur.push(...bl); return true; };
    const place = bl => { if (tryAdd(bl)) return true; if (fitsFresh(bl)) { if (cur.length || box === tflow) next(); tryAdd(bl); return true; } return false; };
    // a (sub-)section taller than a page: it starts on a fresh page, breaks only between blocks, a heading never ends a
    // page, and its last block is never left alone on the next page
    const split = bl => {
      if (cur.length || box === tflow) next();
      let mine = 0;
      bl.forEach((b, k) => {
        box.insertAdjacentHTML('beforeend', b.html); cur.push(b); mine++;
        if (!over() || mine === 1) return;
        box.lastElementChild.remove(); cur.pop(); mine--;
        const carry = [], take = () => { carry.unshift(cur.pop()); box.lastElementChild.remove(); mine--; };
        while (mine > 1 && cur[cur.length - 1].keep) take();
        if (k === bl.length - 1 && mine > 2 && !carry.length && !/gfx/.test(b.html)) take();
        next(); mine = 0; carry.concat(b).forEach(x => { box.insertAdjacentHTML('beforeend', x.html); cur.push(x); mine++; });
      });
    };
    // split the blocks into page-break segments → sections (level-3 headings) → sub-sections (level-4 headings)
    const segs = [[]]; blocks.forEach(b => b.br ? segs.push([]) : segs[segs.length - 1].push(b));
    segs.forEach((seg, si) => {
      if (si > 0 && (cur.length || box === tflow)) next();
      const secs = []; seg.forEach(b => { if (b.lvl === 3 || !secs.length) secs.push([[]]); const sc = secs[secs.length - 1]; if (b.lvl === 4 && sc[sc.length - 1].length) sc.push([]); sc[sc.length - 1].push(b); });
      secs.forEach(sc => {
        if (sc.length > 1 && sc[0].every(x => x.keep)) sc.splice(0, 2, sc[0].concat(sc[1]));   // a bare heading always goes with its first sub-section
        if (place(sc.flat())) return;
        // a heading and a short intro would rather start the page with their first sub-section; if that pair doesn't fit, each part goes on its own
        if (sc.length > 1 && sc[0].length <= 3 && place(sc[0].concat(sc[1]))) sc.splice(0, 2);
        sc.forEach(sub => { if (!place(sub)) split(sub); });
      });
    });
    if (pages.length > 1 && !pages[pages.length - 1].length) pages.pop();
    const html = pages.map(p => p.map(b => b.html).join(''));
    e.pages = [`<div class="tpage">${H0}${fill ? `<div class="fill">${fill}</div>` : `<div class="flow">${html[0]}</div>`}</div>`, ...html.slice(1).map(h => `<div class="flow cflow">${h}</div>`)];
    if (e.right) e.pages.splice(1, 0, `<div class="rfull">${e.right()}</div>`);   // a page of its own beside the title (a live prototype)
    // every page should carry something to look at; any that is text only is reported in the console while editing
    e.pages.forEach((h, k) => { if (k && !/gfx|<img|<iframe|class="scaled/.test(h)) console.warn('Text-only page:', e.t, 'page', k + 1, '|', h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 160)); });
    GLOSS = true;
  }
  // ---------- the flat list of spreads (filled by layout(), once the album is on the screen and pages can be measured) ----------
  // vinyl → about → tracklist → each project (a collection also has a spread per sub-project) → contact
  const SP = [], MAIN = [], SUBS = {};
  function layout() {
  PJ.forEach((x, i) => { if (x.subs) { paginate(x, i); x.subs.forEach((e, j) => paginate(e, i, j)); } else paginate(x, i); });
  if (MH) { MH.remove(); MH = null; }
  SP.length = 0; SP.push({ t: 'vinyl' }, { t: 'about' }, { t: 'list' });
  PJ.forEach((x, i) => {
    MAIN[i] = SP.length; const nsp = e => Math.ceil((e.pages.length + 3) / 2);   // + the two transition pages in front and the closing page
    if (x.subs) {
      SP.push({ t: 'coll', i, q: 0 }); const coll = SP.length; SP.push({ t: 'coll', i, q: 1 }); SUBS[i] = [];
      x.subs.forEach((e, j) => { SUBS[i].push(SP.length); for (let q = 0; q < nsp(e); q++) SP.push({ t: 'sub', i, j, q, first: q === 0, last: q === nsp(e) - 1, coll }); });
    } else for (let q = 0; q < nsp(x); q++) SP.push({ t: 'proj', i, q });
  });
  SP.push({ t: 'end' });
  TT._spreads = SP;   // for checking the page plan from the console
  }

  const cvr = (src, css) => { if (!src) return ''; const a = [].concat(src); return `<figure class="cvr${a.length > 1 ? ' two' : ''}" style="${css}">${a.map(s => `<img src="${u(s)}" alt="">`).join('')}</figure>`; };
  const divider = (e, no_) => `<div class="dvin"><p class="dvn">${no_}</p><p class="dvt">${esc(e.t)}</p></div>`;
  const chooser = (x, i) => `<div class="chs"><p class="lab">${esc(x.t)}</p><p class="ty" style="margin:.5cqw 0 1.2cqw">Choose a project to open it</p>${x.subs.map((e, j) => `<div class="ch" style="--acc:${e.c}"><span class="chn">${ROM[j]}</span>${cvr(e.cover, '') || '<span class="cvr nocov"></span>'}<div class="cht"><b>${esc(e.t)}</b><p>${esc(e.ty)}</p></div><button class="go snx" data-go="${SUBS[i][j]}">Open</button></div>`).join('')}</div>`;
  // a project's own closing page, when its pages end on a left page
  // closing pages: the title repeated with a fade, like the name page, on a shade of the album's blue picked for each project;
  // when the closing page falls on the left, its right-hand partner says what comes next
  const SHADES = ['#1a8fa8', '#2486b4', '#2b79b2', '#3b72b8', '#3d66a8', '#5089c4', '#4aa3c0', '#2f86a8', '#6a9fd0', '#1f6f9a'];
  const shadeOf = k => SHADES[((k * 7919) % 104729) % SHADES.length];
  const nextOf = S => { const N = SP[nxt(SP.indexOf(S))]; return S.t === 'sub' ? ['Back to', PJ[S.i].t] : !N || N.t === 'end' ? ['Up next', 'Contact'] : ['Up next', PJ[N.i] ? PJ[N.i].t : SHORT(N)]; };
  function endPage(e, S, side) {
    const fs = Math.min(4.3, 72 / e.t.length).toFixed(2);
    const tno = `Track ${no(S.i)}${S.t === 'sub' ? ' · ' + ROM[S.j] : ''}`, [lab, nt] = nextOf(S);
    return `<div class="endp"><p class="endk">End of ${tno}</p><div class="rep endrep">${Array.from({ length: 6 }, (_, j) => `<p style="font-size:${fs}cqw;opacity:${(.28 + j * .144).toFixed(2)}">${esc(e.t)}</p>`).join('')}</div><p class="endn"><span>${lab}</span>${esc(nt)}</p></div>`;
  }
  function nextPage(e, S) {
    const [lab, nt] = nextOf(S);
    return `<div class="endp up"><p class="endk">${lab}</p><p class="endt">${esc(nt)}</p></div>`;
  }
  // small four-point stars scattered in a page's margins (Polaris), placed the same way every time
  function pstars(seed) {
    let r = seed * 9301 + 49297; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    return `<div class="pstars" aria-hidden="true">${Array.from({ length: 9 }, (_, k) => { const band = k % 3, x = band === 2 ? 93 + rnd() * 5 : 4 + rnd() * 90, y = band === 0 ? 1 + rnd() * 4 : band === 1 ? 86 + rnd() * 6 : 8 + rnd() * 76;
      return `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;font-size:${(.5 + rnd() * .9).toFixed(2)}cqw;animation-delay:${(rnd() * 6).toFixed(1)}s">${rnd() > .55 ? '✦' : '✧'}</i>`; }).join('')}</div>`;
  }
  // one spread of a project or sub-project. Its pages run: a colour transition spread (track number | title),
  // then the title page and the write-up, then a closing page if the count is odd. A collection: transition, then title | chooser.
  function ent(S, a, b) {
    const i = S.i, x = PJ[i], e = S.t === 'sub' ? x.subs[S.j] : x, st = `--acc:${e.c || '#0fb0a8'};--dvc:${e.c || '#86c9d3'}`;
    const tno = `${no(i)}${S.t === 'sub' ? ' · ' + ROM[S.j] : ''}`;
    const n = e.pages.length, mk = (idx, side, fo) => {
      if (idx === 0) return page('l', `<div class="dvin dvl"><p class="dvn">Track ${tno}</p><p class="dvty">${esc(e.ty)}</p></div>`, fo, sky('left:8.6cqw;top:6cqw;width:30cqw;height:22cqw', 40 + i + (S.j || 0) * 7, 9, '#fff', 300, 220, true), 'dv');
      if (idx === 1) return page('r', `<div class="dvin"><p class="dvn">${tno}</p><p class="dvt">${esc(e.t)}</p></div>`, fo, staff('left:3.6cqw;bottom:9cqw;width:calc(100% - 8cqw);height:3.4cqw', 31 + i + (S.j || 0), 520, '#fff'), 'dv');
      if (S.t === 'coll') return side === 'l' ? page('l', e.pages[0], fo, '', 'tp') : page('r', chooser(x, i), fo, '', 'rp');
      const ebg = d => `<div class="endbg" style="background:${shadeOf(S.i * 10 + (S.j == null ? 9 : S.j) + d)}"></div>`;
      if (idx - 2 === n) return page(side, endPage(e, S, side), fo, ebg(side === 'r' ? 3 : 0) + sky('right:4cqw;top:5cqw;width:20cqw;height:14cqw', 60 + i + (S.j || 0), 7, '#fff', 300, 190, true), 'dv endpg');
      if (idx - 2 > n) return page(side, nextPage(e, S), fo, ebg(5) + sky('left:8cqw;top:5cqw;width:28cqw;height:20cqw', 70 + i + (S.j || 0), 9, '#fff', 300, 220, true), 'dv endpg');
      const html = e.pages[idx - 2].replace('data-go="@coll"', `data-go="${S.coll}"`), rf = e.right && idx === 3;
      return page(side, html, fo, e.deco === 'stars' ? pstars(idx * 13 + i) : '', idx === 2 ? 'tp' : rf ? 'rp rf' : side === 'l' ? 'cp' : 'rp');
    };
    return `<div style="display:contents;${st}">${mk(2 * S.q, 'l', a)}${mk(2 * S.q + 1, 'r', b)}</div>`;
  }

  // the vinyl spread: a pale grey page of drifting stars, and the record turning with song names popping up
  function vinyl(a, b) {
    return page('l', `<p class="lab">Hyouji Sally Joo</p><p class="ty" style="margin-top:.5cqw">Digital Projects &amp; Design</p>`, a, `<div class="starzone" aria-hidden="true"></div>`, 'idle vl')
      + page('r', '', b, `<div class="vcr"><span class="bgscene"><span class="bgdeck"><span class="bgcd"><img src="./assets/a02dde8fa7e9fa435c4b3c8e204d08d5.webp" alt=""></span></span></span><i class="bgsheen"></i></div><div class="popzone cdz" style="left:0;top:0;right:0;bottom:0"></div>`, 'vr');
  }

  // ---------- frame ----------
  root.classList.add('al'); root.tabIndex = 0;
  if (FLIP) root.classList.add('flip');
  root.setAttribute('role', 'application'); root.setAttribute('aria-label', 'Hyouji Sally Joo, portfolio album');
  const STEP = ['About', 'List', ...P.map((_, i) => no(i)), 'Credits'];
  root.innerHTML = `
    <div class="bdrop" aria-hidden="true"><div class="cright"><span class="bgscene"><span class="bgdeck"><span class="bgcd"><img src="./assets/a02dde8fa7e9fa435c4b3c8e204d08d5.webp" alt=""></span></span></span><i class="bgsheen"></i></div></div>
    <div class="book"><div class="spread"></div></div><div class="cover" tabindex="-1">${COVER}</div>
`;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const book = $('.book');
  // ---------- glossary bubble: one shared element, placed from the hovered term's own box ----------
  const tip = document.createElement('div');
  tip.className = 'gltip'; tip.id = 'al-gltip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  root.appendChild(tip);
  let glEl = null;
  function glHide() { if (glEl) glEl.removeAttribute('aria-describedby'); glEl = null; tip.hidden = true; }
  function glShow(el) {
    const g = GL[+el.dataset.gl]; if (!g) return;
    if (glEl && glEl !== el) glEl.removeAttribute('aria-describedby');
    glEl = el; el.setAttribute('aria-describedby', 'al-gltip');
    tip.innerHTML = `<b>${esc(g.name)}</b>${esc(g.def)}`;
    tip.hidden = false; tip.style.left = '0px'; tip.style.top = '0px';
    const rr = root.getBoundingClientRect(), W = root.offsetWidth || 1, k = rr.width / W || 1;
    const r = el.getClientRects()[0] || el.getBoundingClientRect();
    const m = W * 0.012, tw = tip.offsetWidth, th = tip.offsetHeight;
    let x = (r.left - rr.left) / k, y = (r.top - rr.top) / k - th - m * 0.6;      // above the term …
    if (y < m) y = (r.bottom - rr.top) / k + m * 0.6;                              // … or below it near the top edge
    x = Math.max(m, Math.min(x, W - tw - m));
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  const glOf = e => e.target.closest && e.target.closest('.gl');
  root.addEventListener('mouseover', e => { const el = glOf(e); if (el) glShow(el); });
  root.addEventListener('mouseout', e => { const el = glOf(e); if (el && !el.contains(e.relatedTarget) && document.activeElement !== el) glHide(); });
  root.addEventListener('focusin', e => { const el = glOf(e); if (el) glShow(el); });
  root.addEventListener('focusout', e => { if (glOf(e)) glHide(); });
  root.addEventListener('click', e => { const el = glOf(e); if (el) { if (glEl !== el) glShow(el); } else glHide(); });   // tap to open on touch screens
  root.addEventListener('keydown', glHide);
  root.addEventListener('mouseleave', glHide);
  root.addEventListener('scroll', glHide, true);
  let sp = $('.spread'), cover = $('.cover');

  function fitPhones(el) {
    (el || root).querySelectorAll('.phone .scr, .scaled .scr').forEach(scr => { const f = scr.querySelector('iframe'); if (!f || !scr.clientWidth) return;
      const w = +scr.dataset.w || 390, k = scr.clientWidth / w; f.style.width = w + 'px'; f.style.transform = `scale(${k})`; f.style.height = (scr.clientHeight / k) + 'px'; });
  }
  addEventListener('resize', () => fitPhones());
  function paintHud() {
    root.classList.toggle('on-cover', cur < 0);
    $$('.steps button').forEach((b, i) => b.classList.toggle('on', i === cur));
  }
  function paintSel(el) {
    el = el || sp; const ts = [...el.querySelectorAll('.trk')]; if (!ts.length) return;
    ts.forEach((t, i) => { t.classList.toggle('on', i === sel); t.setAttribute('aria-selected', i === sel); });
    const c = el.querySelector('.cursor'); if (c) { c.style.opacity = sel < 0 ? 0 : 1; if (sel >= 0) c.style.transform = `translateY(${ts[sel].offsetTop}px)`; }
    const pv = el.querySelector('.pv'); if (pv) {
      const pg = pv.closest('.pg'); pg.classList.toggle('idle', sel < 0);
      if (sel < 0) {   // at rest: a light grey page of stars, with songs popping up
        pv.innerHTML = `<p class="lab">Now playing</p><p class="ty" style="margin-top:.4cqw">Hover a track to hear it</p>
          ${sky('left:0;top:4cqw;width:100%;height:calc(100% - 6cqw)', 1 + Math.floor(Math.random() * 9999), 16, '#000', 400, 420, false, 'tw')}
          <div class="popzone" style="left:0;top:5cqw;right:6cqw;bottom:6cqw"></div>`;
        return;
      }
      const g = PG[sel] || {};
      // the page holds this track's CD (blue and silver alternate), turning slowly under its summary
      pv.innerHTML = `<span class="big">${no(sel)}</span>
        <div style="position:absolute;left:0;top:0;width:30cqw"><p class="tk">Track ${no(sel)} · ${esc(P[sel].ty)}</p>
        <p class="ttl" style="font-size:2.3cqw">${esc(P[sel].t)}</p>
        <p class="body" style="margin-top:.6cqw">${esc(P[sel].d)}</p>
        <p style="margin-top:1cqw"><button class="go" data-play>Play this track <span class="k">Enter</span></button></p></div>
        ${sky('right:0;top:15cqw;width:9cqw;height:16cqw', 17 + sel, 6, '#000', 120, 220, true)}
        <span class="cd3" style="left:1cqw;top:14.4cqw;width:29cqw;height:29cqw">${cdw(cdOf(sel), 'inset:0;width:100%;height:100%', 'spin slower back')}<i class="sheen"></i></span>`;
    }
  }
  function build(k) { const d = document.createElement('div'); d.className = 'spread'; d.innerHTML = spread(k); return d; }

  // ---------- moves ----------
  const ease = 'cubic-bezier(.45,.05,.25,1)';
  async function turn(n) {
    if (busy || n === cur || n < 0 || n >= SP.length) return;
    if (cur < 0) return openCover(n);
    busy = true;
    const fw = n > cur, lt = fw, old = sp, nu = build(n);   // forward: the right page turns over to the left
    if (n === 2) sel = -1;
    book.insertBefore(nu, old); fitPhones(nu); if (n === 2) paintSel(nu);
    if (reduce) { old.remove(); sp = nu; cur = n; paintHud(); busy = false; return; }
    const oL = old.querySelector('.pg.l'), oR = old.querySelector('.pg.r'), nL = nu.querySelector('.pg.l'), nR = nu.querySelector('.pg.r');
    const cl = el => { const c = el.cloneNode(true); keepVars(el, c); c.querySelectorAll('iframe').forEach(f => { const d = document.createElement('div'); d.className = 'ifph'; f.replaceWith(d); }); c.querySelectorAll('img[loading]').forEach(m => m.removeAttribute('loading')); return c; };
    const hold = document.createElement('div'); hold.className = 'hold ' + (lt ? 'l' : 'r'); hold.appendChild(cl(lt ? oL : oR));
    const leaf = document.createElement('div'); leaf.className = 'leaf ' + (lt ? 'fw' : 'bw');
    leaf.innerHTML = `<div class="face front"></div><div class="face back"></div>`;
    leaf.firstChild.appendChild(cl(lt ? oR : oL)); leaf.lastChild.appendChild(cl(lt ? nL : nR));
    const sh = document.createElement('div'); sh.className = 'shade'; leaf.firstChild.appendChild(sh);
    old.remove(); book.appendChild(hold); book.appendChild(leaf);
    const dur = 1050; crease(dur);
    const a = leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${lt ? -90 : 90}deg) translateZ(0)`, offset: .5 }, { transform: `rotateY(${lt ? -180 : 180}deg)` }], { duration: dur, easing: ease });
    sh.animate([{ opacity: 0 }, { opacity: .18 }], { duration: dur / 2, easing: 'ease-in', fill: 'forwards' });
    await a.finished; hold.remove(); leaf.remove();
    sp = nu; cur = n; paintHud(); busy = false;
  }

  // the cover opens from the middle line: each half turns over on its outer edge, exactly like a page, and comes to lie
  // flat on the table outside the screen; the inside of the cover is then the surface around the booklet
  function makeDoors() {
    return ['l', 'r'].map(side => {
      const d = document.createElement('div'); d.className = 'door ' + side;
      const f = document.createElement('div'); f.className = 'dface front'; const c = cover.cloneNode(true); c.removeAttribute('tabindex'); c.style.display = ''; c.style.visibility = ''; f.appendChild(c);
      const sh = document.createElement('div'); sh.className = 'shade'; f.appendChild(sh);
      const bk = document.createElement('div'); bk.className = 'dface back';
      if (side === 'r') { const cr = cover.querySelector('.cright').cloneNode(true); bk.appendChild(cr); }
      d.appendChild(f); d.appendChild(bk); root.appendChild(d); return d;
    });
  }
  const dur = 1050, P0 = 'perspective(2600px) ';
  const swing = (j, from, to) => [{ transform: `${P0}rotateY(${from * (j ? 1 : -1)}deg)` }, { transform: `${P0}rotateY(${(from + to) / 2 * (j ? 1 : -1)}deg)`, offset: .5 }, { transform: `${P0}rotateY(${to * (j ? 1 : -1)}deg)` }];
  const IN = 'inset(0cqw 0cqw)', OUT = 'inset(0cqw 0cqw)';   // the cover fills the screen, so the inside cover is already edge to edge
  async function openCover(n) {
    if (FLIP) return flipOpen(n);
    if (busy) return; busy = true; n = n == null ? 0 : n;
    if (n === 2) sel = -1;
    const nu = build(n); book.insertBefore(nu, sp); sp.remove(); sp = nu; fitPhones(sp); if (n === 2) paintSel(sp);
    if (reduce) { cover.style.display = 'none'; cur = n; paintHud(); busy = false; return; }
    const doors = makeDoors(); cover.style.display = 'none'; root.classList.remove('on-cover');
    const bd = root.querySelector('.bdrop');
    const anims = doors.map((d, j) => d.animate(swing(j, 0, 180), { duration: dur, easing: ease, fill: 'forwards' }));
    doors.forEach(d => d.querySelector('.shade').animate([{ opacity: 0 }, { opacity: .22 }], { duration: dur / 2, easing: 'ease-in', fill: 'forwards' }));
    anims.push(bd.animate([{ clipPath: IN }, { clipPath: OUT }], { duration: dur, easing: ease }));
    await Promise.all(anims.map(a => a.finished));
    doors.forEach(d => d.remove());
    cur = n; paintHud(); busy = false;
  }
  async function closeCover() {
    if (FLIP) return flipClose();
    if (busy || cur < 0) return; busy = true;
    if (!reduce) {
      const doors = makeDoors(), bd = root.querySelector('.bdrop');
      const anims = doors.map((d, j) => d.animate(swing(j, 180, 0), { duration: dur, easing: ease, fill: 'forwards' }));
      anims.push(bd.animate([{ clipPath: OUT }, { clipPath: IN }], { duration: dur, easing: ease, fill: 'forwards' }));
      await Promise.all(anims.map(a => a.finished));
      cover.style.display = ''; doors.forEach(d => d.remove()); bd.getAnimations().forEach(a => a.cancel());
    } else cover.style.display = '';
    cur = -1; paintHud(); busy = false; cover.focus({ preventScroll: true });
  }


  // ---------- the flip version: the cover is one leaf on the right, and turns over to the left like every page ----------
  // closed: the left half is black and the title page is the front cover; it turns over on the spine, its white back comes to
  // lie on the left (the full height of the screen), and the smaller booklet pages sit on top of the inside cover
  function coverLeaf() {
    const lf = document.createElement('div'); lf.className = 'cleaf';
    lf.innerHTML = '<div class="dface front"><div class="shade"></div></div><div class="dface back"><div class="bpg"></div></div>';
    const c = cover.cloneNode(true); c.removeAttribute('tabindex'); c.style.display = ''; lf.firstChild.insertBefore(c, lf.firstChild.firstChild);
    const pl = sp.querySelector('.pg.l'); if (pl) { const c = pl.cloneNode(true); keepVars(pl, c); c.querySelectorAll('iframe').forEach(f => f.remove()); lf.querySelector('.bpg').appendChild(c); }
    root.appendChild(lf); return lf;
  }
  const leafKF = (a, b) => [{ transform: `${P0}rotateY(${a}deg)` }, { transform: `${P0}rotateY(${(a + b) / 2}deg)`, offset: .5 }, { transform: `${P0}rotateY(${b}deg)` }];
  async function flipOpen(n) {
    if (busy) return; busy = true; n = n == null ? 0 : n; if (n === 2) sel = -1;
    const nu = build(n); book.insertBefore(nu, sp); sp.remove(); sp = nu; fitPhones(sp); if (n === 2) paintSel(sp);
    if (reduce) { cover.style.display = 'none'; root.classList.remove('lblack'); cur = n; paintHud(); busy = false; return; }
    crease(dur); const lf = coverLeaf(), a = lf.animate(leafKF(0, -180), { duration: dur, easing: ease, fill: 'forwards' });
    lf.querySelector('.shade').animate([{ opacity: 0 }, { opacity: .2 }], { duration: dur / 2, easing: 'ease-in', fill: 'forwards' });
    book.classList.add('nol'); cover.style.display = 'none'; root.classList.remove('on-cover');
    await a.finished;
    root.classList.remove('lblack'); book.classList.remove('nol'); lf.remove();
    cur = n; paintHud(); busy = false;
  }
  async function flipClose() {
    if (busy || cur < 0) return; busy = true;
    if (!reduce) {
      crease(dur); const lf = coverLeaf(), a = lf.animate(leafKF(-180, 0), { duration: dur, easing: ease, fill: 'forwards' });
      lf.querySelector('.shade').animate([{ opacity: .2 }, { opacity: 0 }], { duration: dur, easing: 'ease-out', fill: 'forwards' });
      root.classList.add('lblack'); book.classList.add('nol');
      await a.finished;
      cover.style.display = ''; lf.remove(); book.classList.remove('nol');
    } else { cover.style.display = ''; root.classList.add('lblack'); }
    cur = -1; paintHud(); busy = false; cover.focus({ preventScroll: true });
  }

  // ---------- liner notes ----------
  function openNotes(i, btn) {
    closeNotes(true);
    const tp = btn && btn.closest('.pg'), op = [...sp.querySelectorAll('.pg')].find(x => x !== tp); if (!op) return;
    op.insertAdjacentHTML('beforeend', notes(i));
    const el = op.querySelector('.notes');
    if (!reduce) el.animate([{ transform: 'translateY(102%)' }, { transform: 'translateY(0)' }], { duration: 620, easing: ease });
    el.querySelector('.nx').focus({ preventScroll: true });
  }
  function closeNotes(now) {
    const el = root.querySelector('.spread .notes'); if (!el) return false;
    if (now || reduce) { el.remove(); return true; }
    el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(102%)' }], { duration: 420, easing: ease, fill: 'forwards' }).finished.then(() => el.remove());
    root.focus({ preventScroll: true }); return true;
  }
  root.addEventListener('wheel', e => { if (e.target.closest && e.target.closest('.nbd')) e.stopPropagation(); }, { passive: true });
  // a page copied onto a turning leaf leaves its spread, and with it the project's colours (--acc, --dvc are set on the
  // spread): carry them over, or a colour page turns transparent mid-turn
  function keepVars(from, to) { const cs = getComputedStyle(from); ['--acc', '--dvc'].forEach(v => { const x = cs.getPropertyValue(v); if (x) to.style.setProperty(v, x.trim()); }); }
  // ---------- a phrase and its picture point at each other on hover (visual guidance only) ----------
  const lkSet = (id, on) => { if (!id) return; sp.querySelectorAll(`[data-lk="${id}"], [data-fid="${id}"]`).forEach(el => el.classList.toggle('lkon', on)); };
  root.addEventListener('mouseover', e => { const t = e.target.closest && e.target.closest('[data-lk], img[data-fid]'); if (t) lkSet(t.dataset.lk || t.dataset.fid, true); });
  root.addEventListener('mouseout', e => { const t = e.target.closest && e.target.closest('[data-lk], img[data-fid]'); if (t) lkSet(t.dataset.lk || t.dataset.fid, false); });
  // ---------- pictures open large when clicked ----------
  const lb = document.createElement('div'); lb.className = 'lbox'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Picture');
  lb.innerHTML = `<button class="lbx" data-lbx aria-label="Close">Close <span class="k">Esc</span></button><button class="lbp" data-lbp aria-label="Previous picture">◂</button><figure><img alt=""><figcaption></figcaption></figure><button class="lbn" data-lbn aria-label="Next picture">▸</button>`;
  root.appendChild(lb);
  let LB = [], LI = 0;
  function lbShow(k) {
    LI = (k + LB.length) % LB.length; const im = LB[LI], big = lb.querySelector('img');
    big.src = im.currentSrc || im.src; big.alt = im.alt;
    lb.querySelector('figcaption').textContent = (im.dataset.cap || im.alt || '') + (LB.length > 1 ? `   ${LI + 1} / ${LB.length}` : '');
    lb.classList.toggle('one', LB.length < 2);
  }
  function lbOpen(img) { glHide(); LB = [...sp.querySelectorAll('img.zm')]; if (!LB.includes(img)) LB = [img]; lbShow(LB.indexOf(img)); lb.hidden = false; if (!reduce) lb.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 }); }
  function lbClose() { if (lb.hidden) return false; lb.hidden = true; root.focus({ preventScroll: true }); return true; }
  // ---------- input ----------
  function flash(key) { $$(`.k[data-key="${key}"]`).forEach(k => { k.classList.add('hit'); setTimeout(() => k.classList.remove('hit'), 160); }); }
  root.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('a[href="#"]')) e.preventDefault();
    if (!lb.hidden) { if (t.closest('[data-lbp]')) lbShow(LI - 1); else if (t.closest('[data-lbn]')) lbShow(LI + 1); else lbClose(); return; }
    const zi = t.closest('img.zm'); if (zi && cur >= 0) { lbOpen(zi); return; }
    if (cur < 0 && t.closest('.cover')) { openCover(0); return; }
    const nb = t.closest('[data-notes]'); if (nb) { openNotes(+nb.dataset.notes, nb); return; }
    if (t.closest('[data-notesx]')) { closeNotes(); return; }
    if (t.closest('.notes')) return;
    const tr = t.closest('.trk'); if (tr) { sel = +tr.dataset.trk; paintSel(); turn(MAIN[sel]); return; }
    if (t.closest('[data-play]')) { turn(MAIN[sel]); return; }
    const g = t.closest('[data-go]'); if (g) { const n = +g.dataset.go; cur < 0 ? openCover(n) : turn(n); return; }
    if (t.closest('[data-next]')) { turn(nxt(cur)); return; }
    if (t.closest('[data-prev]')) { cur === 0 ? closeCover() : turn(prv(cur)); return; }
    if (t.closest('[data-home]')) { closeCover(); return; }
  });
  root.addEventListener('mousemove', e => {
    if (cur !== 2 || busy) return;
    const tr = e.target.closest('.trk');
    if (tr) { if (+tr.dataset.trk !== sel) { sel = +tr.dataset.trk; paintSel(); } return; }
    if (sel >= 0 && !e.target.closest('.tracks') && !e.target.closest('.pg.r')) { sel = -1; paintSel(); }   // back to the resting page
  });
  root.addEventListener('mouseleave', () => { if (cur === 2 && sel >= 0 && !busy) { sel = -1; paintSel(); } });

  // song pop-ups: every couple of seconds a card appears somewhere in each visible pop-up zone, then fades
  const rnd = Math.random;
  const DARK = '34.4,34.4;34.4,13.5;64.5,13.4;66.5,34.4;71.5,56.4;41.3,11.5;36.5,31.5;71.5,46.4;62.5,68.5;44.5,70.5;47.5,10.5;45.4,28.3;72.3,52.5;50.4,71.6;57.5,70.6;62.5,29.6;69.3,37.6;30.6,38.5;49.3,27.4;70.4,60.3;40.3,29.5;23.4,43.6;65.3,65.4;58.5,11.7;40.6,70.3;71.3,40.6;37.6,68.4;31.5,61.5;42.3,24.2;37.4,16.2;52.6,26.5;28.5,44.3;25.5,20.4;28.5,53.2;58.3,29.4;33.5,64.3;54.4,72.3;29.5,17.4;28.3,49.4;64.3,22.6;51.4,11.3;56.6,17.2;28.6,58.4;24.6,50.1;37.5,11.7;54.5,29.4;67.3,15.4;22.4,47.1;67.3,62.6;55.5,9.7;69.4,30.4'.split(';').map(q => q.split(',').map(Number));
  let cdHover = false;
  root.addEventListener('mouseover', e => { cdHover = !!(e.target.closest && e.target.closest('.cright, .cdz, .cline')) && cur < 0; });
  root.addEventListener('mouseleave', () => { cdHover = false; });
  function popOnce() {
    if (!SONGS.length) return;
    root.querySelectorAll('.popzone').forEach(z => {
      const onCD = z.classList.contains('cdz');
      if (!onCD && rnd() < .45) return;
      if (!z.offsetParent || z.closest('.leaf,.hold,.door') || z.querySelectorAll('.pop').length >= 3) return;
      const W = z.clientWidth, H = z.clientHeight, U = root.clientWidth / 100;
      let ax, ay, probe = null;
      if (onCD) {   // a black point on the disc: a probe inside the turning CD tells where it is on screen right now
        const disc = z.parentNode.querySelector('.bgcd'); if (!disc) return;
        const [px, py] = DARK[Math.floor(rnd() * DARK.length)];
        probe = document.createElement('i'); probe.className = 'probe'; probe.style.left = px + '%'; probe.style.top = py + '%'; disc.appendChild(probe);
        const pr = probe.getBoundingClientRect(), zr = z.getBoundingClientRect();
        ax = pr.left - zr.left; ay = pr.top - zr.top;
        if (ax < W * .08 || ay < 30 || ax > W - 30 || ay > H - 30) { probe.remove(); return; }
      } else { ax = W * (.1 + rnd() * .75); ay = H * (.08 + rnd() * .8); }
      // the leader: two short strokes with a bend, never a straight run across the page
      const len = (5 + rnd() * 7) * U, ang = (onCD ? -Math.PI / 2 + (rnd() - .5) * 2.2 : rnd() * 6.283) + (rnd() - .5) * .9, bend = (rnd() - .5) * 1.4;
      const mx = Math.cos(ang) * len * .55, my = Math.sin(ang) * len * .55, ex = mx + Math.cos(ang + bend) * len * .45, ey = my + Math.sin(ang + bend) * len * .45;
      const CW = 210, cx = Math.max(-ax + 8, Math.min(W - ax - 8, ex)), cy = Math.max(-ay + 14, Math.min(H - ay - 34, ey));
      const left = ax + cx + CW > W - 6 ? true : (ax + cx - CW < 6 ? false : cx < 0);   // the card goes on whichever side has room
      if ([...z.querySelectorAll('.pop')].some(o => Math.abs(o.offsetLeft + (+o.dataset.cx) - ax - cx) < 160 && Math.abs(o.offsetTop + (+o.dataset.cy) - ay - cy) < 44)) return;
      const s = SONGS[Math.floor(rnd() * SONGS.length)], el = document.createElement('div');
      el.className = 'pop'; el.style.left = ax + 'px'; el.style.top = ay + 'px'; el.dataset.cx = cx; el.dataset.cy = cy;
      el.innerHTML = `<svg class="pl" aria-hidden="true"><path d="M0 0 L${mx.toFixed(1)} ${my.toFixed(1)} L${cx.toFixed(1)} ${cy.toFixed(1)}" pathLength="1"/></svg><i class="pd"></i>
        <div class="pc" style="left:${(left ? cx - 4 : cx + 4).toFixed(1)}px;top:${(cy - 12).toFixed(1)}px;${left ? 'transform:translateX(-100%)' : ''}"><b>${esc(s.t)}</b><small>${s.cam ? `<span class="cam">${esc(s.cam)}</span>` : ''}${esc(s.a)}${s.bpm ? ' · ' + s.bpm + ' bpm' : ''}${s.yr ? ' · ' + esc(s.yr) : ''}</small></div>`;
      z.appendChild(el); if (probe) { el._probe = probe; follow(); } setTimeout(() => { el.remove(); if (probe) probe.remove(); }, 5700);
    });
  }
  let following = false;
  function follow() {
    if (following) return; following = true;
    const tick = () => {
      const pops = [...root.querySelectorAll('.cdz .pop')].filter(p => p._probe && p._probe.isConnected);
      if (!pops.length) { following = false; return; }
      pops.forEach(p => { const z = p.parentNode.getBoundingClientRect(), r = p._probe.getBoundingClientRect(); p.style.left = (r.left - z.left) + 'px'; p.style.top = (r.top - z.top) + 'px'; });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  // drifting stars on the grey page: a few at a time, each fading in and out in a new place
  function starTick() {
    root.querySelectorAll('.starzone').forEach(z => {
      if (!z.offsetParent || z.closest('.leaf,.hold,.door,.cleaf') || z.children.length >= 7) return;
      const W = z.clientWidth, H = z.clientHeight, U = root.clientWidth / 100, x = W * (.16 + rnd() * .78), y = H * (.08 + rnd() * .8), t = Math.floor(rnd() * 4), sz = (.9 + rnd() * 1.1) * U, c = '#000';
      const g = t === 0 ? `<path d="M-10 0H10M0 -10V10"/>` : t === 1 ? `<path d="M-9 0H9M-4.5 -8L4.5 8M4.5 -8L-4.5 8"/>` : t === 2 ? `<circle r="4" fill="none"/>` : `<circle r="1.8" fill="${c}" stroke="none"/>`;
      const el = document.createElement('div'); el.className = 'gs'; el.style.cssText = `left:${x}px;top:${y}px`;
      const lab = t < 3 && rnd() < .45 ? `<span>${['118', '8B', '효지', '96', '12A', '140', '5A'][Math.floor(rnd() * 7)]}</span>` : '';
      el.innerHTML = `<svg viewBox="-12 -12 24 24" width="${sz}" height="${sz}" stroke="${c}" stroke-width="1" fill="none">${g}</svg>${lab}`;
      z.appendChild(el); setTimeout(() => el.remove(), 7200);
    });
  }
  const starT = reduce ? 0 : setInterval(starTick, 1100); for (let q = 0; q < 4; q++) setTimeout(starTick, 150 + q * 220);
  // the crease: as a leaf turns, the fold darkens into a pressed line and lets go again
  function crease(ms) {
    if (reduce) return; const c = document.createElement('div'); c.className = 'crease'; root.appendChild(c);
    c.animate([{ opacity: 0, transform: 'scaleX(.4)' }, { opacity: 1, transform: 'scaleX(1)', offset: .45 }, { opacity: .9, transform: 'scaleX(1.1)', offset: .75 }, { opacity: 0, transform: 'scaleX(1.5)' }], { duration: ms + 260, easing: 'ease-in-out' }).finished.then(() => c.remove(), () => c.remove());
  }
  const popT = reduce ? 0 : setInterval(popOnce, 850); setTimeout(popOnce, 300);
  const onKey = e => {
    const k = e.key.toLowerCase(); let used = true;
    if (!lb.hidden) { if (k === 'escape') lbClose(); else if (k === 'arrowleft') lbShow(LI - 1); else if (k === 'arrowright') lbShow(LI + 1); else return; e.preventDefault(); return; }
    if ((k === 'enter' || k === ' ') && e.target.closest && e.target.closest('button,a')) { flash(k); return; }
    if (k === 'enter') { cur < 0 ? openCover(0) : cur === 2 ? (sel < 0 ? (sel = 0, paintSel()) : turn(MAIN[sel])) : turn(nxt(cur)); }
    else if (k === 'arrowright') { cur < 0 ? openCover(0) : turn(nxt(cur)); }
    else if (k === 'arrowleft') { cur === 0 ? closeCover() : turn(prv(cur)); }
    else if (k === 'arrowdown' && cur === 2) { sel = (sel + 1) % P.length; paintSel(); }
    else if (k === 'arrowup' && cur === 2) { sel = sel < 0 ? P.length - 1 : (sel + P.length - 1) % P.length; paintSel(); }
    else if (k === 'escape' && closeNotes()) {}
    else if (k === 'escape') { cur > 2 ? turn(2) : cur >= 0 && closeCover(); }
    else if (k === 'home') closeCover();
    else used = false;
    if (used) { e.preventDefault(); flash(k); }
  };
  document.addEventListener('keydown', onKey);
  root.addEventListener('pointerenter', () => root.focus({ preventScroll: true }));

  layout();
  sp.innerHTML = spread(0); paintHud(); fitPhones(sp);
  if (opt.start != null && opt.start >= 0) { if (opt.sel != null) sel = opt.sel; cover.style.display = 'none'; root.classList.remove('lblack'); cur = opt.start; sp.innerHTML = spread(cur); if (cur === 2) paintSel(); paintHud(); fitPhones(sp); }
  return () => { document.removeEventListener('keydown', onKey); clearInterval(popT); };
};
