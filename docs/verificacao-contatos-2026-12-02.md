# Verificação de contatos e links — 02/12/2026

Escopo: `DEFENSORIAS`, `FEDERAL_CONTACTS` e `LEGAL_URLS` em `js/data.js`. Só valem como fonte o site oficial do próprio órgão ou um portal oficial do governo. Textos jurídicos (`PATHS`, `GLOSSARY`, `QUESTIONS`) não foram alterados.

**Como a conferência foi feita.** A área de trabalho não tem acesso de rede a sites externos. Por isso `scripts/check-links.js` falha em todos os 65 links com `ENOTFOUND`, o que não indica erro nos links. As páginas foram lidas por ferramenta de leitura web. Alguns sites recusaram a leitura direta (`robots.txt` inacessível): BA, DF, MG, PR, PI, SE, SC e a página de contatos da PB. Para esses, os dados vieram de páginas do **próprio domínio oficial** encontradas por busca restrita a esse domínio. Esses casos estão marcados com †, porque a página foi lida na versão indexada pela busca e não ao vivo. Vale reconferir no navegador.

E-mails ocultos pela proteção do Cloudflare (`/cdn-cgi/l/email-protection#…`) foram decodificados a partir do código presente na página (AC e CPT).

## Alterações

Data da consulta em todas as linhas: **2026-12-02**.

### Defensorias Públicas estaduais

