/* ===== Missão Matemática · catálogo BNCC, conceitos e geradores de questões ===== */
const T = String.raw;
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const P = arr => arr[R(0, arr.length - 1)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const m = s => '\\(' + s + '\\)';
const nf = x => String(Math.round(x * 100) / 100).replace('.', ',');
const nl = x => nf(x).replace(',', '{,}');
function fr(p, q) { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? String(p) : (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}'; }
function mc(correct, ds) {
  const o = [correct];
  for (const d of ds) { if (o.length === 4) break; if (!o.includes(d)) o.push(d); }
  const n = /^\\\((-?\d+)\\\)$/.exec(correct) || /^(-?\d+)$/.exec(correct);
  for (let k = 1; o.length < 4 && n && k < 20; k++) { const v = +n[1] + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.abs(+n[1]) > 20 ? 2 : 1); const s = n[0] === n[1] ? String(v) : m(String(v)); if (!o.includes(s)) o.push(s); }
  return shuf(o);
}
function mcF(c, pairs) {
  const seen = new Set([+(c[0] / c[1]).toFixed(9)]); const o = [m(fr(c[0], c[1]))];
  for (const [p, q] of pairs) { if (o.length === 4) break; if (q <= 0 || p < 0) continue; const v = +(p / q).toFixed(9); if (seen.has(v)) continue; seen.add(v); o.push(m(fr(p, q))); }
  let k = 1; while (o.length < 4) { const v = +((c[0] + k) / (c[1] + 2 * k)).toFixed(9); if (!seen.has(v)) { seen.add(v); o.push(m(fr(c[0] + k, c[1] + 2 * k))); } k++; }
  return { o: shuf(o), r: o[0] };
}
const NUM = (e, r, s, d, tol, fig) => ({ e, t: 'num', r, s, d, tol: tol || 0.011, fig });
const MC = (e, o, r, s, d, fig) => ({ e, t: 'mc', o, r, s, d, fig });
function poly(b, c) {
  let s = 'x^2';
  if (b) s += (b > 0 ? ' + ' : ' - ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x';
  if (c) s += (c > 0 ? ' + ' : ' - ') + Math.abs(c);
  return s;
}
const par = n => n < 0 ? '(' + n + ')' : String(n);

/* ---------- Figuras ---------- */
function figHouse(W, H, h) {
  return `<svg viewBox="0 0 240 190" class="fig" role="img" aria-label="Figura: retângulo de ${W} por ${H} com triângulo de altura ${h} em cima">
  <polygon points="40,80 200,80 120,20" fill="var(--sunT)" stroke="currentColor" stroke-width="2"/>
  <rect x="40" y="80" width="160" height="80" fill="var(--blueT)" stroke="currentColor" stroke-width="2"/>
  <line x1="120" y1="20" x2="120" y2="80" stroke="currentColor" stroke-dasharray="4 4"/>
  <text x="126" y="56" font-size="13" fill="currentColor">${h} m</text>
  <text x="120" y="180" font-size="13" text-anchor="middle" fill="currentColor">${W} m</text>
  <text x="206" y="125" font-size="13" fill="currentColor">${H} m</text></svg>`;
}
function figL(a, b, c, d) {
  const s = Math.min(170 / (a + c), 120 / Math.max(b, d)); const x0 = 30, base = 150;
  const w1 = a * s, h1 = b * s, w2 = c * s, h2 = d * s;
  return `<svg viewBox="0 0 240 190" class="fig" role="img" aria-label="Figura em L formada por dois retângulos">
  <rect x="${x0}" y="${base - h1}" width="${w1}" height="${h1}" fill="var(--blueT)" stroke="currentColor" stroke-width="2"/>
  <rect x="${x0 + w1}" y="${base - h2}" width="${w2}" height="${h2}" fill="var(--sunT)" stroke="currentColor" stroke-width="2"/>
  <text x="${x0 + w1 / 2}" y="${base + 18}" font-size="13" text-anchor="middle" fill="currentColor">${a} m</text>
  <text x="${x0 + w1 + w2 / 2}" y="${base + 18}" font-size="13" text-anchor="middle" fill="currentColor">${c} m</text>
  <text x="${x0 - 6}" y="${base - h1 / 2}" font-size="13" text-anchor="end" fill="currentColor">${b} m</text>
  <text x="${x0 + w1 + w2 + 6}" y="${base - h2 / 2}" font-size="13" fill="currentColor">${d} m</text></svg>`;
}
function figTri(a, b, c) {
  return `<svg viewBox="0 0 240 170" class="fig" role="img" aria-label="Triângulo retângulo">
  <polygon points="40,140 200,140 40,30" fill="var(--blueT)" stroke="currentColor" stroke-width="2"/>
  <rect x="40" y="128" width="12" height="12" fill="none" stroke="currentColor"/>
  <text x="120" y="160" font-size="13" text-anchor="middle" fill="currentColor">${a}</text>
  <text x="32" y="90" font-size="13" text-anchor="end" fill="currentColor">${b}</text>
  <text x="128" y="80" font-size="13" fill="currentColor">${c}</text></svg>`;
}

/* ---------- Visuais dos conceitos ---------- */
const VIS = {
  balanca: `<svg viewBox="0 0 300 150" class="fig" role="img" aria-label="Balança equilibrada: x mais 3 de um lado, 7 do outro">
  <line x1="150" y1="40" x2="150" y2="135" stroke="currentColor" stroke-width="4"/><polygon points="130,140 170,140 150,120" fill="currentColor"/>
  <line x1="40" y1="45" x2="260" y2="45" stroke="currentColor" stroke-width="4"/>
  <line x1="60" y1="45" x2="60" y2="80" stroke="currentColor"/><line x1="240" y1="45" x2="240" y2="80" stroke="currentColor"/>
  <rect x="20" y="80" width="80" height="8" rx="3" fill="currentColor"/><rect x="200" y="80" width="80" height="8" rx="3" fill="currentColor"/>
  <rect x="26" y="52" width="26" height="26" rx="4" fill="var(--blue)"/><text x="39" y="70" font-size="14" fill="#fff" text-anchor="middle">x</text>
  <circle cx="64" cy="70" r="8" fill="var(--sun)"/><circle cx="80" cy="70" r="8" fill="var(--sun)"/><circle cx="72" cy="56" r="8" fill="var(--sun)"/>
  <text x="240" y="72" font-size="18" text-anchor="middle" fill="currentColor">7</text>
  <text x="60" y="110" font-size="13" text-anchor="middle" fill="currentColor">x + 3</text><text x="240" y="110" font-size="13" text-anchor="middle" fill="currentColor">7</text></svg>`,
  triangulos: `<svg viewBox="0 0 320 130" class="fig" role="img" aria-label="Triângulos equilátero, isósceles e escaleno">
  <polygon points="20,110 90,110 55,49" fill="var(--blueT)" stroke="currentColor" stroke-width="2"/>
  <polygon points="125,110 185,110 155,25" fill="var(--sunT)" stroke="currentColor" stroke-width="2"/>
  <polygon points="220,110 305,110 245,45" fill="var(--okT)" stroke="currentColor" stroke-width="2"/>
  <text x="55" y="127" font-size="12" text-anchor="middle" fill="currentColor">equilátero</text>
  <text x="155" y="127" font-size="12" text-anchor="middle" fill="currentColor">isósceles</text>
  <text x="262" y="127" font-size="12" text-anchor="middle" fill="currentColor">escaleno</text></svg>`,
  cubos: `<svg viewBox="0 0 260 150" class="fig" role="img" aria-label="Bloco retangular formado por cubinhos">
  ${[0, 1, 2, 3].map(i => [0, 1].map(j => `<rect x="${40 + i * 40}" y="${50 + j * 40}" width="40" height="40" fill="var(--blueT)" stroke="currentColor"/>`).join('')).join('')}
  <polygon points="40,50 70,25 230,25 200,50" fill="var(--sunT)" stroke="currentColor"/>
  <polygon points="200,50 230,25 230,105 200,130" fill="var(--okT)" stroke="currentColor"/>
  <text x="120" y="146" font-size="12" text-anchor="middle" fill="currentColor">4 × 2 × 1 camada = 8 cubinhos</text></svg>`,
  urna: `<svg viewBox="0 0 260 150" class="fig" role="img" aria-label="Urna com 3 bolas azuis e 2 amarelas">
  <path d="M60 30 L60 130 Q60 140 70 140 L190 140 Q200 140 200 130 L200 30" fill="none" stroke="currentColor" stroke-width="3"/>
  ${[[85, 115], [120, 118], [155, 115], [102, 85], [140, 85]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="${i < 3 ? 'var(--blue)' : 'var(--sun)'}"/>`).join('')}
  <text x="130" y="20" font-size="13" text-anchor="middle" fill="currentColor">P(azul) = 3/5 = 0,6 = 60%</text></svg>`,
  angulos: `<svg viewBox="0 0 280 140" class="fig" role="img" aria-label="Triângulo com ângulos 50, 60 e 70 graus">
  <polygon points="30,120 250,120 110,20" fill="var(--blueT)" stroke="currentColor" stroke-width="2"/>
  <text x="58" y="112" font-size="13" fill="currentColor">50°</text><text x="205" y="112" font-size="13" fill="currentColor">60°</text>
  <text x="100" y="48" font-size="13" fill="currentColor">70°</text>
  <text x="140" y="138" font-size="12" text-anchor="middle" fill="currentColor">50° + 60° + 70° = 180°</text></svg>`,
  pitagoras: figTri('b = 4', 'a = 3', 'c = 5'),
  cilindro: `<svg viewBox="0 0 240 170" class="fig" role="img" aria-label="Cilindro com raio r e altura h">
  <ellipse cx="120" cy="35" rx="60" ry="16" fill="var(--sunT)" stroke="currentColor" stroke-width="2"/>
  <path d="M60 35 L60 135 A60 16 0 0 0 180 135 L180 35" fill="var(--blueT)" stroke="currentColor" stroke-width="2"/>
  <line x1="120" y1="35" x2="180" y2="35" stroke="currentColor" stroke-dasharray="4 3"/><text x="150" y="30" font-size="13" text-anchor="middle" fill="currentColor">r</text>
  <text x="190" y="90" font-size="13" fill="currentColor">h</text></svg>`,
  casa: figHouse(8, 4, 3)
};

/* ---------- Habilidades (uma por ano × unidade temática) ---------- */
const UNITS = ['Números', 'Álgebra', 'Geometria', 'Grandezas e Medidas', 'Probabilidade e Estatística'];
const SK = [
 { c: 'EF06MA05', a: 6, u: 'Números', t: 'Múltiplos, divisores e números primos',
   d: 'Classificar números naturais em primos e compostos, estabelecer relações entre números, expressas pelos termos “é múltiplo de”, “é divisor de”, “é fator de”, e estabelecer, por meio de investigações, critérios de divisibilidade por 2, 3, 4, 5, 6, 8, 9, 10, 100 e 1000.',
   th: T`<p>Um número \(a\) é <b>múltiplo</b> de \(b\) quando \(a = b \cdot k\) para algum natural \(k\). Nesse caso, \(b\) é <b>divisor</b> (ou fator) de \(a\).</p><p>Um número é <b>primo</b> quando tem exatamente dois divisores: 1 e ele mesmo. Os demais (maiores que 1) são <b>compostos</b>.</p><ul><li>Por 2: termina em 0, 2, 4, 6 ou 8.</li><li>Por 3: a soma dos algarismos é múltiplo de 3.</li><li>Por 5: termina em 0 ou 5.</li><li>Por 9: a soma dos algarismos é múltiplo de 9.</li><li>Por 10: termina em 0.</li></ul>`,
   f: T`\text{mmc}(a,b) = \frac{a \cdot b}{\text{mdc}(a,b)}`,
   ex: { q: T`Dois sinais piscam juntos. Um pisca a cada 6 s e o outro a cada 8 s. Depois de quanto tempo piscam juntos de novo?`, s: [T`Múltiplos de 6: 6, 12, 18, <b>24</b>, 30…`, T`Múltiplos de 8: 8, 16, <b>24</b>, 32…`, T`O primeiro múltiplo comum é \(\text{mmc}(6,8) = 24\). Resposta: 24 s.`] },
   tips: ['“De quanto em quanto tempo acontecem juntos” é pista de MMC.', 'Para testar se é primo, divida pelos primos 2, 3, 5, 7… até o quadrado passar do número.'] },
 { c: 'EF06MA14', a: 6, u: 'Álgebra', t: 'Propriedades da igualdade', v: 'balanca',
   d: 'Reconhecer que a relação de igualdade matemática não se altera ao adicionar, subtrair, multiplicar ou dividir os seus dois membros por um mesmo número e utilizar essa noção para determinar valores desconhecidos na resolução de problemas.',
   th: T`<p>Uma igualdade funciona como uma <b>balança equilibrada</b>. Se você fizer a mesma operação nos dois pratos (membros), ela continua equilibrada.</p><p>Isso permite descobrir o valor desconhecido: basta “desfazer” as operações, sempre nos dois lados.</p>`,
   f: T`a = b \;\Rightarrow\; a + c = b + c,\quad a - c = b - c,\quad a\cdot c = b \cdot c,\quad \frac{a}{c} = \frac{b}{c}\;(c \neq 0)`,
   ex: { q: T`Resolva \(x + 3 = 7\).`, s: [T`Subtraia 3 dos dois membros: \(x + 3 - 3 = 7 - 3\).`, T`Logo, \(x = 4\).`] },
   tips: ['Faça a operação contrária: soma ↔ subtração, multiplicação ↔ divisão.', 'Confira substituindo o valor encontrado na igualdade original.'] },
 { c: 'EF06MA19', a: 6, u: 'Geometria', t: 'Classificação de triângulos', v: 'triangulos',
   d: 'Identificar características dos triângulos e classificá-los em relação às medidas dos lados e dos ângulos.',
   th: T`<p><b>Quanto aos lados:</b> equilátero (3 lados iguais), isósceles (pelo menos 2 lados iguais) e escaleno (3 lados diferentes).</p><p><b>Quanto aos ângulos:</b> acutângulo (3 ângulos agudos, menores que 90°), retângulo (um ângulo de 90°) e obtusângulo (um ângulo maior que 90°).</p><p>A soma dos ângulos internos de qualquer triângulo é 180°.</p>`,
   f: T`\hat{A} + \hat{B} + \hat{C} = 180^\circ`,
   ex: { q: T`Um triângulo tem ângulos de 35° e 45°. Classifique-o quanto aos ângulos.`, s: [T`Terceiro ângulo: \(180^\circ - 35^\circ - 45^\circ = 100^\circ\).`, T`Como \(100^\circ > 90^\circ\), o triângulo é <b>obtusângulo</b>.`] },
   tips: ['Para classificar pelos ângulos, olhe só para o maior ângulo.', 'Todo triângulo equilátero também é isósceles.'] },
 { c: 'EF06MA24', a: 6, u: 'Grandezas e Medidas', t: 'Área, volume e conversões', v: 'cubos',
   d: 'Resolver e elaborar problemas que envolvam as grandezas comprimento, massa, tempo, temperatura, área (triângulos e retângulos), capacidade e volume (sólidos formados por blocos retangulares), sem uso de fórmulas, inseridos, sempre que possível, em contextos oriundos de situações reais e/ou relacionadas às outras áreas do conhecimento.',
   th: T`<p><b>Área</b> mede quantos quadradinhos de 1 unidade cabem numa superfície. Num retângulo, contamos fileiras × quadradinhos por fileira.</p><p><b>Volume</b> mede quantos cubinhos cabem num sólido: cubinhos por camada × número de camadas.</p><p><b>Conversões:</b> 1 m = 100 cm; 1 kg = 1000 g; 1 h = 60 min; 1 L = 1000 mL.</p>`,
   f: T`\text{área} = \text{fileiras} \times \text{quadradinhos por fileira}`,
   ex: { q: T`Uma caixa comporta 4 cubinhos de comprimento, 2 de largura e 3 camadas. Quantos cubinhos cabem?`, s: [T`Por camada: \(4 \times 2 = 8\) cubinhos.`, T`Com 3 camadas: \(8 \times 3 = 24\) cubinhos.`] },
   tips: ['Sempre confira se as unidades são as mesmas antes de calcular.', 'Área usa unidades “ao quadrado” (m²); volume, “ao cubo” (m³).'] },
 { c: 'EF06MA30', a: 6, u: 'Probabilidade e Estatística', t: 'Probabilidade de um evento', v: 'urna',
   d: 'Calcular a probabilidade de um evento aleatório, expressando-a por número racional (forma fracionária, decimal e percentual) e comparar esse número com a probabilidade obtida por meio de experimentos sucessivos.',
   th: T`<p>Quando todos os resultados têm a mesma chance, a probabilidade de um evento é a razão entre os casos <b>favoráveis</b> e os casos <b>possíveis</b>.</p><p>Ela pode ser escrita como fração, decimal ou porcentagem e sempre fica entre 0 (impossível) e 1 (certo).</p>`,
   f: T`P(E) = \frac{\text{casos favoráveis}}{\text{casos possíveis}}`,
   ex: { q: T`Uma urna tem 3 bolas azuis e 2 amarelas. Qual a probabilidade de sortear azul?`, s: [T`Favoráveis: 3. Possíveis: \(3 + 2 = 5\).`, T`\(P = \frac{3}{5} = 0{,}6 = 60\%\).`] },
   tips: ['Conte primeiro o total de resultados possíveis.', 'Para virar porcentagem, multiplique o decimal por 100.'] },
 { c: 'EF07MA04', a: 7, u: 'Números', t: 'Operações com números inteiros',
   d: 'Resolver e elaborar problemas que envolvam operações com números inteiros.',
   th: T`<p>Os inteiros incluem os negativos: \(\ldots,-3,-2,-1,0,1,2,3,\ldots\). Pense na reta numérica: somar anda para a direita, subtrair anda para a esquerda.</p><p>Subtrair um número é o mesmo que somar o seu oposto: \(a - (-b) = a + b\).</p><p><b>Regra de sinais</b> na multiplicação e divisão: sinais iguais dão resultado positivo; sinais diferentes, negativo.</p>`,
   f: T`(+)\cdot(+) = +\qquad (-)\cdot(-) = +\qquad (+)\cdot(-) = -`,
   ex: { q: T`Calcule \((-8) + 5 - (-6)\).`, s: [T`\(-(-6) = +6\), então a expressão é \(-8 + 5 + 6\).`, T`\(-8 + 5 = -3\) e \(-3 + 6 = 3\).`] },
   tips: ['Temperaturas e saldo bancário são bons modelos para os negativos.', 'Na multiplicação, conte os sinais de menos: quantidade par → positivo.'] },
 { c: 'EF07MA18', a: 7, u: 'Álgebra', t: 'Equações do 1º grau', v: 'balanca',
   d: 'Resolver e elaborar problemas que possam ser representados por equações polinomiais de 1º grau, redutíveis à forma ax + b = c, fazendo uso das propriedades da igualdade.',
   th: T`<p>Uma equação do 1º grau tem a forma \(ax + b = c\), com \(a \neq 0\). Para isolar \(x\), usamos as propriedades da igualdade: primeiro tiramos o \(b\), depois dividimos por \(a\).</p>`,
   f: T`ax + b = c \;\Rightarrow\; x = \frac{c - b}{a}`,
   ex: { q: T`Resolva \(3x + 5 = 26\).`, s: [T`Subtraia 5 dos dois lados: \(3x = 21\).`, T`Divida por 3: \(x = 7\).`] },
   tips: ['Traduza o problema: “o triplo de um número” vira \(3x\).', 'Teste a resposta: \(3\cdot 7 + 5 = 26\). ✔'] },
 { c: 'EF07MA24', a: 7, u: 'Geometria', t: 'Triângulos: existência e soma dos ângulos', v: 'angulos',
   d: 'Construir triângulos, usando régua e compasso, reconhecer a condição de existência do triângulo quanto à medida dos lados e verificar que a soma das medidas dos ângulos internos de um triângulo é 180°.',
   th: T`<p><b>Condição de existência:</b> três segmentos formam um triângulo somente se cada lado for menor que a soma dos outros dois. Basta testar o maior lado.</p><p><b>Soma dos ângulos internos:</b> em qualquer triângulo, os três ângulos somam 180°.</p>`,
   f: T`a < b + c \qquad \hat{A} + \hat{B} + \hat{C} = 180^\circ`,
   ex: { q: T`É possível um triângulo com lados 3 cm, 4 cm e 8 cm?`, s: [T`Maior lado: 8. Soma dos outros: \(3 + 4 = 7\).`, T`Como \(8 > 7\), <b>não</b> existe esse triângulo.`] },
   tips: ['Se o maior lado for igual à soma dos outros, os segmentos “deitam” e não formam triângulo.', 'No isósceles, os ângulos da base são iguais.'] },
 { c: 'EF07MA32', a: 7, u: 'Grandezas e Medidas', t: 'Área de figuras compostas', v: 'casa',
   d: 'Resolver e elaborar problemas de cálculo de medida de área de figuras planas que podem ser decompostas por quadrados, retângulos e/ou triângulos, utilizando a equivalência entre áreas.',
   th: T`<p>Para achar a área de uma figura complicada, <b>decomponha</b> em partes conhecidas (retângulos, quadrados, triângulos), calcule cada área e some.</p><p>O triângulo tem metade da área do retângulo de mesma base e altura.</p>`,
   f: T`A_{\text{retângulo}} = b \cdot h \qquad A_{\text{triângulo}} = \frac{b \cdot h}{2}`,
   ex: { q: T`A fachada ao lado tem um retângulo de 8 m × 4 m e um telhado triangular de base 8 m e altura 3 m. Qual a área total?`, s: [T`Retângulo: \(8 \cdot 4 = 32\) m².`, T`Triângulo: \(\frac{8 \cdot 3}{2} = 12\) m².`, T`Total: \(32 + 12 = 44\) m².`] },
   tips: ['Desenhe linhas tracejadas para separar as partes.', 'Às vezes é mais fácil calcular um retângulo grande e subtrair o que falta.'] },
 { c: 'EF07MA35', a: 7, u: 'Probabilidade e Estatística', t: 'Média e amplitude',
   d: 'Compreender, em contextos significativos, o significado de média estatística como indicador da tendência de uma pesquisa, calcular seu valor e relacioná-lo, intuitivamente, com a amplitude do conjunto de dados.',
   th: T`<p>A <b>média aritmética</b> “divide igualmente” o total entre todos os valores: some tudo e divida pela quantidade.</p><p>A <b>amplitude</b> mostra o quanto os dados se espalham: maior valor menos menor valor.</p>`,
   f: T`\bar{x} = \frac{x_1 + x_2 + \cdots + x_n}{n} \qquad \text{amplitude} = \text{máx} - \text{mín}`,
   ex: { q: T`As notas de Ana foram 6, 8, 7 e 9. Qual a média e a amplitude?`, s: [T`Soma: \(6 + 8 + 7 + 9 = 30\).`, T`Média: \(\frac{30}{4} = 7{,}5\).`, T`Amplitude: \(9 - 6 = 3\).`] },
   tips: ['Para achar um valor que falta, use: soma = média × quantidade.', 'Amplitude grande indica dados bem espalhados.'] },
 { c: 'EF08MA04', a: 8, u: 'Números', t: 'Porcentagem',
   d: 'Resolver e elaborar problemas, envolvendo cálculo de porcentagens, incluindo o uso de tecnologias digitais.',
   th: T`<p>Porcentagem é uma fração de denominador 100: \(p\% = \frac{p}{100}\).</p><p>Para um <b>desconto</b> de \(d\%\), pague \((100 - d)\%\) do preço. Para um <b>aumento</b> de \(a\%\), pague \((100 + a)\%\).</p>`,
   f: T`p\% \text{ de } V = \frac{p}{100}\cdot V \qquad V_{\text{final}} = V\left(1 \pm \frac{p}{100}\right)`,
   ex: { q: T`Um tênis de R$ 200 tem 15% de desconto. Qual o preço final?`, s: [T`Paga-se \(100\% - 15\% = 85\%\).`, T`\(0{,}85 \cdot 200 = 170\). Preço final: R$ 170.`] },
   tips: ['10% é só “andar a vírgula” uma casa para a esquerda.', 'Para descobrir “quantos por cento”, faça parte ÷ todo × 100.'] },
 { c: 'EF08MA08', a: 8, u: 'Álgebra', t: 'Sistemas de equações do 1º grau',
   d: 'Resolver e elaborar problemas relacionados ao seu contexto próximo, que possam ser representados por sistemas de equações de 1º grau com duas incógnitas e interpretá-los, utilizando, inclusive, o plano cartesiano como recurso.',
   th: T`<p>Um sistema reúne duas equações com duas incógnitas. A solução é o par \((x, y)\) que satisfaz as duas ao mesmo tempo — no plano cartesiano, é o ponto onde as retas se cruzam.</p><p><b>Adição:</b> some as equações para eliminar uma incógnita. <b>Substituição:</b> isole uma incógnita e substitua na outra.</p>`,
   f: T`\begin{cases} x + y = S \\ x - y = D \end{cases} \;\Rightarrow\; 2x = S + D`,
   ex: { q: T`Resolva \(x + y = 10\) e \(x - y = 4\).`, s: [T`Somando: \(2x = 14\), então \(x = 7\).`, T`Substituindo: \(7 + y = 10\), logo \(y = 3\).`] },
   tips: ['Nomeie as incógnitas antes de montar as equações.', 'Confira o par encontrado nas DUAS equações.'] },
 { c: 'EF08MA17', a: 8, u: 'Geometria', t: 'Mediatriz e bissetriz',
   d: 'Aplicar os conceitos de mediatriz e bissetriz como lugares geométricos na resolução de problemas.',
   th: T`<p><b>Mediatriz</b> de um segmento \(AB\): reta perpendicular a \(AB\) que passa pelo ponto médio. Todo ponto dela está à <b>mesma distância de A e de B</b>.</p><p><b>Bissetriz</b> de um ângulo: semirreta que o divide em dois ângulos iguais. Todo ponto dela está à mesma distância dos dois lados do ângulo.</p>`,
   f: T`P \in \text{mediatriz de } AB \iff PA = PB`,
   ex: { q: T`A bissetriz de um ângulo forma partes de \((2x + 10)^\circ\) e \((3x - 5)^\circ\). Ache \(x\).`, s: [T`As partes são iguais: \(2x + 10 = 3x - 5\).`, T`\(10 + 5 = 3x - 2x\), logo \(x = 15\).`] },
   tips: ['Bissetriz → dois ângulos iguais; mediatriz → duas distâncias iguais.', 'Monte a equação igualando as duas expressões.'] },
 { c: 'EF08MA19', a: 8, u: 'Grandezas e Medidas', t: 'Áreas de quadriláteros, triângulos e círculos',
   d: 'Resolver e elaborar problemas que envolvam medidas de área de figuras geométricas, utilizando expressões de cálculo de área (quadriláteros, triângulos e círculos), em situações como determinar medida de terrenos.',
   th: T`<p>Cada figura tem sua expressão de área. Identifique a figura, as medidas necessárias e aplique a expressão. Nesta atividade use \(\pi \approx 3{,}14\).</p>`,
   f: T`A_{\text{trapézio}} = \frac{(B + b)\,h}{2}\quad A_{\text{losango}} = \frac{D\cdot d}{2}\quad A_{\text{círculo}} = \pi r^2`,
   ex: { q: T`Qual a área de um círculo de raio 5 cm? (use \(\pi \approx 3{,}14\))`, s: [T`\(A = \pi r^2 = 3{,}14 \cdot 5^2\).`, T`\(A = 3{,}14 \cdot 25 = 78{,}5\) cm².`] },
   tips: ['Cuidado: se o problema der o diâmetro, o raio é a metade.', 'No trapézio, some as duas bases antes de multiplicar.'] },
 { c: 'EF08MA22', a: 8, u: 'Probabilidade e Estatística', t: 'Espaço amostral e princípio multiplicativo',
   d: 'Calcular a probabilidade de eventos, com base na construção do espaço amostral, utilizando o princípio multiplicativo, e reconhecer que a soma das probabilidades de todos os elementos do espaço amostral é igual a 1.',
   th: T`<p>O <b>espaço amostral</b> é o conjunto de todos os resultados possíveis. Se uma etapa tem \(m\) resultados e outra tem \(n\), juntas têm \(m \cdot n\) resultados (<b>princípio multiplicativo</b>).</p><p>A soma das probabilidades de todos os resultados é 1.</p>`,
   f: T`n(\Omega) = m \cdot n \qquad \sum P = 1`,
   ex: { q: T`Lança-se uma moeda e um dado. Qual a probabilidade de sair cara e número par?`, s: [T`Espaço amostral: \(2 \cdot 6 = 12\) resultados.`, T`Favoráveis: cara com 2, 4 ou 6 → 3 resultados.`, T`\(P = \frac{3}{12} = \frac{1}{4}\).`] },
   tips: ['Monte uma tabela de dupla entrada para dois dados.', 'Use a árvore de possibilidades para etapas em sequência.'] },
 { c: 'EF09MA03', a: 9, u: 'Números', t: 'Potências e radicais com números reais',
   d: 'Efetuar cálculos com números reais, inclusive potências com expoentes fracionários.',
   th: T`<p>Um expoente fracionário indica uma raiz: o denominador é o índice da raiz e o numerador é a potência.</p><p>Expoente negativo inverte a base: \(a^{-n} = \frac{1}{a^n}\). Para simplificar radicais, extraia os fatores que são quadrados perfeitos.</p>`,
   f: T`a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m \qquad a^{-n} = \frac{1}{a^n}`,
   ex: { q: T`Calcule \(8^{\frac{2}{3}}\).`, s: [T`\(\sqrt[3]{8} = 2\).`, T`\(2^2 = 4\). Logo, \(8^{\frac{2}{3}} = 4\).`] },
   tips: ['Tire a raiz primeiro: os números ficam menores.', T`\(\sqrt{12} = \sqrt{4\cdot 3} = 2\sqrt{3}\).`] },
 { c: 'EF09MA09', a: 9, u: 'Álgebra', t: 'Produtos notáveis e fatoração',
   d: 'Compreender os processos de fatoração de expressões algébricas, com base em suas relações com os produtos notáveis, para resolver e elaborar problemas que possam ser representados por equações polinomiais do 2º grau.',
   th: T`<p>Produtos notáveis são multiplicações que aparecem tanto que vale memorizar. Fatorar é o caminho inverso: escrever uma expressão como produto.</p><p>Se um produto é zero, algum fator é zero: \((x - r)(x - s) = 0 \Rightarrow x = r\) ou \(x = s\).</p>`,
   f: T`(a \pm b)^2 = a^2 \pm 2ab + b^2 \qquad a^2 - b^2 = (a - b)(a + b)`,
   ex: { q: T`Resolva \(x^2 - 5x + 6 = 0\) por fatoração.`, s: [T`Procure dois números com soma 5 e produto 6: 2 e 3.`, T`\((x - 2)(x - 3) = 0\), então \(x = 2\) ou \(x = 3\).`] },
   tips: ['Em \(x^2 + Sx + P\), busque números com soma S e produto P.', '“Quadrado da soma” não é “soma dos quadrados”: não esqueça o 2ab!'] },
 { c: 'EF09MA14', a: 9, u: 'Geometria', t: 'Teorema de Pitágoras e Tales', v: 'pitagoras',
   d: 'Resolver e elaborar problemas de aplicação do teorema de Pitágoras ou das relações de proporcionalidade envolvendo retas paralelas cortadas por secantes.',
   th: T`<p>Em todo triângulo retângulo, o quadrado da <b>hipotenusa</b> (lado oposto ao ângulo reto) é igual à soma dos quadrados dos <b>catetos</b>.</p><p><b>Teorema de Tales:</b> retas paralelas cortadas por duas transversais determinam segmentos proporcionais.</p>`,
   f: T`c^2 = a^2 + b^2 \qquad \frac{a}{b} = \frac{c}{d}`,
   ex: { q: T`Os catetos medem 3 e 4. Quanto mede a hipotenusa?`, s: [T`\(c^2 = 3^2 + 4^2 = 9 + 16 = 25\).`, T`\(c = \sqrt{25} = 5\).`] },
   tips: ['A hipotenusa é sempre o maior lado.', 'Ternos famosos: (3, 4, 5), (5, 12, 13), (8, 15, 17) e seus múltiplos.'] },
 { c: 'EF09MA19', a: 9, u: 'Grandezas e Medidas', t: 'Volume de prismas e cilindros', v: 'cilindro',
   d: 'Resolver e elaborar problemas que envolvam medidas de volumes de prismas e de cilindros retos, inclusive com uso de expressões de cálculo, em situações cotidianas.',
   th: T`<p>O volume de prismas e cilindros retos é a <b>área da base vezes a altura</b>. No cilindro, a base é um círculo. Nesta atividade use \(\pi \approx 3{,}14\).</p><p>Lembre: \(1\,\text{dm}^3 = 1\,\text{L}\) e \(1000\,\text{cm}^3 = 1\,\text{L}\).</p>`,
   f: T`V = A_{\text{base}} \cdot h \qquad V_{\text{cilindro}} = \pi r^2 h`,
   ex: { q: T`Um cilindro tem raio 2 cm e altura 10 cm. Qual o volume?`, s: [T`Base: \(3{,}14 \cdot 2^2 = 12{,}56\) cm².`, T`\(V = 12{,}56 \cdot 10 = 125{,}6\) cm³.`] },
   tips: ['Calcule a área da base primeiro.', 'Para litros, divida cm³ por 1000.'] },
 { c: 'EF09MA20', a: 9, u: 'Probabilidade e Estatística', t: 'Eventos independentes e dependentes',
   d: 'Reconhecer, em experimentos aleatórios, eventos independentes e dependentes e calcular a probabilidade de sua ocorrência, nos dois casos.',
   th: T`<p>Eventos são <b>independentes</b> quando um não muda a chance do outro (ex.: sortear <b>com reposição</b>). São <b>dependentes</b> quando o primeiro altera o segundo (ex.: sortear <b>sem reposição</b>).</p><p>Em ambos os casos, multiplicamos — mas nos dependentes a segunda probabilidade já considera o que aconteceu antes.</p>`,
   f: T`P(A \text{ e } B) = P(A) \cdot P(B \mid A)`,
   ex: { q: T`Uma urna tem 3 bolas vermelhas e 2 azuis. Tiram-se duas, sem reposição. Qual a probabilidade de ambas serem vermelhas?`, s: [T`1ª vermelha: \(\frac{3}{5}\).`, T`2ª vermelha (sobraram 2 vermelhas em 4): \(\frac{2}{4}\).`, T`\(P = \frac{3}{5}\cdot\frac{2}{4} = \frac{6}{20} = \frac{3}{10}\).`] },
   tips: ['Pergunte: “o primeiro resultado muda o segundo?”', 'Sem reposição, o total diminui a cada retirada.'] }
];

/* ---------- Geradores (cada habilidade tem 3 variações) ---------- */
const G = {};
G.EF06MA05 = [
 () => { const n = 3 * R(34, 333); const ds = shuf([n + 1, n + 2, n - 1, n + 4, n + 5]).filter(x => x % 3);
   const sd = x => String(x).split('').reduce((a, b) => a + +b, 0);
   return MC(`Qual dos números abaixo é divisível por 3?`, mc(String(n), ds.map(String)), String(n),
   [T`Critério: um número é divisível por 3 quando a soma dos algarismos é múltiplo de 3.`, `${n}: ${String(n).split('').join(' + ')} = ${sd(n)}, que é múltiplo de 3. ✔`, `Exemplo de outra alternativa: ${ds[0]} → soma ${sd(ds[0])}, que não é múltiplo de 3.`], 'fácil'); },
 () => { let a, b; do { a = P([4, 6, 8, 9, 10, 12, 15]); b = P([4, 6, 8, 9, 10, 12, 15, 18]); } while (a === b);
   const l = a * b / gcd(a, b); const ma = [], mb = []; for (let k = a; k <= l; k += a) ma.push(k); for (let k = b; k <= l; k += b) mb.push(k);
   return NUM(`Dois ônibus saem juntos do terminal às 7h. Um parte a cada ${a} minutos e o outro a cada ${b} minutos. Depois de quantos minutos eles sairão juntos novamente?`, l,
   [`Procuramos o menor múltiplo comum (MMC) de ${a} e ${b}.`, `Múltiplos de ${a}: ${ma.join(', ')}…`, `Múltiplos de ${b}: ${mb.join(', ')}…`, m(`\\text{mmc}(${a}, ${b}) = ${l}`) + ` → ${l} minutos.`], 'médio'); },
 () => { const pr = P([23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
   const comp = shuf([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]).slice(0, 3);
   const sf = x => { for (let k = 2; k < x; k++) if (x % k === 0) return k; };
   return MC(`Qual destes números é primo?`, mc(String(pr), comp.map(String)), String(pr),
   [`Primo tem exatamente dois divisores: 1 e ele mesmo.`, ...comp.map(x => `${x} = ${sf(x)} × ${x / sf(x)} → composto.`), `${pr} não é divisível por 2, 3, 5 nem 7 → é primo.`], 'médio'); }
];
G.EF06MA14 = [
 () => { const x = R(5, 60), a = R(3, 40), b = x + a;
   return NUM(`Qual é o valor de ${m('x')} na igualdade ${m(`x + ${a} = ${b}`)}?`, x,
   [`Subtraia ${a} dos dois membros: ${m(`x + ${a} - ${a} = ${b} - ${a}`)}.`, `${m(`x = ${x}`)}.`, `Conferindo: ${m(`${x} + ${a} = ${b}`)} ✔`], 'fácil'); },
 () => { const k = R(2, 9), x = R(3, 15), t = k * x;
   return NUM(`Em uma balança equilibrada, há ${k} pacotes iguais de um lado e ${t} kg do outro. Quantos quilogramas tem cada pacote?`, x,
   [`A situação é ${m(`${k}x = ${t}`)}.`, `Divida os dois membros por ${k}: ${m(`\\frac{${k}x}{${k}} = \\frac{${t}}{${k}}`)}.`, `${m(`x = ${x}`)} kg.`], 'fácil'); },
 () => { const a = R(2, 9), b = a + R(3, 20);
   const c = m(`x + ${a} - ${a} = ${b} - ${a}`);
   return MC(`Sabendo que ${m(`x + ${a} = ${b}`)}, qual igualdade também é verdadeira?`, mc(c, [m(`x + ${a} - ${a} = ${b}`), m(`x + ${a} = ${b} - ${a}`), m(`2x + ${a} = ${2 * b}`), m(`x + ${2 * a} = ${b}`)]), c,
   [`A igualdade continua verdadeira se fizermos <b>a mesma operação nos dois membros</b>.`, `Só a alternativa ${c} subtrai ${a} dos dois lados.`, `Nas outras, a operação foi feita em apenas um lado (ou de forma diferente em cada lado).`], 'médio'); }
];
G.EF06MA19 = [
 () => { const k = P(['eq', 'is', 'es']); let s;
   if (k === 'eq') { const l = R(3, 15); s = [l, l, l]; } else if (k === 'is') { const l = R(5, 12); let b; do { b = R(3, 2 * l - 1); } while (b === l); s = shuf([l, l, b]); }
   else { let a, b, c; do { a = R(3, 12); b = R(3, 12); c = R(3, 12); } while (a === b || b === c || a === c || Math.max(a, b, c) >= a + b + c - Math.max(a, b, c)); s = [a, b, c]; }
   const nm = { eq: 'Equilátero', is: 'Isósceles', es: 'Escaleno' }[k];
   return MC(`Um triângulo tem lados medindo ${s.join(' cm, ')} cm. Como ele é classificado quanto aos lados?`, mc(nm, shuf(['Equilátero', 'Isósceles', 'Escaleno', 'Retângulo'])), nm,
   [`Compare as medidas: ${s.join(', ')}.`, k === 'eq' ? 'Os três lados são iguais → equilátero.' : k === 'is' ? 'Exatamente dois lados são iguais → isósceles.' : 'Os três lados são diferentes → escaleno.', '“Retângulo” é uma classificação quanto aos ângulos, não aos lados.'], 'fácil'); },
 () => { const k = P(['ag', 're', 'ob']); let a, b, c;
   if (k === 're') { a = R(25, 65); b = 90 - a; } else if (k === 'ob') { c = R(95, 140); a = R(10, 180 - c - 10); b = 180 - c - a; } else { do { a = R(45, 85); b = R(45, 85); } while (180 - a - b >= 90 || 180 - a - b <= 0); }
   c = 180 - a - b; const nm = { ag: 'Acutângulo', re: 'Retângulo', ob: 'Obtusângulo' }[k];
   return MC(`Dois ângulos de um triângulo medem ${a}° e ${b}°. Como ele é classificado quanto aos ângulos?`, mc(nm, shuf(['Acutângulo', 'Retângulo', 'Obtusângulo', 'Equilátero'])), nm,
   [`Terceiro ângulo: ${m(`180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ`)}.`, `Maior ângulo: ${Math.max(a, b, c)}°.`, k === 're' ? 'Há um ângulo de 90° → retângulo.' : k === 'ob' ? 'Há um ângulo maior que 90° → obtusângulo.' : 'Todos menores que 90° → acutângulo.'], 'médio'); },
 () => { const l = R(4, 25), p = 3 * l;
   return NUM(`Um triângulo equilátero tem perímetro de ${p} cm. Quanto mede cada lado, em cm?`, l,
   [`No equilátero os três lados são iguais.`, `Lado = perímetro ÷ 3 = ${p} ÷ 3.`, `Cada lado mede ${l} cm.`], 'fácil'); }
];
G.EF06MA24 = [
 () => { const c = R(3, 12), l = R(2, 9);
   return NUM(`Uma sala retangular mede ${c} m de comprimento por ${l} m de largura. Quantos metros quadrados de piso são necessários para cobri-la?`, c * l,
   [`Imagine ${l} fileiras com ${c} quadradinhos de 1 m² cada.`, `${m(`${c} \\times ${l} = ${c * l}`)}.`, `São necessários ${c * l} m².`], 'fácil'); },
 () => { const a = R(3, 8), b = R(2, 6), c = R(2, 5);
   return NUM(`Uma caixa tem espaço para ${a} cubinhos no comprimento, ${b} na largura e ${c} camadas de altura. Quantos cubinhos cabem na caixa?`, a * b * c,
   [`Cubinhos em uma camada: ${m(`${a} \\times ${b} = ${a * b}`)}.`, `Com ${c} camadas: ${m(`${a * b} \\times ${c} = ${a * b * c}`)}.`], 'médio'); },
 () => { const k = P(['m', 'kg', 'h']);
   if (k === 'm') { const v = R(101, 899) / 100; return NUM(`Uma corda mede ${nf(v)} m. Quantos centímetros ela mede?`, Math.round(v * 100), [`1 m = 100 cm.`, `${m(`${nl(v)} \\times 100 = ${Math.round(v * 100)}`)}.`, `A corda mede ${Math.round(v * 100)} cm.`], 'fácil'); }
   if (k === 'kg') { const v = R(11, 95) / 10; return NUM(`Um pacote de arroz tem ${nf(v)} kg. Quantos gramas ele tem?`, Math.round(v * 1000), [`1 kg = 1000 g.`, `${m(`${nl(v)} \\times 1000 = ${Math.round(v * 1000)}`)}.`, `São ${Math.round(v * 1000)} g.`], 'fácil'); }
   const h = R(1, 4), mi = P([10, 15, 20, 25, 30, 40, 45, 50]); return NUM(`Um filme dura ${h} h ${mi} min. Quantos minutos ele dura no total?`, h * 60 + mi, [`1 h = 60 min, então ${h} h = ${h * 60} min.`, `${m(`${h * 60} + ${mi} = ${h * 60 + mi}`)} minutos.`], 'médio'); }
];
G.EF06MA30 = [
 () => { const v = R(2, 8), a = R(2, 8), g = R(2, 8), n = v + a + g;
   const x = mcF([a, n], [[v, n], [g, n], [a, n - a], [1, 3], [a, v + g + 1]]);
   return MC(`Uma urna tem ${v} bolas vermelhas, ${a} azuis e ${g} verdes. Sorteando uma bola ao acaso, qual a probabilidade de ela ser azul?`, x.o, x.r,
   [`Casos possíveis: ${m(`${v} + ${a} + ${g} = ${n}`)}.`, `Casos favoráveis (azuis): ${a}.`, `${m(`P = \\frac{${a}}{${n}}${gcd(a, n) > 1 ? ' = ' + fr(a, n) : ''}`)}.`], 'fácil'); },
 () => { const ev = P([['um número par', 3, '2, 4 e 6'], ['um múltiplo de 3', 2, '3 e 6'], ['um número primo', 3, '2, 3 e 5'], ['um divisor de 6', 4, '1, 2, 3 e 6'], ['um número maior que 4', 2, '5 e 6'], ['um número menor que 3', 2, '1 e 2'], ['o número 7', 0, 'nenhum']]);
   const x = mcF([ev[1], 6], [[ev[1] + 1, 6], [1, 6], [ev[1], 3], [5, 6], [1, 1]]);
   return MC(`Ao lançar um dado comum de 6 faces, qual a probabilidade de sair ${ev[0]}?`, x.o, x.r,
   [`Casos possíveis: 1, 2, 3, 4, 5, 6 → 6 casos.`, `Casos favoráveis: ${ev[2]} → ${ev[1]} caso(s).`, `${m(`P = \\frac{${ev[1]}}{6}${ev[1] && gcd(ev[1], 6) > 1 ? ' = ' + fr(ev[1], 6) : ''}`)}${ev[1] === 0 ? ' — evento impossível.' : '.'}`], 'fácil'); },
 () => { const N = P([10, 20, 25, 50, 100]), k = R(1, Math.min(N / 2, 20)); const pct = k * 100 / N;
   return NUM(`Numa rifa com ${N} números, Bia comprou ${k}. Qual a probabilidade, em porcentagem, de Bia ganhar? (digite só o número)`, pct,
   [`${m(`P = \\frac{${k}}{${N}}`)}.`, `Em decimal: ${m(`${nl(k / N)}`)}.`, `Em porcentagem: ${m(`${nl(k / N)} \\times 100 = ${nl(pct)}\\%`)}.`], 'médio'); }
];
G.EF07MA04 = [
 () => { const a = R(2, 20), b = R(2, 20), c = R(2, 20), r = -a + b + c;
   return NUM(`Calcule: ${m(`(-${a}) + ${b} - (-${c})`)}`, r,
   [`${m(`-(-${c}) = +${c}`)}, então fica ${m(`-${a} + ${b} + ${c}`)}.`, `${m(`-${a} + ${b} = ${b - a}`)}.`, `${m(`${par(b - a)} + ${c} = ${r}`)}.`], 'médio'); },
 () => { const t = R(2, 12), d = R(3, 25), r = -t + d;
   return NUM(`Às 6h, um termômetro em Urubici (SC) marcava ${m(`-${t}^\\circ\\text{C}`)}. Até o meio-dia, a temperatura subiu ${d} °C. Qual a temperatura ao meio-dia, em °C?`, r,
   [`Subir ${d} graus é somar ${d}.`, `${m(`-${t} + ${d} = ${r}`)}.`, `A temperatura ao meio-dia era ${r} °C.`], 'fácil'); },
 () => { const a = R(2, 12), b = R(2, 12), k = P(['mm', 'mp', 'div']); let e, r, s;
   if (k === 'mm') { e = `(-${a}) \\cdot (-${b})`; r = a * b; s = 'Sinais iguais → resultado positivo.'; }
   else if (k === 'mp') { e = `(-${a}) \\cdot (+${b})`; r = -a * b; s = 'Sinais diferentes → resultado negativo.'; }
   else { e = `(-${a * b}) \\div (+${b})`; r = -a; s = 'Sinais diferentes → resultado negativo.'; }
   const c = m(String(r)); return MC(`Qual o resultado de ${m(e)}?`, mc(c, [m(String(-r)), m(String(k === 'div' ? -(a * b - b) : r > 0 ? -(a + b) : a + b)), m(String(k === 'div' ? a * b * b : r > 0 ? a + b : -(a + b))), m(String(r + (r > 0 ? 1 : -1)))]), c,
   [s, `Módulo: ${k === 'div' ? `${a * b} ÷ ${b} = ${a}` : `${a} × ${b} = ${a * b}`}.`, `Resultado: ${m(String(r))}.`], 'fácil'); }
];
G.EF07MA18 = [
 () => { let x; do { x = R(-6, 12); } while (!x); const a = R(2, 9); let b; do { b = R(-15, 20); } while (!b); const c = a * x + b;
   const eq = `${a}x ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${c}`;
   return NUM(`Resolva a equação ${m(eq)}.`, x,
   [`${b > 0 ? 'Subtraia' : 'Some'} ${Math.abs(b)} nos dois membros: ${m(`${a}x = ${c - b}`)}.`, `Divida por ${a}: ${m(`x = \\frac{${c - b}}{${a}} = ${x}`)}.`, `Conferindo: ${m(`${a}\\cdot ${par(x)} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${c}`)} ✔`], 'médio'); },
 () => { const [a, w] = P([[2, 'O dobro'], [3, 'O triplo'], [4, 'O quádruplo'], [5, 'O quíntuplo']]), x = R(3, 25), b = R(2, 30), c = a * x + b;
   return NUM(`${w} de um número, somado a ${b}, resulta em ${c}. Qual é esse número?`, x,
   [`Equação: ${m(`${a}x + ${b} = ${c}`)}.`, `${m(`${a}x = ${c} - ${b} = ${c - b}`)}.`, `${m(`x = ${c - b} \\div ${a} = ${x}`)}.`], 'médio'); },
 () => { const x = R(10, 60), k = R(3, 25), t = 2 * x + k;
   return NUM(`Pedro e João têm, juntos, ${t} figurinhas. João tem ${k} figurinhas a mais que Pedro. Quantas figurinhas tem Pedro?`, x,
   [`Pedro: ${m('x')}; João: ${m(`x + ${k}`)}.`, `${m(`x + x + ${k} = ${t} \\Rightarrow 2x = ${t - k}`)}.`, `${m(`x = ${x}`)}. Pedro tem ${x} figurinhas.`], 'difícil'); }
];
G.EF07MA24 = [
 () => { const a = R(20, 90), b = R(20, 150 - a), c = 180 - a - b;
   return NUM(`Em um triângulo, dois ângulos internos medem ${a}° e ${b}°. Quanto mede o terceiro ângulo, em graus?`, c,
   [`A soma dos ângulos internos é 180°.`, `${m(`${a} + ${b} = ${a + b}`)}.`, `${m(`180 - ${a + b} = ${c}`)} → ${c}°.`], 'fácil'); },
 () => { const ok = (() => { let a, b, c; do { a = R(3, 12); b = R(3, 12); c = R(3, 12); } while (Math.max(a, b, c) >= a + b + c - Math.max(a, b, c)); return [a, b, c]; })();
   const bad = []; while (bad.length < 3) { const a = R(2, 8), b = R(2, 8), c = a + b + R(0, 5); const s = `${a} cm, ${b} cm e ${c} cm`; if (!bad.includes(s)) bad.push(s); }
   const c = `${ok[0]} cm, ${ok[1]} cm e ${ok[2]} cm`; const mx = Math.max(...ok);
   return MC(`Com qual trio de medidas é possível construir um triângulo?`, mc(c, bad), c,
   [`Condição: o maior lado deve ser <b>menor</b> que a soma dos outros dois.`, `${c}: ${mx} < ${ok.reduce((s, v) => s + v, 0) - mx} ✔`, `Nos outros trios, o maior lado é maior ou igual à soma dos outros dois.`], 'médio'); },
 () => { const v = 2 * R(10, 70), b = (180 - v) / 2;
   return NUM(`Um triângulo isósceles tem o ângulo do vértice (entre os lados iguais) medindo ${v}°. Quanto mede cada ângulo da base?`, b,
   [`Os ângulos da base do isósceles são iguais: chame de ${m('x')}.`, `${m(`${v} + 2x = 180 \\Rightarrow 2x = ${180 - v}`)}.`, `${m(`x = ${b}`)} → cada ângulo da base mede ${b}°.`], 'difícil'); }
];
G.EF07MA32 = [
 () => { const W = 2 * R(3, 8), H = R(3, 7), h = R(2, 5), A = W * H + W * h / 2;
   return NUM(`A fachada de uma casinha é formada por um retângulo e um triângulo, como na figura. Qual a área total, em m²?`, A,
   [`Retângulo: ${m(`${W} \\cdot ${H} = ${W * H}`)} m².`, `Triângulo: ${m(`\\frac{${W} \\cdot ${h}}{2} = ${W * h / 2}`)} m².`, `Total: ${m(`${W * H} + ${W * h / 2} = ${A}`)} m².`], 'médio', 0.011, figHouse(W, H, h)); },
 () => { const b = R(4, 16), h = 2 * R(2, 8);
   return NUM(`Um canteiro triangular tem base ${b} m e altura ${h} m. Qual a sua área, em m²?`, b * h / 2,
   [`O triângulo é metade de um retângulo ${b} × ${h}.`, `${m(`\\frac{${b} \\cdot ${h}}{2} = \\frac{${b * h}}{2} = ${b * h / 2}`)} m².`], 'fácil'); },
 () => { const a = R(3, 8), b = R(5, 10), c = R(3, 8), d = R(2, b - 1), A = a * b + c * d;
   return NUM(`Um terreno tem o formato da figura, composta por dois retângulos. Qual a área total, em m²?`, A,
   [`Retângulo azul: ${m(`${a} \\cdot ${b} = ${a * b}`)} m².`, `Retângulo amarelo: ${m(`${c} \\cdot ${d} = ${c * d}`)} m².`, `Total: ${m(`${a * b} + ${c * d} = ${A}`)} m².`], 'médio', 0.011, figL(a, b, c, d)); }
];
G.EF07MA35 = [
 () => { const n = P([4, 5]); let v; do { v = Array.from({ length: n }, () => R(4, 10)); } while ((v.reduce((s, x) => s + x, 0) * 10) % n); const s = v.reduce((a, x) => a + x, 0);
   return NUM(`As notas de Luana em ${n} provas foram ${v.join(', ')}. Qual é a média aritmética das notas?`, s / n,
   [`Soma: ${m(v.join(' + ') + ' = ' + s)}.`, `Média: ${m(`\\frac{${s}}{${n}} = ${nl(s / n)}`)}.`], 'fácil'); },
 () => { const v = Array.from({ length: 6 }, () => R(-5, 18)); const mx = Math.max(...v), mn = Math.min(...v);
   return NUM(`As temperaturas mínimas (°C) de uma cidade em 6 dias foram: ${v.join('; ')}. Qual a amplitude desses dados?`, mx - mn,
   [`Maior valor: ${mx}. Menor valor: ${mn}.`, `Amplitude: ${m(`${mx} - ${par(mn)} = ${mx - mn}`)}.`], 'médio'); },
 () => { let a, b, x, md; do { md = R(5, 8); a = R(3, 10); b = R(3, 10); x = 3 * md - a - b; } while (x < 0 || x > 10);
   return NUM(`Para passar de ano, Caio precisa de média ${md} em 3 provas. Ele tirou ${a} e ${b} nas duas primeiras. Quanto ele precisa tirar na terceira para ficar exatamente com média ${md}?`, x,
   [`Soma necessária: ${m(`${md} \\times 3 = ${3 * md}`)}.`, `Já tem: ${m(`${a} + ${b} = ${a + b}`)}.`, `Falta: ${m(`${3 * md} - ${a + b} = ${x}`)}.`], 'difícil'); }
];
G.EF08MA04 = [
 () => { const p = P([5, 10, 12, 15, 20, 25, 30, 40, 75]), V = 20 * R(2, 40), r = p * V / 100;
   return NUM(`Quanto é ${p}% de ${V}?`, r, [`${m(`${p}\\% = \\frac{${p}}{100}`)}.`, `${m(`\\frac{${p}}{100} \\cdot ${V} = ${nl(r)}`)}.`], 'fácil'); },
 () => { const d = P([10, 15, 20, 25, 30, 40]), V = 10 * R(5, 60), r = V * (100 - d) / 100;
   return NUM(`Um fone de ouvido custa R$ ${V}. Na promoção, tem ${d}% de desconto. Qual o preço final, em reais?`, r,
   [`Com ${d}% de desconto, paga-se ${100 - d}% do preço.`, `${m(`${nl((100 - d) / 100)} \\cdot ${V} = ${nl(r)}`)}.`, `Preço final: R$ ${r.toFixed(2).replace('.', ',')}.`], 'médio'); },
 () => { const t = P([20, 25, 40, 50, 80, 200]), pct = P([5, 10, 20, 25, 40, 60, 75]), x = t * pct / 100;
   if (!Number.isInteger(x)) return G.EF08MA04[0]();
   return NUM(`Em uma turma de ${t} alunos, ${x} preferem vôlei. Que porcentagem da turma prefere vôlei? (digite só o número)`, pct,
   [`Parte ÷ todo: ${m(`\\frac{${x}}{${t}} = ${nl(x / t)}`)}.`, `${m(`${nl(x / t)} \\times 100 = ${pct}\\%`)}.`], 'médio'); }
];
G.EF08MA08 = [
 () => { const x = R(5, 30), y = R(1, x - 1), S = x + y, D = x - y;
   return NUM(`A soma de dois números é ${S} e a diferença entre eles é ${D}. Qual é o maior número?`, x,
   [`${m(`\\begin{cases} x + y = ${S} \\\\ x - y = ${D} \\end{cases}`)}`, `Somando as equações: ${m(`2x = ${S + D}`)}.`, `${m(`x = ${x}`)} (e ${m(`y = ${y}`)}).`], 'médio'); },
 () => { const c = R(3, 20), g = R(3, 25), H = c + g, F = 4 * c + 2 * g;
   return NUM(`Num sítio há galinhas e coelhos, num total de ${H} cabeças e ${F} pés. Quantos coelhos há?`, c,
   [`${m(`\\begin{cases} g + c = ${H} \\\\ 2g + 4c = ${F} \\end{cases}`)}`, `Multiplique a 1ª por 2: ${m(`2g + 2c = ${2 * H}`)}.`, `Subtraindo: ${m(`2c = ${F - 2 * H} \\Rightarrow c = ${c}`)}.`], 'difícil'); },
 () => { const a = P([2, 3]), x = R(3, 15), y = R(1, 8), A = a * x + y, B = x + y;
   return NUM(`${a} cadernos e 1 caneta custam R$ ${A}. Já 1 caderno e 1 caneta custam R$ ${B}. Qual o preço de um caderno, em reais?`, x,
   [`${m(`\\begin{cases} ${a}x + y = ${A} \\\\ x + y = ${B} \\end{cases}`)}`, `Subtraindo a 2ª da 1ª: ${m(`${a - 1 === 1 ? '' : a - 1}x = ${A - B}`)}.`, `${m(`x = ${x}`)} → o caderno custa R$ ${x}.`], 'médio'); }
];
G.EF08MA17 = [
 () => { let p, q, r, s, x; do { p = R(2, 4); q = p + R(1, 3); x = R(5, 20); r = R(5, 40); s = r - (q - p) * x; } while (s === 0 || q * x + s <= 0 || 2 * (p * x + r) >= 180);
   const e2 = `${q}x ${s > 0 ? '+' : '-'} ${Math.abs(s)}`;
   return NUM(`A bissetriz de um ângulo o divide em duas partes que medem ${m(`(${p}x + ${r})^\\circ`)} e ${m(`(${e2})^\\circ`)}. Qual o valor de ${m('x')}?`, x,
   [`A bissetriz divide o ângulo em duas partes <b>iguais</b>.`, `${m(`${p}x + ${r} = ${e2}`)}.`, `${m(`${r} ${s > 0 ? '-' : '+'} ${Math.abs(s)} = ${q}x - ${p}x \\Rightarrow ${q - p === 1 ? '' : q - p}x = ${r - s}`)}.`, `${m(`x = ${x}`)}.`], 'médio'); },
 () => { let p, q, r, s, x; do { p = R(1, 3); q = p + R(1, 2); x = R(2, 9); r = R(3, 15); s = r - (q - p) * x; } while (s === 0 || q * x + s <= 0);
   const L = p * x + r, e1 = `${p === 1 ? '' : p}x + ${r}`, e2 = `${q}x ${s > 0 ? '+' : '-'} ${Math.abs(s)}`;
   return NUM(`O ponto P está na mediatriz do segmento AB. Sabendo que ${m(`PA = ${e1}`)} e ${m(`PB = ${e2}`)} (em cm), quanto mede PA?`, L,
   [`Todo ponto da mediatriz é equidistante de A e B: ${m('PA = PB')}.`, `${m(`${e1} = ${e2} \\Rightarrow x = ${x}`)}.`, `${m(`PA = ${p === 1 ? '' : p + ' \\cdot '}${x} + ${r} = ${L}`)} cm.`], 'difícil'); },
 () => { const k = P(['med', 'bis']);
   if (k === 'med') { const c = 'Equidistante de A e de B'; return MC(`Todo ponto da mediatriz de um segmento AB é:`, mc(c, ['Equidistante dos lados de um ângulo', 'Sempre o ponto médio de AB', 'Mais próximo de A do que de B']), c,
     ['A mediatriz é o lugar geométrico dos pontos que estão à mesma distância de A e de B.', 'O ponto médio é apenas UM dos pontos da mediatriz.'], 'fácil'); }
   const c = 'Equidistante dos dois lados do ângulo'; return MC(`Todo ponto da bissetriz de um ângulo é:`, mc(c, ['Equidistante das extremidades de um segmento', 'Sempre o vértice do ângulo', 'Mais próximo de um lado do que do outro']), c,
     ['A bissetriz é o lugar geométrico dos pontos que estão à mesma distância dos dois lados do ângulo.', '“Equidistante das extremidades de um segmento” descreve a mediatriz.'], 'fácil'); }
];
G.EF08MA19 = [
 () => { const useD = Math.random() < .4, r = R(2, 12), A = 3.14 * r * r;
   return NUM(`Uma pizza circular tem ${useD ? 'diâmetro de ' + 2 * r : 'raio de ' + r} cm. Qual a sua área, em cm²? (use ${m('\\pi \\approx 3{,}14')})`, A,
   [...(useD ? [`Raio = diâmetro ÷ 2 = ${r} cm.`] : []), `${m(`A = \\pi r^2 = 3{,}14 \\cdot ${r}^2 = 3{,}14 \\cdot ${r * r}`)}.`, `${m(`A = ${nl(A)}`)} cm².`], useD ? 'difícil' : 'médio', 0.06); },
 () => { const B = R(8, 20), b = R(3, B - 2), h = 2 * R(2, 8), A = (B + b) * h / 2;
   return NUM(`Um terreno tem a forma de trapézio, com bases de ${B} m e ${b} m e altura de ${h} m. Qual a área, em m²?`, A,
   [`${m(`A = \\frac{(B + b)\\,h}{2}`)}.`, `${m(`A = \\frac{(${B} + ${b}) \\cdot ${h}}{2} = \\frac{${B + b} \\cdot ${h}}{2}`)}.`, `${m(`A = ${A}`)} m².`], 'médio'); },
 () => { const D = 2 * R(3, 12), d = R(3, D - 1), A = D * d / 2;
   return NUM(`Uma pipa tem a forma de losango, com diagonais de ${D} cm e ${d} cm. Qual a área da pipa, em cm²?`, A,
   [`${m(`A = \\frac{D \\cdot d}{2}`)}.`, `${m(`A = \\frac{${D} \\cdot ${d}}{2} = ${A}`)} cm².`], 'fácil'); }
];
G.EF08MA22 = [
 () => { const c = R(2, 6), b = R(2, 5), t = R(2, 4);
   return NUM(`Lara tem ${c} camisetas, ${b} bermudas e ${t} pares de tênis. De quantas maneiras diferentes ela pode se vestir usando uma peça de cada tipo?`, c * b * t,
   [`Princípio multiplicativo: multiplique as possibilidades de cada etapa.`, `${m(`${c} \\cdot ${b} \\cdot ${t} = ${c * b * t}`)} maneiras.`], 'fácil'); },
 () => { const ev = P([['número par', 3], ['número maior que 4', 2], ['número primo', 3], ['o número 6', 1], ['número menor que 5', 4]]), face = P(['cara', 'coroa']);
   const x = mcF([ev[1], 12], [[ev[1], 6], [1, 2], [ev[1] + 1, 12], [ev[1], 8], [1, 12]]);
   return MC(`Lança-se uma moeda e um dado comum. Qual a probabilidade de sair ${face} e ${ev[0]}?`, x.o, x.r,
   [`Espaço amostral: ${m('2 \\cdot 6 = 12')} resultados.`, `Favoráveis: ${face} com ${ev[0]} → ${ev[1]} resultado(s).`, `${m(`P = \\frac{${ev[1]}}{12}${gcd(ev[1], 12) > 1 ? ' = ' + fr(ev[1], 12) : ''}`)}.`], 'médio'); },
 () => { const s = R(3, 11), w = 6 - Math.abs(s - 7); const pairs = []; for (let i = 1; i <= 6; i++) { const j = s - i; if (j >= 1 && j <= 6) pairs.push(`(${i},${j})`); }
   const x = mcF([w, 36], [[w, 12], [1, 6], [w + 1, 36], [w, 11], [1, 11]]);
   return MC(`Lançam-se dois dados comuns. Qual a probabilidade de a soma das faces ser ${s}?`, x.o, x.r,
   [`Espaço amostral: ${m('6 \\cdot 6 = 36')} pares.`, `Pares com soma ${s}: ${pairs.join(', ')} → ${w} casos.`, `${m(`P = \\frac{${w}}{36}${gcd(w, 36) > 1 ? ' = ' + fr(w, 36) : ''}`)}.`], 'difícil'); }
];
G.EF09MA03 = [
 () => { const [a, p, q, v] = P([[8, 2, 3, 4], [27, 1, 3, 3], [16, 3, 4, 8], [4, 3, 2, 8], [25, 1, 2, 5], [32, 2, 5, 4], [81, 3, 4, 27], [64, 2, 3, 16], [9, 3, 2, 27], [125, 2, 3, 25], [100, 3, 2, 1000], [27, 2, 3, 9], [16, 1, 4, 2], [36, 3, 2, 216]]);
   const root = Math.round(Math.pow(a, 1 / q));
   const ds = [Math.round(a * p / q), root, v * 2, v + root, a * p].filter(x => x !== v).map(x => m(String(x)));
   return MC(`Quanto vale ${m(`${a}^{\\frac{${p}}{${q}}}`)}?`, mc(m(String(v)), ds), m(String(v)),
   [`${m(`a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m`)}.`, `${m(`\\sqrt[${q === 2 ? '' : q}]{${a}} = ${root}`)}.`, `${m(`${root}^{${p}} = ${v}`)}.`], 'médio'); },
 () => { const k = R(2, 6); let b; do { b = P([2, 3, 5, 6, 7]); } while (b === k); const n = k * k * b; const c = m(`${k}\\sqrt{${b}}`);
   return MC(`Qual é a forma simplificada de ${m(`\\sqrt{${n}}`)}?`, mc(c, [m(`${b}\\sqrt{${k}}`), m(`${k * k}\\sqrt{${b}}`), m(`${k}\\sqrt{${k * b}}`), m(`${b}\\sqrt{${k * k}}`)]), c,
   [`Decomponha: ${m(`${n} = ${k * k} \\cdot ${b}`)}, e ${k * k} é quadrado perfeito.`, `${m(`\\sqrt{${n}} = \\sqrt{${k * k}} \\cdot \\sqrt{${b}} = ${k}\\sqrt{${b}}`)}.`], 'médio'); },
 () => { const [b, e] = P([[2, 1], [2, 2], [2, 3], [4, 1], [4, 2], [5, 1], [5, 2], [10, 1], [10, 2], [10, 3]]), v = 1 / Math.pow(b, e);
   return NUM(`Calcule ${m(`${b}^{-${e}}`)} e escreva o resultado na forma decimal.`, v,
   [`${m(`a^{-n} = \\frac{1}{a^n}`)}.`, `${m(`${b}^{-${e}} = \\frac{1}{${b}^{${e}}} = \\frac{1}{${Math.pow(b, e)}}`)}.`, `Em decimal: ${m(String(v).replace('.', '{,}'))}.`], 'fácil', 0.0001); }
];
G.EF09MA09 = [
 () => { const a = R(2, 9), sg = P(['+', '-']); const c = m(`x^2 ${sg} ${2 * a}x + ${a * a}`);
   return MC(`Qual é o desenvolvimento de ${m(`(x ${sg} ${a})^2`)}?`, mc(c, [m(`x^2 + ${a * a}`), m(`x^2 ${sg} ${a}x + ${a * a}`), m(`x^2 ${sg} ${2 * a}x + ${2 * a}`), m(`x^2 - ${a * a}`)]), c,
   [`${m(`(a ${sg} b)^2 = a^2 ${sg} 2ab + b^2`)}.`, `${m(`x^2 ${sg} 2\\cdot x \\cdot ${a} + ${a}^2`)}.`, `${c}.`], 'fácil'); },
 () => { const a = R(2, 12); const c = m(`(x - ${a})(x + ${a})`);
   return MC(`Qual é a forma fatorada de ${m(`x^2 - ${a * a}`)}?`, mc(c, [m(`(x - ${a})^2`), m(`(x + ${a})^2`), m(`(x - ${a * a})(x + 1)`), m(`x(x - ${a})`)]), c,
   [`É uma diferença de dois quadrados: ${m(`x^2 - ${a}^2`)}.`, `${m(`a^2 - b^2 = (a - b)(a + b)`)}.`, `${c}.`], 'médio'); },
 () => { let r1, r2; do { r1 = R(-6, 9); r2 = R(-6, 9); } while (r1 === r2 || !r1 || !r2); const S = r1 + r2, Pp = r1 * r2;
   const f = r => `(x ${r > 0 ? '-' : '+'} ${Math.abs(r)})`;
   return NUM(`Resolva ${m(poly(-S, Pp) + ' = 0')} por fatoração. Qual é a <b>maior</b> raiz?`, Math.max(r1, r2),
   [`Procure dois números com soma ${S} e produto ${Pp}: ${r1} e ${r2}.`, `${m(`${f(r1)}${f(r2)} = 0`)}.`, `${m(`x = ${r1}`)} ou ${m(`x = ${r2}`)}. Maior raiz: ${Math.max(r1, r2)}.`], 'difícil'); }
];
G.EF09MA14 = [
 () => { const [a, b, c] = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10]]), k = P([1, 1, 2, 3]);
   const A = a * k, B = b * k, C = c * k;
   return NUM(`Os catetos de um triângulo retângulo medem ${A} cm e ${B} cm. Quanto mede a hipotenusa, em cm?`, C,
   [`${m(`c^2 = a^2 + b^2`)}.`, `${m(`c^2 = ${A}^2 + ${B}^2 = ${A * A} + ${B * B} = ${C * C}`)}.`, `${m(`c = \\sqrt{${C * C}} = ${C}`)} cm.`], 'médio', 0.011, figTri(`${B} cm`, `${A} cm`, 'c')); },
 () => { const [a, b, c] = P([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [12, 16, 20]]);
   return NUM(`Uma escada de ${c} m está apoiada em um muro. O pé da escada está a ${a} m do muro. A que altura do chão a escada toca o muro, em metros?`, b,
   [`A escada é a hipotenusa: ${m(`${c}^2 = ${a}^2 + h^2`)}.`, `${m(`h^2 = ${c * c} - ${a * a} = ${b * b}`)}.`, `${m(`h = ${b}`)} m.`], 'médio'); },
 () => { const a = R(2, 9), b = R(2, 9), t = R(2, 4), c = a * t, x = b * t;
   return NUM(`Três retas paralelas são cortadas por duas transversais. Na primeira transversal, os segmentos medem ${a} cm e ${b} cm. Na segunda, o segmento correspondente ao de ${a} cm mede ${c} cm. Quanto mede o outro segmento, em cm?`, x,
   [`Teorema de Tales: ${m(`\\frac{${a}}{${b}} = \\frac{${c}}{x}`)}.`, `${m(`${a}x = ${b} \\cdot ${c} = ${b * c}`)}.`, `${m(`x = ${x}`)} cm.`], 'difícil'); }
];
G.EF09MA19 = [
 () => { const a = 10 * R(2, 8), b = 10 * R(2, 5), c = 10 * R(2, 5), V = a * b * c;
   return NUM(`Um aquário tem a forma de bloco retangular com ${a} cm de comprimento, ${b} cm de largura e ${c} cm de altura. Quantos litros de água cabem nele?`, V / 1000,
   [`${m(`V = ${a} \\cdot ${b} \\cdot ${c} = ${V}`)} cm³.`, `${m(`1000\\,\\text{cm}^3 = 1\\,\\text{L}`)}.`, `${m(`${V} \\div 1000 = ${nl(V / 1000)}`)} L.`], 'médio'); },
 () => { const r = R(1, 6), h = R(3, 15), V = 3.14 * r * r * h;
   return NUM(`Uma lata cilíndrica tem raio ${r} cm e altura ${h} cm. Qual o seu volume, em cm³? (use ${m('\\pi \\approx 3{,}14')})`, V,
   [`${m(`V = \\pi r^2 h`)}.`, `Área da base: ${m(`3{,}14 \\cdot ${r * r} = ${nl(3.14 * r * r)}`)}.`, `${m(`V = ${nl(3.14 * r * r)} \\cdot ${h} = ${nl(V)}`)} cm³.`], 'médio', 0.06); },
 () => { const b = 2 * R(2, 6), ht = R(2, 8), H = R(5, 20), V = b * ht / 2 * H;
   return NUM(`Uma barra de chocolate tem forma de prisma de base triangular. A base é um triângulo de ${b} cm de base e ${ht} cm de altura, e o comprimento da barra é ${H} cm. Qual o volume, em cm³?`, V,
   [`Área da base: ${m(`\\frac{${b} \\cdot ${ht}}{2} = ${b * ht / 2}`)} cm².`, `${m(`V = ${b * ht / 2} \\cdot ${H} = ${V}`)} cm³.`], 'difícil'); }
];
G.EF09MA20 = [
 () => { const r = R(2, 6), b = R(2, 6), n = r + b;
   const x = mcF([r * (r - 1), n * (n - 1)], [[r * r, n * n], [r, n], [r - 1, n - 1], [2 * r, n], [r * (r - 1), n * n]]);
   return MC(`Uma urna tem ${r} bolas vermelhas e ${b} azuis. Retiram-se duas bolas, uma após a outra, <b>sem reposição</b>. Qual a probabilidade de as duas serem vermelhas?`, x.o, x.r,
   [`Eventos dependentes: a 1ª retirada muda a 2ª.`, `1ª vermelha: ${m(`\\frac{${r}}{${n}}`)}. 2ª vermelha: ${m(`\\frac{${r - 1}}{${n - 1}}`)}.`, `${m(`P = \\frac{${r}}{${n}} \\cdot \\frac{${r - 1}}{${n - 1}} = \\frac{${r * (r - 1)}}{${n * (n - 1)}} = ${fr(r * (r - 1), n * (n - 1))}`)}.`], 'difícil'); },
 () => { const r = R(1, 6), b = R(1, 6), n = r + b;
   const x = mcF([r * r, n * n], [[r * (r - 1), n * (n - 1)], [r, n], [2 * r, n], [r, n * n], [r * r, n]]);
   return MC(`Uma urna tem ${r} bolas vermelhas e ${b} azuis. Retira-se uma bola, anota-se a cor e ela é <b>devolvida</b>. Repete-se o sorteio. Qual a probabilidade de sair vermelha nas duas vezes?`, x.o, x.r,
   [`Com reposição os eventos são independentes.`, `Cada sorteio: ${m(`\\frac{${r}}{${n}}`)}.`, `${m(`P = \\frac{${r}}{${n}} \\cdot \\frac{${r}}{${n}} = ${fr(r * r, n * n)}`)}.`], 'médio'); },
 () => { const sc = P([['Lançar uma moeda duas vezes e observar as faces.', 'Independentes'], ['Sortear dois alunos da turma para dois cargos diferentes (a mesma pessoa não pode ocupar os dois).', 'Dependentes'], ['Lançar um dado e depois girar uma roleta.', 'Independentes'], ['Tirar duas cartas de um baralho sem devolver a primeira.', 'Dependentes'], ['Sortear uma bola de uma urna, devolvê-la e sortear outra.', 'Independentes'], ['Escolher dois chocolates de uma caixa e comê-los, um após o outro.', 'Dependentes']]);
   return MC(`No experimento a seguir, os dois eventos são dependentes ou independentes?<br><i>${sc[0]}</i>`, mc(sc[1], ['Independentes', 'Dependentes', 'Impossíveis', 'Complementares']), sc[1],
   [`Pergunte: o primeiro resultado muda as chances do segundo?`, sc[1] === 'Dependentes' ? 'Sim: o que sai primeiro não volta, então o total de possibilidades muda → dependentes.' : 'Não: as possibilidades da segunda etapa continuam as mesmas → independentes.'], 'fácil'); }
];

function gerarQuestao(code) { return P(G[code])(); }
if (typeof module !== 'undefined') module.exports = { SK, G, UNITS, gerarQuestao, VIS };
