// Auditoria do site gerado (public/), sem dependências e sem internet.
// Confere o que o Google exige e o que costuma quebrar sem ninguém perceber:
// JSON-LD (sintaxe e campos obrigatórios), FAQ visível igual ao marcado, dados institucionais
// iguais em todo lugar, sitemap x páginas, canonical, títulos, links internos e imagens.
// Uso: node ferramentas/validar.mjs

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(RAIZ, 'public');
const erros = [];
const avisos = [];
const okays = [];
const erro = (onde, msg) => erros.push(`${onde}: ${msg}`);
const aviso = (onde, msg) => avisos.push(`${onde}: ${msg}`);

const robots = readFileSync(path.join(PUB, 'robots.txt'), 'utf8');
const sitemapUrl = robots.match(/^Sitemap:\s*(\S+)/m)?.[1];
if (!sitemapUrl) erro('robots.txt', 'sem linha "Sitemap:"');
const ORIGEM = new URL(sitemapUrl).origin;

// Caminho público -> arquivo em public/ (mesma regra da hospedagem).
function arquivoDoCaminho(caminho) {
  const p = decodeURIComponent(caminho.split('#')[0].split('?')[0]);
  const alvo = path.join(PUB, p);
  const opcoes = p.endsWith('/') ? [path.join(alvo, 'index.html')] : [alvo, `${alvo}.html`];
  return opcoes.find((o) => existsSync(o) && statSync(o).isFile());
}

const listar = (pasta) => readdirSync(pasta, { withFileTypes: true }).flatMap((d) =>
  d.isDirectory() ? listar(path.join(pasta, d.name)) : d.name.endsWith('.html') ? [path.join(pasta, d.name)] : []);

const semTags = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\s+/g, ' ');

const tiposDe = (no) => [].concat(no?.['@type'] || []);
const tem = (no, ...t) => tiposDe(no).some((x) => t.includes(x));
const dataComFuso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/;
const digitos = (s) => String(s).replace(/\D/g, '');

function checarImagem(onde, u) {
  for (const x of [].concat(u || [])) {
    const endereco = typeof x === 'string' ? x : x?.url;
    if (!endereco) continue;
    if (!endereco.startsWith(ORIGEM)) { aviso(onde, `imagem fora do domínio: ${endereco}`); continue; }
    if (!arquivoDoCaminho(new URL(endereco).pathname)) erro(onde, `imagem não existe: ${endereco}`);
  }
}

const paginas = listar(PUB).map((arquivo) => {
  const html = readFileSync(arquivo, 'utf8');
  const rel = path.relative(PUB, arquivo).replaceAll('\\', '/');
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] || '';
  return {
    arquivo, rel, html,
    titulo: html.match(/<title>([^<]*)<\/title>/)?.[1] || '',
    descricao: html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '',
    canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    noindex: /<meta name="robots" content="noindex/.test(html),
    texto: semTags(main),
    textoTodo: semTags(html.replace(/<head[\s\S]*?<\/head>/i, '')),
  };
});

/* ---------- Sitemap ---------- */

const sitemap = readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  if (!loc.startsWith(ORIGEM)) erro('sitemap.xml', `URL de outro domínio: ${loc}`);
  if (!arquivoDoCaminho(new URL(loc).pathname)) erro('sitemap.xml', `URL sem página: ${loc}`);
}
for (const p of paginas.filter((x) => !x.noindex)) {
  if (!p.canonical) erro(p.rel, 'sem canonical');
  else if (!locs.includes(p.canonical)) erro(p.rel, `canonical fora do sitemap: ${p.canonical}`);
  else if (arquivoDoCaminho(new URL(p.canonical).pathname) !== p.arquivo) erro(p.rel, `canonical aponta para outra página: ${p.canonical}`);
}
okays.push(`sitemap.xml: ${locs.length} URLs, todas com página e com canonical correspondente`);

/* ---------- Páginas ---------- */

const titulos = new Map();
const descricoes = new Map();
let totalBlocos = 0;
const contagemTipos = {};
const institucional = new Map();

