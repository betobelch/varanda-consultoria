// Partes comuns a todas as páginas: <head>, cabeçalho, rodapé, FAQ e JSON-LD.
// No WordPress, o equivalente é o tema (header.php/footer.php) + um plugin de SEO
// (Rank Math, Yoast ou WPCode) gerando os mesmos blocos JSON-LD.

import { SITE, SERVICOS, anosDeMercado, enderecoEmLinha } from './dados.mjs';

export const esc = (s) => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export const url = (caminho = '/') => SITE.url + caminho;

// JSON dentro de <script> não pode conter "</script>": escapa o "<".
const jsonSeguro = (dados) => JSON.stringify(dados, null, 2).replaceAll('<', '\\u003c');

export const blocoJsonLd = ({ rotulo, dados }) =>
  `<script type="application/ld+json" data-rotulo="${esc(rotulo)}">\n${jsonSeguro(dados)}\n</script>`;

/* ---------- Ícones (traço, 24×24) ---------- */

const ICONES = {
  grafico: '<path d="M4 20V11M10 20V5M16 20v-6M21.5 20h-19"/>',
  rede: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4m0 0-5.3 5.3M12 11.5l5.3 5.3"/>',
  chave: '<circle cx="8" cy="15.5" r="4"/><path d="m11 12.5 9-9M16.5 7l3 3M13.8 9.7l2 2"/>',
  megafone: '<path d="M3 10v4h3l7 4V6l-7 4H3Zm14-2a5 5 0 0 1 0 8m2.5-10.5a8.5 8.5 0 0 1 0 13"/>',
  pessoas: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16.3 14.2a5 5 0 0 1 5.2 4.8"/>',
  planta: '<path d="M12 21V10m0 0c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Zm0 3.5c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5ZM7 21h10"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  local: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  tela: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8m-4-4v4"/>',
  telefone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  seta: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
};

export const icone = (nome, classe = 'icone') =>
  `<svg class="${classe}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>`;

export const marca = `<svg class="marca__simbolo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1e3a33"/><path d="M9 25V15.5a7 7 0 0 1 14 0V25" fill="none" stroke="#f3ece0" stroke-width="2.6"/><path d="M5.5 25h21" stroke="#d9774b" stroke-width="2.6" stroke-linecap="round"/></svg>`;

/* ---------- JSON-LD institucional (todas as páginas) ---------- */

export const ID_ORG = url('/#organizacao');
export const ID_SITE = url('/#site');

export function schemaInstitucional() {
  const e = SITE.endereco;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': ID_SITE,
        url: url('/'),
        name: SITE.nome,
        inLanguage: SITE.idioma,
        publisher: { '@id': ID_ORG },
      },
      {
        // ProfessionalService é um tipo de LocalBusiness, que é um tipo de Organization.
        // Os dois tipos ficam declarados no mesmo nó: uma entidade só, sem dados duplicados.
        '@type': ['Organization', 'ProfessionalService'],
        '@id': ID_ORG,
        name: SITE.nome,
        alternateName: SITE.nomeCurto,
        description: SITE.resumo,
        url: url('/'),
        logo: { '@type': 'ImageObject', url: url('/img/logo.png'), width: 512, height: 512 },
        image: url('/img/compartilhar.png'),
        foundingDate: SITE.fundacao,
        founder: { '@type': 'Person', name: SITE.fundadora },
        email: SITE.email,
        telephone: SITE.telefone,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: e.rua,
          addressLocality: e.cidade,
          addressRegion: e.uf,
          postalCode: e.cep,
          addressCountry: e.pais,
        },
        geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        openingHoursSpecification: [{
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: SITE.horario.abre,
          closes: SITE.horario.fecha,
        }],
        areaServed: { '@type': 'Country', name: SITE.areaAtendida },
        knowsAbout: ['Gestão hoteleira', 'Revenue management', 'Distribuição online', 'Marketing para hotéis', 'Reservas diretas'],
        contactPoint: [{
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: SITE.telefone,
          email: SITE.email,
          areaServed: 'BR',
          availableLanguage: ['Portuguese'],
        }],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Serviços de consultoria hoteleira',
          itemListElement: SERVICOS.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.titulo, description: s.resumo, url: url(`/servicos#${s.id}`) },
          })),
        },
      },
    ],
  };
}

