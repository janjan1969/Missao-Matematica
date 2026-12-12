/* ===== Missão Matemática · aplicativo (login Google + Supabase) ===== */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const C = window.CONFIG || {};
const IL = window.ILL || { mascot: () => '', forQ: () => '', scene: () => '', UART: {} };
const reduceMo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const LEVELS = ['Aprendiz', 'Explorador', 'Calculista', 'Estrategista', 'Mestre', 'Lenda'];
const PER = 250;
const UC = { 'Números': '#d9481f', 'Álgebra': '#7c35f0', 'Geometria': '#0b8a78', 'Grandezas e Medidas': '#1a6fd6', 'Probabilidade e Estatística': '#d12a6c' };
const UI = { 'Números': '\\div\\;\\%', 'Álgebra': 'x^2', 'Geometria': '\\triangle', 'Grandezas e Medidas': '\\text{m}^3', 'Probabilidade e Estatística': '\\tfrac{1}{6}' };
const NIV = { facil: 'fácil', medio: 'médio', dificil: 'difícil' };
const NIVR = { 'fácil': 'facil', 'médio': 'medio', 'difícil': 'dificil' };

let sb = null, user = null, perfil = null, turma = null, stats = {}, ano = 6, code = 'EF06MA05', S = null, fFlip = false;

/* ---------- utilidades ---------- */
const sk = c => SK.find(s => s.c === c);
const kx = (s, d) => { try { return katex.renderToString(s, { throwOnError: false, displayMode: !!d }); } catch (e) { return ''; } };
function math(el) { if (window.renderMathInElement) try { renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); } catch (e) {} }
function rich(el, s, trusted) { if (trusted) el.innerHTML = s; else el.textContent = s; math(el); }
const lvl = xp => Math.floor(xp / PER) + 1;
const lvName = l => LEVELS[Math.min(l - 1, LEVELS.length - 1)];
const pctOf = c => { const s = stats[c]; return s && s.t ? Math.round(s.a / s.t * 100) : 0; };
function parseAns(s) {
  s = String(s).replace(/\s/g, '').replace(/[^0-9,.\-\/]/g, '');
  if (s.includes('/')) { const [a, b] = s.split('/').map(parseAns); return b ? a / b : NaN; }
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  return s === '' || s === '-' ? NaN : Number(s);
}
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
function screen(v) {
  ['telaLogin', 'telaAno', 'telaApp', 'telaProf'].forEach(id => $(id).classList.toggle('hidden', id !== v));
  window.scrollTo(0, 0);
}
function view(v) { // dentro de telaApp
  $('home').classList.toggle('hidden', v !== 'home');
  $('progSec').classList.toggle('hidden', v === 'quiz');
  $('quiz').classList.toggle('hidden', v !== 'quiz');
  $('res').classList.toggle('hidden', v !== 'res');
  window.scrollTo(0, 0);
}

/* ---------- fórmulas flutuantes e mascote ---------- */
function floaters(id) {
  const F = ['a^2+b^2=c^2', '\\pi r^2', 'x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}', '\\frac{3}{4}', '180^\\circ', 'P=\\frac{3}{5}', '\\sqrt{2}', '2^{10}=1024', '\\bar{x}', 'ax+b=c', 'V=\\pi r^2 h', '\\frac{a}{b}=\\frac{c}{d}', '(a+b)^2', '\\%', '\\triangle ABC', '\\infty', '7\\times 8=56', '\\text{mmc}(6,8)=24', '8^{\\frac{2}{3}}=4', '-3+5=2'];
  $(id).innerHTML = F.map((f, i) => `<span style="left:${(i * 37 + 3) % 94}%;top:${(i * 53 + 7) % 90}%;--s:${15 + (i * 7) % 20}px;--d:${9 + (i % 5) * 3}s;--dx:${(i % 2 ? 1 : -1) * (20 + (i % 4) * 12)}px;--dy:${(i % 3 - 1) * 26}px;--r0:${(i % 5 - 2) * 6}deg;--r1:${(i % 3 - 1) * 10}deg">${kx(f)}</span>`).join('');
}

/* ---------- confete ---------- */
const cv = document.createElement('canvas'); cv.className = 'confetti'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
const cx = cv.getContext('2d'); let parts = [], raf = 0;
function confetti(x, y, n) {
  if (reduceMo) return;
  const dpr = devicePixelRatio || 1; cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ['#ffc21a', '#2a4dff', '#0fa865', '#e8432f', '#7c35f0', '#d12a6c'], sym = ['+', '−', '×', '÷', '=', 'π', '√', '%', 'Σ', '²'];
  for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 7; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, life: 70 + Math.random() * 40, c: cols[i % cols.length], s: sym[i % sym.length], r: Math.random() * 6, vr: (Math.random() - .5) * .3, size: 12 + Math.random() * 12, t: Math.random() < .55 }); }
  if (!raf) raf = requestAnimationFrame(tickC);
}
function tickC() {
  cx.clearRect(0, 0, innerWidth, innerHeight); parts = parts.filter(p => p.life-- > 0);
  for (const p of parts) { p.vy += .18; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; cx.save(); cx.globalAlpha = Math.min(1, p.life / 30); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; if (p.t) { cx.font = `800 ${p.size}px Nunito, sans-serif`; cx.textAlign = 'center'; cx.fillText(p.s, 0, 0); } else cx.fillRect(-p.size / 4, -p.size / 2, p.size / 2, p.size); cx.restore(); }
  raf = parts.length ? requestAnimationFrame(tickC) : 0;
}
const burst = (el, n) => { const r = el.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2, n); };

/* =====================================================================
   LOGIN
   ===================================================================== */
function showLogin(msg) {
  screen('telaLogin'); $('hdUser').classList.add('hidden');
  $('loginMsg').textContent = msg || '';
  $('loginNote').textContent = C.DOMINIO_ESCOLA ? `Use o seu e-mail @${C.DOMINIO_ESCOLA}. Contas pessoais não entram.` : '';
}
$('bLogin').onclick = async () => {
  if (!sb) return;
  $('bLogin').disabled = true; $('loginMsg').textContent = 'Abrindo o Google…';
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { hd: C.DOMINIO_ESCOLA || '', prompt: 'select_account' } } });
  if (error) { $('bLogin').disabled = false; $('loginMsg').textContent = 'Não foi possível abrir o login: ' + error.message; }
};
$('hOut').onclick = async () => { await sb.auth.signOut(); location.replace(location.origin + location.pathname); };

