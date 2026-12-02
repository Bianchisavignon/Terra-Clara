/* ===================== STATE ===================== */
let state = {
  user:        { name: '', state: '' },
  answers:     {},
  currentQId:  null,
  visited:     [],
};

/* ===================== HELPERS ===================== */
const $ = (id) => document.getElementById(id);
function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  });
  children.flat().forEach(c => {
    if (c == null || c === false) return;
    e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return e;
}
function stripHtml(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || '';
}

/* ===================== ADAPTIVE FLOW ===================== */
function applicable() {
  return getApplicableQuestions(state.answers);
}
function getQuestionById(id) {
  return QUESTIONS.find(q => q.id === id);
}
function getFirstQuestion() {
  return applicable()[0];
}
function getNextQuestion(currentId) {
  const apl = applicable();
  const idx = apl.findIndex(q => q.id === currentId);
  return idx >= 0 && idx < apl.length - 1 ? apl[idx + 1] : null;
}
function getQuestionIndex(id) {
  return applicable().findIndex(q => q.id === id) + 1;
}
function getTotalQuestions() {
  return applicable().length;
}

/* ===================== GLOSSARY ===================== */
function attachGlossaryTooltips(root) {
  root.querySelectorAll('.gloss').forEach(node => {
    if (node.dataset.bound) return;
    node.dataset.bound = '1';
    node.setAttribute('tabindex', '0');
    node.setAttribute('role', 'button');
    const term = node.dataset.term || node.textContent.toLowerCase();
    node.setAttribute('aria-label', 'Ver definição de ' + term);
    node.addEventListener('click', (e) => { e.stopPropagation(); showPopover(node); });
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPopover(node); }
    });
  });
}
function showPopover(anchor) {
  const term = (anchor.dataset.term || anchor.textContent).toLowerCase();
  const def = GLOSSARY[term];
  if (!def) return;
  const pop = $('glossPopover');
  pop.innerHTML = `<span class="term">${term}</span>${def}`;
  pop.hidden = false;

  const rect = anchor.getBoundingClientRect();
  const popRect = pop.getBoundingClientRect();
  const scrollY = window.scrollY || window.pageYOffset;
  const scrollX = window.scrollX || window.pageXOffset;
  const viewW = window.innerWidth;
  const viewH = window.innerHeight;

  let top = rect.bottom + scrollY + 10;
  let left = rect.left + scrollX;

  if (rect.bottom + popRect.height + 20 > viewH) {
    top = rect.top + scrollY - popRect.height - 10;
    pop.classList.add('above');
  } else {
    pop.classList.remove('above');
  }
  if (left + popRect.width > viewW - 16) left = viewW - popRect.width - 16;
  if (left < 16) left = 16;

  pop.style.top = top + 'px';
  pop.style.left = left + 'px';
}
function hidePopover() { $('glossPopover').hidden = true; }
document.addEventListener('click', (e) => {
  if (!e.target.closest('.gloss') && !e.target.closest('#glossPopover')) hidePopover();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hidePopover(); closeModal(); } });
window.addEventListener('scroll', hidePopover, { passive: true });

function openModal() {
  const dl = $('glossList');
  dl.innerHTML = '';
  Object.entries(GLOSSARY)
    .sort(([a],[b]) => a.localeCompare(b, 'pt-BR'))
    .forEach(([term, def]) => {
      dl.appendChild(el('dt', {}, term));
      dl.appendChild(el('dd', {}, def));
    });
  $('glossModal').hidden = false;
  $('glossClose').focus();
}
function closeModal() { $('glossModal').hidden = true; }

/* ===================== WELCOME ===================== */
function populateStates() {
  const sel = $('userState');
  STATES.forEach(s => sel.appendChild(el('option', { value: s }, s)));
}
function checkWelcome() {
  const ok = $('userName').value.trim().length >= 2 && $('userState').value.trim().length > 0;
  $('startBtn').disabled = !ok;
}

