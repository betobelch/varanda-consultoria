// Conteúdo de cada página. Cada FAQ gera, ao mesmo tempo, o HTML visível e o JSON-LD FAQPage.

import { SITE, SERVICOS, EQUIPE, EVENTO, anosDeMercado, enderecoEmLinha } from './dados.mjs';
import { esc, url, icone, faq, ID_ORG } from './layout.mjs';

const e = SITE.endereco;
const local = EVENTO.local;

/* ---------- Perguntas frequentes ---------- */

const FAQ_INICIO = [
  {
    pergunta: 'O que faz uma consultoria hoteleira?',
    resposta: 'Uma consultoria hoteleira analisa como o hotel vende, atende e opera e propõe mudanças práticas para aumentar a receita. Na Varanda, o trabalho começa com um diagnóstico de 15 dias e termina com um plano de ações priorizado, que acompanhamos por pelo menos três meses.',
  },
  {
    pergunta: 'A Varanda atende pousadas pequenas?',
    resposta: `Sim. A maior parte dos nossos clientes tem entre 8 e 40 quartos. Atendemos hotéis e pousadas independentes de até 80 quartos em todo o Brasil: presencialmente em Santa Catarina e online nos demais estados.`,
  },
  {
    pergunta: 'Quanto custa a consultoria?',
    resposta: 'O diagnóstico inicial tem preço fechado, informado antes do início. O acompanhamento mensal depende do número de quartos e dos serviços escolhidos. Peça uma proposta pelo formulário de contato: respondemos em até dois dias úteis.',
  },
  {
    pergunta: 'Em quanto tempo aparecem os resultados?',
    resposta: 'Ajustes de tarifa e de anúncios nas agências online costumam mostrar efeito já no primeiro mês. Mudanças em reservas diretas e marketing levam de três a seis meses para se consolidar, porque dependem da temporada e do volume de buscas.',
  },
  {
    pergunta: 'Preciso trocar meu sistema de gestão ou meu channel manager?',
    resposta: 'Não necessariamente. Trabalhamos com os sistemas que o hotel já usa e só recomendamos uma troca quando a ferramenta atual impede o resultado, sempre com a comparação de custos por escrito.',
  },
];

const FAQ_SERVICOS = [
  {
    pergunta: 'Posso contratar só um serviço?',
    resposta: 'Sim. Cada serviço pode ser contratado separadamente. Quem não sabe por onde começar pode fazer o diagnóstico de 15 dias, que aponta as três ações com maior retorno para o hotel.',
  },
  {
    pergunta: 'Como funciona a gestão de receita na prática?',
    resposta: 'Analisamos a ocupação dos últimos dois anos, os eventos da cidade e os preços da concorrência e montamos um calendário de tarifas com regras simples. A equipe do hotel aplica as regras no dia a dia e nós revisamos os resultados uma vez por mês.',
  },
  {
    pergunta: 'A Varanda administra meus anúncios no Booking e no Airbnb?',
    resposta: 'No serviço de distribuição online, revisamos e configuramos os anúncios e treinamos a equipe para mantê-los. A gestão contínua dos anúncios pode ser incluída no plano de acompanhamento mensal.',
  },
  {
    pergunta: 'Os treinamentos podem ser online?',
    resposta: 'Sim. As oficinas podem ser presenciais em Santa Catarina ou online para qualquer cidade, em turmas de até 15 pessoas, com material de apoio e acompanhamento por 60 dias.',
  },
];

const FAQ_SOBRE = [
  {
    pergunta: 'Desde quando a Varanda existe?',
    resposta: `A Varanda Consultoria Hoteleira foi fundada em ${SITE.fundacao}, em ${e.cidade}, por ${SITE.fundadora}, depois de dez anos dela na gestão de hotéis no litoral catarinense. São ${anosDeMercado()} anos de atuação e mais de ${SITE.hoteisAtendidos} hotéis e pousadas atendidos.`,
  },
  {
    pergunta: 'Onde fica o escritório da Varanda?',
    resposta: `O escritório fica na ${enderecoEmLinha()}. O atendimento é de ${SITE.horario.dias}, das ${SITE.horario.abre.replace(':00', 'h')} às ${SITE.horario.fecha.replace(':00', 'h')}, com visitas agendadas.`,
  },
  {
    pergunta: 'Quem faz parte da equipe?',
    resposta: `A equipe é formada por ${EQUIPE.map((p) => `${p.nome} (${p.area.toLowerCase()})`).join(', ').replace(/, ([^,]*)$/, ' e $1')}, além de parceiros convidados em projetos específicos.`,
  },
  {
    pergunta: 'A Varanda tem vínculo com redes hoteleiras ou plataformas de reserva?',
    resposta: 'Não. A Varanda é independente e não recebe comissão de agências online nem de fornecedores de sistemas. As recomendações levam em conta apenas o resultado do hotel.',
  },
];