async function boot() {
  floaters('floaters'); floaters('floaters2');
  $('loginMasc').innerHTML = IL.mascot('oi'); $('heroMasc').innerHTML = IL.mascot('oi');
  if (!window.supabase || !C.SUPABASE_URL || /SEU-PROJETO/.test(C.SUPABASE_URL) || /COLE-AQUI/.test(C.SUPABASE_ANON_KEY || '')) {
    showLogin('Configuração pendente: preencha o arquivo config.js (veja o PASSO-A-PASSO).'); $('bLogin').disabled = true; return;
  }
  sb = supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
  const qp = new URLSearchParams(location.search), hp = new URLSearchParams(location.hash.slice(1));
  const err = qp.get('error_description') || hp.get('error_description');
  if (err) {
    history.replaceState(null, '', location.pathname);
    return showLogin(/DOMINIO|Database error|saving new user/i.test(err) ? `Esse e-mail não é da escola. Entre com a conta @${C.DOMINIO_ESCOLA}.` : 'Não foi possível entrar: ' + err);
  }
  const { data: { session } } = await sb.auth.getSession();
  if (qp.has('code')) history.replaceState(null, '', location.pathname);
  if (!session) return showLogin();
  user = session.user;
  await carregarPerfil();
}

async function carregarPerfil() {
  const { data, error } = await sb.from('perfis').select('*').eq('user_id', user.id).maybeSingle();
  if (error || !data) { await sb.auth.signOut(); return showLogin(`Seu acesso não foi liberado. Entre com o e-mail @${C.DOMINIO_ESCOLA}.`); }
  perfil = data;
  $('hdUser').classList.remove('hidden');
  $('hName').textContent = (perfil.nome || '').split(' ')[0];
  renderHead();
  if (perfil.papel === 'professor') { $('hProf').classList.remove('hidden'); }
  if (perfil.papel !== 'professor' && !perfil.ano) return pedirAno();
  ano = perfil.ano || 6; code = SK.find(s => s.a === ano).c;
  try { const { data: t } = await sb.rpc('minha_turma'); turma = (t && t[0]) || null; } catch (e) { turma = null; }
  await carregarStats();
  $('hello').textContent = `Olá, ${(perfil.nome || 'aluno').split(' ')[0]}!${turma ? ' Turma ' + turma.nome + '.' : ''} Cada missão tem 10 questões, com resolução passo a passo e XP no final.`;
  screen('telaApp'); view('home');
  renderYears(); renderUnits(); renderSkill(); renderProgress();
  if (perfil.papel === 'professor' && !perfil.ano) abrirProf();
}
function pedirAno() {
  screen('telaAno');
  $('anoPick').innerHTML = [6, 7, 8, 9].map(a => `<button data-a="${a}" aria-pressed="false">${a}º ano</button>`).join('');
}
$('anoPick').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  const a = +b.dataset.a; b.disabled = true;
  const { error } = await sb.from('perfis').update({ ano: a }).eq('user_id', user.id);
  if (error) { b.disabled = false; return; }
  await carregarPerfil();
});

async function carregarStats() {
  stats = {};
  const { data } = await sb.from('tentativas').select('codigo_bncc,acertou,resposta_dada').eq('user_id', user.id).limit(10000);
  (data || []).forEach(t => { if (t.resposta_dada === 'BONUS') return; const s = stats[t.codigo_bncc] || (stats[t.codigo_bncc] = { a: 0, t: 0 }); s.t++; if (t.acertou) s.a++; });
}

/* =====================================================================
   HOME DO ALUNO
   ===================================================================== */
function renderHead() {
  const xp = perfil ? perfil.xp : 0, l = lvl(xp);
  $('lvName').textContent = `Nível ${l} · ${lvName(l)}`;
  $('lvBar').style.width = ((xp % PER) / PER * 100) + '%';
  $('xpTotal').textContent = xp + ' XP';
}
function renderYears() { $('years').innerHTML = [6, 7, 8, 9].map(a => `<button aria-pressed="${a === ano}" data-a="${a}">${a}º ano</button>`).join(''); }
function renderUnits() {
  $('units').innerHTML = SK.filter(s => s.a === ano).map(s => `<button class="unit" style="--c:${UC[s.u]}" aria-pressed="${s.c === code}" data-c="${s.c}"><span class="ic" aria-hidden="true">${kx(UI[s.u])}</span><span class="uart-w" aria-hidden="true">${IL.UART[s.u] || ''}</span><span class="un">${s.u}</span><span class="cd">${s.c}</span><span class="tt">${s.t}</span><span class="pc" title="${pctOf(s.c)}% de acertos"><i style="width:${pctOf(s.c)}%"></i></span></button>`).join('');
}
function renderFormulaCard() {
  const s = sk(code), el = $('skFm');
  if (!fFlip) el.innerHTML = kx(s.f, true);
  else { el.innerHTML = '<div>' + s.ex.q + '</div><ol>' + s.ex.s.map(x => '<li>' + x + '</li>').join('') + '</ol>'; math(el); }
  $('skFt').textContent = fFlip ? 'Exemplo resolvido' : 'Fórmula-chave';
  $('skFh').textContent = fFlip ? 'Toque para voltar à fórmula ↺' : 'Toque para ver um exemplo resolvido ↻';
}
function renderSkill() {
  const s = sk(code);
  document.documentElement.style.setProperty('--uc', UC[s.u]);
  $('skCode').textContent = s.c; $('skUnit').textContent = `${s.a}º ano · ${s.u}`;
  $('skTitle').textContent = s.t; $('skDesc').textContent = s.d;
  fFlip = false; renderFormulaCard(); $('skArt').innerHTML = IL.scene(s.c);
  $('bankNote').textContent = 'Questões do professor primeiro; o resto vem dos geradores, sempre com números novos.';
}
function selectSkill(c) { code = c; ano = sk(c).a; renderYears(); renderUnits(); renderSkill(); }
$('years').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ano = +b.dataset.a; code = SK.find(s => s.a === ano).c; renderYears(); renderUnits(); renderSkill(); });
$('units').addEventListener('click', e => { const b = e.target.closest('button'); if (b) selectSkill(b.dataset.c); });
$('skF').onclick = () => { fFlip = !fFlip; renderFormulaCard(); const f = $('skF'); f.classList.remove('anim'); void f.offsetWidth; f.classList.add('anim'); };
$('skF').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('skF').click(); } };

