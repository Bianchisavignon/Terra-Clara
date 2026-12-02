# Terra Clara

Questionário guiado que gera um relatório orientativo de regularização de imóveis. Site estático, sem build.

- `index.html` — estrutura e estilos
- `js/logic.js` — regras puras (fluxo de perguntas, `decidePath`, limpeza de respostas)
- `js/data.js` — conteúdo jurídico (perguntas, caminhos, glossário, contatos, links legais)
- `js/app.js` — interface
- `fonts/` — fontes hospedadas localmente (sem requisições ao Google)
- `tests/` — `node --test tests/decide.test.js`

Abrir `index.html` no navegador basta para usar. O conteúdo jurídico e os contatos precisam de revisão periódica por especialista.