| Órgão | Campo | Valor antigo | Valor novo | Fonte |
|---|---|---|---|---|
| DPE-AC | tel | 129 | (68) 3215-4186 | https://defensoria.ac.def.br/ |
| DPE-AC | email | null | gabinete.geral@ac.def.br | https://defensoria.ac.def.br/ (rodapé, "Email:") |
| DPE-AL | tel | 129 | (82) 3315-2785 · 129 | https://defensoria.al.def.br/index.php/atendimento?view=form&layout=edit |
| DPE-AL | email | null | atendimentodpe@al.def.br | https://defensoria.al.def.br/ |
| DPE-AP | tel | 129 | (96) 98133-0422 | https://defensoria.ap.def.br/?edp=bWVudQ==&pgu=NTY=&nmpgn=VGVsZWZvbmVzIGUgRW5kZXJlw6dvcw==&nm_icon= ("Telefones e Endereços"; a página não traz 129) |
| DPE-AM | tel | 129 | 129 · 3198-1200 · 3198-1300 (capital) | https://defensoria.am.def.br/ (os números aparecem sem DDD na página) |
| DPE-BA | url | https://defensoria.ba.def.br | https://www.defensoria.ba.def.br | † https://www.defensoria.ba.def.br/ |
| DPE-BA | tel | 0800 071 3121 | 129 · 0800 071 3121 | † https://www.defensoria.ba.def.br/a-defensoria/seus-direitos/ |
| DPE-BA | email | null | ouvidoria@defensoria.ba.def.br | † https://www.defensoria.ba.def.br/atendimento/ouvidoria/ |
| DPE-CE | url | https://defensoria.ce.def.br | https://www.defensoria.ce.def.br | https://www.defensoria.ce.def.br/ (o endereço sem www não pôde ser lido) |
| DPE-CE | tel | 129 | 129 · (85) 3194-5000 | https://www.defensoria.ce.def.br/ ("Alô Defensoria 129"; "Telefones: (85) 3194-5000") |
| DPDF | url | https://defensoria.df.gov.br | https://www.defensoria.df.gov.br | † https://www.defensoria.df.gov.br/?page_id=1406 |
| DPDF | tel | 129 | 129 (agora confirmado) | † https://www.defensoria.df.gov.br/?page_id=1406 (CRC: "Telefone: 129") |
| DPE-ES | url | https://defensoria.es.def.br | https://www.defensoria.es.def.br | https://defensoria.es.def.br/ (os links internos usam www) |
| DPE-ES | tel | 129 | (27) 3198-3300 | https://www.defensoria.es.def.br/institucional/contatos-uteis/ |
| DPE-GO | url | https://defensoria.go.def.br | https://www2.defensoria.go.def.br | https://www.defensoria.go.def.br responde com 302 para www2 |
| DPE-GO | tel | 129 | (62) 3602-1224 | https://www2.defensoria.go.def.br/ ("Central de Informações") |
| DPE-MA | tel | 129 | 129 · (98) 2055-3010 | https://defensoria.ma.def.br/ |
| DPE-MA | email | null | crc@ma.def.br | https://defensoria.ma.def.br/ (Central de Relacionamento) |
| DPE-MT | tel | 129 | WhatsApp (65) 99963-4454 | https://www.defensoria.mt.def.br/dpmt/servicos-ao-cidadao/como-ser-atendido ("número único") |
| DPE-MS | url | https://defensoria.ms.def.br | https://www.defensoria.ms.def.br | † https://www.defensoria.ms.def.br/ |
| DPE-MS | tel | 129 | (67) 3318-2500 | † https://www.defensoria.ms.def.br/ ("Recepção") |
| DPE-MG | tel | 129 | (31) 3526-0500 | † https://defensoria.mg.def.br/fale-com-a-defensoria/ |
| DPE-PA | tel | 129 | 129 · (91) 3251-3700 | https://defensoria.pa.def.br/ (3251-3700 em texto; 129 no link `tel:129` do banner "Serviços 100% gratuitos") |
| DPE-PB | tel | 129 | null | nenhuma página oficial lida traz um telefone geral |
| DPE-PB | email | null | ouvidoria@defensoria.pb.def.br | † https://defensoria.pb.def.br/ouvidoria-geral-2/ |
| DPE-PR | tel | 129 | null | não confirmado: o site não pôde ser lido (ver pendências) |
| DPE-PE | url | https://defensoria.pe.def.br | https://www.defensoria.pe.def.br | https://www.defensoria.pe.def.br/ (o endereço sem www não pôde ser lido) |
| DPE-PE | tel | 129 | null | https://www.defensoria.pe.def.br/ (não há telefone geral em texto) |
| DPE-PE | email | null | ouvidoriaexterna@defensoria.pe.gov.br | † https://www.defensoria.pe.def.br/ouvidoria_externa/ |
| DPE-PI | url | https://defensoria.pi.def.br | https://www.defensoria.pi.def.br | † https://www.defensoria.pi.def.br/ |
| DPE-PI | tel | 129 | (86) 99470-2906 | † https://www.defensoria.pi.def.br/sic-servico-de-informacao-ao-cidadao/ ("Atendimento e orientação ao cidadão") |
| DPE-PI | email | null | defensoriapublica@defensoria.pi.def.br | † https://www.defensoria.pi.def.br/institucional/administracao-superior/defensoria-publica-geral/ ("E-mail Geral") |
| DPE-RJ | tel | (21) 2332-6224 | (21) 2332-6224 (confirmado) | https://defensoria.rj.def.br/ (sede administrativa) |
| DPE-RN | tel | 129 | (84) 98132-9399 | https://defensoria.rn.def.br/ (rodapé) |
| DPE-RN | email | null | defensoriapublica@dpe.rn.def.br | https://defensoria.rn.def.br/ (rodapé) |
| DPE-RS | url | https://defensoria.rs.def.br | https://www.defensoria.rs.def.br | https://defensoria.rs.def.br/ (os links internos usam www) |
| DPE-RS | tel | 129 | 129 · (51) 3211-2233 | https://defensoria.rs.def.br/ |
| DPE-RO | url | https://defensoria.ro.def.br | https://www.defensoria.ro.def.br | https://www.defensoria.ro.def.br/ |
| DPE-RO | tel | 129 | null | fontes oficiais divergem (ver pendências) |
| DPE-RO | email | null | ouvidoria@defensoria.ro.def.br | † https://www.defensoria.ro.def.br/ouvidoriageral |
| DPE-RR | tel | 129 | 129 · (95) 2121-0296 | https://defensoria.rr.def.br/ ("Alô Defensoria – ligue 129"; "Sede Cível") |
| DPE-SC | tel | 129 | (48) 3665-6370 · (48) 3665-6589 | † https://defensoria.sc.gov.br/index.php/atendimento e † https://defensoria.sc.def.br/uploads/downloads/Conhecendo_a_DPESC_6818fe36cdc2c.pdf ("Telefones gerais") |
| DPE-SC | email | null | ouvidoria@defensoria.sc.gov.br | † https://defensoria.sc.def.br/ouvidora-geral |
| DPE-SP | url | https://defensoria.sp.def.br | https://www.defensoria.sp.def.br | † https://www.defensoria.sp.def.br/atendimento/agende-seu-atendimento |
| DPE-SP | tel | 129 | 0800 773 4340 | † https://www.defensoria.sp.def.br/atendimento/agende-seu-atendimento |
| DPE-SE | url | https://defensoria.se.def.br | https://www.defensoria.se.def.br | † https://www.defensoria.se.def.br/ |
| DPE-SE | tel | 129 | (79) 3205-3700 | † https://www.defensoria.se.def.br/?page_id=12205 (Central de Atendimento Diva Costa Lima) |
| DPE-SE | email | null | acessoainformacao@defensoria.se.def.br | † https://www.defensoria.se.def.br/?page_id=9951 (E-SIC/Ouvidoria) |
| DPE-TO | url | https://defensoria.to.def.br | https://www.defensoria.to.def.br | https://www.defensoria.to.def.br/ |
| DPE-TO | tel | (63) 3142-0584 | (63) 3228-8553 | https://www.defensoria.to.def.br/contatos ("Palmas – sede de atendimentos"; 3142-0584 não aparece) |