for (const p of paginas) {
  const onde = p.rel;
  if (!/<html lang="pt-BR">/.test(p.html)) erro(onde, 'sem lang="pt-BR"');
  if (!p.titulo) erro(onde, 'sem <title>');
  else if (p.titulo.length > 65) aviso(onde, `título com ${p.titulo.length} caracteres (o Google costuma cortar depois de ~60)`);
  if (!p.descricao) erro(onde, 'sem meta description');
  else if (p.descricao.length < 70 || p.descricao.length > 160) aviso(onde, `meta description com ${p.descricao.length} caracteres (ideal: 70 a 160)`);
  if (!p.noindex) {
    titulos.set(p.titulo, [...(titulos.get(p.titulo) || []), onde]);
    descricoes.set(p.descricao, [...(descricoes.get(p.descricao) || []), onde]);
  }
  const h1 = (p.html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) erro(onde, `${h1} títulos <h1> (deve haver 1)`);
  for (const m of p.html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) erro(onde, `imagem sem alt: ${m[0].slice(0, 80)}`);

  const ids = [...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const repetidos = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (repetidos.length) erro(onde, `ids repetidos: ${[...new Set(repetidos)].join(', ')}`);

  for (const m of p.html.matchAll(/<meta property="og:image" content="([^"]+)"/g)) checarImagem(`${onde} og:image`, m[1]);

  // Links internos e âncoras
  for (const m of p.html.matchAll(/\shref="([^"]+)"/g)) {
    const href = m[1];
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const [caminho, ancora] = href.startsWith('#') ? [null, href.slice(1)] : href.split('#');
    const destino = caminho ? arquivoDoCaminho(caminho) : p.arquivo;
    if (!destino) { erro(onde, `link quebrado: ${href}`); continue; }
    if (ancora) {
      const htmlDestino = readFileSync(destino, 'utf8');
      if (!htmlDestino.includes(`id="${ancora}"`)) erro(onde, `âncora inexistente: ${href}`);
    }
  }

  // JSON-LD
  const blocos = [...p.html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  for (const [, conteudo] of blocos) {
    totalBlocos++;
    let dados;
    try { dados = JSON.parse(conteudo); } catch (e) { erro(onde, `JSON-LD inválido: ${e.message}`); continue; }
    if (dados['@context'] !== 'https://schema.org') erro(onde, 'JSON-LD sem @context https://schema.org');
    const nos = dados['@graph'] || [dados];
    for (const no of nos) {
      for (const t of tiposDe(no)) contagemTipos[t] = (contagemTipos[t] || 0) + 1;
      const tipo = `${onde} [${tiposDe(no).join('+')}]`;
      const exige = (cond, msg) => { if (!cond) erro(tipo, msg); };
      if (no['@id'] && !String(no['@id']).startsWith(ORIGEM)) aviso(tipo, `@id fora do domínio: ${no['@id']}`);

      if (tem(no, 'Organization', 'LocalBusiness', 'ProfessionalService', 'Hotel', 'LodgingBusiness', 'BedAndBreakfast')) {
        exige(no.name, 'sem name');
        exige(no.url, 'sem url');
        exige(no.address?.streetAddress && no.address?.addressLocality && no.address?.addressCountry, 'address incompleto');
        exige(no.telephone, 'sem telephone');
        if (tem(no, 'Organization')) { exige(no.logo, 'sem logo'); checarImagem(tipo, no.logo); }
        checarImagem(tipo, no.image);
        // Dados institucionais: o mesmo em todas as páginas e igual ao texto visível
        const assinatura = JSON.stringify({ n: no.name, f: no.foundingDate, t: no.telephone, a: no.address });
        institucional.set(assinatura, [...(institucional.get(assinatura) || []), onde]);
        if (no.foundingDate && !p.textoTodo.includes(no.foundingDate)) erro(tipo, `foundingDate ${no.foundingDate} não aparece no texto da página`);
        if (no.telephone && !digitos(p.textoTodo).includes(digitos(no.telephone).slice(2))) erro(tipo, `telefone ${no.telephone} não aparece no texto da página`);
        if (no.address?.streetAddress && !p.textoTodo.includes(no.address.streetAddress)) erro(tipo, 'endereço do JSON-LD diferente do texto da página');
      }
      if (tem(no, 'FAQPage')) {
        const qs = no.mainEntity || [];
        exige(qs.length >= 2, 'FAQ com menos de 2 perguntas');
        for (const q of qs) {
          exige(tem(q, 'Question') && q.name && tem(q.acceptedAnswer, 'Answer') && q.acceptedAnswer.text, `pergunta incompleta: ${q.name}`);
          if (!p.texto.includes(q.name)) erro(tipo, `pergunta não está visível na página: "${q.name}"`);
          if (q.acceptedAnswer?.text && !p.texto.includes(q.acceptedAnswer.text)) erro(tipo, `resposta diferente do texto visível: "${q.name}"`);
        }
      }
      if (tem(no, 'Event')) {
        exige(no.name, 'Event sem name');
        exige(dataComFuso.test(no.startDate || ''), 'startDate sem fuso horário (ex.: 2027-03-18T14:00:00-03:00)');
        if (no.endDate) exige(dataComFuso.test(no.endDate) && new Date(no.endDate) > new Date(no.startDate), 'endDate inválida ou antes do início');
        exige(no.location, 'Event sem location');
        for (const l of [].concat(no.location || [])) {
          if (tem(l, 'Place')) exige(l.name && l.address?.streetAddress && l.address?.addressLocality, 'Place sem nome ou endereço');
          if (tem(l, 'VirtualLocation')) exige(l.url, 'VirtualLocation sem url');
        }
        exige(no.image, 'Event sem image (recomendado pelo Google)');
        checarImagem(tipo, no.image);
        exige(no.eventStatus?.startsWith('https://schema.org/'), 'eventStatus ausente');
        exige(no.eventAttendanceMode?.startsWith('https://schema.org/'), 'eventAttendanceMode ausente');
        exige(no.offers?.price != null && no.offers?.priceCurrency && no.offers?.availability && no.offers?.url, 'offers incompleto (price, priceCurrency, availability, url)');
        exige(no.organizer?.name && no.organizer?.url, 'organizer sem name/url');
        if (new Date(no.startDate) < new Date()) aviso(tipo, 'evento já aconteceu: atualize eventStatus ou remova a marcação');
        if (no.name && !p.texto.includes(no.name)) erro(tipo, 'nome do evento não aparece na página');
      }
      if (tem(no, 'BreadcrumbList')) {
        const itens = no.itemListElement || [];
        itens.forEach((it, i) => {
          exige(it.position === i + 1, `posição ${it.position} fora de ordem`);
          if (i < itens.length - 1) exige(it.item && arquivoDoCaminho(new URL(it.item).pathname), `item "${it.name}" sem link válido`);
        });
      }
      if (tem(no, 'BlogPosting', 'Article', 'NewsArticle')) {
        exige(no.headline && no.headline.length <= 110, 'headline ausente ou com mais de 110 caracteres');
        exige(no.image, 'sem image'); checarImagem(tipo, no.image);
        exige(no.datePublished && !Number.isNaN(Date.parse(no.datePublished)), 'datePublished inválida');
        exige(no.author?.name, 'sem author.name');
        exige(no.publisher, 'sem publisher');
      }
      if (tem(no, 'HotelRoom', 'Suite')) exige(no.name && no.occupancy, 'quarto sem name/occupancy');
    }
  }
}

for (const [t, onde] of titulos) if (onde.length > 1) erro(onde.join(', '), `título repetido: "${t}"`);
for (const [d, onde] of descricoes) if (onde.length > 1) erro(onde.join(', '), `meta description repetida: "${d.slice(0, 50)}..."`);
if (institucional.size > 1) erro('dados institucionais', `${institucional.size} versões diferentes entre páginas: ${[...institucional.values()].map((v) => v.join(',')).join(' | ')}`);
else okays.push(`dados institucionais idênticos nas ${[...institucional.values()][0]?.length || 0} páginas e iguais ao texto visível`);

okays.push(`${paginas.length} páginas HTML, ${totalBlocos} blocos JSON-LD: ${Object.entries(contagemTipos).map(([t, n]) => `${t} ×${n}`).join(', ')}`);

/* ---------- Relatório ---------- */

console.log('\nAuditoria de SEO técnico — public/\n');
okays.forEach((o) => console.log(`  ✓ ${o}`));
if (avisos.length) { console.log(`\nAvisos (${avisos.length}):`); avisos.forEach((a) => console.log(`  ! ${a}`)); }
if (erros.length) { console.log(`\nErros (${erros.length}):`); erros.forEach((e) => console.log(`  ✗ ${e}`)); process.exitCode = 1; }
else console.log('\nNenhum erro encontrado.');
