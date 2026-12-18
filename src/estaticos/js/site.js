/* Comportamento do site: menu, consentimento (LGPD), medição (GA4 + Pixel da Meta),
   origem das visitas (UTM) e formulários.
   Em modo "demonstracao", nenhum script externo é carregado: os eventos são apenas
   registrados e aparecem no painel "Bastidores". Em modo "producao", o gtag.js e o
   fbevents.js são carregados com os IDs do <body>, só depois do consentimento. */
(() => {
  'use strict';

  const corpo = document.body;
  const PREFIXO = corpo.dataset.prefixo || 'site';
  const MODO = corpo.dataset.modoMedicao || 'demonstracao';
  const GA4 = corpo.dataset.ga4;
  const PIXEL = corpo.dataset.pixel;
  const chave = (nome) => `${PREFIXO}.${nome}`;

  const ler = (nome, armazenamento = localStorage) => {
    try { return JSON.parse(armazenamento.getItem(chave(nome))); } catch { return null; }
  };
  const gravar = (nome, valor, armazenamento = localStorage) => {
    try { armazenamento.setItem(chave(nome), JSON.stringify(valor)); } catch { /* modo privado */ }
  };

  /* ---------- Registro de medição (visível no painel Bastidores) ---------- */

  const registro = [];
  window.registroMedicao = registro;
  function registrar(canal, nome, dados) {
    const item = { canal, nome, dados: dados || {}, hora: new Date().toLocaleTimeString('pt-BR') };
    registro.push(item);
    document.dispatchEvent(new CustomEvent('medicao:registro', { detail: item }));
  }

  /* ---------- GA4 (gtag) com Consent Mode v2 ---------- */

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });
  registrar('sis', 'consent default', { tudo: 'denied' });

  /* ---------- Pixel da Meta (fbq) ---------- */

  if (!window.fbq) {
    const fbq = function () { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
    fbq.queue = []; fbq.loaded = true; fbq.version = '2.0'; fbq.push = fbq;
    window.fbq = window._fbq = fbq;
  }
  fbq('consent', 'revoke');

  let carregado = false;
  function carregarFerramentas() {
    if (carregado) return;
    carregado = true;
    gtag('js', new Date());
    gtag('config', GA4);
    fbq('init', PIXEL);
    fbq('track', 'PageView');
    registrar('ga', 'page_view', { page_location: location.href, page_title: document.title });
    registrar('meta', 'PageView', {});
    if (MODO !== 'producao') return;
    const s1 = document.createElement('script');
    s1.async = true; s1.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4)}`;
    const s2 = document.createElement('script');
    s2.async = true; s2.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(s1, s2);
  }

  function aplicarConsentimento(escolha) {
    gravar('consentimento', { escolha, data: new Date().toISOString() });
    if (escolha === 'aceito') {
      gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
      fbq('consent', 'grant');
      registrar('sis', 'consent update', { tudo: 'granted' });
      carregarFerramentas();
    } else {
      registrar('sis', 'consent recusado', { observacao: 'GA4 e Pixel não são carregados' });
    }
    document.dispatchEvent(new CustomEvent('medicao:consentimento', { detail: escolha }));
  }

  // Conversões: chamadas pelos formulários e cliques importantes.
  window.medir = function medir(evento, parametros = {}, eventoMeta) {
    const atrib = atribuicaoAtual();
    const dados = { ...parametros, origem: atrib.utm_source || '(direto)', midia: atrib.utm_medium || '(nenhuma)', campanha: atrib.utm_campaign || '(nenhuma)' };
    const consentido = ler('consentimento')?.escolha === 'aceito';
    if (!consentido) { registrar('sis', `${evento} não enviado`, { motivo: 'sem consentimento de cookies' }); return; }
    gtag('event', evento, dados);
    registrar('ga', evento, dados);
    if (eventoMeta) { fbq('track', eventoMeta, { content_name: parametros.formulario || evento }); registrar('meta', eventoMeta, { content_name: parametros.formulario || evento }); }
  };

  /* ---------- Aviso de cookies ---------- */

  function mostrarAviso() {
    if (document.querySelector('.consentimento')) return;
    const aviso = document.createElement('section');
    aviso.className = 'consentimento';
    aviso.setAttribute('aria-label', 'Aviso de cookies');
    aviso.innerHTML = `
      <h2>Podemos medir sua visita?</h2>
      <p>Usamos o Google Analytics e o Pixel da Meta para saber quais canais trazem visitantes. Nada é carregado sem a sua permissão. <a href="/politica-de-privacidade">Saiba mais</a>.</p>
      <div class="consentimento__acoes">
        <button class="botao botao--contorno" type="button" data-escolha="recusado">Recusar</button>
        <button class="botao" type="button" data-escolha="aceito">Aceitar</button>
      </div>`;
    aviso.addEventListener('click', (ev) => {
      const botao = ev.target.closest('[data-escolha]');
      if (!botao) return;
      aplicarConsentimento(botao.dataset.escolha);
      aviso.remove();
      corpo.classList.remove('tem-aviso');
    });
    document.body.append(aviso);
    corpo.classList.add('tem-aviso');
  }

  const consentimento = ler('consentimento');
  if (consentimento?.escolha === 'aceito') aplicarConsentimento('aceito');
  else if (!consentimento) mostrarAviso();
  document.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-reabrir-consentimento]')) { localStorage.removeItem(chave('consentimento')); mostrarAviso(); }
  });

  /* ---------- Origem da visita (UTM) ---------- */

  const PARAMETROS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
  const TRINTA_DIAS = 30 * 24 * 60 * 60 * 1000;

  (function capturarOrigem() {
    const busca = new URLSearchParams(location.search);
    const recebidos = {};
    PARAMETROS.forEach((p) => { if (busca.get(p)) recebidos[p] = busca.get(p).slice(0, 120); });
    const agora = Date.now();
    let primeira = ler('primeiroToque');
    if (primeira && agora - primeira.quando > TRINTA_DIAS) primeira = null;
    if (!primeira) {
      primeira = { ...recebidos, pagina_de_entrada: location.pathname, primeira_visita: new Date(agora).toISOString(), quando: agora };
      if (!recebidos.utm_source && document.referrer && !document.referrer.startsWith(location.origin)) {
        try { primeira.referencia = new URL(document.referrer).hostname; } catch { /* referência inválida */ }
      }
      gravar('primeiroToque', primeira);
    }
    if (Object.keys(recebidos).length) gravar('ultimoToque', { ...recebidos, quando: agora }, sessionStorage);
  })();

  // Último toque com UTM na sessão tem prioridade; senão, o primeiro toque dos últimos 30 dias.
  function atribuicaoAtual() {
    const primeira = ler('primeiroToque') || {};
    const ultima = ler('ultimoToque', sessionStorage) || {};
    return { ...primeira, ...(ultima.utm_source ? ultima : {}) };
  }
  window.atribuicaoAtual = atribuicaoAtual;

  /* ---------- Menu ---------- */

  const botaoMenu = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu-principal');
  botaoMenu?.addEventListener('click', () => {
    const aberto = botaoMenu.getAttribute('aria-expanded') === 'true';
    botaoMenu.setAttribute('aria-expanded', String(!aberto));
    menu.classList.toggle('aberto', !aberto);
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && menu?.classList.contains('aberto')) { botaoMenu.click(); botaoMenu.focus(); }
  });

  /* ---------- Cliques importantes ---------- */

  document.addEventListener('click', (ev) => {
    const alvo = ev.target.closest('[data-evento]');
    if (!alvo) return;
    const evento = alvo.dataset.evento;
    if (evento === 'whatsapp') window.medir('contact', { canal: 'whatsapp' }, 'Contact');
    else if (evento === 'email') window.medir('contact', { canal: 'email' }, 'Contact');
    else window.medir('cta_click', { rotulo: evento, texto: alvo.textContent.trim().slice(0, 60) });
  });

  /* ---------- Formulários ---------- */

  const MENSAGENS = {
    valueMissing: 'Preencha este campo.',
    typeMismatch: 'Confira o formato: falta algo como “nome@dominio.com”.',
    telefone: 'Digite o telefone com DDD, por exemplo (11) 99999-0000.',
    caixa: 'É preciso concordar para enviarmos o retorno.',
    radio: 'Escolha uma opção.',
  };

  const digitos = (v) => v.replace(/\D/g, '');
  function formatarTelefone(v) {
    const d = digitos(v).slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  }

  function mensagemDe(campo) {
    if (campo.type === 'checkbox' && campo.validity.valueMissing) return MENSAGENS.caixa;
    if (campo.type === 'radio' && campo.validity.valueMissing) return MENSAGENS.radio;
    if (campo.validity.valueMissing) return MENSAGENS.valueMissing;
    if (campo.validity.typeMismatch) return MENSAGENS.typeMismatch;
    if (campo.validity.rangeUnderflow || campo.validity.rangeOverflow) return campo.dataset.mensagemFaixa || 'Valor fora do permitido.';
    if (campo.validity.customError) return campo.validationMessage;
    if (campo.hasAttribute('data-telefone') && campo.value && ![10, 11].includes(digitos(campo.value).length)) return MENSAGENS.telefone;
    return '';
  }

  function mostrarErro(campo, texto) {
    const recipiente = campo.closest('.campo');
    let erro = recipiente.querySelector('.campo__erro');
    if (!texto) {
      erro?.remove();
      campo.removeAttribute('aria-invalid');
      return true;
    }
    if (!erro) {
      erro = document.createElement('span');
      erro.className = 'campo__erro';
      erro.id = `${campo.id || campo.name}-erro`;
      recipiente.append(erro);
    }
    erro.textContent = texto;
    campo.setAttribute('aria-invalid', 'true');
    campo.setAttribute('aria-describedby', erro.id);
    return false;
  }

  function validar(campo) {
    if (campo.type === 'radio') {
      const grupo = campo.form.querySelectorAll(`input[name="${campo.name}"]`);
      const marcado = [...grupo].some((r) => r.checked);
      const primeiro = grupo[0];
      return mostrarErro(primeiro, marcado ? '' : MENSAGENS.radio);
    }
    return mostrarErro(campo, mensagemDe(campo));
  }

  document.querySelectorAll('form[data-formulario]').forEach((form) => {
    form.querySelectorAll('[data-telefone]').forEach((c) => c.addEventListener('input', () => { c.value = formatarTelefone(c.value); }));
    form.addEventListener('blur', (ev) => { if (ev.target.matches('input, select, textarea') && ev.target.value) validar(ev.target); }, true);
    form.addEventListener('change', (ev) => { if (ev.target.matches('[type="checkbox"], [type="radio"]')) validar(ev.target); });

    let comecou = false;
    form.addEventListener('focusin', () => {
      if (comecou) return;
      comecou = true;
      window.medir('form_start', { formulario: form.dataset.formulario });
    });

    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      comecou = true; // o foco na mensagem de retorno não conta como início de preenchimento
      const campos = [...form.querySelectorAll('input:not([type="hidden"]), select, textarea')];
      const vistos = new Set();
      const validos = campos.filter((c) => {
        if (c.type === 'radio') { if (vistos.has(c.name)) return true; vistos.add(c.name); }
        return validar(c);
      });
      const status = form.querySelector('.formulario__status');
      if (validos.length !== campos.length) {
        status.className = 'formulario__status formulario__status--erro';
        const titulo = document.createElement('strong');
        titulo.textContent = 'Faltam alguns dados.';
        status.replaceChildren(titulo, document.createTextNode('Confira os campos destacados.'));
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }

      // Preenche os campos ocultos com a origem da visita.
      const atrib = atribuicaoAtual();
      form.querySelectorAll('[data-atribuicao]').forEach((c) => { c.value = atrib[c.dataset.atribuicao] || ''; });
      const dados = Object.fromEntries(new FormData(form));
      const tipo = form.dataset.formulario;

      // Demonstração: não há servidor. No WordPress, o envio iria para o Contact Form 7,
      // WPForms ou Gravity Forms, e os campos ocultos de UTM seguiriam junto.
      const enviados = ler('envios') || [];
      enviados.push({ tipo, quando: new Date().toISOString(), origem: atrib.utm_source || '(direto)', campanha: atrib.utm_campaign || '' });
      gravar('envios', enviados.slice(-20));

      // Evento de conversão definido no próprio formulário (data-ga4 / data-meta).
      const extras = {};
      if (dados.modalidade) extras.modalidade = dados.modalidade;
      if (form.dataset.valor) { extras.value = Number(form.dataset.valor); extras.currency = 'BRL'; }
      window.medir(form.dataset.ga4 || 'generate_lead', { formulario: tipo, ...extras }, form.dataset.meta || 'Lead');

      const primeiroNome = (dados.nome || '').trim().split(/\s+/)[0];
      status.className = 'formulario__status formulario__status--ok';
      // Monta a mensagem com textContent: o que a pessoa digitou nunca vira HTML.
      const titulo = document.createElement('strong');
      const nota = document.createElement('small');
      const preencherModelo = (m) => m.replace('{nome}', primeiroNome).replace('{email}', dados.email || '');
      const texto = [preencherModelo(form.dataset.sucessoTitulo || 'Mensagem recebida, {nome}!'), preencherModelo(form.dataset.sucessoTexto || 'Respondemos em breve.')];
      titulo.textContent = texto[0];
      nota.textContent = `Demonstração: nenhum dado saiu do seu navegador. Origem registrada: ${atrib.utm_source || 'acesso direto'}${atrib.utm_campaign ? ` / ${atrib.utm_campaign}` : ''}.`;
      status.replaceChildren(titulo, document.createTextNode(texto[1]), nota);
      form.reset();
      status.tabIndex = -1;
      status.focus();
    });
  });
})();
