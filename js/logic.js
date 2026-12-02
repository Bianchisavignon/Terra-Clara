/* ===================== LÓGICA PURA (sem DOM) =====================
   Carregado ANTES de data.js (que usa estas funções nas perguntas) e de app.js.
   Testável em Node: veja tests/decide.test.js */

/* ---- Condições compartilhadas das perguntas ---- */
// Caso "padrão": não é comunidade tradicional, não é herança sem inventário
// e não há disputa entre herdeiros (esses casos têm caminho próprio).
function isStandardCase(a) {
  return (!a.community || a.community === 'nao')
      && a.inherited !== 'sim_sem_inv'
      && a.heirsDispute !== 'sim';
}
// Perguntas sobre posse só importam se o imóvel não está registrado
// e a pessoa não tem escritura (nesse caso o caminho é só registrar).
function needsPossessionData(a) {
  return isStandardCase(a) && a.isRegistered !== 'sim' && a.hasDocs !== 'sim_escritura';
}

/* ---- Opções de tamanho dependentes do tipo de imóvel ---- */
const SIZE_URBANO = [
  { v:'peq_urbano', label:'Até 250 m² (lote urbano pequeno)' },
  { v:'med_urbano', label:'Mais de 250 m² (urbano maior)' }
];
const SIZE_RURAL = [
  { v:'peq_rural', label:'Até 50 hectares (pequena propriedade rural)' },
  { v:'med_rural', label:'Mais de 50 hectares' }
];
const SIZE_NAOSEI = { v:'naosei', label:'Não tenho ideia do tamanho' };
function sizeOptions(a) {
  if (a.propertyType === 'urbano') return [...SIZE_URBANO, SIZE_NAOSEI];
  if (a.propertyType === 'rural')  return [...SIZE_RURAL,  SIZE_NAOSEI];
  return [...SIZE_URBANO, ...SIZE_RURAL, SIZE_NAOSEI];
}

/* ---- Acesso a perguntas/opções ---- */
function getOptions(q, answers) {
  return typeof q.options === 'function' ? q.options(answers) : q.options;
}
function getApplicableQuestions(answers) {
  return QUESTIONS.filter(q => q.condition(answers));
}

/* Remove respostas que deixaram de fazer sentido depois de uma edição
   (pergunta que não se aplica mais, ou opção que não existe mais). */
function pruneAnswers(answers) {
  let changed = true;
  while (changed) {
    changed = false;
    for (const q of QUESTIONS) {
      if (!(q.id in answers)) continue;
      const applicable = q.condition(answers);
      const valid = applicable && getOptions(q, answers).some(o => o.v === answers[q.id]);
      if (!valid) { delete answers[q.id]; changed = true; }
    }
  }
  return answers;
}

/* ---- Decisão do caminho ---- */
// Tipo efetivo: se a pessoa não sabe, tenta inferir pelo tamanho informado.
function effectiveType(a) {
  if (a.propertyType === 'rural' || a.propertyType === 'urbano') return a.propertyType;
  if (['peq_rural', 'med_rural'].includes(a.size)) return 'rural';
  if (['peq_urbano', 'med_urbano'].includes(a.size)) return 'urbano';
  return null;
}

