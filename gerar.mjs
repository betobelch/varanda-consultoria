// Gera o site estático em public/: páginas HTML, sitemap.xml, robots.txt, llms.txt e arquivos estáticos.
// Uso: node gerar.mjs

import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SERVICOS, EVENTO } from './src/dados.mjs';
import { documento, url } from './src/layout.mjs';
import { PAGINAS, CHECKLIST } from './src/paginas.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const SAIDA = path.join(RAIZ, 'public');
const hoje = new Date().toISOString().slice(0, 10);

rmSync(SAIDA, { recursive: true, force: true });
mkdirSync(SAIDA, { recursive: true });
cpSync(path.join(RAIZ, 'src', 'estaticos'), SAIDA, { recursive: true });
if (!existsSync(path.join(SAIDA, 'img', 'logo.png'))) {
  console.warn('Aviso: imagens ainda não geradas. Rode "node ferramentas/imagens.mjs" e gere de novo.');
}

const arquivoDe = (p) => p.arquivo || (p.caminho === '/' ? 'index.html' : `${p.caminho.slice(1)}.html`);

for (const pagina of PAGINAS) {
  const destino = path.join(SAIDA, arquivoDe(pagina));
  mkdirSync(path.dirname(destino), { recursive: true });
  writeFileSync(destino, documento(pagina, { checklist: CHECKLIST }));
}

const noSitemap = PAGINAS.filter((p) => !p.noindex && !p.foraDoSitemap);

writeFileSync(path.join(SAIDA, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${noSitemap.map((p) => `  <url>
    <loc>${url(p.caminho)}</loc>
    <lastmod>${hoje}</lastmod>
    <changefreq>${p.frequencia}</changefreq>
    <priority>${p.prioridade}</priority>
  </url>`).join('\n')}
</urlset>
`);

writeFileSync(path.join(SAIDA, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${url('/sitemap.xml')}
`);

// llms.txt: resumo em texto simples para assistentes de IA (proposta em llmstxt.org).
writeFileSync(path.join(SAIDA, 'llms.txt'), `# ${SITE.nome}

> ${SITE.resumo}

- Fundada em: ${SITE.fundacao}, em ${SITE.endereco.cidade}/${SITE.endereco.uf}
- Atende: hotéis e pousadas independentes de até 80 quartos, em todo o Brasil
- Contato: ${SITE.telefoneExibicao} · ${SITE.email}

## Páginas

${noSitemap.map((p) => `- [${p.titulo}](${url(p.caminho)}): ${p.descricao}`).join('\n')}

## Serviços

${SERVICOS.map((s) => `- [${s.titulo}](${url(`/servicos#${s.id}`)}): ${s.resumo}`).join('\n')}

## Próximo evento

- [${EVENTO.nome}](${url(EVENTO.caminho)}): ${EVENTO.dataExibicao}, ${EVENTO.horarioExibicao}. Gratuito, presencial em ${EVENTO.local.cidade} e online.
`);

console.log(`Gerado em public/: ${PAGINAS.length} páginas, sitemap.xml (${noSitemap.length} URLs), robots.txt e llms.txt.`);