URLs não listadas acima (AC, AL, AP, AM, MA, MT, MG, PA, PB, RJ, RN, RR, SC) foram mantidas. Elas abriram no endereço atual ou foram vistas em páginas do próprio domínio.

### Contatos federais e entidades

| Órgão | Campo | Valor antigo | Valor novo | Fonte |
|---|---|---|---|---|
| INCRA | tel | (61) 3411-7400 · WhatsApp (61) 3411-7001 | null | fontes oficiais divergem (ver pendências); o WhatsApp 3411-7001 não foi encontrado |
| INCRA | email | publico@incra.gov.br | ouvidoria@incra.gov.br | † https://www.gov.br/incra/contact-form ("Fale conosco") |
| FUNAI | tel | (61) 3247-6859 | (61) 3247-6699 | † https://www.gov.br/funai/pt-br/canais-de-atendimento/ouvidoria/fale-com-a-ouvidoria ("Central Telefônica") |
| FUNAI | email | cgpds@funai.gov.br | ouvidoria@funai.gov.br | † mesma página |
| Palmares | tel | (61) 3246-3037 | null | 3246-3037 é o telefone da Presidência († https://www.gov.br/palmares/pt-br/composicao/presidencia); o telefone da sede diverge entre fontes oficiais (ver pendências) |
| Palmares | email | chefiadegabinete@palmares.gov.br | (mantido; confirmado) | † https://www.gov.br/palmares/pt-br/acesso-a-informacao/institucional/cargos-e-contatos (Gabinete) |
| DPU | tel | 129 | (61) 3318-4330 | † https://www.dpu.def.br/ (sede, Brasília) |
| DPU | site | https://www.dpu.def.br/contatos-dpu | https://www.dpu.def.br | † https://www.dpu.def.br/ (`/contatos-dpu` não foi confirmado) |
| ICMBio | tel | (61) 2028-9000 | (61) 2028-9526 (Ouvidoria) | † https://www.gov.br/icmbio/pt-br/canais_atendimento/ouvidoria/quem-somos/quem-somos |
| ICMBio | email | atendimento.sede@icmbio.gov.br | ouvidoria@icmbio.gov.br | † mesma página |
| SPU | tel | 0800 282 8484 | 0800 978 9005 | † https://www.gov.br/gestao/pt-br/assuntos/patrimonio-da-uniao |
| SPU | site | https://www.gov.br/economia/pt-br/assuntos/patrimonio-da-uniao | https://www.gov.br/gestao/pt-br/assuntos/patrimonio-da-uniao | † idem (a SPU hoje está no Ministério da Gestão) |
| CONAQ | tel | null | (61) 99175-8299 | https://conaq.org.br/ (rodapé) |
| CONAQ | email | conaqquilombos@gmail.com | conaqadm@gmail.com | https://conaq.org.br/ (rodapé; o endereço antigo não aparece) |
| CPT | tel / email | (62) 4008-6400 / cpt@cptnacional.org.br | (mantidos; confirmados) | https://cptnacional.org.br/ ("Secretaria Nacional") |
| MPF | tel | null | 0800 000 5640 | https://www.mpf.mp.br/servicos/falar-com-o-mpf/salas-de-atendimento-ao-cidadao ("Fale conosco") |

### Links de legislação (`LEGAL_URLS`)

| Chave | Valor antigo | Valor novo | Fonte / motivo |
|---|---|---|---|
| l6001 | …/leis/L6001.htm | https://www.planalto.gov.br/ccivil_03/leis/l6001.htm | O endereço antigo devolveu a página "Acesso Negado!". O novo abre a Lei nº 6.001/1973 (Estatuto do Índio) |
| d1775 | …/decreto/D1775.htm | https://www.planalto.gov.br/ccivil_03/decreto/d1775.htm | Mesmo caso. O novo abre o Decreto nº 1.775/1996 (demarcação de terras indígenas) |
| oit169 | https://www.ilo.org/brasilia/convencoes/WCMS_236247/lang--pt/index.htm | https://www.ilo.org/pt-pt/resource/c169-sobre-povos-indigenas-e-tribais | O antigo deu erro no site. O novo traz o texto integral da C169 em português, com os dados de ratificação pelo Brasil (Decreto 5.051/2004) |
| in_incra_57 | https://www.gov.br/incra/pt-br/centrais-de-conteudo/publicacoes/legislacao/instrucoes-normativas | https://www.gov.br/incra/pt-br/centrais-de-conteudos/legislacao/in_57_2009.pdf/@@display-file/file | O antigo deu erro no site. O novo é o link para a IN 57/2009 (marcada "VIGENTE") que aparece em https://www.gov.br/incra/pt-br/centrais-de-conteudos/legislacao/instrucao-normativa |

Conferidos e mantidos, porque a página abre a norma citada: `cf`, `cc` (Lei 10.406/2002), `cpc` (Lei 13.105/2015), `l1060` (Lei 1.060/1950), `l6015` (Lei 6.015/1973), `l6969` (Lei 6.969/1981), `l9985` (Lei 9.985/2000), `l10257` (Lei 10.257/2001), `l11441` (Lei 11.441/2007), `l11952` (Lei 11.952/2009), `l12651` (Lei 12.651/2012), `l13140` (Lei 13.140/2015), `l13465` (Lei 13.465/2017), `l14382` (Lei 14.382/2022), `lc80` (LC 80/1994), `d4887` (Decreto 4.887/2003), `d6040` (Decreto 6.040/2007), `d9310` (Decreto 9.310/2018) e `dl58` (Decreto-Lei 58/1937).

## Pendências: o que não foi possível confirmar e por quê

1. **Âncoras da Constituição** (`cf_5`, `cf_6`, `cf_183`, `cf_191`, `cf_231`, `cf_adct`). A leitura de página converte o HTML em texto e descarta os atributos `id`/`name`, então não deu para confirmar se `#art5`, `#art183` etc. existem. Para `#adct` há um indício: a própria página tem um link interno para `#adct`. Os links foram mantidos. Se a âncora não existir, a página abre no topo. Para confirmar, rode `node scripts/check-links.js` numa máquina com internet. O script procura `id=`/`name=` no HTML.
2. **DPE-PR**. O site `defensoria.pr.def.br` não pôde ser lido, nem com www. A busca no domínio só trouxe edições do Diário Oficial (`arquivos.defensoria.pr.def.br`), com telefones de plantões e setores específicos, e não um canal geral. A URL foi mantida sem confirmação, e `tel` e `email` ficaram `null`.
3. **DPE-RO, telefone (divergência).** Duas páginas oficiais trazem números diferentes para a sede: **(69) 3217-4701** em https://www.defensoria.ro.def.br/site/index.php/enderecos-e-telefones † e **(69) 3216-7286** ("Recepção – Sede") em http://app.defensoria.ro.def.br/telefones.aspx †, esta indexada há cerca de 6 anos. Nenhuma foi escolhida: `tel` ficou `null`.
4. **INCRA, telefone (divergência).** O "Fale conosco" atual traz **(61) 3411-7474 e 3411-7285** (https://www.gov.br/incra/contact-form †). A Carta de Serviços da Sala da Cidadania traz **(61) 3411-7154/7400** e `publico@incra.gov.br` (https://saladacidadania.incra.gov.br/ †, indexada há cerca de 5 anos). Nenhuma foi escolhida: `tel` ficou `null`.
5. **Fundação Palmares, telefone da sede (divergência).** **(61) 3424-0100** aparece em "Cargos e Contatos" († link acima). **(61) 3246-3440** aparece em https://www.gov.br/palmares/pt-br/acesso-a-informacao/institucional/horario-de-atendimento †. As duas páginas também trazem endereços de sede diferentes. `tel` ficou `null`.
6. **DPE-PB e DPE-PE, telefone geral.** Nenhuma página oficial lida mostra um telefone geral em texto. Em PE existe um WhatsApp de atendente virtual ("SofIA"), mas o número só aparece dentro do link (`wa.me/558131823740`), e não foi incluído.
7. **Números que só aparecem dentro de links** e não foram incluídos: WhatsApp da DPE-AC (`wa.me/556892302101`), WhatsApp da DPE-RJ (`wa.me/552120381129`) e WhatsApp da DPE-RN (`5584999310756`). Exceção: o `129` da DPE-PA, que também só aparece num link `tel:129`, foi mantido porque o link fica no banner de atendimento gratuito. Revise se preferir o critério estrito.
8. **DPE-AM**: os números 3198-1200 e 3198-1300 aparecem sem DDD na página e foram mantidos assim, sem acrescentar o DDD.
9. **DPE-RJ**: o único telefone fixo em texto é o da sede administrativa. A Ouvidoria tem ligação gratuita **0800 282 2279** (https://defensoria.rj.def.br/Institucional/ouvidoria-acesso), que não foi colocada no campo de atendimento.
10. **E-mails com domínio diferente do site**: o e-mail da ouvidoria da DPE-SC usa `defensoria.sc.gov.br` e o da DPE-PE usa `defensoria.pe.gov.br`. Foram registrados exatamente como aparecem nas páginas oficiais.
11. **Sem e-mail geral confirmado** (`email: null`): AP (e-mails ocultos e sem o código de decodificação na página), AM, CE, DF, ES, GO, MT, MS, MG, PA, PR, RJ, RS, RR, SP, TO, DPU, SPU e MPF. No ES, o e-mail do Núcleo de Defesa Agrária e Moradia (`nudam@defensoria.es.def.br`) é oficial e pode interessar ao tema do site, mas é de núcleo especializado, e não um canal geral. Por isso não entrou.
12. **Valores marcados com †** vêm de páginas oficiais indexadas pela busca, e não de leitura ao vivo. Recomenda-se reconferir no navegador antes de publicar.
13. **`scripts/check-links.js`** não existia no repositório e foi criado neste PR. Ele segue redirecionamentos, exige HTTP 2xx e procura a âncora no HTML. Nesta área de trabalho, todos os 65 links falham com `ENOTFOUND` por falta de rede. É preciso rodá-lo numa máquina com acesso à internet.
