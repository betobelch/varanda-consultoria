# Varanda Consultoria Hoteleira (site demonstrativo de SEO técnico)

Site de portfólio que mostra, funcionando, os itens de uma proposta de otimização para Google e para respostas de IAs: FAQ com dados estruturados, dados institucionais em JSON-LD, página de evento com inscrição e marcação Event, sitemap, medição com GA4 + Pixel da Meta + UTM, correção de dados inconsistentes e validação.

> ⚠️ **Empresa fictícia.** A consultoria, as pessoas, os telefones (`90000-0000`), os e-mails (`.example`) e o endereço são inventados. Os formulários não enviam nada: os dados ficam só no navegador de quem testa.

## O que a demo comprova

| Item da proposta | Onde ver |
|---|---|
| FAQ com dados estruturados em 4 páginas | Início, Serviços, Sobre e Contato. O texto visível e o JSON-LD `FAQPage` saem do mesmo dado (`src/paginas.mjs`), então nunca divergem. |
| Organization + ProfessionalService em todo o site | Bloco único com `@id`, em todas as páginas (`src/layout.mjs` → `schemaInstitucional`). |
| Página do evento com inscrição e Event | `/eventos/futuro-da-hotelaria-independente`: data com fuso, local presencial + online, `Offer` gratuita, organizador, imagens 16:9, 4:3 e 1:1. |
| Sitemap e robots.txt | Gerados da lista de páginas por `gerar.mjs`. |
| GA4 + Pixel da Meta com UTM | `js/site.js`: Consent Mode v2, nada carrega antes do “Aceitar”; UTMs gravadas (primeiro toque por 30 dias, último toque na sessão) e enviadas em campos ocultos dos formulários; eventos `form_start`, `generate_lead`, `sign_up`, `contact`, `cta_click` e Meta `Lead` / `CompleteRegistration`. |
| Dados institucionais consistentes | `src/dados.mjs` é a fonte única (fundação, telefone, endereço). O validador reprova se o JSON-LD divergir do texto visível ou de outra página. |
| Validação | `ferramentas/validar.mjs` (offline) + botão “Testar no Google” no painel, que abre o Teste de pesquisa aprimorada com a URL da página. |
| Respostas de IAs | `llms.txt`, “Em resumo” no início das seções e respostas completas no FAQ. |

**Painel “Bastidores do SEO”** (botão no canto inferior esquerdo): mostra ao cliente a lista acima, os blocos JSON-LD da página com checagens e código, os eventos de medição em tempo real, a origem (UTM) gravada e um gerador de links com UTM. É recurso só da demonstração.

### Duas ressalvas honestas para o cliente

- Desde agosto de 2023 o Google mostra o FAQ como resultado em destaque apenas para sites de governo e de saúde. A marcação continua válida e ajuda buscadores e IAs a entender o conteúdo, mas não garante o “acordeão” na busca.
- Em modo `demonstracao`, GA4 e Pixel não são carregados: os eventos só aparecem no painel. Para produção, troque os IDs em `src/dados.mjs` e mude `medicao.modo` para `producao`.

## Como usar

Precisa só do [Node.js](https://nodejs.org) 22 ou mais novo. Não há dependências.

```bash
node gerar.mjs                 # gera o site em public/
node servidor.mjs              # abre em http://localhost:8080
node ferramentas/validar.mjs   # auditoria de SEO técnico
node ferramentas/capturas.mjs  # capturas em capturas/ + testes do fluxo (usa Edge ou Chrome)
node ferramentas/imagens.mjs   # refaz logo e imagens de compartilhamento
```

Roteiro sugerido para apresentar: abra a página do evento com `?utm_source=instagram&utm_medium=social&utm_campaign=encontro-2027`, aceite os cookies, faça a inscrição e abra **Bastidores → Medição e UTM**: a inscrição aparece com a origem “instagram”. Depois, **Dados estruturados** mostra os 4 blocos válidos.

## No WordPress

| Aqui | No WordPress |
|---|---|
| `src/dados.mjs` | Configurações do Rank Math/Yoast (Organização, Local SEO) ou opções do tema |
| `faq()` em `src/layout.mjs` | Bloco de FAQ do Rank Math/Yoast, ou bloco personalizado que gera o mesmo JSON-LD |
| Bloco `Event` | Campos do evento (ACF) + JSON-LD no template, ou plugin de eventos com schema |
| Formulários com UTM | Contact Form 7 / WPForms / Gravity Forms com campos ocultos preenchidos pelo mesmo script |
| `js/site.js` (GA4 + Pixel) | Google Site Kit ou GTM + plugin de consentimento (Complianz, CookieYes) |
| `sitemap.xml` | Sitemap do Rank Math/Yoast, enviado ao Search Console |

## Publicação

O site é estático (`public/`). Há um `wrangler.jsonc` pronto para Cloudflare Workers (`node gerar.mjs` e depois `npx wrangler deploy`). O endereço público está em `SITE.url` (`src/dados.mjs`) e entra no canonical, no sitemap e no JSON-LD: troque se publicar em outro domínio.

## Estrutura

```
gerar.mjs            gera public/ (páginas, sitemap, robots, llms.txt)
servidor.mjs         servidor local
src/dados.mjs        dados institucionais, serviços, equipe e evento
src/layout.mjs       head, cabeçalho, rodapé, FAQ e JSON-LD
src/paginas.mjs      conteúdo das páginas e lista do painel
src/estaticos/       CSS, JS, imagens, favicon e _headers
src/imagens/         modelo HTML das imagens geradas
ferramentas/         validador, capturas, gerador de imagens
```