export function schemaPagina(pagina) {
  const grafo = [{
    '@type': pagina.tipoPagina || 'WebPage',
    '@id': url(pagina.caminho) + '#pagina',
    url: url(pagina.caminho),
    name: pagina.titulo,
    description: pagina.descricao,
    inLanguage: SITE.idioma,
    isPartOf: { '@id': ID_SITE },
    about: { '@id': ID_ORG },
    ...(pagina.migalhas ? { breadcrumb: { '@id': url(pagina.caminho) + '#migalhas' } } : {}),
  }];
  if (pagina.migalhas) {
    grafo.push({
      '@type': 'BreadcrumbList',
      '@id': url(pagina.caminho) + '#migalhas',
      itemListElement: pagina.migalhas.map((m, i) => ({
        '@type': 'ListItem', position: i + 1, name: m.nome, ...(m.caminho ? { item: url(m.caminho) } : {}),
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': grafo };
}

/* ---------- FAQ: o mesmo dado gera o HTML visível e o JSON-LD ---------- */

export function faq({ itens, caminho, titulo = 'Perguntas frequentes', intro = '' }) {
  const html = `
<section class="faq" id="perguntas-frequentes" aria-labelledby="faq-titulo">
  <div class="faq__cabeca">
    <h2 id="faq-titulo">${esc(titulo)}</h2>
    ${intro ? `<p>${esc(intro)}</p>` : ''}
  </div>
  <div class="faq__lista">
    ${itens.map((q, i) => `
    <details class="faq__item"${i === 0 ? ' open' : ''}>
      <summary><span>${esc(q.pergunta)}</span></summary>
      <div class="faq__resposta"><p>${esc(q.resposta)}</p></div>
    </details>`).join('')}
  </div>
</section>`;
  const schema = {
    rotulo: 'Perguntas frequentes (FAQPage)',
    dados: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': url(caminho) + '#faq',
      mainEntity: itens.map((q) => ({
        '@type': 'Question',
        name: q.pergunta,
        acceptedAnswer: { '@type': 'Answer', text: q.resposta },
      })),
    },
  };
  return { html, schema };
}

/* ---------- Cabeçalho e rodapé ---------- */

const MENU = [
  { nome: 'Início', caminho: '/' },
  { nome: 'Serviços', caminho: '/servicos' },
  { nome: 'Sobre', caminho: '/sobre' },
  { nome: 'Encontro 2027', caminho: '/eventos/futuro-da-hotelaria-independente' },
  { nome: 'Contato', caminho: '/contato' },
];

export function cabecalho(caminhoAtual) {
  return `
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="cabecalho">
  <div class="cabecalho__barra limite">
    <a class="marca" href="/" aria-label="${esc(SITE.nome)}, página inicial">${marca}<span class="marca__nome">Varanda<small>Consultoria Hoteleira</small></span></a>
    <button class="menu-botao" type="button" aria-expanded="false" aria-controls="menu-principal">
      <span class="menu-botao__linhas" aria-hidden="true"></span><span class="sr">Menu</span>
    </button>
    <nav class="menu" id="menu-principal" aria-label="Principal">
      <ul>
        ${MENU.map((m) => `<li><a href="${m.caminho}"${m.caminho === caminhoAtual ? ' aria-current="page"' : ''}>${m.nome}</a></li>`).join('')}
      </ul>
      <a class="botao botao--pequeno" href="/contato" data-evento="cta_cabecalho">Agendar diagnóstico</a>
    </nav>
  </div>
</header>`;
}

export function migalhasHtml(migalhas) {
  if (!migalhas) return '';
  return `<nav class="migalhas limite" aria-label="Você está em"><ol>${migalhas.map((m, i) =>
    i < migalhas.length - 1 ? `<li><a href="${m.caminho}">${esc(m.nome)}</a></li>` : `<li aria-current="page">${esc(m.nome)}</li>`).join('')}</ol></nav>`;
}

export function rodape() {
  return `
<footer class="rodape">
  <div class="limite rodape__grade">
    <div class="rodape__marca">
      <a class="marca marca--clara" href="/">${marca}<span class="marca__nome">Varanda<small>Consultoria Hoteleira</small></span></a>
      <p>${esc(SITE.slogan)}. Fundada em ${SITE.fundacao} em ${esc(SITE.endereco.cidade)}, há ${anosDeMercado()} anos no mercado e mais de ${SITE.hoteisAtendidos} hotéis e pousadas atendidos.</p>
    </div>
    <div>
      <h2 class="rodape__titulo">Contato</h2>
      <ul class="rodape__lista">
        <li><a href="tel:${SITE.telefone.replace(/[^+\d]/g, '')}">${SITE.telefoneExibicao}</a></li>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li>${esc(enderecoEmLinha())}</li>
        <li>Atendimento de ${SITE.horario.dias}, das ${SITE.horario.abre.replace(':00', 'h')} às ${SITE.horario.fecha.replace(':00', 'h')}</li>
      </ul>
    </div>
    <div>
      <h2 class="rodape__titulo">Navegue</h2>
      <ul class="rodape__lista">
        ${MENU.map((m) => `<li><a href="${m.caminho}">${m.nome}</a></li>`).join('')}
        <li><a href="/politica-de-privacidade">Política de privacidade</a></li>
        <li><a href="/sitemap.xml">Mapa do site (XML)</a></li>
      </ul>
    </div>
  </div>
  <div class="limite rodape__base">
    <p>© ${new Date().getFullYear()} ${esc(SITE.nome)} · Desde ${SITE.fundacao}</p>
    <p class="rodape__aviso">Site demonstrativo de portfólio: a empresa, as pessoas e os contatos são fictícios.</p>
  </div>
</footer>`;
}

/* ---------- Documento completo ---------- */

export function documento(pagina, { checklist }) {
  const imagem = url(pagina.imagem || '/img/compartilhar.png');
  const blocos = [
    { rotulo: 'Organização e site (todas as páginas)', dados: schemaInstitucional() },
    { rotulo: 'Página e trilha de navegação', dados: schemaPagina(pagina) },
    ...(pagina.schemas || []),
  ];
  const m = SITE.medicao;
  return `<!DOCTYPE html>
<html lang="${SITE.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pagina.titulo)}</title>
<meta name="description" content="${esc(pagina.descricao)}">
${pagina.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url(pagina.caminho)}">`}
<meta name="theme-color" content="${SITE.corTema}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/logo.png">
<meta property="og:type" content="${pagina.ogTipo || 'website'}">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${esc(SITE.nome)}">
<meta property="og:title" content="${esc(pagina.tituloSocial || pagina.titulo)}">
<meta property="og:description" content="${esc(pagina.descricao)}">
<meta property="og:url" content="${url(pagina.caminho)}">
<meta property="og:image" content="${imagem}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/fontes/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
${blocos.map(blocoJsonLd).join('\n')}
<script type="application/json" id="dados-bastidores">${jsonSeguro({ checklist, urlPublica: url(pagina.caminho) }).replace(/\n\s*/g, '')}</script>
<script src="/js/site.js" defer></script>
<script src="/js/bastidores.js" defer></script>
</head>
<body data-modo-medicao="${m.modo}" data-ga4="${m.ga4}" data-pixel="${m.pixel}" data-prefixo="${SITE.prefixoArmazenamento}">
${cabecalho(pagina.caminho)}
<main id="conteudo">
${migalhasHtml(pagina.migalhas)}
${pagina.corpo}
</main>
${rodape()}
</body>
</html>
`;
}
