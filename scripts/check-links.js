#!/usr/bin/env node
// Verifica os links de js/data.js (Defensorias, contatos federais e legislação).
// Executar: node scripts/check-links.js
// Para cada URL: segue redirecionamentos, exige status 2xx e, se houver âncora
// (#art183), confere se existe id="..." ou name="..." correspondente na página.
// Sai com código 1 se algum link falhar.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ctx = vm.createContext({});
for (const f of ['logic.js', 'data.js']) {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8')
    .replace(/^(const|let) /gm, 'var ');
  vm.runInContext(src, ctx, { filename: f });
}
const { DEFENSORIAS, FEDERAL_CONTACTS, LEGAL_URLS } = ctx;

const targets = [];
for (const [uf, d] of Object.entries(DEFENSORIAS)) targets.push([`DEFENSORIAS.${uf}`, d.url]);
for (const [k, c] of Object.entries(FEDERAL_CONTACTS)) if (c.site) targets.push([`FEDERAL_CONTACTS.${k}`, c.site]);
for (const [k, u] of Object.entries(LEGAL_URLS)) targets.push([`LEGAL_URLS.${k}`, u]);

const TIMEOUT_MS = 20000;
const UA = 'Mozilla/5.0 (compatible; TerraClara-LinkCheck/1.0)';

function decode(buf, contentType) {
  const m = /charset=([\w-]+)/i.exec(contentType || '');
  const head = buf.subarray(0, 2048).toString('latin1');
  const meta = /<meta[^>]+charset=["']?([\w-]+)/i.exec(head);
  const cs = (m && m[1]) || (meta && meta[1]) || 'utf-8';
  try { return new TextDecoder(cs).decode(buf); } catch { return buf.toString('utf8'); }
}

function anchorExists(html, anchor) {
  const esc = anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b(id|name)\\s*=\\s*["']?${esc}["'\\s>]`, 'i').test(html);
}

async function check(label, url) {
  const [base, anchor] = url.split('#');
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(base, { redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': UA } });
    const finalUrl = res.url;
    if (!res.ok) return { label, url, ok: false, msg: `HTTP ${res.status}`, finalUrl };
    if (anchor) {
      const html = decode(Buffer.from(await res.arrayBuffer()), res.headers.get('content-type'));
      if (!anchorExists(html, anchor)) return { label, url, ok: false, msg: `âncora #${anchor} não encontrada`, finalUrl };
    }
    const moved = finalUrl.replace(/\/$/, '') !== base.replace(/\/$/, '');
    return { label, url, ok: true, msg: moved ? `OK (redireciona para ${finalUrl})` : 'OK', finalUrl };
  } catch (e) {
    const cause = e.cause && (e.cause.code || e.cause.message);
    return { label, url, ok: false, msg: e.name === 'AbortError' ? 'tempo esgotado' : `erro de rede: ${cause || e.message}` };
  } finally { clearTimeout(t); }
}

(async () => {
  const results = [];
  const queue = targets.slice();
  const workers = Array.from({ length: 6 }, async () => {
    while (queue.length) { const [l, u] = queue.shift(); results.push(await check(l, u)); }
  });
  await Promise.all(workers);
  results.sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));
  for (const r of results) console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${r.label}  ${r.url}  — ${r.msg}`);
  const fails = results.filter(r => !r.ok);
  console.log(`\n${results.length} links verificados, ${fails.length} falha(s).`);
  process.exit(fails.length ? 1 : 0);
})();