function decidePath(a) {
  // 1) Casos com caminho próprio
  if (a.community === 'quilombola') return 'quilombola';
  if (a.community === 'indigena')   return 'indigena';
  if (a.community === 'ribeirinha') return 'tradicional';
  if (a.inherited === 'sim_sem_inv') return 'heranca_sem_inventario';
  if (a.inherited === 'sim_com_inv' && a.heirsDispute === 'sim') return 'condominio_disputa';

  // 2) Já registrado ou só falta registrar a escritura
  if (a.isRegistered === 'sim') return 'ja_regular';
  if (a.hasDocs === 'sim_escritura') return 'registro_escritura';

  // 3) Usucapião (avaliada ANTES do desvio por contrato/sem documento)
  const type     = effectiveType(a);
  const peaceful = a.peaceful === 'sim';
  const onlyOne  = a.otherProperty === 'nao';
  const t5  = ['5a10', '10a15', 'mais15'].includes(a.possessionTime);
  const t10 = ['10a15', 'mais15'].includes(a.possessionTime);
  const t15 = a.possessionTime === 'mais15';
  const moradia  = a.usage === 'moradia' || a.usage === 'ambos';
  const trabalho = a.usage === 'producao' || a.usage === 'ambos';

  // Urbana especial (CF art. 183): 5 anos, até 250 m², moradia, sem outro imóvel
  if (type === 'urbano' && t5 && peaceful && moradia && a.size === 'peq_urbano' && onlyOne)
    return 'usucapiao_urbano_especial';
  // Rural especial (CF art. 191): 5 anos, até 50 ha, moradia E trabalho, sem outro imóvel
  if (type === 'rural' && t5 && peaceful && a.usage === 'ambos' && a.size === 'peq_rural' && onlyOne)
    return 'usucapiao_rural_especial';
  // Ordinária (CC art. 1.242): 10 anos + justo título (contrato)
  if (t10 && peaceful && a.hasDocs === 'sim_contrato') return 'usucapiao_ordinaria';
  // Extraordinária (CC art. 1.238): 15 anos, ou 10 se há moradia habitual / posse-trabalho
  if (peaceful && (t15 || (t10 && (moradia || trabalho)))) return 'usucapiao_extraordinaria';

  // 4) Posse contestada: defender a posse vem primeiro
  if (a.peaceful === 'nao') return 'conflito';

  // 5) Demais casos
  if (a.hasDocs === 'sim_contrato') return 'registro_contrato';
  if (a.hasDocs === 'nao') {
    if (type === 'rural')  return 'regularizacao_rural';
    if (type === 'urbano') return 'reurb';
  }
  return 'orientacao_geral';
}

/* ---- Modelo do relatório (usado pela tela e pelo PDF) ---- */
// Remove tags HTML (os textos dos caminhos têm <em> e <span class="gloss">).
function plainText(html) {
  return String(html)
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ').trim();
}

// Resolve "onde buscar apoio": troca Defensoria genérica pela do estado e
// monta a lista de contatos (telefone, e-mail, site) de cada card.
function resolveWhere(whereList, stateName) {
  const def = DEFENSORIAS[stateName];
  return whereList.map(w => {
    let nome = w.nome, tel = null, email = null, url = w.customUrl || null;
    if (w.dynamic === 'defensoria' && def) {
      nome = def.nome; tel = def.tel; email = def.email; url = def.url;
    } else if (w.federal && FEDERAL_CONTACTS[w.federal]) {
      const f = FEDERAL_CONTACTS[w.federal];
      tel = f.tel; email = f.email; url = f.site;
    }
    const contacts = [];
    if (tel)   contacts.push({ kind: 'tel',   text: tel });
    if (email) contacts.push({ kind: 'email', text: email, href: 'mailto:' + email });
    if (url)   contacts.push({ kind: 'site',  text: url.replace(/^https?:\/\//, '').replace(/\/$/, ''), href: url });
    return { nome, desc: w.desc, free: !!w.free, contacts };
  });
}

function formatDatePt(date) {
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
}

function reportFilename(name) {
  const slug = String(name || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  return 'terra-clara-relatorio' + (slug ? '-' + slug : '') + '.pdf';
}

function buildReport(answers, user, date = new Date()) {
  const key = decidePath(answers);
  const path = PATHS[key];
  return {
    key, path,
    name: user.name, state: user.state, dateText: formatDatePt(date),
    where: resolveWhere(path.where, user.state),
    legal: path.legal.map(([title, desc, urlKey]) => ({ title, desc, url: urlKey ? LEGAL_URLS[urlKey] : null })),
    filename: reportFilename(user.name)
  };
}
