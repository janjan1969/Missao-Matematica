/* ===== Ilustrações lúdicas (SVG originais) ===== */
const ILL = (() => {
  const O = '#1d2148';
  const sv = (w, h, body, label, cls) => `<svg viewBox="0 0 ${w} ${h}" class="${cls || 'fig ill'}" role="img" aria-label="${label}">${body}</svg>`;
  const tx = (x, y, t, o) => `<text x="${x}" y="${y}" font-size="${(o && o.s) || 13}" font-weight="800" font-family="Nunito, system-ui, sans-serif" text-anchor="${(o && o.a) || 'middle'}" fill="${(o && o.f) || 'currentColor'}">${t}</text>`;
  const pill = (x, y, t, f) => `<rect x="${x - 4 - t.length * 4}" y="${y - 14}" width="${8 + t.length * 8}" height="20" rx="10" fill="${f || '#ffc21a'}"/>` + tx(x, y, t, { f: '#1b1600' });

  function mascot(mood, label) {
    mood = mood || 'oi';
    const eyes = mood === 'feliz'
      ? `<path d="M40 52q6-8 12 0M68 52q6-8 12 0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : `<circle cx="46" cy="52" r="6.5" fill="${O}"/><circle cx="74" cy="52" r="6.5" fill="${O}"/><circle cx="48" cy="50" r="2.2" fill="#fff"/><circle cx="76" cy="50" r="2.2" fill="#fff"/>`;
    const mouth = mood === 'ops' ? `<path d="M50 78q10-8 20 0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : mood === 'pensa' ? `<path d="M52 75q8 3 16-2" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : `<path d="M45 69q15 16 30 0z" fill="#e8432f" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`;
    const arm = (d) => `<path d="${d}" stroke="${O}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#ffc21a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    let arms = '', extra = '';
    if (mood === 'oi') { arms = arm('M22 74q-10 10-6 22') + arm('M98 66q14-14 10-34'); extra = `<path d="M114 22l6-4M118 32l7 0M112 13l3-6" stroke="#ff8a3d" stroke-width="3" stroke-linecap="round"/>`; }
    else if (mood === 'feliz') { arms = arm('M22 66q-14-14-10-34') + arm('M98 66q14-14 10-34'); extra = `<path d="M10 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffc21a" stroke="${O}" stroke-width="1.5"/><path d="M112 6l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#0fa865"/>`; }
    else if (mood === 'pensa') { arms = arm('M22 74q-10 10-6 22') + arm('M96 80q-8 6-24-2'); extra = `<circle cx="112" cy="18" r="14" fill="#fff" stroke="${O}" stroke-width="2.5"/><text x="112" y="25" font-size="20" font-weight="900" text-anchor="middle" fill="#2a4dff" font-family="Nunito,sans-serif">?</text><circle cx="100" cy="36" r="3.5" fill="#fff" stroke="${O}" stroke-width="2"/>`; }
    else { arms = arm('M22 74q-10 10-6 22') + arm('M98 60q12-20-12-36'); extra = `<path d="M24 26q-5 9 0 12q5-3 0-12z" fill="#6cc7ff" stroke="${O}" stroke-width="1.5"/>`; }
    const body = `${extra}<ellipse cx="44" cy="122" rx="11" ry="6" fill="#ff8a3d" stroke="${O}" stroke-width="3"/><ellipse cx="76" cy="122" rx="11" ry="6" fill="#ff8a3d" stroke="${O}" stroke-width="3"/>${arms}
      <ellipse cx="60" cy="68" rx="42" ry="46" fill="#ffc21a" stroke="${O}" stroke-width="3.5"/>
      <ellipse cx="60" cy="96" rx="24" ry="14" fill="#fff3c4"/>
      <text x="60" y="105" font-size="24" font-weight="900" text-anchor="middle" fill="#1a2b9e" font-family="DejaVu Sans,Nunito,sans-serif">π</text>
      <circle cx="34" cy="66" r="6" fill="#ff8fab" opacity=".7"/><circle cx="86" cy="66" r="6" fill="#ff8fab" opacity=".7"/>${eyes}${mouth}
      <path d="M48 24q12-14 24 0" stroke="${O}" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="60" cy="12" r="5" fill="#ff5fa2" stroke="${O}" stroke-width="2.5"/>`;
    return sv(130, 132, body, label || 'Pi, o mascote da Missão Matemática', 'masc');
  }

  const DOTS = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.27, .22], [.73, .22], [.27, .5], [.73, .5], [.27, .78], [.73, .78]] };
  const die = (x, y, s, n, rot) => `<g transform="rotate(${rot || 0} ${x + s / 2} ${y + s / 2})"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .18}" fill="#fff" stroke="${O}" stroke-width="3"/>${DOTS[n].map(([a, b]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${s * .08}" fill="${n === 1 ? '#e8432f' : O}"/>`).join('')}</g>`;
  const ball = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${O}" stroke-width="2.5"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .25}" fill="#fff" opacity=".6"/>`;
  const COL = { vermelha: '#e8432f', azul: '#2a4dff', verde: '#0fa865', amarela: '#ffc21a' };

  function urn(groups, label) { // groups: [[n,color],...]
    const all = []; groups.forEach(([n, c]) => { for (let i = 0; i < n; i++) all.push(c); });
    const n = all.length, per = Math.min(6, Math.max(3, Math.ceil(n / 3))), r = n > 15 ? 9 : 12;
    const balls = all.map((c, i) => { const row = Math.floor(i / per), col = i % per; return ball(130 - (per - 1) * r + col * r * 2 + (row % 2) * r * .5, 150 - r - row * r * 1.75, r, c); }).join('');
    return sv(260, 175, `<path d="M70 40 L70 150 Q70 165 85 165 L175 165 Q190 165 190 150 L190 40" fill="#eef3ff" stroke="${O}" stroke-width="4"/><rect x="62" y="30" width="136" height="14" rx="7" fill="#ffc21a" stroke="${O}" stroke-width="3"/>${balls}
      <path d="M205 60q25-20 40 5" stroke="#ff8a3d" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M240 58l6 9-11 1z" fill="#ff8a3d"/>${tx(228, 95, 'sorteio!', { s: 12 })}`, label || 'Urna com bolas coloridas');
  }
  function thermo(v0, v1) {
    const mn = Math.min(-15, v0 - 2), mx = Math.max(30, v1 + 2), y = v => 160 - (v - mn) / (mx - mn) * 135;
    let ticks = ''; for (let v = Math.ceil(mn / 5) * 5; v <= mx; v += 5) ticks += `<line x1="112" x2="${v % 10 ? 120 : 126}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-width="2"/>` + (v % 10 ? '' : tx(140, y(v) + 4, (v > 0 ? '+' : '') + v + '°', { s: 11, a: 'start' }));
    return sv(260, 185, `<rect x="78" y="14" width="28" height="160" rx="14" fill="#fff" stroke="${O}" stroke-width="3"/><circle cx="92" cy="166" r="17" fill="#e8432f" stroke="${O}" stroke-width="3"/>
      <rect x="85" y="${y(v1)}" width="14" height="${166 - y(v1)}" rx="7" fill="#e8432f"/>${ticks}
      <line x1="60" x2="80" y1="${y(v0)}" y2="${y(v0)}" stroke="#2a4dff" stroke-width="4" stroke-linecap="round"/>${tx(34, y(v0) + 4, '6h', { f: '#2a4dff' })}
      <line x1="60" x2="80" y1="${y(v1)}" y2="${y(v1)}" stroke="#e8432f" stroke-width="4" stroke-linecap="round"/>${tx(34, y(v1) + 4, '12h', { f: '#e8432f' })}
      <path d="M200 ${y(v0)} L200 ${y(v1) + 8}" stroke="#ff8a3d" stroke-width="5" stroke-linecap="round"/><path d="M191 ${y(v1) + 12} L200 ${y(v1)} L209 ${y(v1) + 12}z" fill="#ff8a3d"/>${pill(222, (y(v0) + y(v1)) / 2 + 5, '+' + (v1 - v0) + '°', '#ffd6a8')}
      <circle cx="230" cy="26" r="14" fill="#ffc21a"/><path d="M230 4v6M230 42v6M208 26h6M246 26h6" stroke="#ffc21a" stroke-width="3" stroke-linecap="round"/>`, `Termômetro: sobe de ${v0} para ${v1} graus`);
  }
  function tag(price, pct, item) {
    return sv(260, 160, `<g transform="rotate(-8 130 80)"><path d="M70 40 L190 40 L225 80 L190 120 L70 120 Q60 120 60 110 L60 50 Q60 40 70 40z" fill="#ffc21a" stroke="${O}" stroke-width="3.5"/><circle cx="200" cy="80" r="7" fill="#fff" stroke="${O}" stroke-width="3"/>
      ${tx(125, 74, 'R$ ' + price, { s: 22 })}<line x1="85" x2="168" y1="67" y2="67" stroke="#e8432f" stroke-width="3" opacity=".0"/>${tx(125, 102, item || 'oferta', { s: 13 })}</g>
      <circle cx="205" cy="34" r="27" fill="#e8432f" stroke="${O}" stroke-width="3"/>${tx(205, 32, '-' + pct + '%', { s: 15, f: '#fff' })}${tx(205, 47, 'OFF', { s: 10, f: '#fff' })}
      <path d="M28 120q0-40 30-40q30 0 30 40" stroke="${O}" stroke-width="5" fill="none"/><rect x="18" y="112" width="20" height="30" rx="8" fill="#2a4dff" stroke="${O}" stroke-width="3"/><rect x="78" y="112" width="20" height="30" rx="8" fill="#2a4dff" stroke="${O}" stroke-width="3"/>`, `Etiqueta de preço R$ ${price} com ${pct}% de desconto`);
  }
  function pizza(r, isD) {
    const R = 66, cx = 120, cy = 88;
    let sl = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sl += `<line x1="${cx}" y1="${cy}" x2="${cx + R * .93 * Math.cos(a)}" y2="${cy + R * .93 * Math.sin(a)}" stroke="#d98a2b" stroke-width="2"/>`; }
    const pep = [[-30, -25], [25, -35], [35, 15], [-10, 35], [-40, 10], [5, -5], [-20, -45], [45, -10]].map(([a, b]) => `<circle cx="${cx + a}" cy="${cy + b}" r="7" fill="#e8432f" stroke="#a52a1d" stroke-width="1.5"/>`).join('');
    const line = isD ? `<line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#2a4dff" stroke-width="4"/>${pill(cx, cy - 8, 'd = ' + 2 * r + ' cm', '#dfe6ff')}`
      : `<line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#2a4dff" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="4" fill="#2a4dff"/>${pill(cx + R / 2, cy - 8, 'r = ' + r + ' cm', '#dfe6ff')}`;
    return sv(240, 175, `<circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="#f2b35b" stroke="${O}" stroke-width="3.5"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffd166"/>${sl}${pep}${line}`, isD ? `Pizza com diâmetro ${2 * r} cm` : `Pizza com raio ${r} cm`);
  }
  function ladder(c, a) {
    const k = 120 / Math.max(c, 1), A = a * k, Hh = Math.sqrt(Math.max(c * c - a * a, 0)) * k, x0 = 70, gy = 160;
    let rungs = ''; for (let i = 1; i < 7; i++) { const t = i / 7, px = x0 + A * (1 - t), py = gy - Hh * t; rungs += `<line x1="${px - 6}" y1="${py - 4}" x2="${px + 6}" y2="${py + 4}" stroke="#a0522d" stroke-width="3"/>`; }
    return sv(260, 180, `<rect x="${x0 - 30}" y="${gy - Hh - 20}" width="30" height="${Hh + 20}" fill="#f4a261" stroke="${O}" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${x0 - 30}" x2="${x0}" y1="${gy - i * (Hh + 20) / 6}" y2="${gy - i * (Hh + 20) / 6}" stroke="${O}" stroke-width="1" opacity=".4"/>`).join('')}
      <line x1="20" x2="250" y1="${gy}" y2="${gy}" stroke="#0fa865" stroke-width="6" stroke-linecap="round"/>
      <line x1="${x0 + A}" y1="${gy}" x2="${x0}" y2="${gy - Hh}" stroke="#a0522d" stroke-width="5" stroke-linecap="round"/>${rungs}
      <rect x="${x0}" y="${gy - 12}" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"/>
      ${pill(x0 + A / 2 + 30, gy - Hh / 2 - 6, c + ' m', '#ffd6a8')}${pill(x0 + A / 2, gy + 18, a + ' m', '#d4f4e4')}${pill(x0 - 52, gy - Hh / 2, 'h = ?', '#dfe6ff')}
      <circle cx="225" cy="30" r="14" fill="#ffc21a"/>`, `Escada de ${c} m apoiada no muro, a ${a} m do muro`);
  }
  function box3d(a, b, c, water) {
    const W = 140, H = 80, D = 36, x = 40, y = 60;
    return sv(260, 175, `<path d="M${x} ${y} l${D} -${D * .7} h${W} v${H} l-${D} ${D * .7}z" fill="${water ? '#cdeaff' : '#fff0c2'}" stroke="${O}" stroke-width="3"/>
      ${water ? `<path d="M${x} ${y + 18} l${D} -${D * .7} h${W} v${H - 18} l-${D} ${D * .7}z" fill="#6cc7ff" opacity=".7"/><path d="M${x + 60} ${y + 50}q8-8 16 0q-8 8-16 0z M${x + 76} ${y + 50}l8-6v12z" fill="#ff8a3d"/><circle cx="${x + 40}" cy="${y + 34}" r="4" fill="#fff" opacity=".8"/><circle cx="${x + 46}" cy="${y + 24}" r="3" fill="#fff" opacity=".8"/>` : ''}
      <rect x="${x}" y="${y}" width="${W}" height="${H}" fill="none" stroke="${O}" stroke-width="3.5"/><path d="M${x + W} ${y} l${D} -${D * .7} M${x + W} ${y + H} l${D} -${D * .7}" stroke="${O}" stroke-width="3"/>
      ${pill(x + W / 2, y + H + 26, a + ' cm', '#ffd6a8')}${pill(x + W + D / 2 + 30, y + H / 2 - 8, b + ' cm', '#d4f4e4')}${pill(x - 20, y + H / 2 + 4, c + ' cm', '#dfe6ff')}`, `Bloco de ${a} por ${b} por ${c} cm`);
  }
  function can(r, h) {
    return sv(240, 175, `<ellipse cx="120" cy="40" rx="55" ry="14" fill="#ffd6a8" stroke="${O}" stroke-width="3"/><path d="M65 40 V140 A55 14 0 0 0 175 140 V40" fill="#e8432f" stroke="${O}" stroke-width="3"/><path d="M65 40 A55 14 0 0 0 175 40" fill="none" stroke="${O}" stroke-width="3"/>
      <rect x="65" y="72" width="110" height="34" fill="#fff"/>${tx(120, 95, 'SUCO', { s: 16, f: '#e8432f' })}<path d="M65 72h110M65 106h110" stroke="${O}" stroke-width="2"/>
      <line x1="120" y1="40" x2="175" y2="40" stroke="#2a4dff" stroke-width="3" stroke-dasharray="5 3"/>${pill(148, 24, 'r = ' + r, '#dfe6ff')}${pill(208, 95, 'h = ' + h, '#d4f4e4')}`, `Lata cilíndrica de raio ${r} cm e altura ${h} cm`);
  }
  function balance(k, t, lbl) {
    const boxes = Array.from({ length: Math.min(k, 9) }, (_, i) => `<rect x="${22 + (i % 5) * 18}" y="${86 - Math.floor(i / 5) * 18}" width="16" height="16" rx="3" fill="#2a4dff" stroke="${O}" stroke-width="2"/>${tx(30 + (i % 5) * 18, 98 - Math.floor(i / 5) * 18, lbl || 'x', { s: 10, f: '#fff' })}`).join('');
    return sv(280, 170, `<line x1="140" y1="40" x2="140" y2="150" stroke="${O}" stroke-width="6"/><path d="M115 158h50l-25-22z" fill="#ff8a3d" stroke="${O}" stroke-width="3"/>
      <line x1="40" y1="44" x2="240" y2="44" stroke="${O}" stroke-width="6" stroke-linecap="round"/><circle cx="140" cy="44" r="7" fill="#ffc21a" stroke="${O}" stroke-width="3"/>
      <path d="M60 44L40 104M60 44L100 104M220 44L180 104M220 44L250 104" stroke="${O}" stroke-width="1.5"/>
      <path d="M14 104h106q-6 14-53 14t-53-14z" fill="#ffc21a" stroke="${O}" stroke-width="3"/><path d="M162 104h106q-6 14-53 14t-53-14z" fill="#ffc21a" stroke="${O}" stroke-width="3"/>${boxes}
      <path d="M195 102 l8 -30 h24 l8 30z" fill="#6b7280" stroke="${O}" stroke-width="3"/>${tx(215, 96, t + ' kg', { s: 12, f: '#fff' })}${tx(66, 140, k + ' pacotes', { s: 12 })}`, `Balança com ${k} pacotes de um lado e ${t} kg do outro`);
  }
  function buses(a, b) {
    const bus = (x, y, c, n) => `<rect x="${x}" y="${y}" width="96" height="40" rx="10" fill="${c}" stroke="${O}" stroke-width="3"/>${[0, 1, 2].map(i => `<rect x="${x + 8 + i * 24}" y="${y + 7}" width="18" height="14" rx="3" fill="#dff3ff" stroke="${O}" stroke-width="1.5"/>`).join('')}<rect x="${x + 80}" y="${y + 7}" width="10" height="24" rx="2" fill="#dff3ff" stroke="${O}" stroke-width="1.5"/><circle cx="${x + 22}" cy="${y + 42}" r="8" fill="${O}"/><circle cx="${x + 74}" cy="${y + 42}" r="8" fill="${O}"/>${pill(x + 48, y - 8, 'a cada ' + n + ' min', '#fff')}`;
    return sv(280, 170, `${bus(20, 40, '#ffc21a', a)}${bus(20, 112, '#2a4dff', b)}<circle cx="210" cy="90" r="46" fill="#fff" stroke="${O}" stroke-width="4"/>${[...Array(12)].map((_, i) => { const g = i * Math.PI / 6; return `<line x1="${210 + 38 * Math.cos(g)}" y1="${90 + 38 * Math.sin(g)}" x2="${210 + 43 * Math.cos(g)}" y2="${90 + 43 * Math.sin(g)}" stroke="${O}" stroke-width="2"/>`; }).join('')}
      <line x1="210" y1="90" x2="210" y2="58" stroke="${O}" stroke-width="4" stroke-linecap="round"/><line x1="210" y1="90" x2="232" y2="90" stroke="#e8432f" stroke-width="4" stroke-linecap="round"/><circle cx="210" cy="90" r="4" fill="${O}"/>${tx(210, 156, 'juntos de novo?', { s: 12 })}`, `Dois ônibus, um a cada ${a} e outro a cada ${b} minutos`);
  }
  function bars(vals, unit, label) {
    const mx = Math.max(...vals, 1), mn = Math.min(...vals, 0), H = 120, y0 = 20 + H * mx / (mx - mn || 1), bw = Math.min(34, 200 / vals.length - 8);
    const cols = ['#2a4dff', '#ff8a3d', '#0fa865', '#d12a6c', '#7c35f0', '#0b8a78'];
    const bs = vals.map((v, i) => { const x = 40 + i * (bw + 10), h = Math.abs(v) * H / (mx - mn || 1); return `<rect x="${x}" y="${v >= 0 ? y0 - h : y0}" width="${bw}" height="${Math.max(h, 2)}" rx="5" fill="${cols[i % cols.length]}" stroke="${O}" stroke-width="2"/>${tx(x + bw / 2, v >= 0 ? y0 - h - 5 : y0 + h + 14, String(v).replace('.', ','), { s: 12 })}`; }).join('');
    return sv(40 + vals.length * (bw + 10) + 20, 165, `<line x1="30" x2="${40 + vals.length * (bw + 10)}" y1="${y0}" y2="${y0}" stroke="currentColor" stroke-width="2.5"/>${bs}`, label || 'Gráfico de barras');
  }
  const shirt = (x, y, c) => `<path d="M${x} ${y + 8}l12-8h8q4 6 8 0h8l12 8-6 10-6-3v23h-24v-23l-6 3z" fill="${c}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const shorts = (x, y, c) => `<path d="M${x + 4} ${y}h40l4 32h-18l-6-18-6 18h-18z" fill="${c}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const shoe = (x, y, c) => `<path d="M${x} ${y + 22}v-18q10 0 14 8q16 4 26 10z" fill="${c}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x} ${y + 26}h40" stroke="${O}" stroke-width="4"/>`;
  function outfits(c, b, t) {
    const sc = ['#ff8a3d', '#2a4dff', '#0fa865', '#d12a6c', '#ffc21a', '#7c35f0'];
    const row = (n, f, y) => Array.from({ length: Math.min(n, 6) }, (_, i) => f(60 + i * 32, y, sc[i % 6])).join('');
    return sv(300, 190, `${row(c, shirt, 10)}${row(b, shorts, 70)}${row(t, shoe, 130)}${tx(28, 38, c + '×', { s: 16 })}${tx(28, 92, b + '×', { s: 16 })}${tx(28, 152, t + '×', { s: 16 })}`, `${c} camisetas, ${b} bermudas e ${t} pares de tênis`);
  }
  function farm(cab, pes) {
    const hen = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="17" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="${x + 18}" cy="${y - 14}" r="10" fill="#fff" stroke="${O}" stroke-width="2.5"/><path d="M${x + 27} ${y - 14}l8 3-8 3z" fill="#ffc21a"/><path d="M${x + 14} ${y - 24}q4-6 8 0" fill="#e8432f"/><circle cx="${x + 20}" cy="${y - 16}" r="2" fill="${O}"/><path d="M${x - 6} ${y + 16}v10M${x + 6} ${y + 16}v10" stroke="#ff8a3d" stroke-width="3"/>`;
    const bun = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="17" fill="#d9d4cc" stroke="${O}" stroke-width="2.5"/><circle cx="${x + 20}" cy="${y - 12}" r="11" fill="#d9d4cc" stroke="${O}" stroke-width="2.5"/><ellipse cx="${x + 16}" cy="${y - 34}" rx="4" ry="13" fill="#d9d4cc" stroke="${O}" stroke-width="2.5"/><ellipse cx="${x + 25}" cy="${y - 33}" rx="4" ry="13" fill="#d9d4cc" stroke="${O}" stroke-width="2.5"/><circle cx="${x + 23}" cy="${y - 13}" r="2" fill="${O}"/><path d="M${x - 14} ${y + 14}v10M${x - 4} ${y + 15}v10M${x + 6} ${y + 15}v10M${x + 16} ${y + 12}v10" stroke="${O}" stroke-width="3"/>`;
    return sv(300, 170, `<rect x="0" y="130" width="300" height="40" rx="10" fill="#bfe8c9"/>${hen(60, 104)}${bun(170, 104)}${tx(64, 160, '2 pés', { s: 12 })}${tx(170, 160, '4 pés', { s: 12 })}${pill(248, 70, cab + ' cabeças', '#fff0c2')}${pill(248, 104, pes + ' pés', '#d4f4e4')}`, `Galinhas e coelhos: ${cab} cabeças e ${pes} pés`);
  }
  function coinDie(two) {
    return sv(260, 140, two ? `${die(50, 30, 70, 3, -10)}${die(140, 40, 70, 5, 12)}${pill(130, 130, 'soma = ?', '#fff0c2')}`
      : `<circle cx="80" cy="70" r="42" fill="#ffc21a" stroke="${O}" stroke-width="3.5"/><circle cx="80" cy="70" r="32" fill="none" stroke="#c99400" stroke-width="2"/>${tx(80, 78, '1 R$', { s: 18, f: '#7a5600' })}${die(150, 34, 72, 4, 10)}${tx(130, 132, '2 × 6 = 12 resultados', { s: 12 })}`, two ? 'Dois dados' : 'Uma moeda e um dado');
  }
  function oneDie() { return sv(220, 130, `${die(40, 25, 70, 6, -8)}${die(120, 30, 64, 2, 10)}${tx(110, 125, '1, 2, 3, 4, 5 ou 6', { s: 12 })}`, 'Dados de seis faces'); }
  function tickets(N, k) {
    const cols = N > 50 ? 10 : N > 20 ? 10 : 5, rows = Math.ceil(N / cols), s = Math.min(22, 150 / rows);
    let g = ''; for (let i = 0; i < N; i++) { const x = 20 + (i % cols) * (s + 3), y = 10 + Math.floor(i / cols) * (s + 3); g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="${i < k ? '#ff5fa2' : '#eef3ff'}" stroke="${O}" stroke-width="1.5"/>`; }
    return sv(20 + cols * (s + 3) + 90, Math.max(20 + rows * (s + 3), 80), `${g}${pill(20 + cols * (s + 3) + 44, 36, k + ' de ' + N, '#ffe0ee')}`, `Rifa: ${k} números de ${N}`);
  }
  function grid(c, l, lbl) {
    const s = Math.min(24, 200 / c, 120 / l); let g = '';
    for (let i = 0; i < c; i++) for (let j = 0; j < l; j++) g += `<rect x="${30 + i * s}" y="${20 + j * s}" width="${s}" height="${s}" fill="${(i + j) % 2 ? '#dfe6ff' : '#fff0c2'}" stroke="${O}" stroke-width="1"/>`;
    return sv(60 + c * s + 40, 60 + l * s, `${g}<rect x="30" y="20" width="${c * s}" height="${l * s}" fill="none" stroke="${O}" stroke-width="3"/>${tx(30 + c * s / 2, 40 + l * s + 4, c + ' m')}${tx(30 + c * s + 22, 24 + l * s / 2, l + ' m')}`, lbl || `Piso de ${c} por ${l}`);
  }
  function cubes(a, b, c) {
    const s = Math.min(26, 150 / (a + c * .5)), dx = s * .5, dy = s * .35; let g = '';
    for (let z = 0; z < c; z++) for (let y = b - 1; y >= 0; y--) for (let x = 0; x < a; x++) {
      const X = 30 + x * s + y * dx, Y = 150 - z * s - y * dy;
      g += `<path d="M${X} ${Y}h${s}v-${s}h-${s}z" fill="#6c8cff" stroke="${O}" stroke-width="1"/><path d="M${X} ${Y - s}l${dx} -${dy}h${s}l-${dx} ${dy}z" fill="#c9d4ff" stroke="${O}" stroke-width="1"/><path d="M${X + s} ${Y}l${dx} -${dy}v-${s}l-${dx} ${dy}z" fill="#3d5ce0" stroke="${O}" stroke-width="1"/>`;
    }
    return sv(60 + a * s + b * dx + 20, 175, g + tx(30 + a * s / 2, 170, `${a} × ${b} × ${c}`), `Bloco de cubinhos ${a} por ${b} por ${c}`);
  }
  function triAng(a, b, c) {
    return sv(280, 160, `<polygon points="30,140 250,140 110,25" fill="#dfe6ff" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M62 140 A32 32 0 0 0 52 120" fill="none" stroke="#e8432f" stroke-width="3"/><path d="M222 140 A28 28 0 0 1 228 122" fill="none" stroke="#0fa865" stroke-width="3"/><path d="M98 48 A26 26 0 0 0 128 50" fill="none" stroke="#7c35f0" stroke-width="3"/>
      ${tx(78, 132, a, { f: '#e8432f' })}${tx(206, 132, b, { f: '#0fa865' })}${tx(112, 72, c, { f: '#7c35f0' })}`, `Triângulo com ângulos ${a}, ${b} e ${c}`);
  }
  function triSides(a, b, c) {
    return sv(260, 160, `<polygon points="30,140 230,140 100,30" fill="#fff0c2" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${pill(130, 158, a + ' cm', '#dfe6ff')}${pill(48, 82, b + ' cm', '#d4f4e4')}${pill(190, 82, c + ' cm', '#ffe0ee')}`, `Triângulo de lados ${a}, ${b} e ${c} cm`);
  }
  function trap(B, b, h) {
    return sv(260, 160, `<polygon points="30,130 230,130 180,40 80,40" fill="#d4f4e4" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><line x1="100" y1="40" x2="100" y2="130" stroke="currentColor" stroke-dasharray="5 4" stroke-width="2"/>${pill(130, 152, B + ' m', '#fff0c2')}${pill(130, 32, b + ' m', '#fff0c2')}${pill(122, 90, h + ' m', '#dfe6ff')}`, `Trapézio de bases ${B} e ${b} e altura ${h}`);
  }
  function kite(D, d) {
    return sv(240, 190, `<polygon points="120,10 180,80 120,170 60,80" fill="#ff8fab" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><line x1="120" y1="10" x2="120" y2="170" stroke="${O}" stroke-width="2" stroke-dasharray="5 4"/><line x1="60" y1="80" x2="180" y2="80" stroke="${O}" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M120 170q-10 10 0 18q10 6 0 14" stroke="#2a4dff" stroke-width="3" fill="none"/>${pill(152, 132, D + ' cm', '#fff0c2')}${pill(90, 72, d + ' cm', '#dfe6ff')}`, `Pipa em forma de losango com diagonais ${D} e ${d} cm`);
  }
  function tiles() { // (x+2)^2 com peças de álgebra
    const s = 60, u = 20;
    return sv(260, 150, `<rect x="20" y="20" width="${s}" height="${s}" fill="#2a4dff" stroke="${O}" stroke-width="2.5"/>${tx(50, 55, 'x²', { f: '#fff', s: 16 })}
      <rect x="${20 + s}" y="20" width="${u}" height="${s}" fill="#0fa865" stroke="${O}" stroke-width="2"/><rect x="${20 + s + u}" y="20" width="${u}" height="${s}" fill="#0fa865" stroke="${O}" stroke-width="2"/>
      <rect x="20" y="${20 + s}" width="${s}" height="${u}" fill="#0fa865" stroke="${O}" stroke-width="2"/><rect x="20" y="${20 + s + u}" width="${s}" height="${u}" fill="#0fa865" stroke="${O}" stroke-width="2"/>
      ${[0, 1].map(i => [0, 1].map(j => `<rect x="${20 + s + i * u}" y="${20 + s + j * u}" width="${u}" height="${u}" fill="#ffc21a" stroke="${O}" stroke-width="2"/>`).join('')).join('')}
      ${tx(185, 60, '(x + 2)²', { s: 16 })}${tx(185, 88, '= x² + 4x + 4', { s: 13 })}`, 'Peças de álgebra mostrando (x+2) ao quadrado');
  }
  function bisector() {
    return sv(260, 150, `<path d="M30 130 L240 130 M30 130 L200 20" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M30 130 L235 70" stroke="#ff8a3d" stroke-width="3.5" stroke-dasharray="7 5"/>
      <path d="M90 130 A60 60 0 0 0 86 108" fill="none" stroke="#2a4dff" stroke-width="3"/><path d="M84 100 A60 60 0 0 0 78 92" fill="none" stroke="#0fa865" stroke-width="3"/>${tx(110, 122, 'α', { f: '#2a4dff' })}${tx(98, 92, 'α', { f: '#0fa865' })}${pill(206, 60, 'bissetriz', '#ffd6a8')}`, 'Bissetriz dividindo um ângulo em duas partes iguais');
  }
  function stickers(k) {
    return sv(260, 130, `${[0, 1, 2, 3].map(i => `<rect x="${20 + i * 28}" y="${30 + (i % 2) * 8}" width="40" height="52" rx="6" fill="${['#ffc21a', '#2a4dff', '#0fa865', '#ff5fa2'][i]}" stroke="${O}" stroke-width="2.5" transform="rotate(${-8 + i * 5} ${40 + i * 28} 56)"/><circle cx="${40 + i * 28}" cy="${52 + (i % 2) * 8}" r="9" fill="#fff" opacity=".7"/>`).join('')}${tx(80, 112, 'Pedro', { s: 13 })}${pill(200, 60, '+' + k + ' para João', '#fff0c2')}`, 'Figurinhas de Pedro e João');
  }
  function powers() { return sv(280, 180, cubes(2, 2, 2).replace(/^<svg[^>]*>|<\/svg>$/g, '') + pill(210, 60, '8 = 2³', '#dfe6ff') + pill(210, 100, '∛8 = 2', '#fff0c2'), 'Cubo de 8 cubinhos: 2 ao cubo'); }

  const UART = {
    'Números': sv(64, 64, `<rect x="6" y="30" width="22" height="22" rx="5" fill="#ff8a3d" stroke="${O}" stroke-width="2"/><rect x="30" y="30" width="22" height="22" rx="5" fill="#ffc21a" stroke="${O}" stroke-width="2"/><rect x="18" y="8" width="22" height="22" rx="5" fill="#fff" stroke="${O}" stroke-width="2"/>${tx(17, 46, '1', { f: O })}${tx(41, 46, '2', { f: O })}${tx(29, 24, '3', { f: O })}`, '', 'uart'),
    'Álgebra': sv(64, 64, `<line x1="32" y1="12" x2="32" y2="54" stroke="${O}" stroke-width="3"/><line x1="8" y1="16" x2="56" y2="16" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M2 34h22q-11 8-22 0zM40 34h22q-11 8-22 0z" fill="#ffc21a" stroke="${O}" stroke-width="2"/><rect x="6" y="20" width="13" height="13" rx="2" fill="#7c35f0" stroke="${O}" stroke-width="1.5"/>${tx(12.5, 31, 'x', { s: 10, f: '#fff' })}<circle cx="51" cy="27" r="6" fill="#ff8a3d" stroke="${O}" stroke-width="1.5"/><path d="M22 58h20" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`, '', 'uart'),
    'Geometria': sv(64, 64, `<polygon points="6,56 30,56 18,34" fill="#0fa865" stroke="${O}" stroke-width="2"/><rect x="34" y="34" width="22" height="22" rx="3" fill="#ffc21a" stroke="${O}" stroke-width="2"/><circle cx="28" cy="18" r="12" fill="#ff5fa2" stroke="${O}" stroke-width="2"/>`, '', 'uart'),
    'Grandezas e Medidas': sv(64, 64, `<rect x="4" y="38" width="56" height="16" rx="3" fill="#ffc21a" stroke="${O}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${10 + i * 8}" y1="38" x2="${10 + i * 8}" y2="${i % 2 ? 44 : 48}" stroke="${O}" stroke-width="1.5"/>`).join('')}<path d="M18 30V12l12-6 14 6v18l-14 6z" fill="#6cc7ff" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M18 12l12 6 14-6M30 18v18" stroke="${O}" stroke-width="1.5"/>`, '', 'uart'),
    'Probabilidade e Estatística': sv(64, 64, `${die(4, 22, 30, 5, -10)}${die(30, 8, 28, 3, 12)}<rect x="40" y="44" width="6" height="14" fill="#0fa865"/><rect x="48" y="38" width="6" height="20" fill="#2a4dff"/><rect x="56" y="48" width="6" height="10" fill="#ff8a3d"/>`, '', 'uart')
  };

  const SCENE = {
    EF06MA05: () => buses(6, 8), EF06MA14: () => balance(3, 12), EF06MA19: () => triSides(5, 5, 5), EF06MA24: () => cubes(4, 2, 3),
    EF06MA30: () => urn([[3, COL.azul], [2, COL.amarela]], 'Urna com 3 bolas azuis e 2 amarelas'), EF07MA04: () => thermo(-5, 8), EF07MA18: () => balance(3, 21, 'x'),
    EF07MA24: () => triAng('50°', '60°', '70°'), EF07MA32: () => grid(8, 4, 'Terreno quadriculado'), EF07MA35: () => bars([6, 8, 7, 9], '', 'Notas: 6, 8, 7 e 9'),
    EF08MA04: () => tag(200, 15, 'tênis'), EF08MA08: () => farm(20, 56), EF08MA17: () => bisector(), EF08MA19: () => pizza(5, false), EF08MA22: () => coinDie(false),
    EF09MA03: () => powers(), EF09MA09: () => tiles(), EF09MA14: () => ladder(5, 3), EF09MA19: () => box3d(40, 20, 30, true), EF09MA20: () => urn([[3, COL.vermelha], [2, COL.azul]], 'Urna com 3 bolas vermelhas e 2 azuis')
  };
  const strip = s => String(s).replace(/<[^>]*>/g, ' ');
  function forQ(code, q) {
    const e = q ? strip(q.e) : '', n = re => { const m = re.exec(e); return m ? m.slice(1).map(Number) : null; }; let v;
    if (q) {
      if ((v = n(/marcava\s*\\\(-(\d+)\^\\circ.*?subiu (\d+) °C/))) return thermo(-v[0], -v[0] + v[1]);
      if ((v = n(/tem (\d+) bolas vermelhas, (\d+) azuis e (\d+) verdes/))) return urn([[v[0], COL.vermelha], [v[1], COL.azul], [v[2], COL.verde]]);
      if ((v = n(/tem (\d+) bolas vermelhas e (\d+) azuis/))) return urn([[v[0], COL.vermelha], [v[1], COL.azul]]);
      if (/rifa com/.test(e) && (v = n(/rifa com (\d+) números, Bia comprou (\d+)/))) return tickets(v[0], v[1]);
      if (/moeda e um dado/.test(e)) return coinDie(false);
      if (/dois dados/.test(e)) return coinDie(true);
      if (/um dado comum de 6 faces/.test(e)) return oneDie();
      if ((v = n(/custa R\$ (\d+)\. Na promoção, tem (\d+)% de desconto/))) return tag(v[0], v[1], 'fone de ouvido');
      if ((v = n(/pizza circular tem raio de (\d+)/))) return pizza(v[0], false);
      if ((v = n(/pizza circular tem diâmetro de (\d+)/))) return pizza(v[0] / 2, true);
      if ((v = n(/bases de (\d+) m e (\d+) m e altura de (\d+) m/))) return trap(v[0], v[1], v[2]);
      if ((v = n(/diagonais de (\d+) cm e (\d+) cm/))) return kite(v[0], v[1]);
      if ((v = n(/escada de (\d+) m .*?a (\d+) m do muro/))) return ladder(v[0], v[1]);
      if ((v = n(/aquário .*?com (\d+) cm de comprimento, (\d+) cm de largura e (\d+) cm de altura/))) return box3d(v[0], v[1], v[2], true);
      if ((v = n(/lata cilíndrica tem raio (\d+) cm e altura (\d+) cm/))) return can(v[0], v[1]);
      if ((v = n(/Lara tem (\d+) camisetas, (\d+) bermudas e (\d+) pares/))) return outfits(v[0], v[1], v[2]);
      if ((v = n(/total de (\d+) cabeças e (\d+) pés/))) return farm(v[0], v[1]);
      if ((v = n(/a cada (\d+) minutos e o outro a cada (\d+) minutos/))) return buses(v[0], v[1]);
      if ((v = n(/há (\d+) pacotes iguais de um lado e (\d+) kg/))) return balance(v[0], v[1]);
      if ((v = n(/sala retangular mede (\d+) m de comprimento por (\d+) m/))) return grid(v[0], v[1], 'Piso da sala');
      if ((v = n(/espaço para (\d+) cubinhos no comprimento, (\d+) na largura e (\d+) camadas/))) return cubes(v[0], v[1], v[2]);
      if ((v = n(/ângulos internos medem (\d+)° e (\d+)°/))) return triAng(v[0] + '°', v[1] + '°', '?');
      if ((v = n(/ângulos de um triângulo medem (\d+)° e (\d+)°/))) return triAng(v[0] + '°', v[1] + '°', '?');
      if ((v = n(/lados medindo (\d+) cm, (\d+) cm, (\d+) cm/))) return triSides(v[0], v[1], v[2]);
      if (/figurinhas/.test(e) && (v = n(/João tem (\d+) figurinhas a mais/))) return stickers(v[0]);
      if ((v = /provas foram ([\d, ]+)\. Qual/.exec(e))) return bars(v[1].split(',').map(x => +x.trim()).filter(x => !isNaN(x)), '', 'Notas de Luana');
      if ((v = /6 dias foram: ([-\d; ]+)\. Qual/.exec(e))) return bars(v[1].split(';').map(x => +x.trim()).filter(x => !isNaN(x)), '°', 'Temperaturas mínimas');
    }
    return SCENE[code] ? SCENE[code]() : '';
  }
  return { mascot, forQ, scene: c => (SCENE[c] ? SCENE[c]() : ''), UART };
})();
window.ILL = ILL;