const FAQ_CONTATO = [
  {
    pergunta: 'Em quanto tempo a Varanda responde?',
    resposta: 'Respondemos mensagens do formulário e do e-mail em até dois dias úteis. Pelo WhatsApp, o retorno costuma ser no mesmo dia, em horário comercial.',
  },
  {
    pergunta: 'A primeira conversa tem custo?',
    resposta: 'Não. A primeira conversa é gratuita, dura cerca de 30 minutos e serve para entendermos o momento do hotel e dizermos, com franqueza, se podemos ajudar.',
  },
  {
    pergunta: 'Vocês atendem hotéis fora de Santa Catarina?',
    resposta: 'Sim. Atendemos hotéis e pousadas de todo o Brasil com reuniões online. Visitas presenciais fora de Santa Catarina podem ser incluídas na proposta.',
  },
  {
    pergunta: 'Que informações devo enviar no primeiro contato?',
    resposta: 'Ajuda saber o número de quartos, a cidade, os sistemas que o hotel usa (gestão, channel manager e motor de reservas) e o principal desafio do momento. Nada disso é obrigatório para começar a conversa.',
  },
];

const FAQ_EVENTO = [
  {
    pergunta: 'O Encontro Varanda 2027 é gratuito?',
    resposta: `Sim. A participação é gratuita, presencial ou online, mas exige inscrição. São ${EVENTO.vagasPresenciais} vagas presenciais no ${local.nome}, em ${local.cidade}; a transmissão online não tem limite de vagas.`,
  },
  {
    pergunta: 'Quando e onde acontece o encontro?',
    resposta: `Em ${EVENTO.dataExibicao}, das 14h às 18h (horário de Brasília), no ${local.nome}: ${local.rua}, ${local.bairro}, ${local.cidade}/${local.uf}. O link da transmissão é enviado por e-mail aos inscritos.`,
  },
  {
    pergunta: 'Vai ter gravação?',
    resposta: 'Sim. Todos os inscritos recebem a gravação e os materiais das palestras por e-mail em até sete dias após o encontro.',
  },
];

/* ---------- Partes reutilizadas ---------- */

const ilustracaoVaranda = `
<svg class="heroi__ilustracao" viewBox="0 0 480 420" role="img" aria-label="Ilustração da fachada de uma pousada com varanda e rede">
  <circle cx="372" cy="104" r="54" fill="#eaa985"/>
  <path d="M52 400V206L240 98l188 108v194Z" fill="#fffaf1"/>
  <path d="M26 214 240 90l214 124" fill="none" stroke="#1e3a33" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="240" cy="190" r="22" fill="none" stroke="#1e3a33" stroke-width="4"/>
  <path d="M240 168v44M218 190h44" stroke="#1e3a33" stroke-width="3"/>
  <path d="M84 400V300a38 38 0 0 1 76 0v100ZM202 400V300a38 38 0 0 1 76 0v100ZM320 400V300a38 38 0 0 1 76 0v100Z" fill="#1e3a33"/>
  <path d="M206 330q34 44 68 0" fill="none" stroke="#d9774b" stroke-width="7" stroke-linecap="round"/>
  <path d="M206 330q34 34 68 0" fill="none" stroke="#f3ece0" stroke-width="2" stroke-dasharray="3 6"/>
  <path d="M60 252h360" stroke="#1e3a33" stroke-width="4"/>
  <path d="M56 400h368" stroke="#1e3a33" stroke-width="5"/>
  <g fill="#3e6b5c"><circle cx="30" cy="364" r="22"/><circle cx="50" cy="340" r="18"/><circle cx="446" cy="360" r="24"/><circle cx="428" cy="336" r="16"/></g>
  <path d="M18 400h50l-6-28H24ZM414 400h52l-6-28h-40Z" fill="#d9774b"/>
</svg>`;

