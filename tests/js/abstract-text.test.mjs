import test from 'node:test';
import assert from 'node:assert/strict';
import { abstractTextParts } from '../../src/lib/abstract-text.mjs';

test('arXiv prose emphasis can contain inline mathematics without altering it', () => {
  const source = String.raw`We find \emph{exotic} components and \emph{$α$-bundles}.`;
  const parts = abstractTextParts(source);
  assert.equal(parts.map(p => p.text).join(''), 'We find exotic components and $α$-bundles.');
  assert.deepEqual(parts.filter(p => p.emphasis).map(p => p.text), ['exotic', '$α$-bundles']);
  assert.ok(source.includes(String.raw`\emph{exotic}`));
});
test('math and unsupported nested or unfinished prose commands remain unchanged', () => {
  for (const source of [String.raw`$\emph{x}$`, String.raw`$$\emph{x}$$`, String.raw`\emph{a{b}}`, String.raw`\emph{unfinished`]) {
    const parts = abstractTextParts(source);
    assert.equal(parts.map(p => p.text).join(''), source);
    assert.ok(parts.every(p => !p.emphasis));
  }
});
test('external markup remains plain text for Astro to escape', () => {
  const parts = abstractTextParts(String.raw`\emph{<img src=x onerror=alert(1)>} & outside`);
  assert.deepEqual(parts, [{text:'<img src=x onerror=alert(1)>',emphasis:true},{text:' & outside',emphasis:false}]);
});

test('the dimension bounds in Li’s v1 abstract are displayed as inline math', () => {
  const source = String.raw`when n\le3. For every n\ge4 we construct`;
  const display = id => abstractTextParts(source, id).map(part => part.text).join('');
  assert.equal(display('2611.35598v1'), String.raw`when $n\le3$. For every $n\ge4$ we construct`);
  assert.equal(display('2611.35598v2'), source);
});

test('version-specific abstract notation agrees with the source papers', () => {
  const brody = String.raw`\cite{Dacosta-Duval2013} \cite{Gaussier-Tsukamoto} \int_{\D_r}f^*ω_{\FS}`;
  const motivic = String.raw`In \cite[Corollary~4.5]{SL}`;
  const render = (source, id) => abstractTextParts(source, id).map(part => part.text).join('');
  const regular = String.raw`\RCD(-1,2n), X_{\reg}\setminus\Supp\Delta, \RCD(-1,2n)`;
  const genus = String.raw`\SU(3), $\Ahat$-genus, \SU(2)`;
  assert.equal(render(regular, '2612.04996v1'), String.raw`\mathrm{RCD}(-1,2n), X_{\mathrm{reg}}\setminus\operatorname{Supp}\Delta, \mathrm{RCD}(-1,2n)`);
  assert.equal(render(genus, '2612.03214v1'), String.raw`\mathrm{SU}(3), $\widehat{A}$-genus, \mathrm{SU}(2)`);
  assert.equal(render(regular, '2612.03214v1'), regular);
  assert.equal(render(genus, '2612.04996v1'), genus);
  assert.equal(render(brody, '2611.37427v1'), String.raw`[DCD13] [GT22] \int_{\mathbb{D}_r}f^*ω_{\operatorname{FS}}`);
  assert.equal(render(motivic, '2611.37627v1'), 'In [CL, Corollary 4.5]');
  assert.equal(render(brody, '2611.37627v1'), brody);
  assert.equal(render(motivic, '2611.37427v1'), motivic);
});

test('displays TeX spellings of names and the Arakelov paper’s rank notation', () => {
  const source = String.raw`K\"ahler, Teichm\"uller, $\rank W\ge2$`;
  const display = id => abstractTextParts(source, id).map(part => part.text).join('');
  assert.equal(display('2611.39609v1'), String.raw`Kähler, Teichmüller, $\operatorname{rank} W\ge2$`);
  assert.equal(display('2611.39609v2'), String.raw`Kähler, Teichmüller, $\rank W\ge2$`);
});