function renderProgress() {
  $('pgrid').innerHTML = [6, 7, 8, 9].map(a => `<div class="pyear"><h3>${a}º ano</h3>${SK.filter(s => s.a === a).map(s => { const st = stats[s.c]; return `<button class="prow" data-c="${s.c}" title="${s.t}"><span>${s.c}</span><span class="b"><i style="width:${pctOf(s.c)}%;background:${UC[s.u]}"></i></span><span class="v">${st ? pctOf(s.c) + '%' : '—'}</span></button>`; }).join('')}</div>`).join('');
  const tot = Object.values(stats).reduce((x, s) => ({ a: x.a + s.a, t: x.t + s.t }), { a: 0, t: 0 });
  $('progNote').textContent = tot.t ? `${tot.t} questões respondidas · ${Math.round(tot.a / tot.t * 100)}% de acertos no geral. Toque em uma linha para abrir a missão.` : 'Percentual de acertos em cada habilidade da BNCC. Toque em uma linha para abrir a missão.';
}
$('pgrid').addEventListener('click', e => { const b = e.target.closest('.prow'); if (!b) return; selectSkill(b.dataset.c); view('home'); });

/* ---------- conceito ---------- */
async function openConcept() {
  const s = sk(code);
  $('dCode').textContent = `${s.c} · ${s.a}º ano · ${s.u}`; $('dTitle').textContent = s.t;
  rich($('dTh'), s.th, true);
  $('dVis').innerHTML = s.v ? VIS[s.v] : IL.scene(s.c);
  rich($('dF'), '\\[' + s.f + '\\]', true);
  rich($('dExQ'), s.ex.q, true);
  $('dExS').innerHTML = s.ex.s.map(x => `<li>${x}</li>`).join(''); math($('dExS'));
  $('dExS').classList.add('hidden'); $('dExB').textContent = 'Mostrar resolução';
  $('dTips').innerHTML = s.tips.map(x => `<li>${x}</li>`).join(''); math($('dTips'));
  const ex = $('dExtra'); ex.innerHTML = '';
  $('ov').classList.remove('hidden'); $('dClose').focus();
  try {
    const { data } = await sb.from('conceitos').select('titulo,explicacao_teorica,exemplo_resolvido').eq('codigo_bncc', s.c).order('criado_em', { ascending: false }).limit(3);
    (data || []).forEach(c => {
      const box = document.createElement('div'); box.className = 'aiC';
      const h = document.createElement('h4'); h.textContent = 'Do seu professor: ' + (c.titulo || ''); h.style.margin = '0 0 6px';
      const p = document.createElement('div'); p.textContent = [c.explicacao_teorica, c.exemplo_resolvido ? 'Exemplo: ' + c.exemplo_resolvido : ''].filter(Boolean).join('\n\n');
      box.append(h, p); ex.append(box); math(box);
    });
  } catch (e) {}
}
function closeOv() { $('ov').classList.add('hidden'); }
$('bConcept').onclick = openConcept; $('qConcept').onclick = openConcept; $('dClose').onclick = closeOv;
$('ov').addEventListener('click', e => { if (e.target === $('ov')) closeOv(); });
$('dExB').onclick = () => { const h = $('dExS').classList.toggle('hidden'); $('dExB').textContent = h ? 'Mostrar resolução' : 'Esconder resolução'; };

/* =====================================================================
   MISSÃO (10 questões)
   ===================================================================== */
