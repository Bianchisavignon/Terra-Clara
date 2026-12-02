// Verifica se os sites de Defensorias, órgãos federais e links legais respondem.
// Uso (precisa de internet, Node 18+):  node scripts/check-links.js
// Só confere se a página abre. Telefones e e-mails continuam exigindo conferência manual no site oficial.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = vm.createContext({});
for (const f of ['logic.js', 'data.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8')
    .replace(/^(const|let) /gm, 'var '), ctx, { filename: f });

const items = [];
for (const [uf, d] of Object.entries(ctx.DEFENSORIAS)) items.push([`Defensoria ${uf}`, d.url]);
for (const [k, d] of Object.entries(ctx.FEDERAL_CONTACTS)) items.push([`Federal ${k}`, d.site]);
for (const [k, u] of Object.entries(ctx.LEGAL_URLS)) items.push([`Lei ${k}`, u]);

(async () => {
  let bad = 0;
  for (const [label, url] of items) {
    try {
      const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000),
        headers: { 'user-agent': 'Mozilla/5.0 (verificador de links Terra Clara)' } });
      const ok = r.ok; if (!ok) bad++;
      console.log(`${ok ? 'OK  ' : 'FALHA'} ${r.status} ${label} ${url}${r.url !== url ? ' -> ' + r.url : ''}`);
    } catch (e) { bad++; console.log(`FALHA --- ${label} ${url} (${e.cause?.code || e.message})`); }
  }
  console.log(`\n${items.length - bad}/${items.length} responderam.`);
  process.exit(bad ? 1 : 0);
})();