test('renders Hölder and Kollár in abstract prose and preserves adjacent math', () => {
  const source = String.raw`H\"older estimates in $L^p$ and Koll\'ar's conjecture`;
  assert.deepEqual(abstractTextParts(source), [
    { text: "Hölder estimates in $L^p$ and Kollár's conjecture", emphasis: false }
  ]);
});

test('renders lowercase kähler and Păun while retaining inline formulas', () => {
  const source = String.raw`k\"ahler, hyperk\"ahler, Cao-P\u{a}un and $K_X$`;
  assert.deepEqual(abstractTextParts(source), [
    { text: 'kähler, hyperkähler, Cao-Păun and $K_X$', emphasis: false }
  ]);
});

test('keeps Ueda class and its symbol together in the divisor abstract', () => {
  const source = String.raw`Ueda class~$(\gamma)$`;
  assert.equal(abstractTextParts(source, '2612.26812v1')[0].text, 'Ueda class\u00a0$(\\gamma)$');
  assert.equal(abstractTextParts(source, '2612.26812v2')[0].text, source);
});

test('renders the real coefficient field only in the Loginov abstract', () => {
  const source = String.raw`$\RR$-complementary`;
  assert.equal(abstractTextParts(source, '2612.26941v1')[0].text, String.raw`$\mathbb{R}$-complementary`);
  assert.equal(abstractTextParts(source, '2612.26941v2')[0].text, source);
});

test('renders weighted Grassmannians only in the matching Qureshi abstract', () => {
  const source = String.raw`$\w\Gr(2,5)$ and $\w\Gr(k,m)$`;
  assert.equal(abstractTextParts(source, '2612.36518v1')[0].text, String.raw`$\mathrm{wGr}(2,5)$ and $\mathrm{wGr}(k,m)$`);
  assert.equal(abstractTextParts(source, '2612.36518v2')[0].text, source);
});

test('renders Bérczi and Lübke without changing the moment map symbol', () => {
  const source = String.raw`B\'erczi-Kirwan, $\Omega$, L\"ubke-Teleman`;
  assert.equal(abstractTextParts(source, '2612.35430v1')[0].text, String.raw`Bérczi-Kirwan, $\Omega$, Lübke-Teleman`);
});

test('typesets the real line bundle notation only in the Apsley abstract', () => {
  const source = String.raw`an irrational \R-line bundle`;
  assert.equal(abstractTextParts(source, '2612.37453v1')[0].text, String.raw`an irrational $\mathbb{R}$-line bundle`);
  assert.equal(abstractTextParts(source, '2612.37453v2')[0].text, source);
});

test('renders both ddbar terms and PDF citations only for Seyyedali v1', () => {
  const source = String.raw`$\ddbar\varphi$ and $\omega+\ddbar\varphi$ (\cite{MS}), (\cite{LWZ}), (\cite{JLZ})`;
  const expected = String.raw`$\sqrt{-1}\partial\bar{\partial}\varphi$ and $\omega+\sqrt{-1}\partial\bar{\partial}\varphi$ ([18]), ([17]), ([12])`;
  assert.equal(abstractTextParts(source, '2612.42415v1')[0].text, expected);
  assert.equal(abstractTextParts(source, '2612.42415v2')[0].text, source);
});

test('expands the d-bar operator in the Liu, Xu and Zhang abstract only', () => {
  const source = String.raw`$\bar{\pd}$-equations`;
  assert.equal(abstractTextParts(source, '2612.43309v1')[0].text, String.raw`$\bar{\partial}$-equations`);
  assert.equal(abstractTextParts(source, '2612.43309v2')[0].text, source);
});

test('renders the PDF citation and braced accent only for their source versions', () => {
  const cite = String.raw`\cite[Section~4.2]{LiuY26}`;
  const accent = "Monge--Amp\\`{e}re";
  assert.equal(abstractTextParts(cite, '2612.48167v1')[0].text, '[Liu26, Section 4.2]');
  assert.equal(abstractTextParts(accent, '2612.43689v1')[0].text, 'Monge--Ampère');
  assert.equal(abstractTextParts(cite, '2612.48167v2')[0].text, cite);
  assert.equal(abstractTextParts(accent, '2612.43689v2')[0].text, accent);
});
