/** Recognize simple arXiv prose emphasis, preserving TeX math and all source text. */
export function abstractTextParts(source, arxivId) {
  let text = source;
  if (arxivId === '2611.25716v2') {
    // The PDF labels the reference to Yau's problem list [Yau92].
    text = source.replace(String.raw`\cite{Yau1992}`, '[Yau92]');
  } else if (arxivId === '2611.35598v1') {
    // The metadata omits the math delimiters around both dimension bounds.
    text = source.replace(String.raw`n\le3`, String.raw`$n\le3$`)
      .replace(String.raw`n\ge4`, String.raw`$n\ge4$`);
  } else if (arxivId === '2611.37427v1') {
    // Citation labels from the PDF and author-defined symbols from its TeX source.
    text = source.replace(String.raw`\cite{Dacosta-Duval2013}`, '[DCD13]')
      .replace(String.raw`\cite{Gaussier-Tsukamoto}`, '[GT22]')
      .replace(String.raw`\D_r`, String.raw`\mathbb{D}_r`)
      .replace(String.raw`\FS`, String.raw`\operatorname{FS}`);
  } else if (arxivId === '2611.37627v1') {
    text = source.replace(String.raw`\cite[Corollary~4.5]{SL}`, '[CL, Corollary 4.5]');
  } else if (arxivId === '2611.39609v1') {
    text = source.replace(String.raw`\rank W`, String.raw`\operatorname{rank} W`);
  } else if (arxivId === '2612.03310v1') {
    text = source.replace(String.raw`\Alb(Y)`, String.raw`\operatorname{Alb}(Y)`);
  } else if (arxivId === '2612.04996v1') {
    text = source.replaceAll(String.raw`\RCD(`, String.raw`\mathrm{RCD}(`)
      .replaceAll(String.raw`X_{\reg}`, String.raw`X_{\mathrm{reg}}`)
      .replaceAll(String.raw`\Supp\Delta`, String.raw`\operatorname{Supp}\Delta`);
  } else if (arxivId === '2612.13494v1') {
    text = source.replace(String.raw`Ib\'a\~nez N\'u\~nez`, 'Ibáñez Núñez');
  } else if (arxivId === '2612.14736v1') {
    text = source.replace(String.raw`\mQ`, String.raw`\mathbb{Q}`);
  } else if (arxivId === '2612.13279v1') {
    text = source.replace(String.raw`~\cite[Conjecture 5.2]{SZ26}`, ' [55, Conjecture 5.2]');
  } else if (arxivId === '2612.26812v1') {
    text = source.replace('Ueda class~', 'Ueda class\u00a0');
  } else if (arxivId === '2612.26941v1') {
    text = source.replace(String.raw`$\RR$`, String.raw`$\mathbb{R}$`);
  } else if (arxivId === '2612.36518v1') {
    text = source.replaceAll(String.raw`\w\Gr(`, String.raw`\mathrm{wGr}(`);
  } else if (arxivId === '2612.35430v1') {
    text = source.replaceAll(String.raw`B\'erczi`, 'Bérczi')
      .replaceAll(String.raw`L\"ubke`, 'Lübke');
  } else if (arxivId === '2612.37453v1') {
    text = source.replace(String.raw`\R-line bundle`, String.raw`$\mathbb{R}$-line bundle`);
  } else if (arxivId === '2612.03214v1') {
    text = source.replaceAll(String.raw`\SU(`, String.raw`\mathrm{SU}(`)
      .replaceAll(String.raw`$\Ahat$`, String.raw`$\widehat{A}$`);
  } else if (arxivId === '2612.48167v1') {
    text = source.replace(String.raw`\cite[Section~4.2]{LiuY26}`, '[Liu26, Section 4.2]');
  } else if (arxivId === '2612.43689v1') {
    text = source.replace("Amp\\`{e}re", 'Ampère');
  } else if (arxivId === '2612.43309v1') {
    text = source.replace(String.raw`\bar{\pd}`, String.raw`\bar{\partial}`);
  } else if (arxivId === '2612.42415v1') {
    // Operator and reference numbers as printed in Seyyedali's PDF abstract.
    text = source.replaceAll(String.raw`\ddbar`, String.raw`\sqrt{-1}\partial\bar{\partial}`)
      .replace(String.raw`\cite{MS}`, '[18]')
      .replace(String.raw`\cite{LWZ}`, '[17]')
      .replace(String.raw`\cite{JLZ}`, '[12]');
  }
  text = text.replaceAll(String.raw`K\"ahler`, 'Kähler')
    .replaceAll(String.raw`K\"{a}hler`, 'Kähler')
    .replaceAll(String.raw`B{\l}ocki`, 'Błocki')
    .replaceAll(String.raw`K\" ahler`, 'Kähler')
    .replaceAll(String.raw`k\"ahler`, 'kähler')
    .replaceAll(String.raw`P\u{a}un`, 'Păun')
    .replaceAll(String.raw`H\"older`, 'Hölder')
    .replaceAll(String.raw`Koll\'ar`, 'Kollár')
    .replaceAll(String.raw`Poincar\'e`, 'Poincaré')
    .replaceAll(String.raw`Sz\'ekelyhidi`, 'Székelyhidi')
    .replaceAll("Amp\\`ere", 'Ampère')
    .replaceAll(String.raw`\'etale`, 'étale')
    .replaceAll(String.raw`Teichm\"uller`, 'Teichmüller');
  const parts = [];
  // Consume math first so emphasis commands inside it remain MathJax's responsibility.
  const tokens = /\$\$[\s\S]*?\$\$|\$[^\n$]*?\$|\\emph\{([^{}]*)\}/g;
  let start = 0;
  for (const match of text.matchAll(tokens)) {
    if (match[1] === undefined) continue;
    if (match.index > start) parts.push({ text: text.slice(start, match.index), emphasis: false });
    parts.push({ text: match[1], emphasis: true });
    start = match.index + match[0].length;
  }
  if (start < text.length) parts.push({ text: text.slice(start), emphasis: false });
  return parts;
}