const ctaFinal = (titulo = 'Vamos conversar sobre o seu hotel?') => `
<section class="cta-final">
  <div class="limite cta-final__caixa">
    <div>
      <h2>${esc(titulo)}</h2>
      <p>A primeira conversa é gratuita e dura 30 minutos. Você sai com pelo menos uma ação para aplicar na mesma semana.</p>
    </div>
    <div class="cta-final__acoes">
      <a class="botao" href="/contato" data-evento="cta_rodape">Agendar diagnóstico</a>
      <a class="botao botao--contorno" href="https://wa.me/${SITE.whatsapp}" rel="noopener" data-evento="whatsapp">Chamar no WhatsApp</a>
    </div>
  </div>
</section>`;

const campoUtm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'pagina_de_entrada', 'primeira_visita']
  .map((n) => `<input type="hidden" name="${n}" data-atribuicao="${n}">`).join('');

const consentimento = (id) => `
<div class="campo campo--caixa">
  <input type="checkbox" id="${id}" name="consentimento" required>
  <label for="${id}">Concordo com o uso dos meus dados para receber o retorno, conforme a <a href="/politica-de-privacidade">política de privacidade</a>.</label>
</div>`;

/* ---------- Páginas ---------- */

function inicio() {
  const caminho = '/';
  const f = faq({ itens: FAQ_INICIO, caminho, intro: 'Respostas curtas para as dúvidas que mais ouvimos de donos de hotéis e pousadas.' });
  return {
    caminho,
    titulo: `${SITE.nome}: hotéis e pousadas independentes`,
    tituloSocial: 'Varanda Consultoria Hoteleira',
    descricao: 'Consultoria para hotéis e pousadas independentes de até 80 quartos: mais reservas diretas, menos comissão para agências online e equipe treinada. Desde 2014.',
    prioridade: '1.0',
    frequencia: 'weekly',
    schemas: [f.schema],
    corpo: `
<section class="heroi">
  <div class="limite heroi__grade">
    <div class="heroi__texto">
      <p class="sobretitulo">Consultoria hoteleira desde ${SITE.fundacao}</p>
      <h1>Mais reservas diretas para hotéis e pousadas independentes</h1>
      <p class="heroi__lead">A Varanda ajuda empreendimentos de até 80 quartos a vender melhor, depender menos das agências online e organizar a operação. Diagnóstico em 15 dias e plano em linguagem simples.</p>
      <div class="heroi__acoes">
        <a class="botao" href="/contato" data-evento="cta_heroi">Agendar diagnóstico</a>
        <a class="botao botao--contorno" href="${EVENTO.caminho}" data-evento="cta_evento_heroi">Encontro de 18 de março</a>
      </div>
    </div>
    ${ilustracaoVaranda}
  </div>
</section>

<section class="numeros" aria-label="A Varanda em números">
  <ul class="limite numeros__lista">
    <li><strong>${anosDeMercado()} anos</strong><span>de mercado, desde ${SITE.fundacao}</span></li>
    <li><strong>+${SITE.hoteisAtendidos}</strong><span>hotéis e pousadas atendidos</span></li>
    <li><strong>15 dias</strong><span>para o diagnóstico completo</span></li>
    <li><strong>Brasil</strong><span>presencial em SC, online no país</span></li>
  </ul>
</section>

<section class="secao">
  <div class="limite">
    <div class="secao__cabeca">
      <p class="sobretitulo">Serviços</p>
      <h2>Seis frentes para o hotel vender mais e gastar menos</h2>
      <p class="resumo-direto"><strong>Em resumo:</strong> ${esc(SITE.resumo)}</p>
    </div>
    <ul class="cartoes">
      ${SERVICOS.map((s) => `
      <li class="cartao">
        ${icone(s.icone, 'cartao__icone')}
        <h3><a href="/servicos#${s.id}">${esc(s.titulo)}</a></h3>
        <p>${esc(s.resumo)}</p>
      </li>`).join('')}
    </ul>
  </div>
</section>

<section class="secao secao--areia">
  <div class="limite">
    <div class="secao__cabeca">
      <p class="sobretitulo">Como trabalhamos</p>
      <h2>Do diagnóstico ao resultado, em três etapas</h2>
    </div>
    <ol class="etapas">
      <li><h3>Diagnóstico</h3><p>Em 15 dias, analisamos tarifas, canais de venda, site, atendimento e avaliações. Você recebe um relatório com o que está custando dinheiro hoje.</p></li>
      <li><h3>Plano</h3><p>Priorizamos as ações pelo retorno esperado e pelo esforço da equipe. Nada de planos de 80 páginas: são entre cinco e dez ações claras.</p></li>
      <li><h3>Acompanhamento</h3><p>Durante pelo menos três meses, revisamos os números com você todo mês e ajustamos o que não funcionou.</p></li>
    </ol>
  </div>
</section>

<section class="secao">
  <div class="limite destaque-evento">
    <div>
      <p class="sobretitulo">Evento gratuito · presencial e online</p>
      <h2>${esc(EVENTO.nome)}</h2>
      <p>${esc(EVENTO.dataExibicao)}, ${esc(EVENTO.horarioExibicao)}, no ${esc(local.nome)}, em ${esc(local.cidade)}. Com transmissão ao vivo para quem não puder ir.</p>
    </div>
    <a class="botao botao--claro" href="${EVENTO.caminho}" data-evento="cta_evento_destaque">Ver programação e inscrever-se</a>
  </div>
</section>

<div class="limite">${f.html}</div>
${ctaFinal()}`,
  };
}

