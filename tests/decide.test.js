// Executar: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ctx = vm.createContext({});
for (const f of ['logic.js', 'data.js']) {
  // const/let de topo não viram propriedades do contexto: expomos via var
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8')
    .replace(/^(const|let) /gm, 'var ');
  vm.runInContext(src, ctx, { filename: f });
}
const { QUESTIONS, PATHS, DEFENSORIAS, LEGAL_URLS, FEDERAL_CONTACTS,
        decidePath, pruneAnswers, getApplicableQuestions, getOptions } = ctx;
const clone = (o) => JSON.parse(JSON.stringify(o));

// Percorre todas as respostas possíveis seguindo o fluxo real do questionário.
function allFlows() {
  const out = [];
  (function walk(ans) {
    const q = getApplicableQuestions(ans).find(q => !(q.id in ans));
    if (!q) { out.push(clone(ans)); return; }
    for (const o of getOptions(q, ans)) { ans[q.id] = o.v; walk(ans); delete ans[q.id]; }
  })({});
  return out;
}

test('todo caminho decidido existe em PATHS', () => {
  for (const a of allFlows()) assert.ok(PATHS[decidePath(a)], JSON.stringify(a));
});

test('todos os caminhos de PATHS são alcançáveis pelo questionário', () => {
  const reached = new Set(allFlows().map(decidePath));
  const missing = Object.keys(PATHS).filter(k => !reached.has(k));
  assert.deepStrictEqual([...missing], []);
});

test('usucapião ordinária: contrato + 10 anos + posse pacífica', () => {
  assert.strictEqual(decidePath({ propertyType:'urbano', community:'nao', inherited:'nao',
    hasDocs:'sim_contrato', isRegistered:'nao', possessionTime:'10a15', peaceful:'sim',
    usage:'moradia', size:'med_urbano', otherProperty:'sim' }), 'usucapiao_ordinaria');
});

test('posse contestada sem documento vai para conflito (não REURB)', () => {
  assert.strictEqual(decidePath({ propertyType:'urbano', community:'nao', inherited:'nao',
    hasDocs:'nao', possessionTime:'mais15', peaceful:'nao', usage:'moradia',
    size:'peq_urbano', otherProperty:'nao' }), 'conflito');
});

test('rural especial exige moradia E produção', () => {
  const base = { propertyType:'rural', community:'nao', inherited:'nao', hasDocs:'nao',
    possessionTime:'5a10', peaceful:'sim', size:'peq_rural', otherProperty:'nao' };
  assert.strictEqual(decidePath({ ...base, usage:'ambos' }), 'usucapiao_rural_especial');
  assert.notStrictEqual(decidePath({ ...base, usage:'producao' }), 'usucapiao_rural_especial');
});

test('extraordinária em 10 anos com moradia; 15 anos sem uso', () => {
  const base = { propertyType:'urbano', community:'nao', inherited:'nao', hasDocs:'nao',
    peaceful:'sim', size:'med_urbano', otherProperty:'sim' };
  assert.strictEqual(decidePath({ ...base, possessionTime:'10a15', usage:'moradia' }), 'usucapiao_extraordinaria');
  assert.notStrictEqual(decidePath({ ...base, possessionTime:'10a15', usage:'nenhum' }), 'usucapiao_extraordinaria');
  assert.strictEqual(decidePath({ ...base, possessionTime:'mais15', usage:'nenhum' }), 'usucapiao_extraordinaria');
});

test('tipo "não sei" é inferido pelo tamanho; sem pista → orientação geral', () => {
  const base = { propertyType:'naosei', community:'nao', inherited:'nao', hasDocs:'nao',
    possessionTime:'menos5', peaceful:'sim', usage:'moradia', otherProperty:'sim' };
  assert.strictEqual(decidePath({ ...base, size:'peq_rural' }), 'regularizacao_rural');
  assert.strictEqual(decidePath({ ...base, size:'med_urbano' }), 'reurb');
  assert.strictEqual(decidePath({ ...base, size:'naosei' }), 'orientacao_geral');
});

