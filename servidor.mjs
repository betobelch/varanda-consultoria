// Servidor local mínimo para ver o site gerado (pasta public/), sem dependências.
// Imita a hospedagem: /servicos serve servicos.html e endereços inexistentes recebem o 404.html.
// Uso: node servidor.mjs   (porta padrão 8080; para mudar: set PORT=3000)

import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
};

async function existe(arquivo) {
  try { return (await stat(arquivo)).isFile(); } catch { return false; }
}

export function iniciarServidor({ pasta, porta = 8080, host = '127.0.0.1', silencioso = false }) {
  const raiz = path.resolve(pasta);
  const servidor = http.createServer(async (req, res) => {
    let caminho;
    try { caminho = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400).end(); return; }
    const alvo = path.join(raiz, path.normalize(caminho));
    if (alvo !== raiz && !alvo.startsWith(raiz + path.sep)) { res.writeHead(403).end(); return; }

    const tentativas = caminho.endsWith('/') ? [path.join(alvo, 'index.html')] : [alvo, `${alvo}.html`];
    for (const arquivo of tentativas) {
      if (await existe(arquivo)) {
        res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
        res.end(await readFile(arquivo));
        return;
      }
    }
    const pagina404 = path.join(raiz, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(await existe(pagina404) ? await readFile(pagina404) : 'Não encontrado');
  });
  return new Promise((ok) => servidor.listen(porta, host, () => {
    if (!silencioso) console.log(`Site rodando em http://localhost:${porta}  (Ctrl+C para encerrar)`);
    ok(servidor);
  }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pasta = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
  iniciarServidor({ pasta, porta: Number(process.env.PORT) || 8080, host: process.env.HOST || '127.0.0.1' });
}
