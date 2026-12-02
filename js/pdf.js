/* ===================== GERAÇÃO DO PDF =====================
   Monta o PDF com a API de texto do jsPDF (texto selecionável, links clicáveis),
   a partir do modelo criado por buildReport() em logic.js.
   buildPdf(report, jsPDF) recebe o construtor para funcionar no navegador e no Node (testes). */

function buildPdf(report, jsPDF) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  const PAGE_W = 210, PAGE_H = 297, M = 18, BOTTOM = 20, W = PAGE_W - 2 * M;
  const C = {
    green: [31, 90, 61], greenDeep: [21, 63, 42], greenSoft: [228, 239, 231],
    terra: [180, 80, 31], terraSoft: [251, 236, 227],
    ink: [23, 32, 26], ink2: [63, 74, 66], ink3: [102, 112, 95],
    line: [222, 213, 191], bg: [247, 243, 234]
  };
  let y = M;

  /* Fontes padrão do PDF cobrem Latin-1/WinAnsi (acentos do português). Troca o resto. */
  const SUBS = { '→': '->', '←': '<-', '↗': '', '▸': '-', '•': '-', '“': '"', '”': '"', '‘': "'", '’': "'", '…': '...', ' ': ' ', ' ': ' ', '​': '' };
  const clean = (t) => plainText(t).replace(/[^\x20-\x7e -ÿ–—€]/g, ch => SUBS[ch] !== undefined ? SUBS[ch] : '');

  const fill = (c) => doc.setFillColor(...c), stroke = (c) => doc.setDrawColor(...c), color = (c) => doc.setTextColor(...c);
  function font(family, style, size, c) { doc.setFont(family, style); doc.setFontSize(size); if (c) color(c); }
  const lineH = (size, k = 1.4) => size * 0.3528 * k;
  function ensure(h) { if (y + h > PAGE_H - BOTTOM) { doc.addPage(); y = M; } }
  /* Mede com a MESMA fonte que será usada para desenhar (senão a quebra de linha sai errada). */
  function wrap(text, width, size = 11, style = 'normal', family = 'helvetica') {
    doc.setFont(family, style); doc.setFontSize(size);
    return doc.splitTextToSize(clean(text), width);
  }

  /* Escreve um parágrafo (quebra de página linha a linha). Retorna nada; avança y. */
  function paragraph(text, { x = M, width = W, size = 11, style = 'normal', family = 'helvetica', c = C.ink2, k = 1.45, link = null } = {}) {
    font(family, style, size, c);
    const lh = lineH(size, k);
    for (const ln of wrap(text, width, size, style, family)) {
      ensure(lh);
      if (link) doc.textWithLink(ln, x, y + lh * 0.75, { url: link }); else doc.text(ln, x, y + lh * 0.75);
      y += lh;
    }
  }

  function sectionTitle(label) {
    ensure(38);
    y += 4;
    fill(C.terraSoft); doc.roundedRect(M, y, 8, 8, 2, 2, 'F');
    fill(C.terra); doc.rect(M + 2.6, y + 2.6, 2.8, 2.8, 'F');
    font('times', 'bold', 16, C.ink); doc.text(clean(label), M + 12, y + 6);
    y += 11; stroke(C.line); doc.setLineWidth(0.3); doc.line(M, y, M + W, y); y += 5;
  }

  /* ---------- Capa / cabeçalho ---------- */
  fill(C.greenDeep); doc.rect(0, 0, PAGE_W, 34, 'F');
  font('times', 'bold', 22, [255, 255, 255]); doc.text('Terra Clara', M, 16);
  font('helvetica', 'normal', 9, [214, 230, 220]); doc.text('Assessoria documental em direito imobiliário', M, 22.5);
  font('helvetica', 'bold', 8.5, [255, 255, 255]); doc.text('RELATÓRIO PERSONALIZADO', PAGE_W - M, 15, { align: 'right' });
  font('helvetica', 'normal', 8.5, [214, 230, 220]); doc.text(clean(report.dateText), PAGE_W - M, 21, { align: 'right' });
  y = 42;
  font('helvetica', 'normal', 7.5, C.ink3);
  doc.text('UNIVALI · Escola de Ciências Jurídicas e Sociais', M, y);
  doc.text('Projeto de extensão Terra Nossa', PAGE_W - M, y, { align: 'right' });
  y += 8;

  // título
  const titleLines = wrap(report.path.title, W, 25, 'bold', 'times');
  font('times', 'bold', 25, C.ink);
  for (const ln of titleLines) { ensure(11); doc.text(ln, M, y + 8); y += 10.5; }
  y += 3;

  // meta
  const metas = [['PARA', report.name], ['ESTADO', report.state], ['EMITIDO EM', report.dateText]];
  const gap = 4, mw = (W - gap * 2) / 3;
  metas.forEach(([k, v], i) => {
    const x = M + i * (mw + gap);
    fill(C.bg); stroke(C.line); doc.setLineWidth(0.25); doc.roundedRect(x, y, mw, 15, 2.5, 2.5, 'FD');
    font('helvetica', 'bold', 6.5, C.ink3); doc.text(k, x + 3.5, y + 5);
    font('helvetica', 'bold', 9.5, C.ink);
    const val = doc.splitTextToSize(clean(v), mw - 7)[0] || '';
    doc.text(val, x + 3.5, y + 10.5);
  });
  y += 22;

  /* ---------- Caminho recomendado ---------- */
  const vTitle = wrap(report.path.verdictH, W - 14, 13.5, 'bold', 'times'), vText = wrap(report.path.verdictP, W - 14, 10.5);
  const vh = 9 + vTitle.length * lineH(13.5, 1.3) + 3 + vText.length * lineH(10.5, 1.45) + 8;
  ensure(Math.min(vh, 90));
  fill(C.green); doc.roundedRect(M, y, W, vh, 3.5, 3.5, 'F');
  font('helvetica', 'bold', 7, [255, 255, 255]); doc.text('CAMINHO RECOMENDADO', M + 7, y + 8);
  let vy = y + 8 + 3;
  font('times', 'bold', 13.5, [255, 255, 255]);
  for (const ln of vTitle) { vy += lineH(13.5, 1.3); doc.text(ln, M + 7, vy - 1); }
  vy += 3;
  font('helvetica', 'normal', 10.5, [235, 244, 238]);
  for (const ln of vText) { vy += lineH(10.5, 1.45); doc.text(ln, M + 7, vy - 1.2); }
  y += vh + 6;

  /* ---------- Passo a passo ---------- */
  sectionTitle('Passo a passo');
  report.path.steps.forEach(([title, detail], i) => {
    const tl = wrap(title, W - 14, 11.5, 'bold'), dl = wrap(detail, W - 14, 10.5);
    const h = tl.length * lineH(11.5, 1.3) + dl.length * lineH(10.5, 1.45) + 5;
    ensure(Math.min(h, 60));
    fill(C.green); doc.circle(M + 4.5, y + 4.5, 4.5, 'F');
    font('helvetica', 'bold', 10, [255, 255, 255]); doc.text(String(i + 1), M + 4.5, y + 5.9, { align: 'center' });
    const x0 = y;
    paragraph(title, { x: M + 14, width: W - 14, size: 11.5, style: 'bold', c: C.ink, k: 1.3 });
    paragraph(detail, { x: M + 14, width: W - 14, size: 10.5, c: C.ink2 });
    y = Math.max(y, x0 + 9) + 4;
  });

  /* ---------- Documentos ---------- */
  sectionTitle('Documentos que você vai reunir');
  const colW = (W - 6) / 2;
  for (let i = 0; i < report.path.docs.length; i += 2) {
    const pair = report.path.docs.slice(i, i + 2);
    const lines = pair.map(d => wrap(d, colW - 12, 10));
    const rowH = Math.max(...lines.map(l => l.length)) * lineH(10, 1.35) + 6;
    ensure(rowH + 2);
    pair.forEach((_, j) => {
      const x = M + j * (colW + 6);
      fill(C.bg); stroke(C.line); doc.setLineWidth(0.2); doc.roundedRect(x, y, colW, rowH, 2, 2, 'FD');
      stroke(C.green); doc.setLineWidth(0.5); fill([255, 255, 255]); doc.roundedRect(x + 3, y + 3.2, 3.6, 3.6, 0.8, 0.8, 'FD');
      font('helvetica', 'normal', 10, C.ink2);
      lines[j].forEach((ln, k) => doc.text(ln, x + 9, y + 5.9 + k * lineH(10, 1.35)));
    });
    y += rowH + 2.5;
  }
  y += 2;

  /* ---------- Onde buscar apoio ---------- */
  sectionTitle('Onde buscar apoio gratuito');
  const LABEL = { tel: 'Tel.', email: 'E-mail', site: 'Site' };
  for (const w of report.where) {
    const nameL = wrap(w.nome, W - 12, 11.5, 'bold'), descL = wrap(w.desc, W - 12, 9.8);
    const h = 6 + nameL.length * lineH(11.5, 1.3) + descL.length * lineH(9.8, 1.4)
      + (w.free ? 7 : 0) + w.contacts.reduce((a, c) => a + wrap(`${LABEL[c.kind]}: ${c.text}`, W - 12, 9.5, c.href ? 'bold' : 'normal').length * lineH(9.5, 1.4), 0) + (w.contacts.length ? 3 : 0) + 3;
    ensure(Math.min(h, 70));
    const top = y;
    fill([255, 255, 255]); stroke(C.line); doc.setLineWidth(0.35); doc.roundedRect(M, top, W, h, 3, 3, 'FD');
    y = top + 4.5;
    paragraph(w.nome, { x: M + 6, width: W - 12, size: 11.5, style: 'bold', c: C.ink, k: 1.3 });
    paragraph(w.desc, { x: M + 6, width: W - 12, size: 9.8, c: C.ink2, k: 1.4 });
    if (w.free) {
      y += 1.5; fill(C.greenSoft); doc.roundedRect(M + 6, y, 19, 5, 2.5, 2.5, 'F');
      font('helvetica', 'bold', 7, C.greenDeep); doc.text('GRATUITO', M + 8, y + 3.5); y += 6.5;
    }
    if (w.contacts.length) y += 1.5;
    for (const c of w.contacts) paragraph(`${LABEL[c.kind]}: ${c.text}`, { x: M + 6, width: W - 12, size: 9.5, c: c.href ? C.green : C.ink, style: c.href ? 'bold' : 'normal', k: 1.4, link: c.href || null });
    y = top + h + 4;
  }

  /* ---------- Base legal ---------- */
  sectionTitle('Base legal');
  for (const l of report.legal) {
    const dl = wrap(l.desc, W - 6, 9.5);
    ensure(lineH(10.5, 1.4) + dl.length * lineH(9.5, 1.4) + 4);
    paragraph(l.title, { x: M + 3, width: W - 6, size: 10.5, style: 'bold', c: l.url ? C.green : C.ink, link: l.url, k: 1.4 });
    paragraph(l.desc, { x: M + 3, width: W - 6, size: 9.5, c: C.ink2, k: 1.4 });
    y += 2;
  }

  /* ---------- Aviso ---------- */
  const disc = 'Este relatório é orientativo, gerado automaticamente a partir das suas respostas, e não substitui o acompanhamento de um(a) advogado(a) ou defensor(a) público(a). Procure a Defensoria Pública do seu estado ou um Núcleo de Prática Jurídica de universidade — ambos são gratuitos. Telefones e endereços mudam: confirme-os no site oficial do órgão antes de se deslocar.';
  const dLines = wrap(disc, W - 12, 9.3);
  const dh = 12 + dLines.length * lineH(9.3, 1.45);
  y += 4; ensure(dh);
  fill(C.terraSoft); stroke([240, 205, 184]); doc.setLineWidth(0.3); doc.roundedRect(M, y, W, dh, 3, 3, 'FD');
  font('helvetica', 'bold', 7, C.terra); doc.text('IMPORTANTE', M + 6, y + 6);
  font('helvetica', 'normal', 9.3, C.ink2);
  dLines.forEach((ln, i) => doc.text(ln, M + 6, y + 11 + i * lineH(9.3, 1.45)));
  y += dh;

  /* ---------- Rodapé em todas as páginas ---------- */
  const n = doc.getNumberOfPages();
  for (let p = 1; p <= n; p++) {
    doc.setPage(p);
    stroke(C.line); doc.setLineWidth(0.3); doc.line(M, PAGE_H - 14, PAGE_W - M, PAGE_H - 14);
    font('helvetica', 'normal', 8, C.ink3);
    doc.text('Terra Clara · orientação gratuita em direito imobiliário · UNIVALI', M, PAGE_H - 9);
    doc.text(`Página ${p} de ${n}`, PAGE_W - M, PAGE_H - 9, { align: 'right' });
  }

  doc.setProperties({
    title: 'Relatório Terra Clara — ' + clean(report.path.title),
    subject: 'Orientação para regularização de imóvel',
    author: 'Terra Clara · UNIVALI',
    keywords: 'direito imobiliário, regularização, usucapião'
  });
  if (doc.setLanguage) doc.setLanguage('pt-BR');
  return doc;
}
