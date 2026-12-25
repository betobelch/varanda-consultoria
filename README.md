<div align="center">

# Varanda Consultoria Hoteleira

**Site demonstrativo de uma consultoria hoteleira fictícia, com página de evento, inscrição e SEO técnico.**

![Node.js](https://img.shields.io/badge/Node.js-22+-1f3a33) ![JavaScript](https://img.shields.io/badge/JavaScript-sem_framework-6b7058) ![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-b4532a)

Português · [English](README.en.md) · [Ver o site](https://varanda-consultoria.bittracos.workers.dev)

![Página inicial: título “Mais reservas diretas para hotéis e pousadas independentes” e um exemplo do relatório de diagnóstico](docs/inicio.webp)

</div>

A consultoria, as pessoas, os números, os telefones (`90000-0000`), os e-mails (`.example`) e o endereço são inventados. Os formulários não enviam nada: os dados ficam só no navegador de quem testa.

## O problema

Uma consultoria vende algo que não se vê, então o site precisa mostrar o que o cliente recebe. E, quando ela divulga um evento, precisa saber qual campanha trouxe cada inscrição, com dados que os buscadores também consigam ler.

## A solução

- **O serviço à vista:** a página inicial traz um exemplo do relatório de diagnóstico, com dados fictícios e identificado como exemplo.
- **Página de evento com inscrição:** marcação `Event` com fuso horário, participação presencial e online e oferta gratuita.
- **Origem de cada inscrição:** a campanha (UTM) segue em campos ocultos do formulário. GA4 e Pixel da Meta só carregam depois do “Aceitar”.
- **Dados sem divergência:** telefone, endereço e ano de fundação saem de um arquivo só, e o validador reprova se o JSON-LD divergir do texto visível.
- **FAQ em quatro páginas**, com `FAQPage` gerado do mesmo texto, e `llms.txt` para assistentes de IA.
- **Painel “Bastidores do SEO”:** mostra, dentro do site, os blocos JSON-LD da página, os eventos de medição e um gerador de links com UTM. É recurso só da demonstração.

| ![Página do evento](docs/evento.webp) | ![Inscrição no evento](docs/inscricao.webp) |
| --- | --- |
| ![Painel Bastidores do SEO](docs/bastidores.webp) | ![Três telas no celular](docs/celular.webp) |

## Tecnologias

Node.js sem dependências (gerador estático), HTML, CSS e JavaScript sem framework, JSON-LD (schema.org) e Cloudflare Workers (arquivos estáticos). Fontes Newsreader e Instrument Sans, hospedadas no próprio site.

## Resultado

Medido em 25/12/2026, no computador de desenvolvimento:

- 7 páginas, 20 blocos JSON-LD e 6 endereços no sitemap, sem erros no validador do projeto.
- 7 de 7 testes de fluxo aprovados: inscrição com UTM, consentimento, validação, painel e página 404.
- Contraste WCAG AA nos 528 textos medidos.
- Nenhuma página com rolagem lateral entre 320 e 1600 px.

Uma ressalva: desde 2023 o Google mostra FAQ em destaque só para sites de governo e de saúde. A marcação ajuda buscadores e IAs a entender o conteúdo, mas não garante o destaque.

## Como rodar

Precisa só do [Node.js](https://nodejs.org) 22 ou mais novo. Não há nada para instalar.

```bash
node gerar.mjs                 # gera o site em public/
node servidor.mjs              # abre em http://localhost:8080
node ferramentas/validar.mjs   # auditoria de SEO técnico
node ferramentas/capturas.mjs  # capturas + testes do fluxo (usa Edge ou Chrome)
node ferramentas/imagens.mjs   # refaz logo e imagens de compartilhamento
```

Para ver o fluxo completo: abra a página do evento com `?utm_source=instagram&utm_medium=social&utm_campaign=encontro-2027`, aceite os cookies, faça a inscrição e abra **Bastidores → Medição e UTM**.

Os dados ficam em `src/dados.mjs`. Para produção, troque os IDs de medição, mude `medicao.modo` para `producao`, ajuste `SITE.url` e ligue os formulários a um serviço de envio. Publicação: `node gerar.mjs` e `npx wrangler deploy`.

## Estrutura

```text
gerar.mjs            gera public/ (páginas, sitemap, robots, llms.txt)
servidor.mjs         servidor local
src/dados.mjs        dados do negócio
src/layout.mjs       head, cabeçalho, rodapé, FAQ e JSON-LD
src/paginas.mjs      conteúdo das páginas e lista do painel
src/estaticos/       CSS, JS, fontes, imagens e _headers
src/imagens/         modelo das imagens geradas
ferramentas/         validador, capturas e gerador de imagens
```

## Licença

Código sob a licença [MIT](LICENSE). As fontes têm licença própria (SIL OFL), em `src/estaticos/fontes/`.

---

Feito por **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)