async function start() {
  $('bStart').disabled = true; $('rAgain').disabled = true;
  const s = sk(code); let banco = [];
  try { const { data } = await sb.rpc('proxima_lista', { p_codigo: code, p_qtd: 10 }); banco = data || []; } catch (e) {}
  const list = banco.map(b => ({ id: b.id, e: b.enunciado, t: b.tipo === 'multipla' ? 'mc' : 'num', o: b.alternativas, d: NIV[b.nivel] || 'médio', src: 'banco', s: [] }));
  const used = new Set(list.map(q => q.e)); let tries = 0;
  while (list.length < 10 && tries++ < 400) { const q = gerarQuestao(code); if (used.has(q.e)) continue; used.add(q.e); q.src = 'gerador'; list.push(q); }
  const ord = { 'fácil': 0, 'médio': 1, 'difícil': 2 };
  list.sort((a, b) => (ord[a.d] ?? 1) - (ord[b.d] ?? 1));
  S = { c: code, list, i: 0, res: [], xp: 0, streak: 0, best: 0, sessao: uuid(), xp0: perfil.xp };
  $('qCode').textContent = s.c; $('qTitle').textContent = s.t;
  $('segs').innerHTML = list.map(() => '<i></i>').join('');
  $('bStart').disabled = false; $('rAgain').disabled = false;
  view('quiz'); showQ();
}
function streakChip() { const st = $('qStreak'); st.hidden = !S || S.streak < 2; if (S) st.textContent = '🔥 ' + S.streak + ' seguidas'; }
function showQ() {
  const q = S.list[S.i], trusted = q.src === 'gerador';
  [...$('segs').children].forEach((el, k) => { if (k === S.i) el.className = 'cur'; });
  $('qCount').textContent = `Questão ${S.i + 1} de ${S.list.length}`;
  $('qXp').textContent = S.xp; $('qPop').textContent = ''; $('qErr').textContent = '';
  $('qDiff').textContent = q.d + (q.src === 'banco' ? ' · do professor' : '');
  rich($('qE'), q.e, trusted);
  $('qFig').innerHTML = q.fig || IL.forQ(S.c, trusted ? q : null);
  $('qWm').innerHTML = kx(sk(S.c).f, true); $('qCard').classList.remove('shake'); streakChip();
  $('fb').classList.add('hidden');
  const opts = $('qOpts'); opts.innerHTML = '';
  if (q.t === 'mc') {
    $('qNum').classList.add('hidden'); opts.classList.remove('hidden');
    (q.o || []).forEach((o, k) => {
      const b = document.createElement('button'); b.className = 'opt'; b.type = 'button'; b.dataset.k = k;
      const kk = document.createElement('span'); kk.className = 'k'; kk.textContent = 'ABCD'[k];
      const t = document.createElement('span'); rich(t, o, trusted);
      b.append(kk, t); b.onclick = () => answer(o, b); opts.append(b);
    });
    if (opts.firstChild) opts.firstChild.focus({ preventScroll: true });
  } else {
    opts.classList.add('hidden'); $('qNum').classList.remove('hidden');
    const i = $('qIn'); i.value = ''; i.className = ''; i.disabled = false; $('qNum').querySelector('button').disabled = false;
    i.focus({ preventScroll: true });
  }
}
$('qNum').addEventListener('submit', e => {
  e.preventDefault(); const v = $('qIn').value.trim();
  if (!v || !Number.isFinite(parseAns(v))) { $('qErr').textContent = 'Digite um número, por exemplo 12 ou 3,5.'; $('qIn').focus(); return; }
  answer(v, $('qIn'));
});
$('qIn').addEventListener('input', () => { $('qErr').textContent = ''; });
function lockInputs(on) {
  [...$('qOpts').children].forEach(b => { b.disabled = on; });
  $('qIn').disabled = on; $('qNum').querySelector('button').disabled = on;
}
async function answer(given, el) {
  const q = S.list[S.i];
  if (S.busy || S.res.length > S.i) return;
  S.busy = true; lockInputs(true);
  let ok, correta, steps = q.s || [], gain = 0, trusted = q.src === 'gerador';
  if (q.src === 'banco') {
    const { data, error } = await sb.rpc('corrigir', { p_questao: q.id, p_resposta: String(given), p_sessao: S.sessao, p_sequencia: S.streak });
    if (error || !data) { S.busy = false; lockInputs(false); $('qErr').textContent = 'Sem conexão com o servidor. Confira a internet e toque de novo.'; return; }
    ok = !!data.acertou; correta = data.tipo === 'multipla' ? data.resposta_correta : nf(Number(data.resposta_correta)); steps = Array.isArray(data.resolucao) ? data.resolucao.map(String) : []; gain = data.xp || 0;
  } else {
    ok = q.t === 'mc' ? given === q.r : Math.abs(parseAns(given) - q.r) <= (q.tol || 0.011);
    correta = q.t === 'mc' ? q.r : nf(q.r);
    try { const { data } = await sb.rpc('registrar_treino', { p_codigo: S.c, p_acertou: ok, p_sessao: S.sessao, p_sequencia: S.streak }); gain = data || 0; } catch (e) { gain = 0; }
  }
  S.busy = false;
  if (q.t === 'mc') { [...$('qOpts').children].forEach(b => { b.disabled = true; if ((q.o || [])[b.dataset.k] === correta) b.classList.add('ok'); }); if (!ok) el.classList.add('no'); }
  else { el.classList.add(ok ? 'ok' : 'no'); }
  if (ok) { S.streak++; S.best = Math.max(S.best, S.streak); } else S.streak = 0;
  S.xp += gain;
  S.res.push({ q, ok, given, correta, trusted });
  $('segs').children[S.i].className = ok ? 'ok' : 'no';
  if (ok) burst(el, 36); else { const qc = $('qCard'); qc.classList.remove('shake'); void qc.offsetWidth; qc.classList.add('shake'); }
  streakChip();
  $('qXp').textContent = S.xp;
  if (gain) { const p = $('qPop'); p.className = 'pop'; p.textContent = `+${gain}`; }
  const fb = $('fb'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
  $('fbM').innerHTML = IL.mascot(ok ? (S.streak >= 3 ? 'feliz' : 'oi') : 'pensa');
  $('fbT').textContent = ok ? (S.streak >= 3 ? `Mandou bem! ${S.streak} seguidas` : 'Correto!') : 'Quase lá — veja como resolver';
  const a = $('fbA'); a.textContent = '';
  if (!ok) { const lab = document.createElement('span'); lab.textContent = 'Resposta correta: '; const v = document.createElement('span'); rich(v, correta, trusted); a.append(lab, v); }
  const ol = $('fbS'); ol.innerHTML = '';
  steps.forEach(st => { const li = document.createElement('li'); rich(li, st, trusted); ol.append(li); });
  $('bNext').textContent = S.i === S.list.length - 1 ? 'Ver resultado' : 'Próxima questão';
  fb.classList.remove('hidden'); $('bNext').focus({ preventScroll: true });
  fb.scrollIntoView({ behavior: reduceMo ? 'auto' : 'smooth', block: 'nearest' });
}
$('bNext').onclick = () => { if (S.i < S.list.length - 1) { S.i++; showQ(); } else finish(); };
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('ov').classList.contains('hidden')) closeOv(); return; }
  if ($('quiz').classList.contains('hidden') || !$('ov').classList.contains('hidden') || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  const k = '1234'.indexOf(e.key) >= 0 ? +e.key - 1 : 'abcd'.indexOf(e.key.toLowerCase());
  if (k >= 0 && S && S.res.length === S.i) { const b = $('qOpts').children[k]; if (b && !b.disabled) b.click(); }
});
$('qExit').onclick = () => { S = null; view('home'); };

async function finish() {
  const ac = S.res.filter(r => r.ok).length, n = S.res.length;
  if (ac === n && n === 10) { try { const { data } = await sb.rpc('bonus_gabarito', { p_sessao: S.sessao }); S.xp += data || 0; } catch (e) {} }
  try { const { data } = await sb.from('perfis').select('xp').eq('user_id', user.id).single(); if (data) perfil.xp = data.xp; } catch (e) {}
  S.res.forEach(r => { const s = stats[S.c] || (stats[S.c] = { a: 0, t: 0 }); s.t++; if (r.ok) s.a++; });
  renderHead(); renderUnits(); renderProgress();
  const s = sk(S.c);
  $('rCode').textContent = s.c;
  $('rTitle').textContent = ac === n ? 'Gabaritou a missão!' : ac >= 7 ? 'Missão cumprida!' : ac >= 5 ? 'Boa! Dá para subir mais' : 'Bora treinar mais uma?';
  $('rMsg').textContent = ac === n ? 'Bônus de 30 XP por acertar todas.' : ac >= 7 ? 'Você domina bem esta habilidade.' : 'Revise o conceito e as resoluções abaixo e tente uma nova lista.';
  $('ringTxt').textContent = `${ac}/${n}`;
  $('rM').innerHTML = IL.mascot(ac >= 7 ? 'feliz' : ac >= 5 ? 'oi' : 'pensa');
  $('ringArc').style.stroke = ac >= 7 ? 'var(--ok)' : ac >= 5 ? 'var(--sun)' : 'var(--bad)';
  $('ringArc').setAttribute('stroke-dashoffset', 515.2);
  $('rXp').textContent = '+' + S.xp; $('rStreak').textContent = S.best;
  const l0 = lvl(S.xp0), l1 = lvl(perfil.xp);
  $('rLvl').textContent = l1; $('rLvlN').textContent = l1 > l0 ? `subiu de nível! ${lvName(l1)}` : `nível · ${lvName(l1)}`;
  const rv = $('rReview'); rv.innerHTML = '';
  const wrong = S.res.filter(r => !r.ok);
  if (wrong.length) {
    const h = document.createElement('h3'); h.textContent = 'Para revisar'; rv.append(h);
    wrong.forEach(r => {
      const d = document.createElement('div'); d.className = 'rv';
      const e = document.createElement('div'); rich(e, r.q.e, r.trusted);
      const c = document.createElement('div'); c.className = 'r'; const lab = document.createElement('span'); lab.textContent = 'Resposta: '; const v = document.createElement('span'); rich(v, r.correta, r.trusted); c.append(lab, v);
      d.append(e, c); rv.append(d);
    });
  }
  view('res');
  requestAnimationFrame(() => requestAnimationFrame(() => $('ringArc').setAttribute('stroke-dashoffset', 515.2 * (1 - ac / n))));
  if (ac >= 7) setTimeout(() => { confetti(innerWidth * .3, innerHeight * .35, 90); confetti(innerWidth * .7, innerHeight * .35, 90); }, 500);
}
$('bStart').onclick = start; $('rAgain').onclick = start; $('rHome').onclick = () => view('home');

