/* Painel "Bastidores": recurso só da demonstração, para mostrar ao cliente o que o
   site entrega por trás do visual: os blocos JSON-LD da página (com checagens),
   os eventos de medição e a origem (UTM) registrada. Num site real, sai do ar. */
(() => {
  'use strict';

  const dadosPainel = (() => {
    try { return JSON.parse(document.getElementById('dados-bastidores').textContent); } catch { return { checklist: [] }; }
  })();

  const el = (tag, atributos = {}, ...filhos) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(atributos)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
    }
    filhos.flat().forEach((f) => f != null && n.append(f.nodeType ? f : document.createTextNode(f)));
    return n;
  };

  /* ---------- Leitura e checagem do JSON-LD ---------- */

  const tiposDe = (no) => [].concat(no['@type'] || []);
  const temTipo = (no, ...t) => tiposDe(no).some((x) => t.includes(x));
  const textoVisivel = () => (document.querySelector('main')?.innerText || '').replace(/\s+/g, ' ');
  const dataComFuso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/;

  function checar(no) {
    const c = [];
    const exige = (cond, texto) => c.push({ ok: Boolean(cond), texto });
    if (temTipo(no, 'Organization', 'ProfessionalService', 'LocalBusiness', 'Hotel', 'LodgingBusiness', 'BedAndBreakfast')) {
      exige(no.name, 'name (nome da empresa)');
      exige(no.url, 'url');
      exige(no.address?.streetAddress && no.address?.addressLocality, 'address completo (rua e cidade)');
      exige(no.telephone, 'telephone');
      if (temTipo(no, 'Organization')) exige(no.logo, 'logo');
      if (no.foundingDate) exige(textoVisivel().includes(no.foundingDate) || document.body.innerText.includes(no.foundingDate), `foundingDate ${no.foundingDate} igual ao texto visível`);
    }
    if (temTipo(no, 'FAQPage')) {
      const qs = no.mainEntity || [];
      exige(qs.length > 0, `${qs.length} perguntas em mainEntity`);
      exige(qs.every((q) => q.name && q.acceptedAnswer?.text), 'toda pergunta tem resposta');
      const visivel = textoVisivel();
      exige(qs.every((q) => visivel.includes(q.name)), 'perguntas visíveis na página (exigência do Google)');
    }
    if (temTipo(no, 'Event')) {
      exige(no.name, 'name');
      exige(dataComFuso.test(no.startDate || ''), 'startDate com fuso horário');
      exige(no.location, 'location (presencial e/ou online)');
      exige(no.image, 'image');
      exige(no.eventStatus && no.eventAttendanceMode, 'eventStatus e eventAttendanceMode');
      exige(no.offers?.price != null && no.offers?.priceCurrency && no.offers?.url, 'offers com preço, moeda e link');
      exige(no.organizer?.name, 'organizer');
    }
    if (temTipo(no, 'BreadcrumbList')) {
      const itens = no.itemListElement || [];
      exige(itens.every((it, i) => it.position === i + 1), 'posições em sequência');
      exige(itens.slice(0, -1).every((it) => it.item), 'todos os níveis com link (menos o último)');
    }
    if (temTipo(no, 'BlogPosting', 'Article', 'NewsArticle')) {
      exige(no.headline && no.headline.length <= 110, 'headline até 110 caracteres');
      exige(no.image, 'image');
      exige(no.datePublished, 'datePublished');
      exige(no.author?.name, 'author');
    }
    if (temTipo(no, 'HotelRoom', 'Suite')) {
      exige(no.name, 'name');
      exige(no.occupancy?.maxValue, 'occupancy (capacidade)');
      exige(no.bed, 'bed (tipo de cama)');
    }
    if (temTipo(no, 'ItemList')) exige((no.itemListElement || []).length > 0, `${(no.itemListElement || []).length} itens na lista`);
    if (temTipo(no, 'WebSite', 'WebPage', 'AboutPage', 'ContactPage', 'CollectionPage')) {
      exige(no.name && no.url, 'name e url');
    }
    return c;
  }

  function lerBlocos() {
    return [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
      try {
        const dados = JSON.parse(s.textContent);
        const nos = dados['@graph'] || [dados];
        // Vários nós do mesmo tipo (ex.: 4 suítes): cada checagem leva o nome do item.
        const repetido = (no) => nos.filter((x) => tiposDe(x).join() === tiposDe(no).join()).length > 1;
        const checagens = nos.flatMap((no) => checar(no).map((c) => (repetido(no) && no.name ? { ...c, texto: `${no.name}: ${c.texto}` } : c)));
        return { rotulo: s.dataset.rotulo || 'JSON-LD', dados, nos, checagens, ok: checagens.every((x) => x.ok) };
      } catch (erro) {
        return { rotulo: s.dataset.rotulo || 'JSON-LD', erro: erro.message, nos: [], checagens: [], ok: false };
      }
    });
  }

  // Realce simples de sintaxe: escapa primeiro, depois marca chaves, textos e números.
  function realcar(json) {
    const seguro = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return seguro.replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(-?\d+(?:\.\d+)?|true|false|null)\b/g, (m, texto, doisPontos, num) => {
      if (texto) return doisPontos ? `<span class="c">${texto}</span>${doisPontos}` : `<span class="s">${texto}</span>`;
      return `<span class="n">${num}</span>`;
    });
  }

  /* ---------- Abas ---------- */

  function abaProposta() {
    return el('div', {},
      el('h3', { text: 'O que a proposta entrega, e onde ver neste site' }),
      el('ul', { class: 'bastidores__lista-check' }, dadosPainel.checklist.map((c) => el('li', {},
        el('div', {},
          el('strong', { text: c.item }),
          el('p', { text: c.detalhe }),
          (c.links || []).map(([nome, href]) => el('a', { href, text: nome })),
        ),
      ))),
    );
  }

  function abaDados() {
    const blocos = lerBlocos();
    const urlPublica = dadosPainel.urlPublica || location.href;
    return el('div', {},
      el('h3', { text: `${blocos.length} blocos JSON-LD nesta página` }),
      blocos.map((b, i) => {
        const tipos = [...new Set(b.nos.flatMap(tiposDe))];
        const pre = el('pre', { tabindex: '0', 'aria-label': `Código do bloco ${b.rotulo}` });
        pre.innerHTML = b.erro ? b.erro : realcar(JSON.stringify(b.dados, null, 2));
        return el('details', { class: 'bastidores__bloco', open: i === 2 ? true : false },
          el('summary', {},
            el('span', {}, b.rotulo, el('span', { class: 'bastidores__tipos' }, tipos.map((t) => el('span', { class: 'bastidores__tipo', text: t })))),
            el('span', { class: b.ok ? 'bastidores__ok' : 'bastidores__aviso', text: b.ok ? '✓ válido' : '! revisar' }),
          ),
          el('ul', { class: 'bastidores__checagens' }, b.checagens.map((x) => el('li', { class: x.ok ? '' : 'falha', text: x.texto }))),
          pre,
          el('div', { class: 'bastidores__acoes' },
            el('button', { type: 'button', text: 'Copiar código', onclick: (ev) => copiar(JSON.stringify(b.dados, null, 2), ev.currentTarget) }),
          ),
        );
      }),
      el('div', { class: 'bastidores__acoes' },
        el('a', { class: 'primario', href: `https://search.google.com/test/rich-results?url=${encodeURIComponent(urlPublica)}`, target: '_blank', rel: 'noopener', text: 'Testar no Google (pesquisa aprimorada)' }),
        el('a', { href: `https://validator.schema.org/#url=${encodeURIComponent(urlPublica)}`, target: '_blank', rel: 'noopener', text: 'Validador Schema.org' }),
      ),
      blocos.some((b) => b.nos.some((n) => temTipo(n, 'FAQPage')))
        ? el('p', { class: 'bastidores__nota', text: 'Desde 2023, o Google mostra o FAQ como resultado em destaque apenas para sites de governo e saúde. A marcação continua válida e ajuda buscadores e assistentes de IA a entender as respostas.' })
        : null,
    );
  }

  let ouvinteEventos = null;
  const ROTULO_CANAL = { ga: 'GA4', meta: 'Meta', sis: 'Sistema' };

  function abaMedicao() {
    const atrib = window.atribuicaoAtual ? window.atribuicaoAtual() : {};
    const prefixo = document.body.dataset.prefixo;
    let consentimento = null;
    try { consentimento = JSON.parse(localStorage.getItem(`${prefixo}.consentimento`)); } catch { /* vazio */ }
    const modo = document.body.dataset.modoMedicao;

    const linhas = [
      ['Consentimento', consentimento ? (consentimento.escolha === 'aceito' ? 'Aceito: GA4 e Pixel ativos' : 'Recusado: nada é medido') : 'Ainda não respondido'],
      ['utm_source', atrib.utm_source || '— (acesso direto)'],
      ['utm_medium', atrib.utm_medium || '—'],
      ['utm_campaign', atrib.utm_campaign || '—'],
      ['utm_content', atrib.utm_content || '—'],
      ['Página de entrada', atrib.pagina_de_entrada || location.pathname],
      ['Site de origem', atrib.referencia || '—'],
    ];

    const lista = el('ul', { class: 'bastidores__eventos', 'aria-live': 'polite' });
    const desenhar = () => {
      const itens = (window.registroMedicao || []).slice(-30).reverse();
      lista.replaceChildren(...itens.map((r) => el('li', {},
        el('span', { class: r.canal, text: `${ROTULO_CANAL[r.canal]} · ${r.nome}` }),
        ` ${r.hora} `,
        Object.keys(r.dados).length ? JSON.stringify(r.dados) : '',
      )));
    };
    desenhar();
    if (ouvinteEventos) document.removeEventListener('medicao:registro', ouvinteEventos);
    ouvinteEventos = desenhar;
    document.addEventListener('medicao:registro', desenhar);

    // Gerador de links com UTM
    const campos = {
      pagina: el('select', {}, [...new Set([location.pathname, '/', ...dadosPainel.checklist.flatMap((c) => (c.links || []).map(([, h]) => h.split('#')[0])).filter((h) => h.startsWith('/') && !h.includes('.'))])]
        .map((p) => el('option', { value: p, text: p }))),
      fonte: el('select', {}, ['instagram', 'facebook', 'whatsapp', 'newsletter', 'google'].map((f) => el('option', { value: f, text: f }))),
      campanha: el('input', { value: dadosPainel.campanhaPadrao || 'encontro-2027' }),
      conteudo: el('input', { placeholder: 'ex.: stories-dia-1' }),
    };
    const MIDIA = { instagram: 'social', facebook: 'social', whatsapp: 'mensagem', newsletter: 'email', google: 'cpc' };
    const saida = el('output');
    const abrir = el('a', { class: 'primario', text: 'Abrir com estes UTMs' });
    const montar = () => {
      const u = new URL(campos.pagina.value, (dadosPainel.urlPublica && new URL(dadosPainel.urlPublica).origin) || location.origin);
      const limpo = (v) => v.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      u.searchParams.set('utm_source', campos.fonte.value);
      u.searchParams.set('utm_medium', MIDIA[campos.fonte.value]);
      if (limpo(campos.campanha.value)) u.searchParams.set('utm_campaign', limpo(campos.campanha.value));
      if (limpo(campos.conteudo.value)) u.searchParams.set('utm_content', limpo(campos.conteudo.value));
      saida.value = u.href;
      abrir.href = u.pathname + u.search;
    };
    Object.values(campos).forEach((c) => c.addEventListener('input', montar));
    montar();

    return el('div', {},
      el('h3', { text: 'Origem desta visita' }),
      el('table', { class: 'bastidores__tabela' }, el('tbody', {}, linhas.map(([k, v]) => el('tr', {}, el('th', { scope: 'row', text: k }), el('td', { text: v }))))),
      el('div', { class: 'bastidores__acoes' },
        el('button', { type: 'button', text: 'Mudar consentimento', onclick: () => { localStorage.removeItem(`${prefixo}.consentimento`); location.reload(); } }),
        el('button', { type: 'button', text: 'Limpar origem gravada', onclick: () => { localStorage.removeItem(`${prefixo}.primeiroToque`); sessionStorage.removeItem(`${prefixo}.ultimoToque`); location.href = location.pathname; } }),
      ),
      el('h3', { text: 'Eventos enviados (mais recentes primeiro)' }),
      lista,
      modo !== 'producao'
        ? el('p', { class: 'bastidores__nota', text: `Modo demonstração: os eventos acima são os que iriam para o GA4 (${document.body.dataset.ga4}) e para o Pixel da Meta. Nenhum script externo é carregado. No site real, entram os IDs da conta do cliente.` })
        : null,
      el('h3', { text: 'Gerador de links com UTM' }),
      el('div', { class: 'bastidores__gerador' },
        el('div', { class: 'bastidores__linha' }, el('label', {}, 'Página', campos.pagina), el('label', {}, 'Canal', campos.fonte)),
        el('div', { class: 'bastidores__linha' }, el('label', {}, 'Campanha', campos.campanha), el('label', {}, 'Conteúdo (opcional)', campos.conteudo)),
        saida,
        el('div', { class: 'bastidores__acoes' }, el('button', { type: 'button', text: 'Copiar link', onclick: (ev) => copiar(saida.value, ev.currentTarget) }), abrir),
      ),
    );
  }

  async function copiar(texto, botao) {
    const original = botao.textContent;
    try { await navigator.clipboard.writeText(texto); botao.textContent = 'Copiado!'; } catch { botao.textContent = 'Não foi possível copiar'; }
    setTimeout(() => { botao.textContent = original; }, 1600);
  }

  /* ---------- Montagem ---------- */

  const ABAS = [['proposta', 'Proposta', abaProposta], ['dados', 'Dados estruturados', abaDados], ['medicao', 'Medição e UTM', abaMedicao]];
  const blocosIniciais = lerBlocos();
  const todosOk = blocosIniciais.every((b) => b.ok);

  const conteudo = el('div', { class: 'bastidores__conteudo', role: 'tabpanel', tabindex: '0' });
  const botoesAba = ABAS.map(([id, nome]) => el('button', { type: 'button', role: 'tab', id: `aba-${id}`, 'aria-selected': 'false', 'aria-controls': 'bastidores-conteudo', text: nome, onclick: () => trocar(id) }));
  conteudo.id = 'bastidores-conteudo';

  function trocar(id) {
    const [, , desenhar] = ABAS.find(([x]) => x === id);
    botoesAba.forEach((b) => b.setAttribute('aria-selected', String(b.id === `aba-${id}`)));
    conteudo.setAttribute('aria-labelledby', `aba-${id}`);
    conteudo.replaceChildren(desenhar());
    conteudo.scrollTop = 0;
    try { sessionStorage.setItem('bastidores.aba', id); } catch { /* ignora */ }
  }

  const painel = el('section', { class: 'bastidores', id: 'bastidores', 'aria-label': 'Bastidores do site', hidden: true },
    el('div', { class: 'bastidores__topo' },
      el('div', {}, el('h2', { text: 'Bastidores do site' }), el('p', { text: 'O que o Google, as IAs e a medição enxergam nesta página.' })),
      el('button', { class: 'bastidores__fechar', type: 'button', 'aria-label': 'Fechar painel', text: '×', onclick: () => alternar(false) }),
    ),
    el('div', { class: 'bastidores__abas', role: 'tablist' }, botoesAba),
    conteudo,
  );

  const icone = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/></svg>';
  const botao = el('button', { class: 'bastidores-botao', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'bastidores' });
  botao.innerHTML = icone;
  botao.append('Bastidores do SEO', el('span', { class: 'selo', text: `${blocosIniciais.length} JSON-LD ${todosOk ? '✓' : '!'}` }));

  function alternar(abrir, focar = true) {
    painel.hidden = !abrir;
    botao.setAttribute('aria-expanded', String(abrir));
    if (abrir) {
      let aba = 'proposta';
      try { aba = sessionStorage.getItem('bastidores.aba') || aba; } catch { /* ignora */ }
      trocar(aba);
      if (focar) botoesAba.find((b) => b.getAttribute('aria-selected') === 'true')?.focus();
    } else if (focar) botao.focus();
    try { sessionStorage.setItem('bastidores.aberto', abrir ? 'sim' : 'nao'); } catch { /* ignora */ }
  }
  botao.addEventListener('click', () => alternar(painel.hidden));
  painel.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') alternar(false);
    if (ev.target.getAttribute('role') === 'tab' && ['ArrowRight', 'ArrowLeft'].includes(ev.key)) {
      const i = botoesAba.indexOf(ev.target);
      const prox = botoesAba[(i + (ev.key === 'ArrowRight' ? 1 : botoesAba.length - 1)) % botoesAba.length];
      prox.click(); prox.focus();
    }
  });

  document.body.append(painel, botao);
  window.abrirBastidores = (aba, focar = false) => { alternar(true, focar); if (aba) trocar(aba); };
  const busca = new URLSearchParams(location.search);
  if (busca.get('bastidores')) window.abrirBastidores(busca.get('bastidores'));
  else { try { if (sessionStorage.getItem('bastidores.aberto') === 'sim') alternar(true, false); } catch { /* ignora */ } }
})();