/* ===================== RENDER QUESTION ===================== */
function renderQuestion() {
  const q = getQuestionById(state.currentQId);
  if (!q) { goToReview(); return; }

  const idx = getQuestionIndex(q.id);
  const total = getTotalQuestions();

  $('qNum').textContent = 'Q.' + String(idx).padStart(2, '0');
  $('qCat').textContent = q.cat;
  $('qText').innerHTML = q.text;
  $('qHelper').innerHTML = q.helper;
  $('progressText').textContent = `Pergunta ${idx} de ${total}`;
  $('progressFill').style.transform = `scaleX(${(idx - 1) / total})`;

  const opts = $('qOptions');
  opts.innerHTML = '';
  opts.className = 'options' + (getOptions(q, state.answers).length === 2 ? ' grid-2' : '');

  const options = getOptions(q, state.answers);
  options.forEach((opt, optIdx) => {
    const isSelected = state.answers[q.id] === opt.v;
    const btn = el('button', {
      type: 'button',
      class: 'option',
      role: 'radio',
      'aria-checked': isSelected ? 'true' : 'false',
      tabindex: isSelected ? '0' : (optIdx === 0 && !state.answers[q.id] ? '0' : '-1'),
      'data-value': opt.v,
    });
    btn.innerHTML = `
      <span class="mark" aria-hidden="true"></span>
      <span class="opt-label">
        ${opt.label}
        ${opt.hint ? `<span class="opt-hint">${opt.hint}</span>` : ''}
      </span>`;
    btn.addEventListener('click', () => selectOption(q, opt.v, btn));
    btn.addEventListener('keydown', (e) => handleOptionKey(e, btn));
    opts.appendChild(btn);
  });

  attachGlossaryTooltips(opts);
  attachGlossaryTooltips($('qText'));
  attachGlossaryTooltips($('qHelper'));

  $('nextBtn').disabled = !state.answers[q.id];
  $('backBtn').style.visibility = state.visited.length > 0 ? 'visible' : 'hidden';
  $('nextLabel').textContent = getNextQuestion(q.id) ? 'Avançar' : 'Revisar respostas';
}

function selectOption(q, value, btn) {
  state.answers[q.id] = value;
  pruneAnswers(state.answers);
  document.querySelectorAll('#qOptions .option').forEach(o => {
    o.setAttribute('aria-checked', o === btn ? 'true' : 'false');
    o.setAttribute('tabindex', o === btn ? '0' : '-1');
  });
  $('nextBtn').disabled = false;
}

function handleOptionKey(e, btn) {
  const opts = Array.from(document.querySelectorAll('#qOptions .option'));
  const i = opts.indexOf(btn);
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    const next = opts[(i + 1) % opts.length];
    next.focus(); next.click();
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const prev = opts[(i - 1 + opts.length) % opts.length];
    prev.focus(); prev.click();
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    btn.click();
  }
}

/* ===================== NAV ===================== */
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(screenId).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextQuestion() {
  const next = getNextQuestion(state.currentQId);
  if (next) {
    state.visited.push(state.currentQId);
    state.currentQId = next.id;
    renderQuestion();
  } else {
    state.visited.push(state.currentQId);
    goToReview();
  }
}
function prevQuestion() {
  if (state.visited.length === 0) return;
  state.currentQId = state.visited.pop();
  renderQuestion();
}

/* ===================== REVIEW ===================== */
function goToReview() { renderReview(); goTo('screen-review'); }
function renderReview() {
  const list = $('reviewList');
  list.innerHTML = '';
  const apl = applicable();
  apl.forEach((q, i) => {
    const answerVal = state.answers[q.id];
    const opt = getOptions(q, state.answers).find(o => o.v === answerVal);
    const item = el('li', { class: 'review-item' });
    item.innerHTML = `
      <div class="rcol-text">
        <div class="rq">Pergunta ${String(i + 1).padStart(2, '0')} · ${q.cat}</div>
        <div class="rtext">${stripHtml(q.text)}</div>
        <div class="rans">${opt ? opt.label : '—'}</div>
      </div>`;
    const edit = el('button', { type: 'button', class: 'review-edit', 'aria-label': `Editar pergunta ${i + 1}` }, 'Editar');
    edit.addEventListener('click', () => editAnswer(q.id));
    item.appendChild(edit);
    list.appendChild(item);
  });
}
function editAnswer(qid) {
  const apl = applicable();
  const idx = apl.findIndex(q => q.id === qid);
  state.visited = apl.slice(0, idx).map(q => q.id);
  state.currentQId = qid;
  renderQuestion();
  goTo('screen-question');
}

/* ===================== RENDER REPORT ===================== */
const CONTACT_ICON = { tel: '☎', email: '✉', site: '⌖' };
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderWhereCards(where) {
  return where.map(w => {
    const items = w.contacts.map(c => {
      const inner = c.href
        ? `<a href="${esc(c.href)}"${c.kind === 'site' ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(c.text)}</a>`
        : `<span>${esc(c.text)}</span>`;
      return `<li><span class="icon" aria-hidden="true">${CONTACT_ICON[c.kind]}</span>${inner}</li>`;
    }).join('');
    return `
      <div class="where-card">
        <h4>${w.nome}</h4>
        <p>${w.desc}</p>
        ${w.free ? '<span class="free">Gratuito</span>' : ''}
        ${items ? `<ul class="contact-list">${items}</ul>` : ''}
      </div>`;
  }).join('');
}