function servicos() {
  const caminho = '/servicos';
  const f = faq({ itens: FAQ_SERVICOS, caminho, titulo: 'Dúvidas sobre os serviços' });
  return {
    caminho,
    titulo: 'Serviços de consultoria para hotéis e pousadas | Varanda',
    descricao: 'Gestão de receita, distribuição online, reservas diretas, marketing digital, treinamento de equipe e abertura de novos empreendimentos hoteleiros.',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Serviços' }],
    prioridade: '0.9',
    frequencia: 'monthly',
    schemas: [f.schema],
    corpo: `
<section class="cabeca-pagina">
  <div class="limite">
    <p class="sobretitulo">Serviços</p>
    <h1>Serviços de consultoria para hotéis e pousadas</h1>
    <p class="cabeca-pagina__lead">Cada serviço pode ser contratado separadamente ou em conjunto. Todos começam com um diagnóstico e terminam com números que você consegue acompanhar.</p>
    <nav class="sumario" aria-label="Serviços nesta página"><ul>${SERVICOS.map((s) => `<li><a href="#${s.id}">${esc(s.titulo)}</a></li>`).join('')}</ul></nav>
  </div>
</section>
<div class="limite servicos">
  ${SERVICOS.map((s, i) => `
  <section class="servico" id="${s.id}" aria-labelledby="t-${s.id}">
    <div class="servico__numero" aria-hidden="true">${String(i + 1).padStart(2, '0')}</div>
    <div class="servico__corpo">
      <h2 id="t-${s.id}">${icone(s.icone)} ${esc(s.titulo)}</h2>
      <p class="servico__resumo">${esc(s.resumo)}</p>
      <p>${esc(s.texto)}</p>
      <h3>O que entregamos</h3>
      <ul class="lista-check">${s.entregas.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </div>
  </section>`).join('')}
</div>
<div class="limite">${f.html}</div>
${ctaFinal('Não sabe por qual serviço começar?')}`,
  };
}

function sobre() {
  const caminho = '/sobre';
  const f = faq({ itens: FAQ_SOBRE, caminho, titulo: 'Sobre a Varanda' });
  const marcos = [
    { ano: SITE.fundacao, texto: `${SITE.fundadora} funda a Varanda em ${e.cidade}, atendendo pousadas da Ilha de Santa Catarina.` },
    { ano: '2017', texto: 'Primeiros clientes fora do estado e início do serviço de distribuição online.' },
    { ano: '2020', texto: 'Programa de retomada para hotéis afetados pela pandemia, com atendimento 100% online.' },
    { ano: '2023', texto: 'Lançamento das oficinas de treinamento de equipe e do serviço de reservas diretas.' },
    { ano: '2026', texto: `Mais de ${SITE.hoteisAtendidos} hotéis e pousadas atendidos em todas as regiões do país.` },
  ];
  return {
    caminho,
    titulo: `Sobre a Varanda: consultoria hoteleira desde ${SITE.fundacao}`,
    descricao: `Conheça a história e a equipe da Varanda Consultoria Hoteleira, fundada em ${SITE.fundacao} em ${e.cidade} para ajudar hotéis e pousadas independentes.`,
    tipoPagina: 'AboutPage',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Sobre' }],
    prioridade: '0.7',
    frequencia: 'yearly',
    schemas: [f.schema],
    corpo: `
<section class="cabeca-pagina">
  <div class="limite">
    <p class="sobretitulo">Sobre nós</p>
    <h1>Consultoria hoteleira independente desde ${SITE.fundacao}</h1>
    <p class="cabeca-pagina__lead">${esc(SITE.resumo)}</p>
  </div>
</section>
<section class="secao">
  <div class="limite sobre__grade">
    <div class="texto-longo">
      <h2>Nossa história</h2>
      <p>A Varanda nasceu em ${SITE.fundacao}, quando ${SITE.fundadora} deixou a gerência de um hotel em ${e.cidade} para ajudar outros donos de pousada a resolver problemas que ela conhecia de perto: tarifas definidas no improviso, dependência das agências online e equipes sem treinamento.</p>
      <p>O nome vem do lugar onde as melhores conversas de uma pousada acontecem. É assim que gostamos de trabalhar: perto, sem jargão e com respeito pelo jeito de cada casa.</p>
    </div>
    <ol class="linha-do-tempo" aria-label="Marcos da Varanda">
      ${marcos.map((m) => `<li><strong>${m.ano}</strong><p>${esc(m.texto)}</p></li>`).join('')}
    </ol>
  </div>
</section>
<section class="secao secao--areia">
  <div class="limite">
    <div class="secao__cabeca"><p class="sobretitulo">Equipe</p><h2>Quem está por trás da Varanda</h2></div>
    <ul class="equipe">
      ${EQUIPE.map((p) => `<li class="pessoa"><span class="pessoa__avatar" aria-hidden="true">${p.iniciais}</span><h3>${esc(p.nome)}</h3><p>${esc(p.cargo)} · ${esc(p.area)}</p></li>`).join('')}
    </ul>
  </div>
</section>
<div class="limite">${f.html}</div>
${ctaFinal()}`,
  };
}

function contato() {
  const caminho = '/contato';
  const f = faq({ itens: FAQ_CONTATO, caminho, titulo: 'Antes de entrar em contato' });
  return {
    caminho,
    titulo: 'Contato: fale com a Varanda Consultoria Hoteleira',
    descricao: `Peça uma proposta ou agende a primeira conversa gratuita. Telefone ${SITE.telefoneExibicao}, e-mail e formulário. Resposta em até dois dias úteis.`,
    tipoPagina: 'ContactPage',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Contato' }],
    prioridade: '0.8',
    frequencia: 'yearly',
    schemas: [f.schema],
    corpo: `
<section class="cabeca-pagina">
  <div class="limite">
    <p class="sobretitulo">Contato</p>
    <h1>Fale com a Varanda</h1>
    <p class="cabeca-pagina__lead">Conte um pouco sobre o seu hotel ou pousada. A primeira conversa é gratuita e respondemos em até dois dias úteis.</p>
  </div>
</section>
<section class="secao secao--sem-topo">
  <div class="limite contato__grade">
    <form class="formulario" data-formulario="contato" data-ga4="generate_lead" data-meta="Lead" data-sucesso-titulo="Mensagem recebida, {nome}!" data-sucesso-texto="Respondemos em até dois dias úteis." novalidate>
      <div class="formulario__linha">
        <div class="campo"><label for="c-nome">Nome <span aria-hidden="true">*</span></label><input id="c-nome" name="nome" autocomplete="name" required></div>
        <div class="campo"><label for="c-email">E-mail <span aria-hidden="true">*</span></label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="formulario__linha">
        <div class="campo"><label for="c-whats">WhatsApp</label><input id="c-whats" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" placeholder="(00) 00000-0000" data-telefone></div>
        <div class="campo"><label for="c-hotel">Hotel ou pousada <span aria-hidden="true">*</span></label><input id="c-hotel" name="hotel" autocomplete="organization" required></div>
      </div>
      <div class="formulario__linha">
        <div class="campo"><label for="c-quartos">Número de quartos</label>
          <select id="c-quartos" name="quartos"><option value="">Selecione</option><option>Até 10</option><option>11 a 30</option><option>31 a 80</option><option>Mais de 80</option></select></div>
        <div class="campo"><label for="c-assunto">Assunto</label>
          <select id="c-assunto" name="assunto"><option value="">Selecione</option><option>Diagnóstico</option>${SERVICOS.map((s) => `<option>${esc(s.titulo)}</option>`).join('')}<option>Outro</option></select></div>
      </div>
      <div class="campo"><label for="c-msg">Mensagem</label><textarea id="c-msg" name="mensagem" rows="4"></textarea></div>
      ${consentimento('c-consentimento')}
      ${campoUtm}
      <input type="hidden" name="formulario" value="contato">
      <button class="botao" type="submit">Enviar mensagem</button>
      <p class="formulario__nota">Campos com * são obrigatórios.</p>
      <div class="formulario__status" role="status" aria-live="polite"></div>
    </form>
    <aside class="contato__info" aria-label="Outros canais">
      <h2>Outros canais</h2>
      <ul>
        <li>${icone('telefone')}<div><strong>Telefone e WhatsApp</strong><a href="https://wa.me/${SITE.whatsapp}" rel="noopener" data-evento="whatsapp">${SITE.telefoneExibicao}</a></div></li>
        <li>${icone('email')}<div><strong>E-mail</strong><a href="mailto:${SITE.email}" data-evento="email">${SITE.email}</a></div></li>
        <li>${icone('local')}<div><strong>Escritório</strong><span>${esc(enderecoEmLinha())}</span></div></li>
        <li>${icone('relogio')}<div><strong>Horário</strong><span>De ${SITE.horario.dias}, das ${SITE.horario.abre.replace(':00', 'h')} às ${SITE.horario.fecha.replace(':00', 'h')}</span></div></li>
      </ul>
    </aside>
  </div>
</section>
<div class="limite">${f.html}</div>`,
  };
}

function evento() {
  const caminho = EVENTO.caminho;
  const f = faq({ itens: FAQ_EVENTO, caminho, titulo: 'Dúvidas sobre o encontro' });
  const schemaEvento = {
    rotulo: 'Evento (Event)',
    dados: {
      '@context': 'https://schema.org',
      '@type': 'Event',
      '@id': url(caminho) + '#evento',
      name: EVENTO.nome,
      description: EVENTO.descricao,
      startDate: EVENTO.inicio,
      endDate: EVENTO.fim,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
      inLanguage: SITE.idioma,
      isAccessibleForFree: true,
      location: [
        {
          '@type': 'Place',
          name: local.nome,
          address: {
            '@type': 'PostalAddress', streetAddress: local.rua, addressLocality: local.cidade,
            addressRegion: local.uf, postalCode: local.cep, addressCountry: 'BR',
          },
        },
        { '@type': 'VirtualLocation', url: url(caminho) + '#transmissao' },
      ],
      image: [url('/img/evento-16x9.png'), url('/img/evento-4x3.png'), url('/img/evento-1x1.png')],
      organizer: { '@type': 'Organization', '@id': ID_ORG, name: SITE.nome, url: url('/') },
      performer: EQUIPE.map((p) => ({ '@type': 'Person', name: p.nome })),
      offers: {
        '@type': 'Offer',
        name: 'Inscrição gratuita',
        price: '0',
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
        validFrom: EVENTO.inscricoesDesde,
        url: url(caminho) + '#inscricao',
      },
    },
  };
  return {
    caminho,
    titulo: `${EVENTO.nomeCurto}: o futuro da hotelaria | 18 de março`,
    tituloSocial: EVENTO.nome,
    descricao: 'Encontro gratuito para donos de hotéis e pousadas em 18 de março de 2027, em Florianópolis e online: reservas diretas, preços e equipe. Inscreva-se.',
    imagem: '/img/evento-compartilhar.png',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: EVENTO.nomeCurto }],
    prioridade: '0.9',
    frequencia: 'weekly',
    schemas: [schemaEvento, f.schema],
    corpo: `
<section class="evento-heroi">
  <div class="limite evento-heroi__grade">
    <div>
      <p class="sobretitulo sobretitulo--claro">Evento gratuito · presencial e online</p>
      <h1>${esc(EVENTO.nome)}</h1>
      <p class="evento-heroi__lead">${esc(EVENTO.descricao)}</p>
      <a class="botao botao--claro" href="#inscricao" data-evento="cta_inscricao_topo">Quero me inscrever</a>
    </div>
    <dl class="evento-dados">
      <div>${icone('calendario')}<dt>Data</dt><dd>${esc(EVENTO.dataExibicao)}</dd></div>
      <div>${icone('relogio')}<dt>Horário</dt><dd>${esc(EVENTO.horarioExibicao)}</dd></div>
      <div>${icone('local')}<dt>Local</dt><dd>${esc(local.nome)}<br>${esc(local.rua)}, ${esc(local.cidade)}/${local.uf}</dd></div>
      <div id="transmissao">${icone('tela')}<dt>Online</dt><dd>Transmissão ao vivo, link enviado aos inscritos</dd></div>
    </dl>
  </div>
</section>

<section class="secao">
  <div class="limite">
    <div class="secao__cabeca"><p class="sobretitulo">Para quem é</p><h2>Por que participar</h2></div>
    <ul class="cartoes cartoes--tres">
      <li class="cartao">${icone('grafico', 'cartao__icone')}<h3>Números reais do setor</h3><p>O que mudou nas reservas de hotéis independentes em 2026 e o que esperar para 2027.</p></li>
      <li class="cartao">${icone('chave', 'cartao__icone')}<h3>Menos comissão</h3><p>Estratégias aplicáveis para aumentar as reservas diretas sem brigar com as agências online.</p></li>
      <li class="cartao">${icone('pessoas', 'cartao__icone')}<h3>Troca entre donos</h3><p>Intervalo para networking com donos e gestores de hotéis e pousadas de todo o estado.</p></li>
    </ul>
  </div>
</section>

<section class="secao secao--areia">
  <div class="limite programacao">
    <div class="secao__cabeca"><p class="sobretitulo">Programação</p><h2>Quatro horas, sem enrolação</h2></div>
    <ol class="agenda">
      ${EVENTO.programacao.map((p) => `<li><time>${p.hora}</time><div><strong>${esc(p.titulo)}</strong>${p.quem ? `<span>${esc(p.quem)}</span>` : ''}</div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="secao" id="inscricao" aria-labelledby="t-inscricao">
  <div class="limite inscricao__grade">
    <div>
      <p class="sobretitulo">Inscrição</p>
      <h2 id="t-inscricao">Garanta sua vaga</h2>
      <p>São ${EVENTO.vagasPresenciais} vagas presenciais. A transmissão online não tem limite. Você recebe a confirmação por e-mail e um lembrete na véspera.</p>
      <ul class="lista-check"><li>Participação gratuita</li><li>Gravação enviada a todos os inscritos</li><li>Certificado de participação</li></ul>
    </div>
    <form class="formulario formulario--cartao" data-formulario="evento" data-ga4="sign_up" data-meta="CompleteRegistration" data-sucesso-titulo="Inscrição confirmada, {nome}!" data-sucesso-texto="Enviamos os detalhes para {email}." novalidate>
      <div class="campo"><label for="e-nome">Nome completo <span aria-hidden="true">*</span></label><input id="e-nome" name="nome" autocomplete="name" required></div>
      <div class="formulario__linha">
        <div class="campo"><label for="e-email">E-mail <span aria-hidden="true">*</span></label><input id="e-email" name="email" type="email" autocomplete="email" required></div>
        <div class="campo"><label for="e-whats">WhatsApp <span aria-hidden="true">*</span></label><input id="e-whats" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" placeholder="(00) 00000-0000" required data-telefone></div>
      </div>
      <div class="formulario__linha">
        <div class="campo"><label for="e-hotel">Hotel ou pousada</label><input id="e-hotel" name="hotel" autocomplete="organization"></div>
        <div class="campo"><label for="e-cidade">Cidade</label><input id="e-cidade" name="cidade" autocomplete="address-level2"></div>
      </div>
      <fieldset class="campo campo--opcoes">
        <legend>Como você vai participar? <span aria-hidden="true">*</span></legend>
        <label><input type="radio" name="modalidade" value="presencial" required> Presencial, em ${esc(local.cidade)}</label>
        <label><input type="radio" name="modalidade" value="online"> Online, ao vivo</label>
      </fieldset>
      ${consentimento('e-consentimento')}
      ${campoUtm}
      <input type="hidden" name="formulario" value="evento">
      <button class="botao botao--largo" type="submit">Garantir minha vaga</button>
      <div class="formulario__status" role="status" aria-live="polite"></div>
    </form>
  </div>
</section>
<div class="limite">${f.html}</div>`,
  };
}

function privacidade() {
  const caminho = '/politica-de-privacidade';
  return {
    caminho,
    titulo: 'Política de privacidade | Varanda Consultoria Hoteleira',
    descricao: 'Como a Varanda Consultoria Hoteleira trata os dados enviados pelos formulários e quais ferramentas de medição usa, conforme a LGPD.',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Política de privacidade' }],
    prioridade: '0.2',
    frequencia: 'yearly',
    corpo: `
<section class="cabeca-pagina"><div class="limite"><h1>Política de privacidade</h1><p class="cabeca-pagina__lead">Resumo de como tratamos seus dados, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p></div></section>
<section class="secao secao--sem-topo"><div class="limite texto-longo">
  <h2>Dados dos formulários</h2>
  <p>Usamos nome, e-mail, telefone e as informações que você enviar apenas para responder ao seu contato ou confirmar sua inscrição em eventos. Junto com o formulário, registramos a origem da visita (parâmetros UTM, como “instagram” ou “newsletter”) para saber quais canais funcionam.</p>
  <h2>Cookies e medição</h2>
  <p>Com o seu consentimento, usamos o Google Analytics 4 e o Pixel da Meta para medir visitas e conversões. Se você recusar, essas ferramentas não são carregadas. Você pode mudar sua escolha a qualquer momento pelo link “Preferências de cookies”.</p>
  <p><button class="link-botao" type="button" data-reabrir-consentimento>Preferências de cookies</button></p>
  <h2>Seus direitos</h2>
  <p>Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
</div></section>`,
  };
}

function pagina404() {
  return {
    caminho: '/404',
    arquivo: '404.html',
    noindex: true,
    foraDoSitemap: true,
    titulo: 'Página não encontrada | Varanda Consultoria Hoteleira',
    descricao: 'O endereço procurado não existe ou mudou de lugar. Veja os serviços da Varanda ou o Encontro Varanda 2027.',
    corpo: `
<section class="cabeca-pagina cabeca-pagina--centro"><div class="limite">
  <p class="sobretitulo">Erro 404</p>
  <h1>Esta página saiu para um café na varanda</h1>
  <p class="cabeca-pagina__lead">O endereço não existe ou mudou de lugar. Que tal começar pelos serviços ou pelo encontro de março?</p>
  <div class="heroi__acoes heroi__acoes--centro"><a class="botao" href="/">Ir para o início</a><a class="botao botao--contorno" href="/servicos">Ver serviços</a></div>
</div></section>`,
  };
}

export const PAGINAS = [inicio(), servicos(), sobre(), contato(), evento(), privacidade(), pagina404()];

// Lista que aparece no painel "Bastidores": cada item da proposta e onde ver no site.
export const CHECKLIST = [
  { item: 'FAQ com dados estruturados em 4 páginas', detalhe: 'O texto visível e o JSON-LD saem do mesmo conteúdo, então nunca ficam diferentes.', links: [['Início', '/#perguntas-frequentes'], ['Serviços', '/servicos#perguntas-frequentes'], ['Sobre', '/sobre#perguntas-frequentes'], ['Contato', '/contato#perguntas-frequentes']] },
  { item: 'Organization + ProfessionalService em todo o site', detalhe: 'O mesmo bloco, com @id único, em todas as páginas. Veja na aba “Dados estruturados”.' },
  { item: 'Página do evento com inscrição e marcação Event', detalhe: 'Data com fuso horário, local presencial e online, inscrição gratuita (Offer) e organizador.', links: [['Abrir página do evento', EVENTO.caminho]] },
  { item: 'Sitemap e robots.txt', detalhe: 'Gerados a partir da lista de páginas, com data da última alteração.', links: [['sitemap.xml', '/sitemap.xml'], ['robots.txt', '/robots.txt']] },
  { item: 'GA4 + Pixel da Meta, com UTM', detalhe: 'Só medem depois do consentimento (LGPD). As UTMs ficam gravadas e seguem junto com os formulários. Veja na aba “Medição”.' },
  { item: 'Dados institucionais consistentes', detalhe: `Fundação (${SITE.fundacao}), endereço e telefone vêm de uma fonte única; o validador confere se o JSON-LD bate com o texto visível.`, links: [['Sobre', '/sobre']] },
  { item: 'Validação', detalhe: 'Validador automático no projeto e botão para abrir esta página no Teste de pesquisa aprimorada do Google.' },
  { item: 'Preparado para respostas de IAs', detalhe: 'llms.txt, resumo direto no início das seções e respostas completas no FAQ.', links: [['llms.txt', '/llms.txt']] },
];
