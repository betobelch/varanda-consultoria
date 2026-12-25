// Gera capturas de tela (computador 1280 px e celular 390 px) e verifica erros no console.
// Também testa o fluxo completo: chegada por link com UTM, consentimento, inscrição no evento
// e o painel "Bastidores".
// Uso: node gerar.mjs && node ferramentas/capturas.mjs
// Só uma parte (dá para rodar em paralelo): node ferramentas/capturas.mjs computador|celular|verificacoes

import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { abrirNavegador, espera } from './navegador.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = path.join(RAIZ, 'capturas');
const ROTEIROS_SITE = JSON.parse(readFileSync(path.join(RAIZ, 'ferramentas', 'roteiros.json'), 'utf8'));

const PARTES = ['computador', 'celular', 'verificacoes'];
const PARTE = process.argv[2];
if (PARTE && !PARTES.includes(PARTE)) throw new Error(`Parte desconhecida: ${PARTE}. Use ${PARTES.join(', ')}.`);
const indice = PARTES.indexOf(PARTE) + 1;

if (!PARTE) rmSync(SAIDA, { recursive: true, force: true });
mkdirSync(SAIDA, { recursive: true });

const TAMANHOS = [
  { nome: 'computador', width: 1280, height: 800, deviceScaleFactor: 1, mobile: false },
  { nome: 'celular', width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
];

const nav = await abrirNavegador({ pasta: path.join(RAIZ, 'public'), portaSite: 8810 + indice, portaDepuracao: 9360 + indice });
const problemas = [];
let atual = '';
nav.ouvir('Runtime.exceptionThrown', (p) => problemas.push(`[${atual}] exceção: ${p.exceptionDetails.exception?.description || p.exceptionDetails.text}`));
nav.ouvir('Runtime.consoleAPICalled', (p) => { if (['error', 'warning', 'assert'].includes(p.type)) problemas.push(`[${atual}] console.${p.type}: ${p.args.map((a) => a.value ?? a.description).join(' ')}`); });
nav.ouvir('Log.entryAdded', ({ entry }) => {
  if (['error', 'warning'].includes(entry.level) && !(entry.url || '').includes('/nao-existe')) problemas.push(`[${atual}] ${entry.level}: ${entry.text} ${entry.url || ''}`);
});

const limpar = `localStorage.clear(); sessionStorage.clear(); true`;
const aceitar = `localStorage.setItem('${ROTEIROS_SITE.prefixo}.consentimento', JSON.stringify({ escolha: 'aceito', data: new Date().toISOString() })); true`;

try {
  for (const t of TAMANHOS) {
    if (PARTE && t.nome !== PARTE) continue;
    await nav.tamanho(t);
    console.log(`\n${t.nome} (${t.width}px)`);
    for (const r of ROTEIROS_SITE.roteiros) {
      if (r.so && r.so !== t.nome) continue;
      atual = `${r.nome} @ ${t.width}`;
      await nav.navegar('/');
      await nav.avaliar(limpar);
      if (r.consentimento !== false) await nav.avaliar(aceitar);
      await nav.navegar(r.url);
      for (const acao of r.acoes || []) { await nav.avaliar(acao); await espera(250); }
      // Na página inteira, o botão fixo do painel apareceria no meio da imagem.
      if (r.inteira !== false) await nav.avaliar(`document.documentElement.classList.add('captura-inteira'); true`);
      await espera(r.espera || 300);
      const { buffer, height } = await nav.capturar({ width: t.width, paginaInteira: r.inteira !== false, formato: 'jpeg', qualidade: 82 });
      writeFileSync(path.join(SAIDA, `${r.nome}--${t.nome}.jpg`), buffer);
      console.log(`  ✓ ${r.nome} (${t.width}×${height})`);
    }
  }

  // Verificações do fluxo de medição (computador)
  if (!PARTE || PARTE === 'verificacoes') {
  console.log('\nVerificações');
  atual = 'verificações';
  await nav.tamanho(TAMANHOS[0]);
  const resultados = {};
  for (const v of ROTEIROS_SITE.verificacoes) {
    await nav.navegar('/');
    await nav.avaliar(limpar);
    if (v.consentimento !== false) await nav.avaliar(aceitar);
    await nav.navegar(v.url);
    for (const acao of v.acoes || []) { await nav.avaliar(acao); await espera(200); }
    resultados[v.nome] = await nav.avaliar(v.confere);
  }
  // Página inexistente responde com o 404 personalizado
  atual = '404';
  await nav.navegar('/nao-existe');
  resultados['404 personalizado'] = await nav.avaliar(`document.title.startsWith('Página não encontrada')`);
  for (const [nome, ok] of Object.entries(resultados)) console.log(`  ${ok ? '✓' : '✗'} ${nome}`);
  if (Object.values(resultados).some((v) => !v)) process.exitCode = 1;
  }
} finally {
  console.log(problemas.length ? `\nProblemas no console (${problemas.length}):\n- ${problemas.join('\n- ')}` : '\nNenhum erro ou aviso no console.');
  if (problemas.length) process.exitCode = 1;
  await nav.fechar();
}