test('editar resposta limpa respostas dependentes obsoletas', () => {
  const a = { propertyType:'urbano', community:'nao', inherited:'nao', hasDocs:'sim_contrato',
    isRegistered:'sim' };
  a.hasDocs = 'nao';                 // isRegistered deixa de ser perguntada
  pruneAnswers(a);
  assert.ok(!('isRegistered' in a));
  assert.notStrictEqual(decidePath(a), 'ja_regular');

  const b = { propertyType:'urbano', community:'nao', inherited:'nao', hasDocs:'nao',
    possessionTime:'mais15', peaceful:'sim', usage:'moradia', size:'peq_urbano', otherProperty:'nao' };
  b.community = 'quilombola'; pruneAnswers(b);
  assert.deepStrictEqual(Object.keys(b).sort(), ['community', 'propertyType']);
});

test('tamanho incompatível com o tipo é descartado', () => {
  const a = { propertyType:'urbano', community:'nao', inherited:'nao', hasDocs:'nao',
    possessionTime:'mais15', peaceful:'sim', usage:'moradia', size:'peq_urbano', otherProperty:'nao' };
  a.propertyType = 'rural'; pruneAnswers(a);
  assert.ok(!('size' in a));
});

test('opções de tamanho respeitam o tipo de imóvel', () => {
  const q = QUESTIONS.find(q => q.id === 'size');
  const vals = (t) => [...getOptions(q, { propertyType: t }).map(o => o.v)];
  assert.deepStrictEqual(vals('urbano'), ['peq_urbano', 'med_urbano', 'naosei']);
  assert.deepStrictEqual(vals('rural'),  ['peq_rural', 'med_rural', 'naosei']);
});

test('integridade dos dados: links legais e contatos referenciados existem', () => {
  for (const [k, p] of Object.entries(PATHS)) {
    for (const l of p.legal) if (l[2]) assert.ok(LEGAL_URLS[l[2]], `${k}: ${l[2]}`);
    for (const w of p.where) if (w.federal) assert.ok(FEDERAL_CONTACTS[w.federal], `${k}: ${w.federal}`);
  }
  assert.strictEqual(Object.keys(DEFENSORIAS).length, 27);
});

/* ---------- Relatório e PDF ---------- */
test('buildReport resolve a Defensoria do estado e o nome do arquivo', () => {
  const r = ctx.buildReport({ community: 'nao', inherited: 'sim_sem_inv' }, { name: 'José da Conceição', state: 'Santa Catarina' });
  assert.strictEqual(r.key, 'heranca_sem_inventario');
  assert.strictEqual(r.where[0].nome, ctx.DEFENSORIAS['Santa Catarina'].nome);
  assert.strictEqual(r.filename, 'terra-clara-relatorio-jose-da-conceicao.pdf');
});

test('plainText remove tags e entidades', () => {
  assert.strictEqual(ctx.plainText('<em>Olá</em> <span class="gloss">a &amp; b</span>'), 'Olá a & b');
});

test('gera PDF válido para todos os 16 caminhos, com acentos e sem erro', () => {
  const { jsPDF } = require('../js/vendor/jspdf.umd.min.js');
  const pdfSrc = fs.readFileSync(path.join(__dirname, '..', 'js', 'pdf.js'), 'utf8');
  vm.runInContext(pdfSrc.replace(/^(const|let) /gm, 'var '), ctx, { filename: 'pdf.js' });
  const answersByPath = {};
  for (const a of allFlows()) answersByPath[ctx.decidePath(a)] ??= a;
  assert.strictEqual(Object.keys(answersByPath).length, Object.keys(PATHS).length);
  for (const [key, answers] of Object.entries(answersByPath)) {
    const report = ctx.buildReport(answers, { name: 'Maria Conceição', state: 'Santa Catarina' });
    const doc = ctx.buildPdf(report, jsPDF);
    const bytes = Buffer.from(doc.output('arraybuffer'));
    assert.strictEqual(bytes.subarray(0, 5).toString(), '%PDF-', key);
    assert.ok(doc.getNumberOfPages() >= 1 && bytes.length > 3000, key);
  }
});