/* =====================================================================
   PAINEL DO PROFESSOR
   ===================================================================== */
let turmasCache = [];
function abrirProf() {
  if (!perfil || perfil.papel !== 'professor') return;
  screen('telaProf'); $('hProf').classList.add('hidden'); $('hHome').classList.remove('hidden');
  if (!$('qSk').options.length) $('qSk').innerHTML = SK.map(s => `<option value="${s.c}">${s.c} · ${s.a}º ano · ${s.t}</option>`).join('');
  carregarTurmas().then(renderNotas);
  carregarBanco();
}
$('hProf').onclick = abrirProf;
$('hHome').onclick = () => { $('hHome').classList.add('hidden'); $('hProf').classList.remove('hidden'); if (!perfil.ano) { ano = 6; code = 'EF06MA05'; renderYears(); renderUnits(); renderSkill(); renderProgress(); } screen('telaApp'); view('home'); };
document.querySelector('.tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  document.querySelectorAll('.tabp').forEach(p => p.classList.toggle('hidden', p.id !== b.dataset.t));
});

/* ---------- turmas ---------- */
async function carregarTurmas() {
  const { data } = await sb.from('turmas').select('id,nome,ano,link_classroom,criado_em,turma_alunos(count)').order('ano').order('nome');
  turmasCache = data || [];
  const sel = $('nTurma'), cur = sel.value;
  sel.innerHTML = turmasCache.length ? turmasCache.map(t => `<option value="${t.id}"></option>`).join('') : '<option value="">Nenhuma turma cadastrada</option>';
  [...sel.options].forEach((o, i) => { if (turmasCache[i]) o.textContent = `${turmasCache[i].nome} (${turmasCache[i].ano}º ano)`; });
  if (cur && turmasCache.some(t => t.id === cur)) sel.value = cur;
  renderTurmas();
}
const TC = { 6: '#d9481f', 7: '#7c35f0', 8: '#0b8a78', 9: '#d12a6c' };
function renderTurmas() {
  const L = $('tList'); L.innerHTML = '';
  if (!turmasCache.length) { const p = document.createElement('p'); p.className = 'note'; p.textContent = 'Nenhuma turma ainda.'; L.append(p); return; }
  turmasCache.forEach(t => {
    const c = document.createElement('div'); c.className = 'tc'; c.style.setProperty('--c', TC[t.ano]);
    const h = document.createElement('h4'); h.textContent = t.nome;
    const sub = document.createElement('div'); sub.className = 'note'; sub.textContent = `${t.ano}º ano`;
    const n = document.createElement('div'); n.className = 'tn'; n.textContent = (t.turma_alunos && t.turma_alunos[0] ? t.turma_alunos[0].count : 0);
    const nl2 = document.createElement('div'); nl2.className = 'note'; nl2.textContent = 'alunos';
    const row = document.createElement('div'); row.className = 'row';
    const bV = document.createElement('button'); bV.type = 'button'; bV.textContent = 'Ver notas';
    bV.onclick = () => { $('nTurma').value = t.id; document.querySelector('.tabs button[data-t=pNotas]').click(); renderNotas(); };
    const bD = document.createElement('button'); bD.type = 'button'; bD.textContent = 'Excluir';
    bD.onclick = async () => {
      if (bD.dataset.k !== '1') { bD.dataset.k = '1'; bD.textContent = 'Confirmar exclusão'; setTimeout(() => { bD.dataset.k = ''; bD.textContent = 'Excluir'; }, 3500); return; }
      const { error } = await sb.from('turmas').delete().eq('id', t.id);
      $('tMsg').textContent = error ? 'Não foi possível excluir: ' + error.message : `Turma “${t.nome}” excluída (as respostas dos alunos continuam guardadas).`;
      carregarTurmas().then(renderNotas);
    };
    row.append(bV, bD);
    if (/^https:\/\/classroom\.google\.com\//.test(t.link_classroom || '')) { const a = document.createElement('a'); a.href = t.link_classroom; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Classroom ↗'; row.append(a); }
    c.append(h, sub, n, nl2, row); L.append(c);
  });
}
function parseRoster(txt) {
  const lines = String(txt).replace(/\r/g, '').split('\n').map(l => l.trim()).filter(Boolean);
  if (!lines.length) return [];
  const f = lines[0];
  const sep = f.includes('\t') ? '\t' : f.includes(';') ? ';' : f.includes(',') ? ',' : null;
  const split = l => sep ? l.split(sep).map(c => c.replace(/^"|"$/g, '').trim()) : [l];
  const head = split(lines[0]).map(h => h.toLowerCase());
  const iF = head.findIndex(h => /^(nome|first name|primeiro nome|nome próprio)$/.test(h));
  const iL = head.findIndex(h => /^(sobrenome|last name|último nome)$/.test(h));
  const iE = head.findIndex(h => /e-?mail/.test(h));
  const hasHead = iF >= 0 || iL >= 0 || iE >= 0;
  const out = [], seen = new Set();
  for (const l of (hasHead ? lines.slice(1) : lines)) {
    const c = split(l);
    const em = ((iE >= 0 ? c[iE] : '') || (l.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/) || [''])[0]).toLowerCase().trim();
    let nome = iF >= 0 ? [c[iF] || '', iL >= 0 ? c[iL] || '' : ''].join(' ') : c.filter(x => x && !/@/.test(x) && !/^[\d.,]+$/.test(x)).join(' ');
    nome = nome.replace(/[<>()]/g, ' ').replace(/\S+@\S+/g, '').replace(/\s+/g, ' ').trim();
    if (/^(data de entrega|pontos|média da turma|class average|points|due date)/i.test(nome)) continue;
    if (!em && !nome) continue;
    if (!nome && em) nome = em.split('@')[0].replace(/[._]/g, ' ');
    const k = em || nome.toLowerCase(); if (seen.has(k)) continue; seen.add(k);
    out.push({ nome: nome.slice(0, 80), email: em });
  }
  return out;
}
function tPreview() {
  const a = parseRoster($('tTx').value), p = $('tPrev'); p.innerHTML = '';
  a.slice(0, 80).forEach(x => { const s = document.createElement('span'); s.textContent = x.nome + (x.email ? '' : ' · sem e-mail'); if (!x.email) s.className = 'sem'; p.append(s); });
  const sem = a.filter(x => !x.email).length;
  $('tPrevN').textContent = a.length ? `${a.length} aluno(s)${sem ? ` · ${sem} sem e-mail (não serão ligados)` : ''}` : '';
  return a;
}
$('tTx').addEventListener('input', tPreview);
$('tFB').onclick = () => $('tF').click();
$('tF').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { $('tTx').value = String(r.result).slice(0, 300000); const a = tPreview(); $('tMsg').textContent = `Arquivo lido: ${a.length} aluno(s). Confira e salve.`; }; r.readAsText(f, 'UTF-8'); e.target.value = ''; };
$('tSave').onclick = async () => {
  const nome = $('tNome').value.trim(), anoT = +$('tAno').value, link = $('tLink').value.trim();
  const alunos = tPreview().filter(x => x.email);
  if (!nome) { $('tMsg').textContent = 'Dê um nome para a turma.'; return; }
  if (!alunos.length) { $('tMsg').textContent = 'Nenhum aluno com e-mail. Use o CSV de notas do Classroom.'; return; }
  if (link && !/^https:\/\/classroom\.google\.com\//.test(link)) { $('tMsg').textContent = 'O link deve começar com https://classroom.google.com/'; return; }
  $('tSave').disabled = true;
  const { data: t, error } = await sb.from('turmas').insert({ nome, ano: anoT, link_classroom: link || null }).select().single();
  if (error) { $('tSave').disabled = false; $('tMsg').textContent = 'Erro ao salvar a turma: ' + error.message; return; }
  const { error: e2 } = await sb.from('turma_alunos').upsert(alunos.map(a => ({ turma_id: t.id, email: a.email, nome: a.nome })));
  $('tSave').disabled = false;
  $('tMsg').textContent = e2 ? 'Turma criada, mas houve erro nos alunos: ' + e2.message : `Turma “${nome}” salva com ${alunos.length} aluno(s). Eles entram ligados à turma ao fazer login com Google.`;
  $('tNome').value = ''; $('tLink').value = ''; $('tTx').value = ''; tPreview();
  carregarTurmas().then(renderNotas);
};

/* ---------- notas ---------- */
let notasRows = [];
async function renderNotas() {
  const id = $('nTurma').value, t = turmasCache.find(x => x.id === id);
  $('nHead').innerHTML = ''; $('nBody').innerHTML = ''; $('nSum').innerHTML = '';
  if (!t) { $('nMsg').textContent = 'Cadastre uma turma na aba “Turmas (Classroom)”.'; return; }
  $('nMsg').textContent = 'Carregando…';
  const { data, error } = await sb.from('desempenho_alunos').select('*').eq('turma_id', id);
  if (error) { $('nMsg').textContent = 'Erro ao carregar: ' + error.message; return; }
  const skills = SK.filter(s => s.a === t.ano);
  const by = new Map();
  (data || []).forEach(r => {
    const a = by.get(r.email) || { aluno: r.aluno, email: r.email, entrou: !!r.user_id, xp: r.xp || 0, t: 0, a: 0, tb: 0, ab: 0, ult: null, sk: {} };
    if (r.codigo_bncc) { a.t += +r.tentativas; a.a += +r.acertos; a.tb += +r.tentativas_banco; a.ab += +r.acertos_banco; a.sk[r.codigo_bncc] = { t: +r.tentativas, a: +r.acertos }; if (r.ultima && (!a.ult || r.ultima > a.ult)) a.ult = r.ultima; }
    by.set(r.email, a);
  });
  notasRows = [...by.values()].sort((x, y) => x.aluno.localeCompare(y.aluno, 'pt-BR'));
  const hr = document.createElement('tr');
  ['Nº', 'Aluno', 'Entrou?', 'Questões', 'Acertos', '% geral', '% questões do professor', 'XP', ...skills.map(s => s.c), 'Última atividade'].forEach(h => { const th = document.createElement('th'); th.textContent = h; if (/^EF/.test(h)) th.title = sk(h).t; hr.append(th); });
  $('nHead').append(hr);
  const col = p => p == null ? '' : p >= 70 ? 'background:var(--okT)' : p >= 50 ? 'background:var(--sunT)' : 'background:var(--badT)';
  notasRows.forEach((r, i) => {
    const tr = document.createElement('tr');
    const pg = r.t ? Math.round(r.a / r.t * 100) : null, pb = r.tb ? Math.round(r.ab / r.tb * 100) : null;
    const cells = [i + 1, r.aluno, r.entrou ? 'sim' : 'ainda não', r.t, r.a, pg == null ? '—' : pg + '%', pb == null ? '—' : pb + '%', r.xp];
    cells.forEach((v, k) => { const td = document.createElement('td'); td.textContent = v; if (k === 5) { td.className = 'pc'; td.style.cssText = col(pg); } if (k === 6) { td.className = 'pc'; td.style.cssText = col(pb); } tr.append(td); });
    skills.forEach(s => { const x = r.sk[s.c], p = x && x.t ? Math.round(x.a / x.t * 100) : null; const td = document.createElement('td'); td.className = 'pc'; td.textContent = p == null ? '—' : p + '%'; td.style.cssText = col(p); tr.append(td); });
    const td = document.createElement('td'); td.textContent = r.ult ? new Date(r.ult).toLocaleDateString('pt-BR') : '—'; tr.append(td);
    $('nBody').append(tr);
  });
  const ativos = notasRows.filter(r => r.t > 0), tot = notasRows.reduce((s, r) => ({ t: s.t + r.t, a: s.a + r.a }), { t: 0, a: 0 });
  $('nSum').innerHTML = `<span class="chip c-tot">${notasRows.length} alunos</span><span class="chip c-mc">${notasRows.filter(r => r.entrou).length} já entraram</span><span class="chip c-num">${ativos.length} já fizeram missões</span><span class="chip c-f">${tot.t ? Math.round(tot.a / tot.t * 100) : 0}% de acertos da turma</span>`;
  $('nMsg').textContent = 'Verde: 70% ou mais · amarelo: 50% a 69% · vermelho: abaixo de 50%. “% questões do professor” conta só as questões do seu banco, corrigidas no servidor.';
}
$('nTurma').onchange = renderNotas;
$('nCsv').onclick = () => {
  const t = turmasCache.find(x => x.id === $('nTurma').value); if (!t || !notasRows.length) return;
  const skills = SK.filter(s => s.a === t.ano);
  const q = v => '"' + String(v).replace(/"/g, '""') + '"';
  const linhas = [['Nº', 'Aluno', 'E-mail', 'Questões', 'Acertos', '% geral', '% questões do professor', 'XP', ...skills.map(s => s.c)].map(q).join(';')];
  notasRows.forEach((r, i) => linhas.push([i + 1, r.aluno, r.email, r.t, r.a, r.t ? Math.round(r.a / r.t * 100) : '', r.tb ? Math.round(r.ab / r.tb * 100) : '', r.xp, ...skills.map(s => { const x = r.sk[s.c]; return x && x.t ? Math.round(x.a / x.t * 100) : ''; })].map(q).join(';')));
  const blob = new Blob(['﻿' + linhas.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `notas-${t.nome.replace(/[^\w\-]+/g, '-')}.csv`; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
};

/* ---------- questões: IA, revisão e banco ---------- */
let rev = [], revConc = null;
function validQ(q) { if (!q.e || q.e.length < 5) return false; if (q.t === 'mc') return Array.isArray(q.o) && q.o.length === 4 && q.o.includes(q.r); return Number.isFinite(q.r); }
function whyBad(q) { if (!q.e || q.e.length < 5) return 'Falta o enunciado.'; if (q.t === 'mc') return !q.o || q.o.length !== 4 ? 'Coloque exatamente 4 alternativas (uma por linha).' : 'A resposta correta precisa ser igual a uma das alternativas (ou a letra A–D).'; return 'A resposta precisa ser um número.'; }
function normIA(d) {
  if (!d || typeof d.enunciado !== 'string') return null;
  const num = /^num/.test(String(d.tipo || ''));
  const o = num ? null : (Array.isArray(d.alternativas) ? d.alternativas : []).map(String);
  let r = num ? parseAns(String(d.resposta_correta)) : String(d.resposta_correta || '').trim();
  if (!num && o && !o.includes(r)) { const k = 'ABCD'.indexOf(r.toUpperCase()); if (r.length === 1 && k >= 0 && o[k]) r = o[k]; }
  return { e: d.enunciado.trim(), t: num ? 'num' : 'mc', o, r, s: (Array.isArray(d.explicacao_resolucao) ? d.explicacao_resolucao : [d.explicacao_resolucao || '']).map(String).filter(Boolean), d: NIV[String(d.nivel_dificuldade || 'medio').normalize('NFD').replace(/[̀-ͯ]/g, '')] || 'médio' };
}
$('qGo').onclick = async () => {
  const c = $('qSk').value, txt = $('qTx').value.trim();
  if (txt.length < 40) { $('qMsg').textContent = 'Cole o conteúdo da sua aula (pelo menos algumas frases).'; return; }
  $('lT').textContent = 'A IA está lendo o seu conteúdo'; $('lMsg').textContent = 'Isso leva cerca de 30 segundos.'; $('ovL').classList.remove('hidden');
  const { data, error } = await sb.functions.invoke('gerar-questoes', { body: { codigo_bncc: c, conteudo: txt.slice(0, 15000), quantidade: +$('qN').value, tipo: $('qT').value, nivel: $('qD').value, evitar: rev.map(r => r.q.e.slice(0, 120)) } });
  $('ovL').classList.add('hidden');
  if (error || !data || data.erro) { $('qMsg').textContent = 'A IA não respondeu: ' + ((data && data.erro) || (error && error.message) || 'erro desconhecido') + '. Confira a etapa 7 do PASSO-A-PASSO.'; return; }
  const qs = (data.questoes || []).map(normIA).filter(Boolean);
  qs.forEach(q => rev.push({ q, on: true, origem: 'ia' }));
  if (data.conceito && typeof data.conceito === 'object') revConc = { titulo: String(data.conceito.titulo || sk(c).t), explicacao_teorica: String(data.conceito.explicacao_teorica || ''), formula_latex: String(data.conceito.formula_latex || ''), exemplo_resolvido: String(data.conceito.exemplo_resolvido || '') };
  renderRev();
  $('qMsg').textContent = qs.length ? `${qs.length} questões criadas. Revise abaixo e salve as que aprovar.` : 'A IA não devolveu questões válidas. Tente de novo.';
};
$('qAdd').onclick = () => { rev.push({ q: { e: '', t: 'mc', o: [], r: '', s: [], d: 'médio' }, on: true, origem: 'manual', open: true }); renderRev(); };
function preview(pv, q) {
  pv.innerHTML = '';
  const e = document.createElement('div'); e.className = 'rqe'; rich(e, q.e || '(sem enunciado)', false); pv.append(e);
  if (q.t === 'mc') { const ol = document.createElement('ol'); ol.type = 'A'; (q.o || []).forEach(o => { const li = document.createElement('li'); rich(li, o, false); if (o === q.r) li.className = 'rok'; ol.append(li); }); pv.append(ol); }
  else { const a = document.createElement('div'); a.className = 'rok'; a.textContent = 'Resposta: ' + (Number.isFinite(q.r) ? nf(q.r) : '?'); pv.append(a); }
  if (q.s.length) { const s = document.createElement('div'); s.className = 'rs'; s.textContent = 'Resolução: ' + q.s.join(' → '); math(s); pv.append(s); }
  if (!validQ(q)) { const w = document.createElement('div'); w.className = 'rwarn'; w.textContent = '⚠ ' + whyBad(q); pv.append(w); }
}
function renderRev() {
  const L = $('revList'); L.innerHTML = '';
  rev.forEach((r, i) => {
    const q = r.q, d = document.createElement('div'); d.className = 'rq' + (validQ(q) ? '' : ' bad');
    const top = document.createElement('div'); top.className = 'rqt';
    const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = r.on; cb.id = 'rc' + i; cb.onchange = () => { r.on = cb.checked; sync(); };
    const lab = document.createElement('label'); lab.htmlFor = cb.id;
    const setLab = () => { lab.textContent = `${i + 1}. ${q.t === 'num' ? 'Numérica' : 'Múltipla escolha'} · ${q.d} · ${r.origem === 'manual' ? 'manual' : 'IA'}`; }; setLab();
    const del = document.createElement('button'); del.type = 'button'; del.className = 'mini'; del.textContent = 'Remover'; del.onclick = () => { rev.splice(i, 1); renderRev(); };
    top.append(cb, lab, del);
    const pv = document.createElement('div'); pv.className = 'rpv'; preview(pv, q);
    const ed = document.createElement('details'); ed.open = !!r.open; ed.ontoggle = () => { r.open = ed.open; };
    const sm = document.createElement('summary'); sm.textContent = 'Editar questão';
    const g = document.createElement('div'); g.className = 'edg';
    const fld = (label, val, multi, wide) => { const l = document.createElement('label'); l.className = 'fld' + (wide ? ' w' : ''); l.append(label); const x = document.createElement(multi ? 'textarea' : 'input'); x.value = val; l.append(x); g.append(l); return [l, x]; };
    const sel = (label, opts, val) => { const l = document.createElement('label'); l.className = 'fld'; l.append(label); const x = document.createElement('select'); opts.forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; x.append(o); }); x.value = val; l.append(x); g.append(l); return x; };
    const [, iE] = fld('Enunciado (fórmulas entre \\( e \\))', q.e, true, true);
    const sT = sel('Tipo', [['mc', 'Múltipla escolha'], ['num', 'Numérica']], q.t);
    const sD = sel('Dificuldade', [['fácil', 'Fácil'], ['médio', 'Médio'], ['difícil', 'Difícil']], q.d);
    const [lA, iA] = fld('Alternativas — exatamente 4, uma por linha', (q.o || []).join('\n'), true, true);
    const [, iR] = fld('Resposta correta (texto da alternativa, letra A–D, ou número)', q.t === 'num' ? (Number.isFinite(q.r) ? nf(q.r) : '') : q.r, false, true);
    const [, iS] = fld('Resolução — um passo por linha', q.s.join('\n'), true, true);
    lA.hidden = q.t !== 'mc';
    const apply = () => {
      q.e = iE.value.trim(); q.t = sT.value; q.d = sD.value;
      q.o = q.t === 'mc' ? iA.value.split('\n').map(x => x.trim()).filter(Boolean) : null;
      let a = iR.value.trim(); const li = 'ABCD'.indexOf(a.toUpperCase());
      if (q.t === 'mc' && a.length === 1 && li >= 0 && q.o[li]) a = q.o[li];
      q.r = q.t === 'mc' ? a : parseAns(a);
      q.s = iS.value.split('\n').map(x => x.trim()).filter(Boolean);
      lA.hidden = q.t !== 'mc'; preview(pv, q); d.classList.toggle('bad', !validQ(q)); setLab();
    };
    [iE, iA, iR, iS].forEach(x => x.addEventListener('input', apply)); sT.onchange = apply; sD.onchange = apply;
    ed.append(sm, g); d.append(top, pv, ed); L.append(d);
  });
  sync();
}
function sync() { $('rev').classList.toggle('hidden', !rev.length); $('revN').textContent = `${rev.filter(r => r.on).length} de ${rev.length} selecionadas · serão salvas em ${$('qSk').value}`; }
$('qSk').onchange = () => { sync(); carregarBanco(); };
$('revSave').onclick = async () => {
  const c = $('qSk').value, sel = rev.filter(r => r.on && validQ(r.q));
  if (!sel.length) { $('qMsg').textContent = 'Selecione pelo menos uma questão válida (as de borda vermelha precisam de ajuste).'; return; }
  $('revSave').disabled = true;
  let ok = 0, rep = 0, err = '';
  for (const r of sel) {
    const q = r.q;
    const { error } = await sb.from('questoes').insert({ codigo_bncc: c, tipo: q.t === 'num' ? 'numerica' : 'multipla', enunciado: q.e, alternativas: q.t === 'mc' ? q.o : null, resposta_correta: q.t === 'num' ? String(q.r) : q.r, resolucao: q.s, nivel: NIVR[q.d] || 'medio', origem: r.origem === 'manual' ? 'manual' : 'ia' });
    if (!error) ok++; else if (error.code === '23505') rep++; else err = error.message;
  }
  if ($('qConc').checked && revConc && revConc.explicacao_teorica) { await sb.from('conceitos').insert({ codigo_bncc: c, titulo: revConc.titulo, explicacao_teorica: revConc.explicacao_teorica, formula_latex: revConc.formula_latex || null, exemplo_resolvido: revConc.exemplo_resolvido || null, origem: 'ia' }); revConc = null; }
  $('revSave').disabled = false;
  rev = rev.filter(r => !sel.includes(r)); renderRev(); carregarBanco();
  $('qMsg').textContent = `${ok} questão(ões) salva(s) em ${c}.` + (rep ? ` ${rep} já existiam.` : '') + (err ? ' Erro: ' + err : ' Elas já entram nas missões dos alunos.');
};
async function carregarBanco() {
  const c = $('qSk').value; if (!c) return;
  const { data } = await sb.from('questoes').select('id,tipo,enunciado,alternativas,resposta_correta,nivel,ativa').eq('codigo_bncc', c).order('criado_em', { ascending: false }).limit(300);
  const tb = $('bkRows'); tb.innerHTML = ''; const list = data || [];
  $('bkN').textContent = `· ${list.length} questão(ões)`;
  list.forEach(q => {
    const tr = document.createElement('tr');
    const tdE = document.createElement('td'); tdE.className = 'e'; const dv = document.createElement('div'); dv.className = 'clamp'; rich(dv, q.enunciado, false); tdE.append(dv);
    const chip = (t, cl) => { const td = document.createElement('td'); const s = document.createElement('span'); s.className = 'chip ' + cl; s.textContent = t; td.append(s); return td; };
    const tdR = document.createElement('td'); rich(tdR, q.tipo === 'numerica' ? nf(+q.resposta_correta) : q.resposta_correta, false);
    const tdA = document.createElement('td'); const ck = document.createElement('input'); ck.type = 'checkbox'; ck.checked = q.ativa; ck.title = 'Ativa nas missões'; ck.onchange = async () => { await sb.from('questoes').update({ ativa: ck.checked }).eq('id', q.id); }; tdA.append(ck);
    const tdD = document.createElement('td'); const bd = document.createElement('button'); bd.type = 'button'; bd.className = 'mini'; bd.textContent = 'Excluir';
    bd.onclick = async () => { if (bd.dataset.k !== '1') { bd.dataset.k = '1'; bd.textContent = 'Confirmar'; setTimeout(() => { bd.dataset.k = ''; bd.textContent = 'Excluir'; }, 3000); return; } await sb.from('questoes').delete().eq('id', q.id); carregarBanco(); };
    tdD.append(bd);
    tr.append(tdE, chip(q.tipo === 'multipla' ? 'Múltipla' : 'Numérica', q.tipo === 'multipla' ? 'c-mc' : 'c-num'), chip(NIV[q.nivel] || q.nivel, { facil: 'c-f', medio: 'c-m', dificil: 'c-d' }[q.nivel] || 'c-m'), tdR, tdA, tdD);
    tb.append(tr);
  });
}

boot().catch(e => showLogin('Erro ao iniciar: ' + (e && e.message ? e.message : e)));
})();
