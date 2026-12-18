// Gera as imagens do site a partir de src/imagens/arte.html (logo, compartilhamento e evento).
// Grava em src/estaticos/img/. Rode quando mudar textos ou cores das artes.
// Uso: node ferramentas/imagens.mjs

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { abrirNavegador } from './navegador.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = path.join(RAIZ, 'src', 'estaticos', 'img');
mkdirSync(SAIDA, { recursive: true });

const ARTES = [
  { arquivo: 'logo.png', tipo: 'logo', width: 512, height: 512 },
  { arquivo: 'compartilhar.png', tipo: 'compartilhar', width: 1200, height: 630 },
  { arquivo: 'evento-compartilhar.png', tipo: 'evento', width: 1200, height: 630 },
  { arquivo: 'evento-16x9.png', tipo: 'evento', width: 1600, height: 900 },
  { arquivo: 'evento-4x3.png', tipo: 'evento', width: 1600, height: 1200 },
  { arquivo: 'evento-1x1.png', tipo: 'evento', width: 1200, height: 1200 },
];

const nav = await abrirNavegador({ pasta: path.join(RAIZ, 'src', 'imagens'), portaSite: 8791, portaDepuracao: 9341 });
try {
  for (const a of ARTES) {
    await nav.tamanho({ width: a.width, height: a.height });
    await nav.navegar(`/arte.html?tipo=${a.tipo}`);
    const { buffer } = await nav.capturar({ width: a.width, alturaFixa: a.height, paginaInteira: false });
    writeFileSync(path.join(SAIDA, a.arquivo), buffer);
    console.log(`  ✓ img/${a.arquivo} (${a.width}×${a.height})`);
  }
} finally {
  await nav.fechar();
}
