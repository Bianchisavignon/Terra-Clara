const GLOSSARY = {
  'usucapião': 'Forma de adquirir a propriedade pelo tempo de posse, sem precisar comprar do dono original. A lei reconhece quem possui um imóvel por longos anos como dono legítimo.',
  'matrícula': 'É a "certidão de nascimento" do imóvel: o número único que o Cartório de Registro de Imóveis usa para identificá-lo e registrar tudo que acontece com ele (vendas, hipotecas, etc.).',
  'escritura': 'Documento feito em cartório de notas que registra a compra e venda. Ter escritura ainda não te torna dono: é preciso levá-la ao Cartório de Registro de Imóveis para o registro.',
  'emolumentos': 'O que o cartório cobra pelos serviços. Em muitos casos, pessoas de baixa renda podem ser dispensadas desse pagamento.',
  'ITBI': 'Imposto sobre Transmissão de Bens Imóveis. É cobrado pela prefeitura quando há mudança de dono. Em casos de regularização social (REURB-S), pode ser dispensado.',
  'hipossuficiente': 'Quem não tem condições financeiras de arcar com custas judiciais ou de cartório sem prejuízo da própria subsistência. Tem direito a gratuidade.',
  'esbulho': 'Quando alguém toma o imóvel de você à força ou contra a sua vontade. Permite pedir reintegração de posse.',
  'interdito possessório': 'Ações judiciais usadas para proteger a posse: manutenção (em caso de ameaça), reintegração (quando já houve esbulho) ou interdito proibitório (quando há perigo iminente).',
  'justo título': 'Um documento que parece, à primeira vista, transferir a propriedade — como um contrato de compra, mesmo que não tenha sido registrado. Reduz o tempo necessário para a usucapião.',
  'posse mansa e pacífica': 'Quando você ocupa o imóvel sem que ninguém esteja contestando — sem brigas, processos ou conflitos abertos.',
  'inventário': 'Procedimento para dividir os bens de uma pessoa que faleceu entre seus herdeiros. Sem inventário, os herdeiros não podem regularizar oficialmente a herança.',
  'adjudicação compulsória': 'Ação judicial usada para obrigar o antigo vendedor (ou seus herdeiros) a passar a escritura quando ele se recusa ou desapareceu. A sentença substitui a escritura.',
  'REURB': 'Regularização Fundiária Urbana — programa criado pela Lei 13.465/2017 para regularizar bairros, loteamentos e ocupações urbanas informais. A modalidade social (REURB-S) é gratuita para baixa renda.',
  'CAR': 'Cadastro Ambiental Rural. Registro eletrônico obrigatório de todos os imóveis rurais, feito gratuitamente pelo site do governo.',
  'ônus reais': 'Restrições que pesam sobre o imóvel — como hipotecas, penhoras ou usufruto de outra pessoa. Aparecem na certidão da matrícula.',
  'módulo rural': 'Unidade de medida usada para classificar imóveis rurais. Varia conforme a região. Pequenas propriedades têm prioridade em vários programas.',
  'regularização fundiária': 'Conjunto de procedimentos para legalizar a situação de um imóvel — transformar a posse de fato em propriedade reconhecida.',
  'ata notarial': 'Documento emitido por um tabelião de notas que descreve fatos presenciados. É essencial na usucapião extrajudicial (feita no cartório).',
  'legitimação fundiária': 'Mecanismo criado pela Lei 13.465/2017 que permite ao morador receber o título de propriedade direto pela via administrativa, sem precisar entrar na justiça.',
  'possuidor': 'Quem ocupa e usa o imóvel, mesmo sem ser oficialmente o dono. A lei protege a posse — e em muitos casos transforma o possuidor em proprietário.',
  'cartório de registro de imóveis': 'Cartório onde os imóveis são oficialmente registrados. É diferente do tabelionato de notas (que faz escrituras). Só o registro torna alguém oficialmente dono.',
  'liminar': 'Decisão rápida do juiz, dada antes do final do processo, para evitar prejuízo urgente. Comum em ações possessórias.',
  'georreferenciamento': 'Medição precisa dos limites do imóvel rural usando coordenadas geográficas (GPS). Obrigatório para registro de imóveis rurais.'
};
const DEFENSORIAS = {
  'Acre':                { url: 'https://defensoria.ac.def.br',  nome: 'Defensoria Pública do Acre',                 tel: '129',                       email: null },
  'Alagoas':             { url: 'https://defensoria.al.def.br',  nome: 'Defensoria Pública de Alagoas',              tel: '129',                       email: null },
  'Amapá':               { url: 'https://defensoria.ap.def.br',  nome: 'Defensoria Pública do Amapá',                tel: '129',                       email: null },
  'Amazonas':            { url: 'https://defensoria.am.def.br',  nome: 'Defensoria Pública do Amazonas',             tel: '129',                       email: null },
  'Bahia':               { url: 'https://defensoria.ba.def.br',  nome: 'Defensoria Pública da Bahia',                tel: '0800 071 3121',             email: null },
  'Ceará':               { url: 'https://defensoria.ce.def.br',  nome: 'Defensoria Pública do Ceará',                tel: '129',                       email: null },
  'Distrito Federal':    { url: 'https://defensoria.df.gov.br',  nome: 'Defensoria Pública do DF',                   tel: '129',                       email: null },
  'Espírito Santo':      { url: 'https://defensoria.es.def.br',  nome: 'Defensoria Pública do Espírito Santo',       tel: '129',                       email: null },
  'Goiás':               { url: 'https://defensoria.go.def.br',  nome: 'Defensoria Pública de Goiás',                tel: '129',                       email: null },
  'Maranhão':            { url: 'https://defensoria.ma.def.br',  nome: 'Defensoria Pública do Maranhão',             tel: '129',                       email: null },
  'Mato Grosso':         { url: 'https://defensoria.mt.def.br',  nome: 'Defensoria Pública de Mato Grosso',          tel: '129',                       email: null },
  'Mato Grosso do Sul':  { url: 'https://defensoria.ms.def.br',  nome: 'Defensoria Pública de MS',                   tel: '129',                       email: null },
  'Minas Gerais':        { url: 'https://defensoria.mg.def.br',  nome: 'Defensoria Pública de Minas Gerais',         tel: '129',                       email: null },
  'Pará':                { url: 'https://defensoria.pa.def.br',  nome: 'Defensoria Pública do Pará',                 tel: '129',                       email: null },
  'Paraíba':             { url: 'https://defensoria.pb.def.br',  nome: 'Defensoria Pública da Paraíba',              tel: '129',                       email: null },
  'Paraná':              { url: 'https://defensoria.pr.def.br',  nome: 'Defensoria Pública do Paraná',               tel: '129',                       email: null },
  'Pernambuco':          { url: 'https://defensoria.pe.def.br',  nome: 'Defensoria Pública de Pernambuco',           tel: '129',                       email: null },
  'Piauí':               { url: 'https://defensoria.pi.def.br',  nome: 'Defensoria Pública do Piauí',                tel: '129',                       email: null },
  'Rio de Janeiro':      { url: 'https://defensoria.rj.def.br',  nome: 'Defensoria Pública do Rio de Janeiro',       tel: '(21) 2332-6224',            email: null },
  'Rio Grande do Norte': { url: 'https://defensoria.rn.def.br',  nome: 'Defensoria Pública do RN',                   tel: '129',                       email: null },
  'Rio Grande do Sul':   { url: 'https://defensoria.rs.def.br',  nome: 'Defensoria Pública do RS',                   tel: '129',                       email: null },
  'Rondônia':            { url: 'https://defensoria.ro.def.br',  nome: 'Defensoria Pública de Rondônia',             tel: '129',                       email: null },
  'Roraima':             { url: 'https://defensoria.rr.def.br',  nome: 'Defensoria Pública de Roraima',              tel: '129',                       email: null },
  'Santa Catarina':      { url: 'https://defensoria.sc.def.br',  nome: 'Defensoria Pública de Santa Catarina',       tel: '129',                       email: null },
  'São Paulo':           { url: 'https://defensoria.sp.def.br',  nome: 'Defensoria Pública de São Paulo',            tel: '129',                       email: null },
  'Sergipe':             { url: 'https://defensoria.se.def.br',  nome: 'Defensoria Pública de Sergipe',              tel: '129',                       email: null },
  'Tocantins':           { url: 'https://defensoria.to.def.br',  nome: 'Defensoria Pública de Tocantins',            tel: '(63) 3142-0584',            email: null }
};
const STATES = Object.keys(DEFENSORIAS).sort((a,b)=>a.localeCompare(b,'pt-BR'));
const LEGAL_URLS = {
  'cf':'https://www.planalto.gov.br/ccivil_03/Constituicao/Constituicao.htm',
  'cf_adct':'https://www.planalto.gov.br/ccivil_03/Constituicao/Constituicao.htm#adct',
  'cf_183':'https://www.planalto.gov.br/ccivil_03/Constituicao/Constituicao.htm#art183',
  'cf_191':'https://www.planalto.gov.br/ccivil_03/Constituicao/Constituicao.htm#art191',
  'cf_231':'https://www.planalto.gov.br/ccivil_03/Constituicao/Constituicao.htm#art231',
  'cf_5':'https://www.planalto.gov.br/ccivil_03/Constituicao/Constituicao.htm#art5',
  'cf_6':'https://www.planalto.gov.br/ccivil_03/Constituicao/Constituicao.htm#art6',
  'cc':'https://www.planalto.gov.br/ccivil_03/leis/2002/L10406compilada.htm',
  'cpc':'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm',
  'l1060':'https://www.planalto.gov.br/ccivil_03/leis/L1060compilada.htm',
  'l6001':'https://www.planalto.gov.br/ccivil_03/leis/L6001.htm',
  'l6015':'https://www.planalto.gov.br/ccivil_03/leis/L6015compilada.htm',
  'l6969':'https://www.planalto.gov.br/ccivil_03/leis/L6969.htm',
  'l9985':'https://www.planalto.gov.br/ccivil_03/leis/l9985.htm',
  'l10257':'https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10257.htm',
  'l11441':'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11441.htm',
  'l11952':'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l11952.htm',
  'l12651':'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm',
  'l13140':'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13140.htm',
  'l13465':'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13465.htm',
  'l14382':'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14382.htm',
  'lc80':'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp80.htm',
  'd4887':'https://www.planalto.gov.br/ccivil_03/decreto/2003/d4887.htm',
  'd6040':'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6040.htm',
  'd9310':'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/D9310.htm',
  'd1775':'https://www.planalto.gov.br/ccivil_03/decreto/D1775.htm',
  'dl58':'https://www.planalto.gov.br/ccivil_03/decreto-lei/1937-1946/del058.htm',
  'oit169':'https://www.ilo.org/brasilia/convencoes/WCMS_236247/lang--pt/index.htm',
  'in_incra_57':'https://www.gov.br/incra/pt-br/centrais-de-conteudo/publicacoes/legislacao/instrucoes-normativas'
};
const FEDERAL_CONTACTS = {
  incra:    { tel: '(61) 3411-7400 · WhatsApp (61) 3411-7001', email: 'publico@incra.gov.br', site: 'https://www.gov.br/incra' },
  funai:    { tel: '(61) 3247-6859', email: 'cgpds@funai.gov.br', site: 'https://www.gov.br/funai' },
  palmares: { tel: '(61) 3246-3037', email: 'chefiadegabinete@palmares.gov.br', site: 'https://www.gov.br/palmares' },
  dpu:      { tel: '129', email: null, site: 'https://www.dpu.def.br/contatos-dpu' },
  icmbio:   { tel: '(61) 2028-9000', email: 'atendimento.sede@icmbio.gov.br', site: 'https://www.gov.br/icmbio' },
  spu:      { tel: '0800 282 8484', email: null, site: 'https://www.gov.br/economia/pt-br/assuntos/patrimonio-da-uniao' },
  conaq:    { tel: null, email: 'conaqquilombos@gmail.com', site: 'https://conaq.org.br' },
  cpt:      { tel: '(62) 4008-6400', email: 'cpt@cptnacional.org.br', site: 'https://www.cptnacional.org.br' },
  mpf:      { tel: null, email: null, site: 'https://www.mpf.mp.br' }
};
const QUESTIONS = [
  { id:'propertyType', cat:'Sobre o imóvel', text:'O imóvel é <em>rural</em> ou <em>urbano</em>?', helper:'Considere onde ele está localizado: zona rural (campo, sítios, fazendas, comunidades ribeirinhas) ou zona urbana (cidade, bairros, loteamentos).',
    options:[{v:'rural',label:'Rural',hint:'Sítio, fazenda, lote no campo, comunidade ribeirinha'},{v:'urbano',label:'Urbano',hint:'Casa ou terreno na cidade, em bairro ou loteamento'},{v:'naosei',label:'Não tenho certeza',hint:'A plataforma considerará as duas hipóteses'}], condition:()=>true },
  { id:'community', cat:'Sobre o imóvel', text:'Você pertence a alguma <em>comunidade tradicional</em>?', helper:'Comunidades tradicionais têm direitos territoriais específicos garantidos pela Constituição.',
    options:[{v:'quilombola',label:'Sim, comunidade quilombola'},{v:'indigena',label:'Sim, comunidade ou povo indígena'},{v:'ribeirinha',label:'Sim, comunidade ribeirinha, extrativista ou caiçara'},{v:'nao',label:'Não pertenço a comunidade tradicional'}], condition:()=>true },
  { id:'inherited', cat:'Origem do imóvel', text:'O imóvel foi <em>herdado</em>?', helper:'Muitos casos de imóveis sem regularização vêm de heranças que ficaram sem inventário ao longo dos anos.',
    options:[{v:'sim_com_inv',label:'Sim, e o inventário já foi feito'},{v:'sim_sem_inv',label:'Sim, mas o inventário nunca foi feito',hint:'Os pais ou avós faleceram e o imóvel não foi formalmente partilhado'},{v:'nao',label:'Não, não é uma herança'}], condition:(a)=>a.community==='nao' },
  { id:'heirsDispute', cat:'Herança e família', text:'Existem <em>outros herdeiros</em> em desacordo sobre o imóvel?', helper:'Quando o inventário foi feito mas os herdeiros não conseguem se entender sobre o que fazer com o bem.',
    options:[{v:'sim',label:'Sim, há discordância entre os herdeiros'},{v:'nao',label:'Não, estamos todos de acordo'}], condition:(a)=>a.inherited==='sim_com_inv' },
  { id:'hasDocs', cat:'Documentação', text:'Você possui <em>algum documento</em> que comprove a propriedade ou posse?', helper:'Pode ser <span class="gloss" data-term="escritura">escritura</span> pública, contrato de compra e venda, recibo, sentença judicial, contrato de gaveta, etc.',
    options:[{v:'sim_escritura',label:'Sim, tenho escritura pública',hint:'Documento feito em cartório de notas'},{v:'sim_contrato',label:'Sim, tenho contrato ou recibo',hint:'Contrato particular, recibo, "contrato de gaveta"'},{v:'nao',label:'Não tenho documento nenhum',hint:'Apenas a posse de fato'}], condition:isStandardCase },
  { id:'isRegistered', cat:'Documentação', text:'O imóvel está <em>registrado</em> em seu nome no Cartório de Registro de Imóveis?', helper:'Registro é diferente de escritura. Só quem registra no <span class="gloss" data-term="cartório de registro de imóveis">cartório de registro de imóveis</span> se torna oficialmente dono.',
    options:[{v:'sim',label:'Sim, está registrado em meu nome'},{v:'nao',label:'Não está registrado em meu nome'},{v:'naosei',label:'Não sei se está registrado'}], condition:(a)=>isStandardCase(a) && a.hasDocs!=='nao' },
  { id:'possessionTime', cat:'Posse', text:'Há <em>quanto tempo</em> você ocupa o imóvel?', helper:'Conte o tempo total, mesmo que herdado de pais ou avós (essa "soma" se chama acessão de posse).',
    options:[{v:'menos5',label:'Menos de 5 anos'},{v:'5a10',label:'Entre 5 e 10 anos'},{v:'10a15',label:'Entre 10 e 15 anos'},{v:'mais15',label:'Mais de 15 anos'}], condition:needsPossessionData },
  { id:'peaceful', cat:'Posse', text:'A sua posse é <em>mansa e pacífica</em>, sem disputas?', helper:'Ninguém entrou na justiça contra você reclamando o imóvel, nem houve confronto direto sobre quem é o dono.',
    options:[{v:'sim',label:'Sim, ninguém contesta minha posse'},{v:'nao',label:'Não, existe ou existiu disputa'}], condition:needsPossessionData },
  { id:'usage', cat:'Uso do imóvel', text:'Você usa o imóvel como <em>moradia</em> ou para <em>trabalho/produção</em>?', helper:'Morar no local ou tirar dele o sustento (plantação, criação, comércio) fortalece muito o seu direito.',
    options:[{v:'moradia',label:'Sim, é onde eu moro'},{v:'producao',label:'Sim, é onde eu trabalho ou produzo'},{v:'ambos',label:'Os dois — moro e produzo no local'},{v:'nenhum',label:'Nenhum dos dois'}], condition:needsPossessionData },
  { id:'size', cat:'Tamanho do imóvel', text:'Qual o <em>tamanho aproximado</em> do imóvel?', helper:'Se não souber exato, escolha a faixa mais próxima. O tamanho influencia o tipo de procedimento aplicável.',
    options:sizeOptions, condition:needsPossessionData },
  { id:'otherProperty', cat:'Situação patrimonial', text:'Você possui <em>algum outro imóvel</em> em seu nome?', helper:'Algumas modalidades de regularização exigem que este seja o único imóvel da família.',
    options:[{v:'sim',label:'Sim, tenho outro imóvel'},{v:'nao',label:'Não, este é o único imóvel da família'}], condition:needsPossessionData }
];
const PATHS = {
  quilombola: {
    title:'Titulação de <em>território quilombola</em>',
    verdictH:'Reconhecimento e titulação coletiva como território quilombola.',
    verdictP:'Comunidades quilombolas têm direito constitucional ao reconhecimento e titulação definitiva de seus territórios (CF art. 68 do ADCT). O processo é coletivo, conduzido pelo INCRA, e a terra é registrada em nome da associação da comunidade.',
    steps:[
      ['Reunir a comunidade e formalizar uma associação','Criar ou fortalecer a associação representativa da comunidade — ela será a titular oficial do território.'],
      ['Solicitar a Certificação à Fundação Palmares','Pedir à Palmares o certificado de autorreconhecimento como comunidade remanescente de quilombo (documento essencial).'],
      ['Abrir processo no INCRA','Com a certificação, abrir processo administrativo no INCRA pedindo o RTID (Relatório Técnico de Identificação e Delimitação).'],
      ['Acompanhamento do RTID e publicações','O INCRA fará estudos antropológicos, agronômicos e cartográficos; haverá publicação no DOU para contestações.'],
      ['Decreto de desapropriação (se necessário)','Quando há terras particulares na área, a Presidência da República emite decreto desapropriando para fins de reforma agrária.'],
      ['Titulação coletiva','O território é titulado em nome da associação — propriedade coletiva, imprescritível e inalienável.']
    ],
    docs:['Documento de identidade (RG e CPF) dos representantes','Estatuto e ata de fundação da associação','Certidão da Fundação Palmares','Histórico oral e memória da comunidade','Mapa ou croqui do território ocupado','Fotos, documentos antigos, cartas de batismo','Lista de famílias e moradores'],
    where:[
      {nome:'INCRA — Superintendência Regional', desc:'Órgão responsável pelo processo de regularização quilombola', free:true, federal:'incra'},
      {nome:'Fundação Cultural Palmares', desc:'Emite a certificação de autorreconhecimento da comunidade', free:true, federal:'palmares'},
      {nome:'Defensoria Pública da União', desc:'Acompanhamento jurídico em todas as fases', free:true, federal:'dpu'},
      {nome:'CONAQ — Coordenação Nacional', desc:'Articulação e apoio político-jurídico às comunidades', free:true, federal:'conaq'}
    ],
    legal:[
      ['CF/1988 art. 68 ADCT','Direito à titulação definitiva das terras ocupadas por remanescentes de quilombos.','cf_adct'],
      ['Decreto nº 4.887/2003','Regulamenta o procedimento de identificação e titulação.','d4887'],
      ['Instrução Normativa INCRA nº 57/2009','Detalha o trâmite administrativo do RTID.','in_incra_57'],
      ['Convenção 169 OIT','Garante consulta livre, prévia e informada aos povos tradicionais.','oit169']
    ]
  },
  indigena: {
    title:'Reconhecimento de <em>terra indígena</em>',
    verdictH:'Demarcação de terra indígena tradicionalmente ocupada.',
    verdictP:'A Constituição reconhece aos povos indígenas o direito originário às terras que tradicionalmente ocupam. A propriedade é da União, mas o usufruto é exclusivo da comunidade. O processo é conduzido pela FUNAI.',
    steps:[
      ['Comunicar a FUNAI','Procurar a Coordenação Regional da FUNAI mais próxima e formalizar o pedido de identificação da área.'],
      ['Estudos de identificação','A FUNAI institui Grupo Técnico (antropólogos, agrônomos, ambientalistas) para o estudo de delimitação.'],
      ['Publicação do relatório','O relatório de identificação é publicado no DOU; abre-se prazo para contestações.'],
      ['Portaria declaratória','O Ministério da Justiça publica portaria declarando os limites da terra indígena.'],
      ['Demarcação física e homologação','Demarcação no campo e, ao final, homologação por decreto presidencial.'],
      ['Registro no Cartório e na SPU','A terra é registrada como bem da União, com usufruto exclusivo da comunidade.']
    ],
    docs:['Identificação dos representantes da comunidade','Histórico de ocupação tradicional','Estudos antropológicos prévios (se houver)','Mapas e croquis do território','Documentação dos caciques e lideranças'],
    where:[
      {nome:'FUNAI — Coordenação Regional', desc:'Órgão indigenista oficial responsável pelo processo', free:true, federal:'funai'},
      {nome:'Ministério Público Federal', desc:'Atua na proteção dos direitos indígenas (6ª CCR)', free:true, federal:'mpf'},
      {nome:'Defensoria Pública da União', desc:'Acompanhamento jurídico em conflitos fundiários', free:true, federal:'dpu'}
    ],
    legal:[
      ['CF/1988 arts. 231 e 232','Direitos originários sobre as terras tradicionalmente ocupadas.','cf_231'],
      ['Lei nº 6.001/1973 (Estatuto do Índio)','Disciplina os direitos territoriais indígenas.','l6001'],
      ['Decreto nº 1.775/1996','Procedimento administrativo de demarcação.','d1775'],
      ['Convenção 169 OIT','Consulta livre, prévia e informada.','oit169']
    ]
  },
  tradicional: {
    title:'Reconhecimento de <em>comunidade tradicional</em>',
    verdictH:'Regularização fundiária com base na ocupação tradicional do território.',
    verdictP:'Comunidades ribeirinhas, extrativistas e caiçaras têm direitos territoriais reconhecidos pela Política Nacional dos Povos e Comunidades Tradicionais. Os caminhos incluem criação de Reservas Extrativistas, concessões de uso ou regularização coletiva.',
    steps:[
      ['Mapear a comunidade','Reunir lideranças e documentar a ocupação tradicional, modos de vida, território e atividades.'],
      ['Formalizar associação','Constituir associação ou colônia (pescadores, extrativistas) — pessoa jurídica facilita o processo.'],
      ['Pedir reconhecimento como comunidade tradicional','Encaminhar pedido ao Ministério do Desenvolvimento Agrário ou ao ICMBio.'],
      ['Avaliar criação de Unidade de Conservação','RESEX (Reserva Extrativista) ou RDS protegem coletivamente o território — pedido ao ICMBio.'],
      ['<span class="gloss" data-term="regularização fundiária">Regularização fundiária</span> complementar','Para terras da União, pedir concessão de direito real de uso via SPU.'],
      ['Registro e gestão coletiva','O território passa a ser gerido coletivamente pela associação, com plano de manejo.']
    ],
    docs:['RG e CPF dos representantes','Estatuto e ata da associação','Histórico de ocupação tradicional (laudos, fotos, depoimentos)','Mapa do território ocupado','Atividades produtivas (pesca, extrativismo, etc.)','Lista de famílias da comunidade'],
    where:[
      {nome:'ICMBio', desc:'Cria e gere Reservas Extrativistas e Reservas de Desenvolvimento Sustentável', free:true, federal:'icmbio'},
      {nome:'SPU — Secretaria do Patrimônio da União', desc:'Regularização de terras da União, comum em áreas ribeirinhas', free:true, federal:'spu'},
      {nome:'INCRA', desc:'Atua quando há sobreposição com áreas de reforma agrária', free:true, federal:'incra'}
    ],
    legal:[
      ['Decreto nº 6.040/2007','Política Nacional dos Povos e Comunidades Tradicionais.','d6040'],
      ['Lei nº 9.985/2000 (SNUC)','Cria as Reservas Extrativistas e de Desenvolvimento Sustentável.','l9985'],
      ['Lei nº 11.952/2009','Regularização fundiária da Amazônia Legal.','l11952'],
      ['Convenção 169 OIT','Direito à consulta livre, prévia e informada.','oit169']
    ]
  },
  heranca_sem_inventario: {
    title:'Abertura de <em>inventário</em> da herança',
    verdictH:'Antes de regularizar o imóvel, é preciso fazer o inventário da herança.',
    verdictP:'Quando um proprietário falece e nada é feito, os herdeiros ficam em um limbo: ocupam o imóvel, mas oficialmente ele continua em nome do falecido. O caminho é abrir o <span class="gloss" data-term="inventário">inventário</span> para fazer a transferência formal. Desde a Lei 11.441/2007, isso pode ser feito direto em cartório, mais rápido e barato, quando todos os herdeiros estão de acordo.',
    steps:[
      ['Reunir todos os herdeiros','Listar quem são os herdeiros (filhos, cônjuge, e na falta deles, demais parentes) e seus dados pessoais.'],
      ['Levantar os documentos do falecido e do imóvel','Certidão de óbito, RG/CPF do falecido, certidão de casamento, documentos do imóvel e certidões negativas de débitos.'],
      ['Decidir entre via judicial e extrajudicial','Se todos os herdeiros são maiores, capazes e estão de acordo, faz-se no cartório (mais rápido). Havendo menores ou desacordo, vai para o juiz.'],
      ['Procurar a Defensoria Pública','Tem direito a inventário gratuito quem é hipossuficiente. A Defensoria orienta e patrocina o processo.'],
      ['Pagar o ITCMD','Imposto estadual sobre herança. Em alguns casos há isenção (imóvel único de baixo valor) — verificar na Secretaria da Fazenda do estado.'],
      ['Partilha e registro','Concluído o inventário, a sentença ou escritura é levada ao Cartório de Registro de Imóveis para transferir oficialmente o imóvel aos herdeiros.'],
      ['Depois: regularização final do imóvel','Com o imóvel já em nome dos herdeiros, é possível seguir adiante (vender, partilhar entre vivos, ou outro herdeiro comprar a parte dos demais).']
    ],
    docs:['Certidão de óbito do falecido','RG e CPF do falecido e de todos os herdeiros','Certidão de casamento do falecido','Comprovantes do imóvel (matrícula ou posse)','Certidões negativas (federal, estadual, municipal)','Comprovante de pagamento do ITCMD','Procuração (se houver advogado/defensor)'],
    where:[
      {nome:'Defensoria Pública estadual', desc:'Patrocina inventário gratuito para hipossuficientes', free:true, dynamic:'defensoria'},
      {nome:'Núcleo de Prática Jurídica', desc:'Universidades atendem casos como este sem custo. Procure a faculdade de Direito mais próxima.', free:true},
      {nome:'Tabelionato de Notas local', desc:'Onde se faz o inventário extrajudicial — consulte a Anoreg do seu estado', free:false},
      {nome:'Secretaria Estadual da Fazenda', desc:'Cálculo e pagamento do ITCMD; verificar isenções', free:true}
    ],
    legal:[
      ['Código Civil arts. 1.784 a 2.027','Disciplina sucessão, herança e inventário.','cc'],
      ['Lei nº 11.441/2007','Permite inventário em cartório, sem juiz, quando há consenso.','l11441'],
      ['CPC arts. 610 a 673','Procedimento judicial do inventário.','cpc'],
      ['Lei nº 1.060/1950','Gratuidade processual para hipossuficientes.','l1060']
    ]
  },
  condominio_disputa: {
    title:'Dissolução de <em>condomínio</em> entre herdeiros',
    verdictH:'Há desacordo entre herdeiros — é hora de dissolver o condomínio.',
    verdictP:'Quando vários herdeiros recebem o mesmo imóvel e não conseguem se entender sobre o que fazer (vender, dividir, um comprar a parte dos outros), forma-se um "condomínio" que pode ser dissolvido por acordo ou na justiça. Ninguém é obrigado a permanecer em condomínio contra a sua vontade (CC art. 1.320).',
    steps:[
      ['Tentar acordo entre os herdeiros','A solução mais barata e rápida: alguém compra a parte dos outros, ou todos concordam em vender e dividir o valor.'],
      ['Mediação ou conciliação','CEJUSCs (Centros Judiciários de Solução de Conflitos) oferecem mediação gratuita antes de processo formal.'],
      ['Procurar a Defensoria Pública','Para hipossuficientes, a Defensoria conduz tanto a mediação quanto a ação judicial sem custo.'],
      ['Ação de extinção de condomínio','Não havendo acordo, qualquer herdeiro pode pedir ao juiz a divisão (se possível) ou a venda judicial do imóvel.'],
      ['Avaliação do imóvel','Perito avalia o valor de mercado; o valor serve para a venda judicial ou para o cálculo das partes em caso de divisão.'],
      ['Hasta pública ou venda direta','Não havendo divisão física possível, o imóvel é vendido em leilão judicial; o dinheiro é dividido entre os herdeiros conforme suas cotas.']
    ],
    docs:['RG e CPF de todos os herdeiros','Sentença ou escritura do inventário','Matrícula atualizada do imóvel','IPTU/ITR em dia','Avaliação do imóvel (laudo)','Comprovantes de eventuais benfeitorias por herdeiro'],
    where:[
      {nome:'Defensoria Pública estadual', desc:'Conduz a mediação e a ação de extinção de condomínio', free:true, dynamic:'defensoria'},
      {nome:'CEJUSC', desc:'Centro Judiciário de Solução de Conflitos — mediação gratuita junto ao Tribunal de Justiça do seu estado', free:true, customUrl:'https://www.cnj.jus.br/programas-e-acoes/conciliacao-mediacao/cejusc/'},
      {nome:'Núcleo de Prática Jurídica', desc:'Universidades acompanham o caso gratuitamente', free:true}
    ],
    legal:[
      ['Código Civil art. 1.320','Direito de qualquer condômino exigir a divisão do bem comum.','cc'],
      ['Código Civil arts. 1.314 a 1.330','Disciplina do condomínio em geral.','cc'],
      ['CPC arts. 588 a 598','Ação de divisão e demarcação.','cpc'],
      ['Lei nº 13.140/2015','Lei de Mediação — alternativa rápida ao processo.','l13140']
    ]
  },
  registro_escritura: {
    title:'Registro da <em>escritura</em> no Cartório de Imóveis',
    verdictH:'Você só precisa registrar a escritura que já possui.',
    verdictP:'Ter <span class="gloss" data-term="escritura">escritura</span> não é o mesmo que ser dono. O registro no <span class="gloss" data-term="cartório de registro de imóveis">cartório de registro de imóveis</span> é o ato que efetivamente transfere a propriedade. Esse é o passo que falta no seu caso.',
    steps:[
      ['Localizar o Cartório competente','O cartório é o do município onde está o imóvel. Em alguns lugares há mais de um — o sistema do CNJ ajuda a identificar.'],
      ['Conferir a escritura','A escritura precisa estar assinada e reconhecida em cartório de notas. Se houver pendências, refaça no tabelionato.'],
      ['Recolher os tributos','Pagar o <span class="gloss" data-term="ITBI">ITBI</span> (Imposto de Transmissão) na prefeitura — guia obrigatória para o registro.'],
      ['Levar tudo ao Cartório de Registro de Imóveis','Apresentar escritura, comprovante de ITBI, documentos pessoais e certidões. O cartório fará a análise.'],
      ['Pagar os <span class="gloss" data-term="emolumentos">emolumentos</span>','Se você for considerado <span class="gloss" data-term="hipossuficiente">hipossuficiente</span>, pode pedir gratuidade (Lei 1.060/50).'],
      ['Receber a matrícula atualizada','Concluído o registro, peça a Certidão de <span class="gloss" data-term="matrícula">Matrícula</span> — esse é o seu documento oficial de propriedade.']
    ],
    docs:['RG e CPF do proprietário e cônjuge (se casado)','Certidão de casamento ou nascimento','Escritura pública original','Comprovante de pagamento do ITBI','Certidão negativa de débitos do imóvel (IPTU/ITR)','Certidão de ônus reais do imóvel','Comprovante de residência atualizado'],
    where:[
      {nome:'Cartório de Registro de Imóveis', desc:'Onde efetivamente se registra a propriedade — do município do imóvel', free:false},
      {nome:'Defensoria Pública estadual', desc:'Pode requerer gratuidade dos emolumentos se você for hipossuficiente', free:true, dynamic:'defensoria'},
      {nome:'Prefeitura — setor de tributos', desc:'Para emissão da guia de ITBI e cálculo do imposto', free:true}
    ],
    legal:[
      ['Lei nº 6.015/1973','Lei dos Registros Públicos — disciplina o registro de imóveis.','l6015'],
      ['Lei nº 14.382/2022','Moderniza o sistema de registro de imóveis (SERP).','l14382'],
      ['Código Civil art. 1.245','Transmissão da propriedade entre vivos: só com o registro.','cc'],
      ['Lei nº 1.060/1950','Garantia de gratuidade para hipossuficientes.','l1060']
    ]
  },
  registro_contrato: {
    title:'Conversão de <em>contrato em escritura</em> e registro',
    verdictH:'Transformar o contrato particular em escritura pública e registrar.',
    verdictP:'Contrato particular (contrato de gaveta, recibo) prova a posse, mas não transfere a propriedade. É preciso converter em escritura pública no tabelionato e depois registrar no Cartório de Imóveis. Se o vendedor sumiu, há a <span class="gloss" data-term="adjudicação compulsória">adjudicação compulsória</span>.',
    steps:[
      ['Localizar o antigo proprietário','Se o vendedor (ou herdeiros) puder comparecer, lavra-se diretamente a escritura pública no tabelionato.'],
      ['Se não for possível: ação de adjudicação compulsória','Quando o vendedor desapareceu ou se recusa, entra-se com ação judicial pedindo ao juiz que substitua a escritura por sentença.'],
      ['Conferir cadeia dominial','Pedir certidão do imóvel para confirmar quem é o proprietário registrado e se há <span class="gloss" data-term="ônus reais">ônus reais</span>.'],
      ['Pagar ITBI','Recolher o imposto na prefeitura para emitir a guia do registro.'],
      ['Registro no Cartório de Registro de Imóveis','Com a escritura ou sentença em mãos, levar tudo ao cartório para o registro definitivo.'],
      ['Pedir gratuidade se for o caso','Havendo vulnerabilidade econômica, requerer gratuidade de custas, ITBI e emolumentos.']
    ],
    docs:['Contrato particular ou recibo de compra','RG e CPF (e do cônjuge, se for o caso)','Comprovante de residência','Certidão do imóvel (matrícula atual)','Documentos do antigo vendedor (se possível)','Comprovantes de pagamento de IPTU/ITR','Comprovantes de melhorias feitas no imóvel'],
    where:[
      {nome:'Defensoria Pública estadual', desc:'Patrocina gratuitamente a ação de adjudicação compulsória', free:true, dynamic:'defensoria'},
      {nome:'Núcleo de Prática Jurídica', desc:'Universidades atendem casos como este de forma gratuita', free:true},
      {nome:'Tabelionato de Notas', desc:'Onde se lavra a escritura pública quando o vendedor coopera', free:false},
      {nome:'Cartório de Registro de Imóveis', desc:'Onde o registro efetivamente é feito', free:false}
    ],
    legal:[
      ['Decreto-Lei nº 58/1937','Adjudicação compulsória de imóveis.','dl58'],
      ['Código Civil art. 1.418','Direito à adjudicação compulsória.','cc'],
      ['Lei nº 14.382/2022','Possibilita extrajudicialmente a adjudicação em cartório.','l14382'],
      ['Lei nº 1.060/1950','Gratuidade processual para hipossuficientes.','l1060']
    ]
  },
  ja_regular: {
    title:'Seu imóvel <em>já está regular</em>',
    verdictH:'Imóvel registrado em seu nome — situação documentalmente regular.',
    verdictP:'O registro no Cartório de Imóveis é a prova oficial da propriedade no Brasil. Como o imóvel já está registrado em seu nome, sua situação patrimonial está em ordem. Recomenda-se apenas manter atualizadas as certidões.',
    steps:[
      ['Manter a matrícula atualizada','Sempre que houver mudanças (casamento, divórcio, óbito, reformas), atualizar a matrícula no cartório.'],
      ['Conferir débitos do imóvel','Manter em dia IPTU (urbano) ou ITR (rural) para evitar ônus futuros.'],
      ['Atualizar o cadastro nos órgãos públicos','Confirmar dados na prefeitura (urbano) ou no INCRA / <span class="gloss" data-term="CAR">CAR</span> (rural).'],
      ['Inscrever no CAR — se for rural','Imóveis rurais devem estar inscritos no Cadastro Ambiental Rural.'],
      ['Planejamento sucessório','Considerar testamento ou doação para evitar problemas futuros aos herdeiros.']
    ],
    docs:['Certidão de matrícula atualizada','IPTU ou ITR em dia','Inscrição no CAR (se rural)','Documentos pessoais atualizados'],
    where:[
      {nome:'Cartório de Registro de Imóveis', desc:'Para emitir certidões atualizadas da matrícula', free:false},
      {nome:'Defensoria Pública', desc:'Orientação gratuita sobre planejamento sucessório', free:true, dynamic:'defensoria'},
      {nome:'Prefeitura ou INCRA', desc:'Atualização cadastral do imóvel (urbano: prefeitura; rural: INCRA)', free:true, federal:'incra'}
    ],
    legal:[
      ['Lei nº 6.015/1973','Lei dos Registros Públicos.','l6015'],
      ['Lei nº 12.651/2012','Código Florestal — exige o CAR para imóveis rurais.','l12651'],
      ['Código Civil','Disciplina os atos de propriedade.','cc']
    ]
  },
  usucapiao_urbano_especial: {
    title:'<em>Usucapião</em> Especial Urbana',
    verdictH:'Você tem fortes indícios de direito à usucapião especial urbana.',
    verdictP:'A Constituição garante a quem possui imóvel urbano de até 250m² por 5 anos, sem oposição, usando como moradia e sem ter outro imóvel, o direito de adquirir a propriedade. É o caminho mais rápido para você.',
    steps:[
      ['Reunir provas da posse','Documentos antigos, contas de luz/água em seu nome, declarações de vizinhos, fotos, comprovantes de melhorias — tudo que mostre os 5 anos.'],
      ['Procurar a Defensoria Pública','Levar os documentos e relatar o caso. A Defensoria patrocina gratuitamente a ação.'],
      ['Tentar a via extrajudicial primeiro','Desde a Lei 13.465/2017 é possível fazer usucapião direto no Cartório de Registro de Imóveis — mais rápido e barato.'],
      ['Se não der: ação judicial','Quando há resistência dos confrontantes ou do antigo dono, segue-se pela via judicial, ainda gratuita pela Defensoria.'],
      ['Acompanhar perícias e citações','O processo notifica os vizinhos confrontantes e os antigos proprietários para se manifestarem.'],
      ['Registro da sentença','Sentença favorável (ou <span class="gloss" data-term="ata notarial">ata notarial</span> extrajudicial) é levada ao Cartório de Imóveis para o registro definitivo em seu nome.']
    ],
    docs:['RG, CPF e comprovante de residência','Declaração de inexistência de outro imóvel','Contas de luz, água, telefone (5+ anos)','Comprovantes de IPTU pagos por você','Declarações de vizinhos confrontantes','Fotos do imóvel em diferentes épocas','Recibos de obras e melhorias','Planta ou croqui do imóvel'],
    where:[
      {nome:'Defensoria Pública estadual', desc:'Patrocina ações de usucapião gratuitamente para hipossuficientes', free:true, dynamic:'defensoria'},
      {nome:'Núcleo de Prática Jurídica', desc:'Universidades atendem casos de usucapião sem custo', free:true},
      {nome:'Cartório de Registro de Imóveis', desc:'Para usucapião extrajudicial — exige ata notarial', free:false}
    ],
    legal:[
      ['CF/1988 art. 183','Usucapião especial urbana — 5 anos, 250m², moradia, único imóvel.','cf_183'],
      ['Lei nº 10.257/2001 (Estatuto da Cidade)','Regulamenta a usucapião especial urbana.','l10257'],
      ['Código Civil art. 1.240','Repete a previsão constitucional.','cc'],
      ['Lei nº 13.465/2017','Permite usucapião extrajudicial no cartório.','l13465']
    ]
  },
  usucapiao_rural_especial: {
    title:'<em>Usucapião</em> Especial Rural (Pro Labore)',
    verdictH:'Você tem fortes indícios de direito à usucapião especial rural.',
    verdictP:'A Constituição garante a quem possui área rural de até 50 hectares por 5 anos, sem oposição, tornando-a produtiva pelo seu trabalho ou de sua família, o direito de adquirir a propriedade. É um direito do pequeno produtor.',
    steps:[
      ['Reunir provas da posse e da produção','Notas fiscais de venda de produção, declarações da associação rural, sindicato, fotos de plantio/criação, recibos de insumos.'],
      ['Confirmar o tamanho da área','Medir ou estimar a área. Para essa modalidade ela precisa ser de até 50 hectares (ou o <span class="gloss" data-term="módulo rural">módulo rural</span> da região).'],
      ['Procurar a Defensoria Pública ou Sindicato Rural','Levar o caso. O sindicato rural também pode emitir declaração e orientar.'],
      ['Via extrajudicial no Cartório de Imóveis','Se possível, usucapião direto no cartório com <span class="gloss" data-term="ata notarial">ata notarial</span> — mais rápido.'],
      ['Via judicial, se necessário','Defensoria propõe a ação. O juiz notifica confrontantes e antigos donos.'],
      ['Registro definitivo','Sentença ou ata vai ao Cartório de Registro de Imóveis para o registro em seu nome.']
    ],
    docs:['RG, CPF, comprovante de residência rural','Declaração de inexistência de outro imóvel','Declaração de sindicato rural ou associação','Notas fiscais de venda da produção','Bloco do produtor rural (se houver)','CCIR (Certificado de Cadastro de Imóvel Rural)','Inscrição no CAR — Cadastro Ambiental Rural','Fotos da produção em diferentes épocas','Declarações de vizinhos confrontantes'],
    where:[
      {nome:'Defensoria Pública', desc:'Patrocina gratuitamente ações de usucapião rural', free:true, dynamic:'defensoria'},
      {nome:'Sindicato dos Trabalhadores Rurais', desc:'Apoio documental e orientação política — procure o sindicato do seu município', free:true},
      {nome:'INCRA', desc:'Para CCIR e atualização cadastral do imóvel rural', free:true, federal:'incra'}
    ],
    legal:[
      ['CF/1988 art. 191','Usucapião especial rural — 5 anos, 50ha, produção, único imóvel.','cf_191'],
      ['Lei nº 6.969/1981','Disciplina a usucapião especial rural.','l6969'],
      ['Código Civil art. 1.239','Repete a previsão constitucional.','cc'],
      ['Lei nº 13.465/2017','Usucapião extrajudicial em cartório.','l13465']
    ]
  },
  usucapiao_ordinaria: {
    title:'<em>Usucapião</em> Ordinária',
    verdictH:'Você reúne indícios de usucapião ordinária — com base no contrato que possui.',
    verdictP:'Quem possui imóvel por 10 anos, sem oposição, baseado em <span class="gloss" data-term="justo título">justo título</span> (como um contrato de compra) e de boa-fé, pode adquirir a propriedade. Esse é o seu caso.',
    steps:[
      ['Organizar o "justo título"','O contrato ou recibo de compra é o seu justo título — guarde original e cópias.'],
      ['Reunir provas dos 10 anos de posse','Contas em seu nome, IPTU pago, declarações de vizinhos, fotos, comprovantes de moradia ou uso contínuo.'],
      ['Procurar a Defensoria Pública','Levar todos os documentos para análise e propositura da ação (gratuita).'],
      ['Avaliar via extrajudicial','Se confrontantes e antigos proprietários concordarem, é possível fazer no cartório.'],
      ['Ação judicial, se preciso','Em caso de resistência, segue-se via processo. Defensoria acompanha.'],
      ['Registro definitivo','Sentença ou ata é registrada no Cartório de Imóveis em seu nome.']
    ],
    docs:['Contrato de compra e venda ou recibo (justo título)','RG, CPF, comprovante de residência','IPTU/ITR pago em seu nome','Contas de luz, água, telefone em seu nome','Declarações de vizinhos confrontantes','Fotos do imóvel em diferentes datas','Certidão da matrícula atual do imóvel'],
    where:[
      {nome:'Defensoria Pública', desc:'Patrocínio gratuito da ação de usucapião', free:true, dynamic:'defensoria'},
      {nome:'Núcleo de Prática Jurídica', desc:'Atendimento gratuito por universidades', free:true},
      {nome:'Cartório de Registro de Imóveis', desc:'Via extrajudicial, com ata notarial', free:false}
    ],
    legal:[
      ['Código Civil art. 1.242','Usucapião ordinária — 10 anos com justo título e boa-fé.','cc'],
      ['Lei nº 13.465/2017','Permite a via extrajudicial.','l13465'],
      ['Lei nº 6.015/1973','Registros públicos e cadeia dominial.','l6015']
    ]
  },
  usucapiao_extraordinaria: {
    title:'<em>Usucapião</em> Extraordinária',
    verdictH:'Você reúne indícios fortes de usucapião extraordinária.',
    verdictP:'Quem possui imóvel por 15 anos, sem oposição, independentemente de boa-fé ou justo título, adquire a propriedade. O tempo prolongado já fala por si.',
    steps:[
      ['Reunir provas do tempo de posse (15+ anos)','Documentos antigos, contas de luz, recibos, fotografias, declarações de vizinhos.'],
      ['Verificar redução do prazo','Se você usou o imóvel como moradia ou para trabalho produtivo, o prazo cai para 10 anos.'],
      ['Procurar a Defensoria Pública','Levar os documentos. A Defensoria propõe a ação gratuitamente.'],
      ['Tentar via extrajudicial','Quando confrontantes e antigo dono concordam, faz-se em cartório com ata notarial.'],
      ['Ação judicial','Caso contrário, ajuíza-se a ação. O juiz notifica todos os interessados.'],
      ['Registro definitivo','A sentença ou ata é levada ao Cartório de Registro de Imóveis.']
    ],
    docs:['RG, CPF, comprovante de residência','Contas (luz, água, IPTU) ao longo dos anos','Declarações de vizinhos confrontantes','Fotos do imóvel em várias épocas','Recibos de melhorias e obras','Certidão da matrícula do imóvel','Planta ou croqui do imóvel'],
    where:[
      {nome:'Defensoria Pública', desc:'Ação de usucapião gratuita', free:true, dynamic:'defensoria'},
      {nome:'Núcleo de Prática Jurídica', desc:'Apoio jurídico gratuito por universidades', free:true},
      {nome:'Cartório de Registro de Imóveis', desc:'Via extrajudicial, com ata notarial', free:false}
    ],
    legal:[
      ['Código Civil art. 1.238','Usucapião extraordinária — 15 anos (10 se moradia/produção).','cc'],
      ['Lei nº 13.465/2017','Via extrajudicial em cartório.','l13465'],
      ['Lei nº 6.015/1973','Lei dos registros públicos.','l6015']
    ]
  },
  regularizacao_rural: {
    title:'<em>Regularização</em> Fundiária Rural',
    verdictH:'Regularização fundiária rural pelo INCRA é o caminho mais adequado.',
    verdictP:'A regularização fundiária rural permite que pequenos produtores em áreas públicas (especialmente da União) obtenham o título definitivo, gratuitamente ou com custo simbólico. O órgão responsável é o INCRA (federais) ou os institutos estaduais.',
    steps:[
      ['Identificar a origem da terra','Verificar se a terra é da União, do estado, do município ou de particular — define o caminho.'],
      ['Procurar o INCRA ou o instituto estadual de terras','Levar documentos e relatar a posse. O órgão fará o cadastro e a vistoria.'],
      ['Inscrição no CAR','Fazer o <span class="gloss" data-term="CAR">Cadastro Ambiental Rural</span> (obrigatório para qualquer imóvel rural).'],
      ['Vistoria e <span class="gloss" data-term="georreferenciamento">georreferenciamento</span>','Equipe técnica visita a propriedade, mede e georreferencia a área.'],
      ['Emissão do título','Sendo apta a regularização, o INCRA emite título de domínio ou concessão de uso.'],
      ['Registro no Cartório de Imóveis','Título é levado ao cartório para registro definitivo em seu nome.']
    ],
    docs:['RG, CPF, comprovante de residência rural','Declaração de produtor rural ou sindicato','CCIR (se houver)','CAR — Cadastro Ambiental Rural','Comprovantes da produção rural','Croqui ou GPS dos limites da área','Declarações de vizinhos confrontantes','Histórico de ocupação familiar'],
    where:[
      {nome:'INCRA — Superintendência Regional', desc:'Órgão federal de regularização fundiária rural. Há superintendência em cada estado.', free:true, federal:'incra'},
      {nome:'Instituto Estadual de Terras', desc:'Quando a terra é do estado (ITERPA-PA, ITESP-SP, IDATERRA-MS, ITERMA-MA, etc.) — busque o instituto do seu estado', free:true},
      {nome:'Sindicato dos Trabalhadores Rurais', desc:'Apoio documental e orientação política — procure o do seu município', free:true},
      {nome:'Defensoria Pública', desc:'Acompanhamento jurídico se houver impasses', free:true, dynamic:'defensoria'}
    ],
    legal:[
      ['Lei nº 11.952/2009','Regularização fundiária da Amazônia Legal.','l11952'],
      ['Lei nº 13.465/2017','Disciplina geral da regularização fundiária rural e urbana.','l13465'],
      ['Lei nº 12.651/2012','Código Florestal — exige CAR.','l12651'],
      ['Decreto nº 9.310/2018','Regulamenta a regularização fundiária.','d9310']
    ]
  },
  reurb: {
    title:'Regularização <em>Fundiária Urbana</em> — REURB',
    verdictH:'O caminho é a <span class="gloss" data-term="REURB">REURB</span> — Regularização Fundiária Urbana.',
    verdictP:'A REURB permite regularizar núcleos urbanos informais. Existem duas modalidades: REURB-S (gratuita, para baixa renda) e REURB-E (com custo). O processo é conduzido pelo município.',
    steps:[
      ['Procurar a Prefeitura','Verificar se o seu núcleo urbano já está identificado pela administração municipal para REURB.'],
      ['Pedir enquadramento como REURB-S','Famílias de baixa renda têm direito à modalidade social — gratuita, com isenções e prioridade.'],
      ['Cadastramento socioeconômico','Equipe do município faz cadastro das famílias ocupantes do núcleo.'],
      ['Elaboração do projeto de regularização','Município (ou cartório) elabora o projeto urbanístico e ambiental.'],
      ['Decisão administrativa e título','Concluído o projeto, é emitido o título de <span class="gloss" data-term="legitimação fundiária">legitimação fundiária</span> ou de domínio.'],
      ['Registro no Cartório','Município encaminha o título ao Cartório de Registro de Imóveis para inscrição em nome dos beneficiários — gratuito no caso da REURB-S.']
    ],
    docs:['RG, CPF, comprovante de residência','Declaração de renda familiar','Comprovantes da ocupação (contas, recibos)','Declaração de inexistência de outro imóvel','Composição familiar','Fotos do imóvel'],
    where:[
      {nome:'Prefeitura Municipal', desc:'Conduz o processo de REURB e identifica os núcleos. Busque a secretaria de habitação ou regularização fundiária.', free:true},
      {nome:'Defensoria Pública estadual', desc:'Orientação e apoio nas etapas administrativas', free:true, dynamic:'defensoria'},
      {nome:'Companhia de Habitação (COHAB)', desc:'Em muitos estados, conduz a regularização junto à prefeitura', free:true},
      {nome:'Núcleo de Prática Jurídica', desc:'Apoio jurídico universitário gratuito', free:true}
    ],
    legal:[
      ['Lei nº 13.465/2017','Marco legal da Regularização Fundiária Urbana — REURB.','l13465'],
      ['Decreto nº 9.310/2018','Regulamenta a Lei 13.465/2017.','d9310'],
      ['Estatuto da Cidade (Lei nº 10.257/2001)','Instrumentos urbanísticos de regularização.','l10257'],
      ['CF/1988 art. 6º','Direito à moradia como direito social fundamental.','cf_6']
    ]
  },
  conflito: {
    title:'Conflito sobre o imóvel — <em>defesa da posse</em>',
    verdictH:'Sua situação envolve conflito — proteger a posse vem primeiro.',
    verdictP:'Antes de regularizar, é preciso defender a posse. Há ferramentas jurídicas urgentes (<span class="gloss" data-term="interdito possessório">interditos possessórios</span>) que podem ser usadas pela Defensoria Pública para resguardar você imediatamente.',
    steps:[
      ['Procurar urgentemente a Defensoria Pública','Quando há conflito ativo, esse é o primeiro passo — pode ser preciso pedir <span class="gloss" data-term="liminar">liminar</span>.'],
      ['Avaliar a ação cabível','Manutenção de posse (ameaça), reintegração de posse (<span class="gloss" data-term="esbulho">esbulho</span>) ou interdito proibitório (violência iminente).'],
      ['Reunir provas da posse anterior','Documentos, fotos, declarações, contas — tudo que mostre que você estava no imóvel antes do conflito.'],
      ['Pedido de liminar','A Defensoria pode pedir ao juiz uma decisão imediata, antes mesmo de ouvir a outra parte.'],
      ['Comunicar autoridades, se houver violência','Polícia Civil, Ministério Público e Comissão Pastoral da Terra (CPT) atuam em conflitos fundiários.'],
      ['Após estabilizado, partir para regularização','Garantida a posse, retomar o caminho de regularização (usucapião, REURB, regularização rural).']
    ],
    docs:['RG, CPF, comprovante de residência','Provas da posse anterior (contas, fotos, recibos)','Boletins de ocorrência (se houve violência)','Testemunhas','Documentos do imóvel (se houver)'],
    where:[
      {nome:'Defensoria Pública', desc:'Atende emergencialmente conflitos possessórios', free:true, dynamic:'defensoria'},
      {nome:'Comissão Pastoral da Terra (CPT)', desc:'Apoio em conflitos fundiários, especialmente rurais', free:true, federal:'cpt'},
      {nome:'Ministério Público', desc:'Pode atuar quando há violência ou interesse coletivo. Busque a Promotoria de Justiça do seu município.', free:true, federal:'mpf'}
    ],
    legal:[
      ['Código Civil art. 1.210','Direito do possuidor à manutenção e reintegração da posse.','cc'],
      ['CPC arts. 554 a 568','Ações possessórias.','cpc'],
      ['CF/1988 art. 5º XI','Inviolabilidade do domicílio.','cf_5']
    ]
  },
  orientacao_geral: {
    title:'Orientação <em>jurídica geral</em>',
    verdictH:'Sua situação merece análise individualizada pela Defensoria.',
    verdictP:'Pelas suas respostas, não há um caminho único e claro — o que significa que o caso pede atenção personalizada. A Defensoria Pública e os Núcleos de Prática Jurídica podem analisar gratuitamente o conjunto de fatos e indicar a melhor estratégia.',
    steps:[
      ['Reunir todos os documentos disponíveis','Mesmo que pareçam irrelevantes — contas, recibos, fotos, declarações.'],
      ['Listar a história da ocupação','Quem teve o imóvel antes, como você chegou ali, há quanto tempo, quem mais usa.'],
      ['Procurar a Defensoria Pública','Apresentar tudo e pedir orientação documentada.'],
      ['Considerar um Núcleo de Prática Jurídica','Universidades oferecem atendimento gratuito e detalhado.'],
      ['Avaliar a melhor via','Conforme a análise, pode ser usucapião, regularização, ação de adjudicação ou outra.']
    ],
    docs:['Todos os documentos do imóvel','RG, CPF, comprovante de residência','Histórico da ocupação por escrito','Declarações de vizinhos','Fotos do imóvel','Comprovantes de pagamentos relacionados'],
    where:[
      {nome:'Defensoria Pública estadual', desc:'Atendimento gratuito para análise do seu caso', free:true, dynamic:'defensoria'},
      {nome:'Núcleo de Prática Jurídica', desc:'Universidades atendem casos complexos sem custo', free:true},
      {nome:'CRAS', desc:'Pode encaminhar para a rede de apoio jurídico', free:true}
    ],
    legal:[
      ['CF/1988 art. 5º LXXIV','Assistência jurídica integral e gratuita aos hipossuficientes.','cf_5'],
      ['Lei Complementar nº 80/1994','Organiza a Defensoria Pública.','lc80'],
      ['Lei nº 1.060/1950','Gratuidade processual.','l1060']
    ]
  }
};