function renderLegalList(legal) {
  return legal.map(l => {
    const titleEl = l.url
      ? `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${l.title}</a>`
      : `<span class="nolink">${l.title}</span>`;
    return `<li>${titleEl} — ${l.desc}</li>`;
  }).join('');
}

let currentReport = null;
function generateReport() {
  const r = currentReport = buildReport(state.answers, state.user);
  const path = r.path;

  $('reportTitle').innerHTML = path.title;
  $('reportName').textContent = ' ' + r.name;
  $('reportState').textContent = ' ' + r.state;
  $('reportDate').textContent = ' ' + r.dateText;
  $('verdictTitle').textContent = path.verdictH;
  $('verdictText').innerHTML = path.verdictP;
  $('stepsList').innerHTML = path.steps.map(s =>
    `<li><strong>${s[0]}</strong><span class="step-detail">${s[1]}</span></li>`).join('');
  $('docsList').innerHTML = path.docs.map(d => `<li>${d}</li>`).join('');
  $('whereList').innerHTML = renderWhereCards(r.where);
  $('legalList').innerHTML = renderLegalList(r.legal);
  $('pdfStatus').textContent = '';
  $('pdfStatus').classList.remove('error');
  attachGlossaryTooltips($('screen-report'));
}

/* ===================== PDF / IMPRESSÃO ===================== */
function printReport() { window.print(); }

async function downloadReportPdf() {
  const btn = $('downloadBtn'), label = btn.querySelector('.dl-label'), status = $('pdfStatus');
  if (!currentReport) return;
  btn.disabled = true; label.textContent = 'Gerando PDF…';
  status.classList.remove('error'); status.textContent = '';
  try {
    const lib = window.jspdf && window.jspdf.jsPDF;
    if (!lib) throw new Error('biblioteca de PDF não carregada');
    const doc = buildPdf(currentReport, lib);
    doc.save(currentReport.filename);
    status.textContent = 'PDF gerado: ' + currentReport.filename;
  } catch (err) {
    console.error(err);
    status.classList.add('error');
    status.textContent = 'Não foi possível gerar o PDF. Use "Imprimir" e escolha "Salvar como PDF".';
  } finally {
    btn.disabled = false; label.textContent = 'Baixar PDF';
  }
}

/* ===================== RESTART ===================== */
function restart() {
  state = { user: { name: '', state: '' }, answers: {}, currentQId: null, visited: [] };
  currentReport = null;
  $('userName').value = '';
  $('userState').value = '';
  $('startBtn').disabled = true;
  goTo('screen-welcome');
}

/* ===================== EVENT WIRING ===================== */
function init() {
  populateStates();
  attachGlossaryTooltips(document.body);

  $('userName').addEventListener('input', () => {
    checkWelcome();
    $('progressUser').textContent = $('userName').value.trim().split(' ')[0] || '';
  });
  $('userState').addEventListener('change', checkWelcome);

  $('startBtn').addEventListener('click', () => {
    state.user.name = $('userName').value.trim();
    state.user.state = $('userState').value.trim();
    state.answers = {};
    state.visited = [];
    state.currentQId = getFirstQuestion().id;
    $('progressUser').textContent = state.user.name.split(' ')[0];
    goTo('screen-question');
    renderQuestion();
  });

  $('nextBtn').addEventListener('click', nextQuestion);
  $('backBtn').addEventListener('click', prevQuestion);

  $('reviewBack').addEventListener('click', () => {
    const apl = applicable();
    state.currentQId = apl[apl.length - 1].id;
    state.visited = apl.slice(0, -1).map(q => q.id);
    renderQuestion();
    goTo('screen-question');
  });
  $('reviewConfirm').addEventListener('click', () => {
    generateReport();
    goTo('screen-report');
  });

  $('downloadBtn').addEventListener('click', downloadReportPdf);
  $('printBtn').addEventListener('click', printReport);
  $('restartBtn').addEventListener('click', () => {
    if (confirm('Tem certeza que deseja refazer o questionário? As respostas atuais serão apagadas.')) restart();
  });

  $('glossBtn').addEventListener('click', openModal);
  $('glossClose').addEventListener('click', closeModal);
  $('glossModal').addEventListener('click', (e) => { if (e.target === $('glossModal')) closeModal(); });
}

document.addEventListener('DOMContentLoaded', init);
