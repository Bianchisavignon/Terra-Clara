# Terra Clara

Questionário guiado que gera um relatório orientativo de regularização de imóveis. Site estático, sem build.

- `index.html` — estrutura
- `css/style.css` — design (mobile-first)
- `js/logic.js` — regras puras (fluxo de perguntas, `decidePath`, limpeza de respostas)
- `js/data.js` — conteúdo jurídico (perguntas, caminhos, glossário, contatos, links legais)
- `js/app.js` — interface
- `js/pdf.js` — geração do relatório em PDF (jsPDF, texto selecionável e links clicáveis)
- `js/vendor/` — jsPDF 4.x (MIT), versionado no repositório para funcionar offline
- `fonts/` — fontes hospedadas localmente (sem requisições ao Google)
- `scripts/check-links.js` — confere se os links abrem (precisa de internet)
- `tests/` — `node --test tests/decide.test.js` (inclui a geração do PDF de todos os caminhos)

Abrir `index.html` no navegador basta para usar. O conteúdo jurídico e os contatos precisam de revisão periódica por especialista.
